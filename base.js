'use strict';
const app=document.querySelector('#app')
const paths={
 download:'M12 3V15M7 10L12 15L17 10M4 15V20H20V15',
 home:'M3 10L12 2L21 10V21H15V14H9V21H3Z',
 book:'M12 6Q8 3 2 5V20Q8 18 12 21Q16 18 22 20V5Q16 3 12 6V21',
 stats:'M4 20V12H7V20ZM11 20V4H14V20ZM18 20V8H21V20Z',
 settings:'M10 2H14L15 5L17 6L20 5L22 9L20 11V13L22 15L20 19L17 18L15 19L14 22H10L9 19L7 18L4 19L2 15L4 13V11L2 9L4 5L7 6L9 5Z M16 12A4 4 0 1 0 8 12A4 4 0 1 0 16 12',
 right:'M5 12H19M13 6L19 12L13 18',back:'M19 12H5M11 6L5 12L11 18',
 time:'M22 12A10 10 0 1 0 2 12A10 10 0 1 0 22 12 M12 6V12L16 14',
 ok:'M22 12A10 10 0 1 0 2 12A10 10 0 1 0 22 12 M8 12L11 15L17 9',
 order:'M9 5H21M9 12H21M9 19H21M3 5H4M3 12H4M3 19H4',
 random:'M3 5H6C11 5 13 19 18 19H22M19 16L22 19L19 22M3 19H6Q8 19 10 15M14 9Q16 5 18 5H22M19 2L22 5L19 8',
 grid:'M3 3H10V10H3ZM14 3H21V10H14ZM3 14H10V21H3ZM14 14H21V21H14Z',
 again:'M4 11A8 8 0 1 1 6 18 M4 4V11H11'
}
function icon(id,cls=''){return '<svg class="'+cls+'" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="'+paths[id]+'"/></svg>'}
const art='<svg class="art" aria-hidden="true" viewBox="0 0 220 160" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><g transform="rotate(-10 95 70)"><path d="M28 34Q37 26 45 33Q51 42 36 46Q54 45 48 57Q42 66 28 60 M67 40L85 58M85 40L67 58 M116 57H95L110 32V64 M132 44H149M132 55H149 M165 38L173 32V63 M186 37Q194 27 201 36Q206 44 186 62H204"/></g><g transform="rotate(9 145 110)" stroke="#ffe287"><path d="M103 132H209L103 78Z M119 115V103L144 115Z M132 132V126 M143 132V126 M154 132V124 M165 132V126 M176 132V126"/></g><circle cx="54" cy="109" r="26" stroke="#85dbc7"/><path d="M53 109H79M53 109L34 128" stroke="#85dbc7" stroke-dasharray="4 6"/></svg>'
const grades={
 'さんすう':[2,'算数'],'くく':[2,'九九'],'きろく':[4,'記録'],'がくしゅう':[3,'学習'],'もんだい':[3,'問題'],'じゅんばん':[4,'順番'],'だん':[6,'段'],'もん':[3,'問'],'せいかい':[5,'正解'],'せいかいりつ':[5,'正答率'],'ふくしゅう':[5,'復習'],'きょう':[2,'今日'],'ごうけい':[2,'合計'],'じかん':[2,'時間'],'まちがい':[6,'まちがい'],'かい':[2,'回'],'ねんせい':[1,'年生'],'がくねん':[1,'学年'],'こたえ':[2,'答え'],'えらぶ':[4,'選ぶ']
}
const key='manabi.v1.'
let persistent=true
function read(name,def){
 try{return JSON.parse(localStorage.getItem(key+name))??def}catch(e){persistent=false;return def}
}
function write(name,data){
 try{localStorage.setItem(key+name,JSON.stringify(data))}catch(e){persistent=false}
}
function t(k){
 let s=k,levels=grades[k]||[]
 for(let i=0;i<levels.length;i+=2)if(pref.grade>=levels[i])s=levels[i+1]
 return pref.ruby&&s!==k?'<ruby>'+s+'<rt>'+k+'</rt></ruby>':s
}
const digits=Array.from({length:9},(_,i)=>i+1)
const all=digits.flatMap(a=>digits.map(b=>10*a+b))
const modes=()=>[t('じゅんばん'),'らんだむ']
const parts=id=>[Math.floor(id/10),id%10]
const product=id=>Math.floor(id/10)*(id%10)
const expr=id=>parts(id).join(' × ')
function shuffle(items){
 for(let i=items.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[items[i],items[j]]=[items[j],items[i]]}
 return items
}
const pad=n=>String(n).padStart(2,'0')
function time(ms,full=true){
 const cs=Math.floor(ms/10)
 return pad(Math.floor(cs/6000))+':'+pad(Math.floor(cs/100)%60)+(full?'.'+pad(cs%100):'')
}
function percent(n,total){return total?Number((100*n/total).toFixed(1))+'%':'—'}
function sameDay(a,b){return new Date(a).toDateString()===new Date(b).toDateString()}
function action(id,html,cls='secondary',label=''){
 return '<button type="button" data-do="'+id+'" class="'+cls+'"'+(label?' aria-label="'+label+'"':'')+'>'+html+'</button>'
}
function board(id,title,subtitle=''){
 return action(id,'<span>'+(subtitle?'<span class="count">'+subtitle+'</span>':'')+title+'</span>'+icon('right','arrow')+art,'board')
}
function figures(items){
 return '<div class="panel stats">'+items.map(([ic,k,v])=>'<div>'+icon(ic,'tint')+'<small>'+k+'</small><b>'+v+'</b></div>').join('')+'</div>'
}
function menuOption(id,ic,title,desc,color=''){
 return action(id,'<span class="badge '+color+'">'+icon(ic)+'</span><span>'+title+'<small>'+desc+'</small></span>'+icon('right'),'option')
}
function heading(txt,content){return '<h1>'+txt+'</h1><div class="stack">'+content+'</div>'}
function tabs(id,labels,active,description){
 return '<div class="switch compact" role="group" aria-label="'+description+'">'+labels.map((label,i)=>
  '<button aria-pressed="'+(active===i)+'" data-do="'+id+':'+i+'">'+label+'</button>').join('')+'</div>'
}
function loadKukuClock(){
 const saved=read('math.kuku.clock',null)
 if(saved)return saved
 const old=read('examClock',{})
 const {limit=10,circle=6,cross=12,sound=true}=read('feedback',{})
 // Convert the old pace or fixed duration to the equivalent 81-question budget.
 const seconds=old.mode==='each'?81*old.each:old.fixed?.count?
  Math.round(81*old.fixed.seconds/old.fixed.count):81*(old.pace||5)
 return {limit,circle,cross,sound,total:Math.max(1,Math.min(5999,seconds)),timed:old.mode==='each'||old.mode==='total'}
}
let audio=null,sounding=[]
function stopSound(){
 for(const tone of sounding)tone.stop()
 sounding=[]
}
function prepareSound(){
 if(!canSound())return
 try{
  const Audio=window.AudioContext||window.webkitAudioContext
  if(!Audio)return
  if(!audio||audio.state==='closed')audio=new Audio()
  if(audio.state!=='running')audio.resume().catch(()=>{})
 }catch(e){audio=null}
}
function playMark(good){
 if(!canSound()||!audio)return
 try{
  stopSound()
  const now=audio.currentTime
  const notes=good?[[878,0,.17],[659,.145,.36]]:[[153,0,.148],[143,.19,.19]]
  for(const [pitch,offset,duration] of notes){
   const osc=audio.createOscillator(),gain=audio.createGain()
   const start=now+offset,end=start+duration
   osc.type=good?'sine':'square'
   osc.frequency.setValueAtTime(pitch,start)
   if(!good)osc.frequency.linearRampToValueAtTime(pitch*.89,end)
   const peak=(good?.16:.055)*learner.voice.volume/100
   gain.gain.setValueAtTime(0,start)
   gain.gain.linearRampToValueAtTime(peak,start+.008)
   gain.gain.setValueAtTime(peak,good?start+.055:end-.025)
   gain.gain.exponentialRampToValueAtTime(.0001,end)
   osc.connect(gain);gain.connect(audio.destination)
   osc.start(start);osc.stop(end+.01)
   sounding.push(osc)
  }
 }catch(e){/* Keep grading available on devices without audio. */}
}
function durationText(id,n){
 if(id==='limit')return n?n+' びょう':'なし'
 return (n/10).toFixed(1)+' びょう'
}
function durationControl(id,title){
 const min=id==='limit'?0:1
 const label=durationText(id,settings[id])
 const mark=id==='circle'?'<circle cx="12" cy="12" r="9"/>':'<path d="M5 5L19 19M5 19L19 5"/>'
 const symbol=id==='limit'?'':'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.3" stroke-linecap="round">'+mark+'</svg>'
 return `<div class="duration">
  <div class="row"><label for="${id}"><b>${symbol}${title}</b></label>
   <output id="${id}Time" for="${id}">${label}</output></div>
  <input id="${id}" type="range" min="${min}" max="30" step="1" value="${settings[id]}" aria-valuetext="${label}">
  <div class="row"><small>${durationText(id,min)}</small><small>${durationText(id,30)}</small></div>
 </div>`
}
function soundLabel(){return kukuClock.sound?'おん':'おふ'}
function readingChoice(id,label,on){
 return '<button class="choice" data-do="'+id+'" aria-pressed="'+on+'">'+(on?icon('ok'):'')+label+'</button>'
}
function formatName(test){return test?'てすと':'れんしゅう'}
const el=id=>document.getElementById(id)

