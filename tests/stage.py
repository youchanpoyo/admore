"""Smoke-test a selected age group, with an isolated profile and no writes to a server."""
import http.server,sys,threading,os
from playwright.sync_api import sync_playwright
grade,unit=int(sys.argv[1]),sys.argv[2]
class Server(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args):pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),Server)
threading.Thread(target=server.serve_forever,daemon=True).start()
url=sys.argv[3] if len(sys.argv)>3 else 'http://127.0.0.1:%d/study.html'%server.server_port
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'))
 ctx=b.new_context(viewport={'width':360,'height':640},is_mobile=True,has_touch=True,locale='ja',service_workers='block')
 p=ctx.new_page()
 p.set_default_timeout(30000)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 def tap(name):p.locator('[data-do="'+name+'"]').first.tap()
 ev=p.evaluate
 wait=p.wait_for_function
 p.goto(url)
 wait('!!db')
 ev("""grade=>{const c=person('2020-02-02','てすと');c.level=grade;c.voice=newVoice(false);people.push(c);picker();dispatch('use:'+c.id)}""",grade)
 subject=ev("id=>field(lessonOf(id))",unit)
 tap('subject:'+subject);tap('course:'+unit)
 wait("screen==='classroom'")
 ev("""async()=>{await Promise.all([...document.images].map(i=>i.decode()))}""")
 if os.getenv('SNAPSHOTS'):p.screenshot(path=os.environ['SNAPSHOTS']+'/grade'+str(grade)+'.png')
 assert ev("book.pages.every(x=>x.grade<=learningGrade())")
 tap('explore:1')
 assert ev("document.documentElement.scrollWidth<=innerWidth")
 tap('drill:'+unit);wait("screen==='lesson'");tap('run')
 wait('round?.q')
 assert ev('''()=>{const r=round,q=r.q
 if(q.pool)respond('pickAnswer',r.choices.indexOf(q.answer))
 else if(q.kind==='order'){for(const t of q.tokens)respond('tile',r.tiles.findIndex((v,i)=>v===t&&!r.steps.includes(i)));respond('submit')}
 else{q.parts.forEach((v,i)=>{respond('field',i);for(const d of v)respond('number',d)});respond('submit')}
 return !r.miss.length&&r.phase==='feedback'}''')
 print('build',ev('build'),'grade',grade,'unit',unit,'OK')
 assert not errors,errors
 b.close()
server.shutdown()
