"""Render every prompt with its longest distractors and a filled answer."""
import http.server,sys,threading,os
from playwright.sync_api import sync_playwright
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
 ev=p.evaluate
 wait=p.wait_for_function
 p.goto(url)
 wait("!!db && screen==='picker'")
 ev("""async()=>{
  const child=person('2018-04-02','てすと')
  child.voice.volume=0; child.level=6
  people.push(child);await dispatch('use:'+child.id)
  for(const c of catalog)await loadDrill(c.id)
  // Give each correct answer its longest alternatives.
  choiceSet=(q,n)=>[q.answer,...[...new Set(q.pool)].filter(s=>s!==q.answer).sort((a,b)=>b.length-a.length).slice(0,n-1)]
  readQuestion=()=>{}
 }""")
 units=ev('catalog.map(c=>c.id)')
 import json,collections
 for width,height in [(320,480),(360,640)]:
  p.set_viewport_size(dict(width=width,height=height))
  total=0
  failures={}
  for unit in units:
   if os.getenv('UNITS') and unit not in os.getenv('UNITS').split(','):continue
   n,issues=ev("""id=>{
    const c=lessonOf(id)
    learner.level=c.min<=0&&c.max<=2?0:6
    syncProfile();changeLesson(id)
    if(bankFor(c).items.length!==c.build().length){learner.level=6;syncProfile();changeLesson(id)}
    const qs=bankFor(c).items
    if(qs.length!==c.build().length)throw Error('unexamined '+id)
    const errors={}
    start(0,0,qs.map(q=>q.id),false,false,{level:4})
    clearInterval(ticker)
    const check=(q,issue)=>{
     const item=errors[issue]??={count:0,examples:[]}
     item.count++
     if(item.examples.length<3)item.examples.push(q.id)
    }
    for(const [i,q] of qs.entries()){
     round.index=i;question()
     if(q.kind==='number'&&!round.kuku){round.inputs=q.parts.slice();updateFields()}
     if(q.kind==='order'){round.steps=q.tokens.map((_,j)=>j);updateFields()}
     if(q.kind==='recite')respond('reveal')
     if(q.listen||q.sound)silentFallback()
     const box=el('answers').getBoundingClientRect()
     const task=el('task').getBoundingClientRect()
     if(box.bottom>innerHeight+1||document.documentElement.scrollWidth>innerWidth||document.documentElement.scrollHeight>innerHeight+1)check(q,'page')
     for(const e of el('task').children){
      const r=e.getBoundingClientRect()
      if(r.top<task.top-1||r.bottom>box.top+1||r.left<0||r.right>innerWidth+1)check(q,'overlap')
      if(e.classList.contains('visual')&&r.height<64)check(q,'small')
     }
     if([...el('answers').querySelectorAll('button')].some(e=>e.scrollWidth>e.clientWidth+2||e.scrollHeight>e.clientHeight+2))check(q,'button')
     if(el('answers').scrollHeight>el('answers').clientHeight+2)check(q,'controls')
    }
    clean()
    return [qs.length,errors]
   }""",unit)
   total+=n
   if issues:
    failures[unit]=issues
    print(width,unit,issues)
   if units.index(unit)%10==0:print('tested',width,unit,total)
  print(width,height,total,'examined, flagged lessons',len(failures))
  if os.getenv('SNAPSHOTS'):
   with open(os.getenv('SNAPSHOTS')+'/audit'+str(width)+'.json','w') as f:json.dump(failures,f,ensure_ascii=False)
  assert not failures,failures
 assert not errors,errors
 b.close()
server.shutdown()
