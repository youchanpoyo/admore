from playwright.sync_api import sync_playwright
import sys,os,threading,http.server
local=len(sys.argv)==1
if local:
 class Server(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args):pass
 srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),Server)
 threading.Thread(target=srv.serve_forever,daemon=True).start()
 url='http://127.0.0.1:%d/study.html'%srv.server_port
else:url=sys.argv[1]
with sync_playwright() as pw:
 b=pw.webkit.launch(executable_path=pw.webkit.executable_path) if os.getenv('ENGINE')=='webkit' else pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'))
 ctx=b.new_context(viewport=dict(width=360,height=640),is_mobile=True,has_touch=True,locale='ja')
 p=ctx.new_page()
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('console',lambda m:print(m.text[:120]) if m.type=='error' else None)
 p.set_default_timeout(30000)
 p.goto(url)
 p.wait_for_timeout(300)
 def tap(key):p.locator('[data-do="'+key+'"]').first.tap()
 def snap(name):
  if os.getenv('SNAPSHOTS'):p.screenshot(path=os.environ['SNAPSHOTS']+'/'+name+'.png')
 def ev(s):return p.evaluate(s)
 def wait(s):p.wait_for_function(s)
 print('start',errors,p.locator('body').inner_text()[:80])
 wait('screen==="picker"')
 assert ev('build')>=10
 snap('first')
 ev('installEvent=null')
 tap('install');wait("screen==='install'");tap('back');wait("screen==='picker'")
 def pin(n='3528'):
  for d in n:tap('pin:'+d)
 def add(name,y,m,d):
  for c in name:tap('kana:'+c)
  for k,v in zip(['Y','M','D'],[y,m,d]): p.locator('#birth'+k).select_option(str(v))
  tap('saveProfile');wait("screen==='parent'")
 y=int(ev('new Date().getFullYear()'))
 ev("""() => {
 write('math.kuku',{history:[{when:Date.now(),ids:[11,12],miss:[12],random:0,test:false,ms:2000,timedOut:[12]}],totals:{11:[1,1],12:[0,1]}})
 write('text',{grade:2,ruby:true})
 write('math.kuku.clock',{limit:6,circle:6,cross:12,sound:true,total:405,timed:true})
 }""")
 tap('parent');pin();pin();wait('screen==="edit"');snap('edit')
 add('あき',y-8,4,2)
 tap('newProfile');add('はる',y-3,2,1)
 tap('picker')
 snap('picker')
 ids=ev("people.map(x=>x.id)")
 tap('use:'+ids[0]);snap('homebig')
 assert ev("learner.log.history.length===1&&kukuClock.limit===6&&pref.grade===2")
 tap('all');tap('course:kuku');wait("screen==='kuku'");snap('kukubig')
 tap('row:0');tap('digit:1');wait('round.index===1')
 tap('pause');tap('quit');tap('history');snap('histbig')
 tap('back');tap('home');tap('picker');tap('use:'+ids[1]);snap('toddler')
 assert ev('learner.log.history.length===0')
 tap('all');tap('course:animals');tap('drill:animals');tap('run');snap('animals')
 tap('pause');tap('quit');tap('home');tap('picker');tap('use:'+ids[0])
 print("profiles and migration OK")
 assert ev("""async()=>{
 const audio=new AudioContext()
 const sources=Object.entries(MEDIA)
 await Promise.all(Array.from({length:6},async()=>{
 while(sources.length){
 const [key,src]=sources.shift()
 if(!src.includes('.mp3?')){let img=new Image;img.src=src;await img.decode();if(!img.naturalWidth)throw Error(key)}
 else {const buf=await (await fetch(src)).arrayBuffer();await audio.decodeAudioData(buf)}
 }
 }))
 await audio.close()
 return true
 }""")
 print('all images and calls decoded')
 ev("""()=>{learner.voice.sfx=false;learner.voice.volume=0;changeLesson('kuku');start(0,1,null,true)}""")
 assert ev('new Set(round.ids).size===81&&round.limitMs===405000')
 ev("""()=>{while(round){for(const c of round.q.answer)input(c);manual('next')}}""")
 assert ev("report.times.length===81&&!report.miss.length&&!!document.querySelector('.perfect')")
 ev("""()=>{start(4,0,null,true);input('5');manual('next'); round.wall-=46000;tick()}""")
 assert ev("report.ms===45000&&report.miss.length===9&&report.timedOut.length===8&&report.times.length===2")
 ev("""()=>{dispatch('retry');if(round.ids.length!==9)throw Error();clean();start(1,0);round.since-=6500;tick()}""")
 assert ev("round.timedOut[0]===11&&round.phase==='feedback'")
 ev("""()=>{clean();start(2,0);input('1')}""")
 assert ev("round.miss[0]===21&&round.phase==='feedback'")
 ev("clean()")
 print('81 questions, wrong digit, practice and total deadline, retry OK')
 results=ev("""async()=>{
 let count=0
 const level=learner.level;learner.level=6
 for(const c of catalog){
 await loadDrill(c.id)
 if(c.id==='kuku')continue
 changeLesson(c.id)
 const bank=bankFor(c)
 settings.range='*';settings.count=0
 start(0,1,null,true)
 if(round.ids.length!==bank.items.length||new Set(round.ids).size!==bank.items.length)throw Error(c.id)
 clean()
 const ids=[...new Set(bank.groups.flatMap(g=>{const list=bank.items.filter(q=>q.group===g);return [list[0].id,list.at(-1).id]}))]
 start(0,0,ids,true)
 while(round){
  const q=round.q
  if(q.kind==='order'){
   for(const ch of q.tokens)respond('tile',round.tiles.findIndex((t,i)=>ch===t&&!round.steps.includes(i)))
   respond('submit')
  }else if(q.kind==='number'){
   q.parts.forEach((part,i)=>{respond('field',i);for(const ch of part)respond('number',ch)})
   respond('submit')
  }else respond('pickAnswer',round.choices.indexOf(q.answer))
  if(++count>1000)throw Error(c.id)
 }
 if(report.miss.length||report.times.length!==ids.length||report.lesson!==c.id)throw Error('grade '+c.id)
 await writing
 }
 learner.level=level;await save()
 return count
 }""")
 print('graded samples',results)
 ev('''()=>{
  changeLesson('animals')
  settings.retry=true; settings.cross=1
  start(0,0,['pic:ぞう'],false)
  respond('pickAnswer',round.choices.findIndex(x=>x!==round.q.answer))
 }''')
 wait("round.correcting")
 assert ev("round.miss.length===1&&round.times.length===1")
 ev("()=>{respond('pickAnswer',round.choices.indexOf(round.q.answer));clean()}")
 assert ev('''()=>{
  const descriptor=Object.getOwnPropertyDescriptor(window,'speechSynthesis')
  let speaking=false,overlap=false,count=0
  if(!window.SpeechSynthesisUtterance)return true
  Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{
   getVoices:()=>[],speak(u){count++;if(speaking)overlap=true;speaking=true;u.onstart()},
   cancel(){speaking=false}
  }})
  learner.voice.volume=80
  speak('いち');speak('に');stopVoice()
  if(descriptor)Object.defineProperty(window,'speechSynthesis',descriptor)
  else delete window.speechSynthesis
  learner.voice.volume=0
  return count===2&&!overlap&&!speaking
 }''')
 print('retry and speech cancellation OK')
 # The largest banknotes are only part of the upper-grade range.
 saved_level=ev('learner.level')
 ev('learner.level=6')
 for w,h in [(320,480),(390,730),(640,360)]:
  p.set_viewport_size(dict(width=w,height=h))
  for k in ['clock','money','prefecture','count','english','hira','rem','marks','nature','readKanji','tenths','parts','area','measure','angle','proverbs','kuku']:
   dims=p.evaluate("""(id)=>{
    changeLesson(id)
    let q=bankFor(lesson).items.at(-1)
    if(id==='money')q=bankFor(lesson).items.find(x=>x.values?.length===5&&x.values.every(v=>v===10000))
    start(0,0,[q.id],false)
    const box=document.querySelector('#answers').getBoundingClientRect()
    const task=el('task').getBoundingClientRect()
    const visual=document.querySelector('.visual')
    return [document.documentElement.scrollWidth,document.documentElement.scrollHeight,box.bottom,task.height,visual?.getBoundingClientRect().height]
   }""",k)
   if w==320:snap('sample'+k)
   if dims[0]>w or dims[1]>h+1 or dims[-1]!=None and dims[-1]<65:print('layout',w,h,k,dims)
   ev("clean()")
 p.evaluate("level=>learner.level=level",saved_level)
 p.set_viewport_size(dict(width=360,height=640))
 ev("navigate('home')")
 tap('history');tap('past:0');p.locator('#answersLog summary').tap();p.wait_for_selector('#answersLog .history');tap('back');wait("screen==='history'");tap('back');wait("screen==='home'")
 tap('picker');tap('parent');pin('0000')
 wait("document.body.innerText.includes('違います')")
 pin();wait("screen==='parent'");tap('manage:'+ids[0]);tap('parentHistory')
 tap('past:0');tap('back');tap('manage');tap('visibility')
 p.locator('[data-visible="add"]').uncheck()
 tap('manage');tap('editProfile')
 p.locator('#level').select_option('5')
 tap('saveProfile');wait("screen==='parent'")
 tap('newPin');pin('9460');pin('9460');wait("screen==='parent'")
 tap('picker');tap('use:'+ids[0]);tap('all')
 assert ev('stage(learner).level===5&&stage(learner).grade!==5')
 assert not p.locator('[data-do="course:add"]').count()
 assert ev('writing')
 p.wait_for_function("!!navigator.serviceWorker.controller",timeout=100000)
 if os.getenv("ENGINE")=="webkit":
  # Network emulation in Playwright WebKit aborts before the worker. Stop the local origin instead.
  if local:srv.shutdown();srv.server_close()
 else:ctx.set_offline(True)
 p.reload()
 wait('people.length===2')
 tap('use:'+ids[0])
 tap('all');tap('course:length');wait("screen==='classroom'")
 tap('drill:length');wait("screen==='lesson'");tap('home')
 tap('all');tap('course:nature');wait("screen==='classroom'||screen==='lesson'")
 if ev("screen==='classroom'"):tap('drill:nature')
 wait("screen==='lesson'");tap('run')
 wait("!!round&&Array.from(document.images).every(i=>i.complete&&i.naturalWidth>0)")
 tap('pause');tap('quit');tap('home')
 assert ev('learner.log.history.length===catalog.length+2&&!allowed("add")')
 tap('picker');tap('use:'+ids[1])
 assert ev('learner.log.history.length===0&&allowed("add")')
 tap('picker');tap('parent');pin('9460');tap('manage:'+ids[0]);tap('confirm:reset');tap('manage')
 assert ev('learner.log.history.length===catalog.length+2')
 tap('confirm:reset');tap('remove:reset');wait("screen==='parent'")
 assert ev("people.every(p=>p.log.history.length===0)")
 tap('manage:'+ids[1]);tap('confirm:delete');tap('remove:delete');wait("screen==='parent'")
 assert ev("people.length===1")
 print('history, PIN, visibility, persistence, reset, delete OK',errors)
 assert not errors
 b.close()
