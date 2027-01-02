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
 ev("""grade=>{const c=person('2020-02-02','てすと');c.level=grade;c.voice=newVoice(false);people.push(c);picker();dispatch('use:'+c.id)}""",grade)
 subject=ev("id=>field(lessonOf(id))",unit)
 tap('subject:'+subject)
 assert ev("quizSelected() && document.querySelector('[data-do=\"quizMode:1\"]').getAttribute('aria-pressed')==='true'")
 if grade>0:
  assert p.locator('.courseMode button').all_text_contents()==['せつめい','ドリル']
  if os.getenv('SNAPSHOTS'):p.screenshot(path=os.environ['SNAPSHOTS']+'/list'+str(grade)+'.png')
  tap('course:'+unit)
  wait("screen==='lesson'")
  assert ev("!book && trail.at(-1).screen==='subject'")
  tap('back');wait("screen==='subject'")
  tap('quizMode:0')
 tap('course:'+unit)
 if grade<=0:
  wait("round?.phase==='answer'")
  assert ev("round.q && round.index===0 && !book && round.ids.length===10")
  if os.getenv('SNAPSHOTS'):p.screenshot(path=os.environ['SNAPSHOTS']+'/grade0.png')
 else:
  wait("screen==='classroom'")
  ev("""async()=>{await Promise.all([...document.images].map(i=>i.decode()))}""")
  if os.getenv('SNAPSHOTS'):p.screenshot(path=os.environ['SNAPSHOTS']+'/grade'+str(grade)+'.png')
  assert ev("book.pages.every(x=>x.grade<=learningGrade())")
  tap('explore:1' if ev('book.n < book.pages[book.index].max') else 'explore:-1')
  assert ev("document.documentElement.scrollWidth<=innerWidth")
  tap('drill:'+unit);wait("screen==='lesson'");tap('run')
 wait('round?.q')
 assert ev('''()=>{const r=round,q=r.q
 if(q.pool)respond('pickAnswer',r.choices.indexOf(q.answer))
 else if(q.kind==='order'){for(const t of q.tokens)respond('tile',r.tiles.findIndex((v,i)=>v===t&&!r.steps.includes(i)));respond('submit')}
 else{q.parts.forEach((v,i)=>{respond('field',i);for(const d of v)respond('number',d)});respond('submit')}
 return !r.miss.length&&r.phase==='feedback'}''')
 if grade<=0:
  wait("round?.index===1")
  tap('pause');tap('quit')
  wait("screen==='subject'")
  tap('home')
  ids=ev('visibleLessons().map(c=>[c.id,field(c),!!c.puzzle])')
  for key,group,puzzle in ids:
   tap('subject:'+group)
   if key=='location' and os.getenv('SNAPSHOTS'):p.screenshot(path=os.environ['SNAPSHOTS']+'/list.png')
   tap('course:'+key)
   wait("round?.phase==='answer'")
   assert ev("round.lesson") == key
   ev("async()=>{await Promise.all([...document.images].map(i=>i.decode()))}")
   assert ev("document.documentElement.scrollWidth<=innerWidth && [...document.querySelectorAll('#answers button')].every(b=>b.getBoundingClientRect().bottom<=innerHeight+1)"),key
   if puzzle:
    assert ev("Array.from(document.querySelectorAll('.choiceKey')).every(b=>{const r=b.getBoundingClientRect();return b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))})"),key
    assert ev("round.choices.length===4 && !document.querySelector('.solution')"),key
    if os.getenv('SNAPSHOTS'):p.screenshot(path=os.environ['SNAPSHOTS']+'/'+key+'.png')
   tap('pause');tap('quit');wait("screen==='subject'")
   tap('home')
  tap('subject:量')
  assert ev("document.querySelectorAll('[data-do^=quizMode]').length===2")
  if grade==0:
   assert ev("[...document.querySelectorAll('.course')].map(b=>b.dataset.do).slice(0,4).join()")== 'course:patterns,course:moreLess,course:digits,course:count'
  if os.getenv('SNAPSHOTS'):p.screenshot(path=os.environ['SNAPSHOTS']+'/numbers.png')
  tap('quizMode:0')
  assert ev("""document.querySelector('[data-do="quizMode:0"]').ariaPressed==='true'""")
  key='patterns' if grade==0 else 'count'
  tap('course:'+key);wait("screen==='classroom'")
  tap('drill:'+key);wait("screen==='lesson'");tap('back');wait("screen==='classroom'")
  while p.locator('[data-do="explore:1"]').count():tap('explore:1')
  if os.getenv('SNAPSHOTS'):p.screenshot(path=os.environ['SNAPSHOTS']+'/lastpage.png')
  tap('beginQuiz:'+key);wait("round?.phase==='answer'")
  assert ev("round.lesson") == key
  tap('pause');tap('quit');wait("screen==='classroom'");tap('back')
  assert ev("screen==='subject' && !quizSelected()")
  tap('home');tap('subject:命')
  assert ev("quizSelected()")
  tap('home');tap('subject:量')
  assert ev("!quizSelected()")
  tap('quizMode:1')
  tap('course:'+('digits' if grade==0 else 'count'));wait("round?.phase==='answer'")
  ev("settings.circle=1;settings.cross=1")
  for i in range(10):
   wait("round?.phase==='answer' && round.index==="+str(i))
   choice=ev("round.choices.indexOf(round.q.answer)")
   tap('pickAnswer:'+str(choice if i else (choice+1)%ev('round.choices.length')))
  wait("screen==='result'")
  assert ev("learner.log.history[0].miss.length===1 && report.ids.length===10")
  tap("retry");wait("round?.phase==='answer'")
  assert ev("round.ids.length===1&&round.id===report.miss[0]")
  tap("pickAnswer:"+str(ev("round.choices.indexOf(round.q.answer)")))
  wait("screen==='result'")
  assert ev("report.review&&!report.miss.length && learner.log.history.length===2")
  tap('nextBatch');wait("round?.phase==='answer'")
  assert ev("round.ids.length===10&&round.ids.every(x=>!learner.log.history[1].ids.includes(x))")
  tap('pause');tap('quit')
  print('direct quiz, setup, picture lesson, record and retry OK',len(ids))
 print('build',ev('build'),'grade',grade,'unit',unit,'OK')
 assert not errors,errors
 b.close()
server.shutdown()