function testLimit(count){
 return kukuClock.timed?Math.round(kukuClock.total*1000*count/81):0
}
function paceText(){
 if(!kukuClock.timed)return 'せいげんなし'
 return '1もん '+(kukuClock.total%81?'やく ':'')+Number((kukuClock.total/81).toFixed(2))+'びょう'
}
function budgetText(ms){
 if(ms%1000===0)return time(ms,false)
 return time(Math.round(ms/10)*10)
}
function selectTime(id,label,max){
 const options=Array.from({length:max+1},(_,n)=>'<option value="'+n+'">'+n+'</option>')
 return '<label><select id="'+id+'" aria-label="'+label+'">'+options.join('')+'</select> '+label+'</label>'
}
function reasonGroups(r){
 if(!r.test&&!r.timedOut)return {unknown:r.miss}
 const expired=r.timedOut||[]
 return {mistake:r.miss.filter(id=>!expired.includes(id)),expired}
}
const reasonLabels={mistake:'まちがい',expired:'じかんぎれ',unknown:'うちわけなし'}
function reasonBadges(groups,unit='もん'){
 const tags=Object.entries(groups).map(([key,value])=>{
  const count=Array.isArray(value)?value.length:value
  return count?'<span class="'+key+'">'+reasonLabels[key]+' '+count+t(unit)+'</span>':''
 }).join('')
 return tags?'<span class="reasons">'+tags+'</span>':''
}
function hanamaru(){
 const petals=Array.from({length:12},(_,i)=>'<path transform="rotate('+i*30+' 100 100)" d="M81.36 30.45 C81 1 119 1 118.64 30.45"/>').join('')
 return '<div class="perfect"><svg viewBox="0 0 200 200" role="img" aria-label="はなまる" fill="none" stroke="#ee3734" stroke-width="8" stroke-linecap="round">'+petals+
 '<path d="M111 94 C110 80 86 84 86 101 C86 128 128 128 130 99 C133 59 72 52 59 91 C42 152 137 178 155 111 C175 30 55 9 35 83 C13 168 139 211 180 116"/></svg><h1>おめでとう！！🎊</h1></div>'
}
function celebrate(){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
 app.querySelector('.perfect').classList.add('stamp')
 const colors=['#f64358','#ffb51b','#0aaf89','#4586eb','#af65dd']
 const layer=document.createElement('div')
 layer.className='confetti'
 layer.setAttribute('aria-hidden','true')
 for(let i=0;i<40;i++){
  const piece=document.createElement('i')
  piece.style.cssText='left:'+(i*2.5+Math.random()*2)+'%;background:'+colors[i%colors.length]+';--duration:'+(2.5+Math.random()*1.4)+'s;--delay:'+Math.random()*1.1+'s;--sway:'+(i%2?1:-1)*(12+Math.random()*26)+'px'
  layer.append(piece)
 }
 app.append(layer)
 setTimeout(()=>layer.remove(),5100)
}
function dateText(ms){
 const d=new Date(ms)
 return (d.getMonth()+1)+'/'+d.getDate()+' '+pad(d.getHours())+':'+pad(d.getMinutes())
}
