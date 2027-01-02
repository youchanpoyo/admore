'use strict'
let round=null,report=null,timeout,ticker,paused=false
let spoken=null,clip=null,voiceId=0,voiceTimer
function stopVoice(){
 clearTimeout(voiceTimer)
 voiceId++
 if(spoken){try{speechSynthesis.cancel()}catch{}spoken=null}
 if(clip){clip.pause();clip=null}
}
function canSound(){return learner.voice.sfx&&(lesson.id!=='kuku'||kukuClock.sound)}
function speak(text,lang='ja',fallback=()=>{}){
 stopVoice()
 if(!text||!learner?.voice.volume||!window.speechSynthesis||!window.SpeechSynthesisUtterance){fallback();return false}
 try{
  const id=voiceId,v=learner.voice,u=new SpeechSynthesisUtterance(text)
  u.lang=lang==='en'?'en-US':'ja-JP'
  const voices=speechSynthesis.getVoices()
  const local=voices.find(x=>x.localService&&x.lang.startsWith(lang))
  if(local)u.voice=local
  else if(voices.length&&!voices.some(x=>x.lang.startsWith(lang))){fallback();return false}
  u.rate=v.speed;u.volume=v.volume/100
  u.onstart=()=>{if(id===voiceId)clearTimeout(voiceTimer)}
  u.onerror=()=>{if(id===voiceId){clearTimeout(voiceTimer);spoken=null;fallback()}}
  u.onend=()=>{if(id===voiceId){clearTimeout(voiceTimer);spoken=null}}
  spoken=u
  voiceTimer=setTimeout(()=>{if(id===voiceId){stopVoice();fallback()}},3500)
  speechSynthesis.speak(u)
  return true
 }catch{fallback();return false}
}
function silentFallback(){
 if(!round||paused||round.phase!=='answer'||!el('noVoice'))return
 const q=round.q
 if(round.listen)el('task').querySelector('.prompt').textContent=q.title
 if(q.fallback)el('task').querySelector('.prompt').textContent=q.fallback
 el('noVoice').textContent='おとが でません'
 el('noVoice').hidden=false
}
function readQuestion(){
 if(!round||paused||round.phase!=='answer')return
 const q=round.q
 stopVoice()
 if(q.sound){
  if(!learner.voice.volume)return silentFallback()
  const id=voiceId
  clip=new Audio(MEDIA[q.sound]);clip.volume=learner.voice.volume/100
  clip.play().catch(()=>{if(id===voiceId)silentFallback()})
 }else speak(q.say,q.lang,silentFallback)
}
function mediaImage(key,alt=''){
 if(colors[key])return '<span class="swatch" style="background:'+colors[key]+'"></span>'
 if(shapes[key])return '<svg class="shape" viewBox="0 0 100 100" aria-hidden="true"><path d="'+shapes[key]+'" fill="#1b79bf"/></svg>'
 return '<img class="picture" src="'+MEDIA[key]+'" alt="'+esc(alt)+'">'
}
function counter(key){
 const single={はな:'ひまわり',ぱんだのかお:'ぱんだ',みかん:'icon:みかん',たまご:'icon:たまご',ぶどう:'icon:ぶどう'}
 return mediaImage(single[key]||key)
}
function diagram(q){
 if(q.draw)return figure(q.draw())
 if(q.shown)return '<div class="objects shown">'+(q.n?Array(q.n).fill(counter(q.shown)).join(''):'<span>からっぽ</span>')+'</div>'
 if(q.counts)return '<div class="pictureRows">'+q.counts.map((n,i)=>'<div>'+Array(n).fill(counter(q.pool[i])).join('')+'</div>').join('')+'</div>'
 if(q.row)return '<div class="clueRow">'+q.row.map(k=>mediaImage(k)).join('')+'</div>'
 if(q.sequence)return '<div class="numberLine">'+q.sequence.map(k=>'<b>'+k+'</b>').join('')+'</div>'
 if(q.tray){
  const {pic,n,filled}=q.tray
  return '<div class="countTray">'+seq(n).map(i=>i<filled?'<span>'+counter(pic)+'</span>':'<span class="empty"></span>').join('')+'</div>'
 }
 if(q.ten)return figure(tenFrame(...q.ten))
 if(q.strip)return '<div class="pictureRows"><div>'+q.strip.map(k=>mediaImage(k)).join('')+'<b>？</b></div></div>'
 if(q.pairs)return '<div class="pictureRows">'+q.pairs.map((n,i)=>'<div>'+Array(n).fill(mediaImage(i?'いちご':'りんご')).join('')+'</div>').join('')+'</div>'
 if(!q.art)return ''
 if(q.art==='clock'){
  const ticks=seq(60).map(i=>'<path d="M100 9v'+(i%5?4:9)+'" transform="rotate('+i*6+' 100 100)" stroke="#53727d" stroke-width="'+(i%5?1:3)+'"/>').join('')
  const numbers=seq(12,1).map(i=>'<text x="'+(100+69*Math.sin(i*Math.PI/6))+'" y="'+(106-69*Math.cos(i*Math.PI/6))+'" text-anchor="middle" font-size="17" fill="#193745">'+i+'</text>').join('')
  return '<svg class="analog" viewBox="0 0 200 200"><circle cx="100" cy="100" r="96" fill="white" stroke="#204755" stroke-width="5"/>'+ticks+numbers+
   '<g stroke-linecap="round"><path d="M100 100V54" stroke="#213d49" stroke-width="8" transform="rotate('+(30*q.h+q.m/2)+' 100 100)"/><path d="M100 100V18" stroke="#d04533" stroke-width="4" transform="rotate('+q.m*6+' 100 100)"/></g><circle cx="100" cy="100" r="6" fill="#204755"/></svg>'
 }
 if(q.art==='map'){
  const [,,x,y]=JP[q.index]
  return '<svg class="map" viewBox="0 0 415 440"><rect width="415" height="440" rx="12" fill="#e4f3ff"/><path d="M0 135H207L242 105V0" fill="none" stroke="#699abb" stroke-width="2" stroke-dasharray="5 4"/>'+
   JP.map(([,path],i)=>'<path d="'+path+'" stroke="white" stroke-width="1.3" fill="'+(i===q.index?'#d73321':'#68b49b')+'"/>').join('')+
   '<circle cx="'+x+'" cy="'+y+'" r="11" stroke="#ad251d" stroke-width="3" fill="none"/><circle cx="'+x+'" cy="'+y+'" r="4" fill="#d73321"/></svg>'
 }
 if(q.art==='coins')return '<div class="money">'+q.values.map(v=>'<span class="yen y'+v+(v>=1000?' noteYen':'')+'">'+v+'<small>円</small></span>').join('')+'</div>'
 if(q.art==='count')return '<div class="objects">'+Array(q.n).fill(counter(q.pic)).join('')+'</div>'
 return mediaImage(q.art)
}
function paintedShape([hue,shape]){
 return '<svg class="shape" viewBox="0 0 100 100" role="img" aria-label="'+esc(hue+'の '+shape)+'"><path fill="'+colors[hue]+'" d="'+shapes[shape]+'"/></svg>'
}
function displayChoice(q,s){
 if(q.fields?.[0]==='じ')return esc(s).replace(/(\d+)ふん$/,(_,m)=>+m?m+minuteSuffix(+m):'ちょうど')
 if(q.poem)return esc(s).replaceAll('　','<br>')
 if(q.optionUnit==='ぷん'||q.optionUnit==='ふん')return esc(s)+' '+minuteSuffix(+s)
 if(q.optionUnit)return esc(s)+' '+esc(q.optionUnit)
 if(q.paint)return paintedShape(q.paint[s])
 if(q.kind==='image')return mediaImage(s)
 if(q.art==='map'){
  const reading=prefReadings[JP.findIndex(p=>p[0]===s)]
  return pref.grade<4?reading:pref.ruby?'<ruby>'+s+'<rt>'+reading+'</rt></ruby>':s
 }
 return esc(s)
}
function choiceSet(q,count){
 const others=shuffle([...new Set(q.pool)].filter(item=>item!==q.answer))
 return shuffle([q.answer,...others.slice(0,count-1)])
}
function start(row,random,review=null,test=exam,weak=false,previous=null,retry=false){
 if(!canDrill(lesson.id)||admin)return goBack()
 const bank=bankFor(lesson)
 const by=bank.by
 const selectedItems=review?[...new Set(review)].filter(id=>by.has(id)&&inProgram(lesson,by.get(id))):questionSet(row)
 const batch=!review&&lesson.id!=='kuku'&&settings.count&&settings.count<selectedItems.length?drawBatch(selectedItems,random):null
 let ids=batch?batch.ids:random?shuffle(selectedItems):selectedItems
 if(!batch&&!review&&lesson.id!=='kuku'&&settings.count)ids=ids.slice(0,settings.count)
 if(!ids.length)return goBack()
 const isKuku=lesson.id==='kuku'
 const limitMs=test?(isKuku?testLimit(ids.length):settings.total*1000):settings.limit*1000
 const isReview=previous?retry||!!previous.review:!!review
 const range=previous?.range??(isKuku?(row?row+'のだん':'ぜんぶ'):settings.range)
 const planned=range==='auto'&&little()?juniorStage(bank):stepFor(bank,range)
 const defaultCount=range==='auto'?settings.difficulty||planned?.choices:planned?.choices||settings.difficulty
 const choiceCount=previous?.level??(defaultCount||0)
 round={lesson:lesson.id,batch,by,ids,row,random,test,weak,range,review:isReview,index:0,miss:[],timedOut:[],typed:'',elapsed:0,phase:'answer',mode:test&&limitMs?'total':'none',limitMs,times:[],little:stage(learner).level<=0,kuku:isKuku,level:choiceCount,listen:previous?.listen??!!settings.listen}
 screen='practice'
 const keys=[...digits,0].map(n=>action('digit:'+n,n,'key'))
 if(test){
  keys.splice(9,0,action('erase','けす','key erase','ひとつ けす'))
  keys.push(action('next','つぎ'+icon('right'),'key next','つぎへ'))
 }
 const timer=limitMs?'<div class="timer timed"><span id="clock"></span><span id="remaining"></span></div>':'<div class="timer" id="clock">00:00.00</div>'
 stopVoice()
 if(!test)prepareSound()
 app.innerHTML='<section class="quiz'+(test?' exam':'')+(isKuku?'':' general')+(lesson.id==='ogura'?' poetry':'')+'"><div class="upper"><div class="row">'+action('pause',icon('back')+'もどる','')+action('speak',icon('speaker'),'replay','もういちど きく')+'<span id="progress"></span></div><div class="track"><div id="bar"></div></div>'+timer+'<small id="noVoice" hidden></small><div id="task" class="task" aria-live="polite"></div></div><div id="answers" class="'+(isKuku?'keys':'answers')+'">'+(isKuku?keys.join(''):'')+'</div></section>'
 scrollTo(0,0)
 round.began=performance.now()
 round.wall=Date.now()
 ticker=setInterval(tick,50)
 question()
}
function logTime(r,elapsed){
 r.times.push(Math.max(0,Math.round(elapsed-r.shown)))
}
function measured(r){
 return r.test?Math.max(performance.now()-r.began,Date.now()-r.wall):r.elapsed+performance.now()-r.since
}
// Keep the test clock running while the app is hidden or the quit dialog is open.
function expireTest(r,elapsed){
 if(!r.limitMs||elapsed<r.deadline)return false
 logTime(r,r.deadline)
 const unanswered=r.ids.slice(r.index)
 r.miss.push(...unanswered)
 r.timedOut.push(...unanswered)
 r.elapsed=r.deadline
 finish()
 return true
}
function tick(){
 const r=round
 if(!r||(paused&&!r.test)||r.phase!=='answer')return
 const elapsed=measured(r)
 if(r.test&&expireTest(r,elapsed))return
 if(r.limitMs){
  const left=Math.max(0,Math.ceil((r.deadline-elapsed)/1000))
  if(left!==r.remaining){
   r.remaining=left
   el('remaining').textContent=left?'あと '+(r.mode==='total'?time(left*1000,false):left+' びょう'):'じかんぎれ'
   el('remaining').classList.toggle('low',left<=3)
  }
  if(!left)return grade(false,r.deadline,true)
 }
 el('clock').textContent=time(elapsed)
}
function question(){
 const r=round
 stopVoice();stopSound()
 r.phase='answer';r.typed='';r.correcting=false
 r.id=r.ids[r.index];r.q=r.by.get(r.id)
 const q=r.q
 r.expected=q.answer
 el('noVoice').hidden=true
 el('progress').innerHTML=(r.test?'てすと　':'')+(r.review?t('ふくしゅう')+'　':'')+(r.index+1)+' / '+r.ids.length
 el('bar').style.width=(100*r.index/r.ids.length)+'%'
 el('task').className='task'
 if(r.kuku){
  el('task').innerHTML='<div class="eq">'+expr(r.id)+' = <span class="answer">'+Array.from(r.test?'_':r.expected,()=>'<span class="slot"></span>').join('')+'</span></div><div class="mark"></div>'
  if(r.test)updateEntry()
 }else renderPrompt(r)
 r.since=performance.now()
 r.shown=r.test?measured(r):r.elapsed
 if(!r.test||r.index===0)r.deadline=r.elapsed+r.limitMs
 r.remaining=null
 if(q.listen||q.sound||learner.voice.auto||r.listen)readQuestion()
 tick()
}
function renderPrompt(r){
 const q=r.q
 r.inputs=q.parts?.map(()=>'')||[];r.field=0;r.steps=[]
 const head=r.listen?'きいて こたえよう':q.title
 const art=diagram(q)
 const wording=q.poem&&head.includes('　')?head.split('　').map(x=>'<span class="line">'+esc(x)+'</span>').join(''):esc(head)
 el('task').innerHTML=(q.guide?'<small>'+q.guide+'</small>':'')+(art?'<div class="visual">'+art+'</div>':'')+
 '<div class="prompt '+(head.length>11?'phrase':'')+'">'+wording+'</div>'+(r.listen?'<small>きこえない？ '+action('reveal','しきを みる','link')+'</small>':'')+
 (['number','order'].includes(q.kind)?'<div id="entry" class="entry"></div>':'')
 const controls=el('answers')
 const submit=action('submit','つぎ →','key send')
 if(q.kind==='number'){
  const keys=digits.map(n=>action('number:'+n,n,'key'))
  if(q.format==='decimal')keys.splice(9,0,action('number:.','.','key'))
  keys.push(action('undo','けす','key undo'),action('number:0',0,'key'),submit)
  controls.className='keys numberPad'+(q.format==='decimal'?' decimals':'')
  controls.innerHTML=keys.join('')
  updateFields()
 }else if(q.kind==='order'){
  r.tiles=shuffle(q.tokens.slice())
  if(r.tiles.join('')===q.tokens.join(''))r.tiles.push(r.tiles.shift())
  controls.className='arrange'
  controls.innerHTML='<div class="tiles">'+r.tiles.map((x,i)=>action('tile:'+i,x,'key')).join('')+'</div><div class="row">'+action('undo','けす','secondary')+submit+'</div>'
  updateFields()
 }else{
  r.choices=q.grid||(q.kind==='recite'?q.pool:choiceSet(q,q.count||(q.optionUnit?4:r.level||(learningGrade()<0?2:4))))
  if(q.kind==='recite'){
   controls.className='answers'
   controls.innerHTML=action('reveal','こたえを みる','primary showVerse')
   return
  }
  controls.className='answers '+(q.grid?'spatial ':'')+(q.kind==='image'?'pictures ':'')+'choices'+r.choices.length
  controls.innerHTML=r.choices.map((x,i)=>action('pickAnswer:'+i,displayChoice(q,x),'key choiceKey',q.kind==='image'?String(i+1):'')).join('')
 }
}
function updateFields(){
 const r=round,q=r.q,entry=el('entry')
 if(q.kind==='order'){
  entry.textContent=r.steps.map(i=>r.tiles[i]).join(' ')||'…'
  app.querySelectorAll('.tiles button').forEach((b,i)=>b.disabled=r.steps.includes(i))
  app.querySelector('.send').disabled=r.steps.length!==r.tiles.length
 }else{
  entry.innerHTML=r.inputs.map((v,i)=>action('field:'+i,v||'?',i===r.field?'active':'')+(q.format==='fraction'&&i===0?' / ':q.fields?.[i]==='ふん'&&v?minuteSuffix(+v):q.fields?.[i]||'')).join('')+(q.unit||'')
  if(q.calc?.[0]==='÷'&&q.fields)entry.innerHTML=action('field:0',r.inputs[0]||'?',!r.field?'active':'')+' あまり '+action('field:1',r.inputs[1]||'?',r.field?'active':'')
  const next=r.inputs.findIndex(x=>!x||x.endsWith('.'))
  const send=app.querySelector('.send')
  send.disabled=!r.inputs[r.field]||r.inputs[r.field].endsWith('.')
  send.textContent=next>=0&&r.inputs.length>1?'→':'つぎ'
 }
}
function numericMatch(q,inputs){
 if(!q.parts.every((x,i)=>inputs[i]&&Number.isFinite(+inputs[i])))return false
 if(q.format==='fraction')return +inputs[1]>0&&BigInt(inputs[0])*BigInt(q.parts[1])===BigInt(inputs[1])*BigInt(q.parts[0])
 return q.parts.every((n,i)=>Number(n)===Number(inputs[i]))
}
function respond(cmd,a){
 const r=round
 if(!r||paused||r.phase!=='answer'||r.kuku)return
 const elapsed=measured(r)
 if(r.limitMs&&elapsed>=r.deadline)return tick()
 const q=r.q
 if(cmd==='reveal'&&q.kind==='recite'){
  el('task').innerHTML='<small>さいごまで いえた？</small><div class="prompt phrase">'+q.verse.split('　').map(x=>'<span class="line">'+esc(x)+'</span>').join('')+'</div>'
  el('answers').innerHTML=r.choices.map((x,i)=>action('pickAnswer:'+i,x,'key choiceKey')).join('')
  speak(q.answerSay)
  return
 }
 if(cmd==='reveal'){el('task').querySelector('.prompt').textContent=q.title;return}
 if(cmd==='field'){r.field=+a;return updateFields()}
 if(cmd==='number'){
  if(a==='.'&&(q.format!=='decimal'||r.inputs[r.field].includes('.')))return
  if(a==='.'&&!r.inputs[r.field])r.inputs[r.field]='0'
  if(r.inputs[r.field].length<9)r.inputs[r.field]+=a
  return updateFields()
 }
 if(cmd==='tile'){
  if(!r.steps.includes(+a))r.steps.push(+a)
  return updateFields()
 }
 if(cmd==='undo'){
  if(q.kind==='order')r.steps.pop()
  else r.inputs[r.field]=r.inputs[r.field].slice(0,-1)
  return updateFields()
 }
 let good
 if(cmd==='pickAnswer')good=r.choices[+a]===q.answer
 else if(q.kind==='order')good=q.tokens.every((x,i)=>x===r.tiles[r.steps[i]])
 else{
  const next=r.inputs.findIndex(v=>!v)
  if(next>=0){r.field=next;return updateFields()}
  good=numericMatch(q,r.inputs)
 }
 if(!r.test)return grade(good,elapsed)
 if(!good)r.miss.push(r.id)
 logTime(r,elapsed)
 if(++r.index===r.ids.length){r.elapsed=elapsed;finish()}else question()
}
function updateEntry(){
 const typed=round.typed
 el('task').querySelector('.slot').textContent=typed
 app.querySelector('.erase').disabled=app.querySelector('.next').disabled=!typed
}
function manual(action){
 const r=round
 if(!r||paused||!r.test||!r.typed)return
 const elapsed=measured(r)
 if(expireTest(r,elapsed))return
 if(action==='erase'){
  r.typed=r.typed.slice(0,-1)
  updateEntry()
  return
 }
 logTime(r,elapsed)
 if(Number(r.typed)!==Number(r.expected))r.miss.push(r.id)
 if(++r.index===r.ids.length){
  r.elapsed=elapsed
  finish()
 }else question()
}
function input(digit){
 const r=round
 if(!r||paused||r.phase!=='answer')return
 if(r.test){
  if(expireTest(r,measured(r)))return
  if(r.typed.length<2)r.typed+=digit
  updateEntry()
  return
 }
 const elapsed=measured(r)
 if(r.limitMs&&elapsed>=r.deadline)return tick()
 prepareSound()
 r.typed+=digit
 const good=r.expected.startsWith(r.typed)
 if(good&&r.typed.length<r.expected.length){
  el('task').querySelector('.slot').textContent=digit
  return
 }
 grade(good,elapsed)
}
function grade(good,elapsed,timedOut=false){
 const r=round,q=r.q
 if(!r.correcting)logTime(r,elapsed)
 r.elapsed=elapsed;r.phase='feedback'
 stopVoice()
 if(!r.little||good)playMark(good)
 if(!good&&!r.correcting)r.miss.push(r.id)
 if(timedOut&&!r.correcting)r.timedOut.push(r.id)
 el('clock').textContent=time(r.elapsed)
 el('task').className='task '+(good?'good':r.little?'gentle':'bad')
 if(r.kuku){
  el('task').querySelector('.answer').textContent=r.expected
  const mark=el('task').querySelector('.mark')
  if(good)mark.innerHTML='<svg viewBox="0 0 300 300" role="img" aria-label="まる"><circle cx="150" cy="150" r="131" stroke="#ef302c" stroke-width="28" fill="none"/><text x="150" y="164" text-anchor="middle" fill="#1d3541" font-family="Arial,sans-serif" font-size="40" font-weight="700">'+expr(r.id)+' = '+r.expected+'</text></svg>'
  else mark.textContent=r.little?'こたえだよ':'✕'
 }else{
  const correct=q.pool&&q.kind!=='recite'?r.choices.indexOf(q.answer):-1
  if(correct>=0)app.querySelectorAll('.choiceKey')[correct].classList.add('solution')
  const message=timedOut?'じかんぎれ':q.kind==='recite'?(good?'いえたね！':'また やろう') :good?'まる！':r.little?'こたえは…':'✕'
  el('task').innerHTML='<div class="feedbackMark">'+message+'</div><div class="correct">'+(q.fields?.[0]==='じ'?displayChoice(q,q.answer):esc(q.displayAnswer||q.answer))+(q.unit||'')+'</div>'+(q.explain?'<small>'+esc(q.explain)+'</small>':'')
 }
 const v=learner.voice
 const words=v.judge?(good?'せいかい！':r.little?'こたえは':'ざんねん。'):''
 const phrase=v.answer&&!good?spokenAnswer(q)+(q.explain?'。'+explainVoice(q):''):''
 if(phrase||words)speak(q.answerLang==='en'&&phrase?phrase:words+phrase,q.answerLang&&phrase?q.answerLang:'ja')
 el('bar').style.width=(100*(r.index+1)/r.ids.length)+'%'
 r.retryNext=!good&&!timedOut&&settings.retry&&!!q.pool&&q.kind!=='recite'
 const wait=(good?settings.circle:settings.cross)*100
 feedback(Math.max(wait,phrase?Math.min(6500,900+160*phrase.length/v.speed):words?1000:0))
}
function explainVoice(q){
 if(q.ratio)return q.explain.replace(/mm|cm|km|kg|mL|dL|L|m|g|t/g,x=>unitNames[x]).replace('=','は')
 return q.explain.replace('×','かける').replace('＋','たす').replace('=','は')
}
function feedback(ms){
 round.until=performance.now()+ms
 timeout=setTimeout(()=>{
  if(!round||paused)return
  if(round.retryNext){
   const r=round
   r.correcting=true;r.retryNext=false;r.phase='answer';r.since=performance.now()
   r.deadline=r.elapsed+r.limitMs
   el('task').className='task'
   renderPrompt(r)
   if(r.q.listen||r.q.sound||learner.voice.auto)readQuestion()
   return
  }
  if(++round.index===round.ids.length)finish()
  else question()
 },ms)
}
function pause(){
 if(!round||paused)return
 if(round.limitMs)tick()
 if(!round)return
 paused=true
 stopVoice()
 stopSound()
 clearTimeout(timeout)
 if(round.phase==='answer'&&!round.test)round.elapsed+=performance.now()-round.since
 else if(!round.test)round.left=Math.max(0,round.until-performance.now())
 app.querySelector('.quiz').setAttribute('inert','')
 app.insertAdjacentHTML('beforeend','<div class="modal" role="dialog" aria-modal="true"><div class="panel"><h2>'+(round.test?'じかんは すすんでいます':'ひとやすみ')+'</h2><div class="stack">'+action('resume','つづける','primary')+action('quit','やめて もどる')+'</div></div></div>')
}
function resume(){
 if(!paused||!round)return
 app.querySelector('.modal').remove();app.querySelector('.quiz').removeAttribute('inert')
 paused=false
 if(round.phase==="answer"&&(round.q.listen||round.listen||learner.voice.auto))readQuestion()
 if(round.test)return tick()
 if(round.phase==='answer')round.since=performance.now()
 else feedback(round.left)
}
function clean(){
 stopVoice()
 clearTimeout(timeout);clearInterval(ticker);paused=false;round=null
}
