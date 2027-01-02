"""Smoke-test a selected age group, with an isolated profile and no writes to a server."""
import http.server,sys,threading,os
from playwright.sync_api import sync_playwright
grade,unit=2,'ogura'
class Server(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args):pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),Server)
threading.Thread(target=server.serve_forever,daemon=True).start()
url=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:%d/study.html'%server.server_port
with sync_playwright() as pw:
 b=pw.webkit.launch(executable_path=pw.webkit.executable_path) if os.getenv('ENGINE')=='webkit' else pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'))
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
 ev("""()=>{const c=person('2019-02-02','てすと');c.level=2;c.voice.volume=0;people.push(c);picker();dispatch('use:'+c.id)}""")
 def snap(s):
  if os.getenv('SNAPSHOTS'):p.screenshot(path=os.getenv('SNAPSHOTS')+'/'+s+'.png')
 tap('subject:国');tap('course:ogura');wait("screen==='lesson'")
 snap('wakaMain')
 tap('waka:today')
 snap('wakaBook')
 tap('waka:old');tap('waka:next');tap('waka:next');tap('waka:check')
 snap('wakaQ')
 assert ev("round.ids.length===12&&round.choices.length===2")
 ev("""async()=>{
  settings.circle=0;settings.cross=0
  while(round){
   if(round.phase!=='answer'){await new Promise(ok=>setTimeout(ok,15));continue}
   const q=round.q
   if(q.kind==='recite')respond('reveal')
   if(q.kind==='order'){
    for(const ch of q.tokens)respond('tile',round.tiles.findIndex((x,i)=>x===ch&&!round.steps.includes(i)))
    respond('submit')
   }else respond('pickAnswer',round.choices.indexOf(q.answer))
  }
  await writing
 }""")
 assert ev('!report.miss.length&&Object.keys(stats.songs).length===3')
 tap('back')
 assert ev("screen==='lesson'")
 p.select_option('#wakaMode','recite')
 tap('waka:run');tap('reveal');snap('wakaReveal');tap('pickAnswer:1')
 ev('clean();goBack()')
 tap('waka:list');tap('waka:p44');tap('back');tap('back');tap('back')
 tap('quizMode:0');tap('course:ogura');wait("book.c.id==='ogura'&&screen==='classroom'")
 assert ev("document.querySelectorAll('.wakaRow').length===100")
 ev("async()=>{admin=true;management(learner.id);await dispatch('waka:parent');await writing}")
 assert '自己申告' in p.locator('body').inner_text()
 p.reload();wait("people.length===1")
 assert ev("Object.keys(people[0].log.subjects.ogura.songs).length===3")
 assert not errors,errors
 print('daily cards → 12 answers → results, recitation, list, parent, reload OK')
 b.close()
server.shutdown()
