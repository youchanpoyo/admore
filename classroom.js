'use strict'
// Reading a lesson is independent of starting, scoring, or timing a drill.
const diagrams=new Map()
function defineFigures(id,views){diagrams.set(id,views)}
const bookPages=new Map()
let book
const learningGrade=()=>stage(learner).level
function canDrill(id){
 return allowed(id)&&learningGrade()>=(unitsById.get(id).drillMin||-1)
}
function inProgram(unit,q){
 return !q.retired&&(!q.grade||Math.max(learningGrade(),unit.min)>=q.grade)&&!unit.idRules?.some(rule=>String(q.id).includes(rule.contains)&&Math.max(learningGrade(),unit.min)<rule.minGrade)
}
async function loadBook(c){
 const [pages]=await Promise.all([loadJSON(c.guide),c.figures&&loadScript(c.figures),...(c.lessonScripts||[]).map(loadScript)])
 if(!c.figures)defineCards(c.id,pages)
 if(!diagrams.has(c.id))throw Error(c.id)
 bookPages.set(c.id,pages)
}
function openBook(c){
 if(c.reader)return c.handle("list")
 // The full catalog can open a later unit. Start with its introductory year.
 const level=Math.max(c.min,learningGrade())
 const pages=bookPages.get(c.id).filter(p=>p.grade<=level)
 const saved=learner.log.bookmarks?.[c.id]
 const previous=pages.findIndex(p=>p.id===saved)
 const index=previous>=0?previous:Math.max(0,pages.findIndex(p=>p.grade===learningGrade()))
 remember()
 book={c,pages,index}
 setPage(index)
}
function setPage(index,fromEnd=false){
 stopVoice()
 const page=book.pages[index]
 if(!page)return
 book={...book,index,n:fromEnd?page.max:page.start}
 const bookmarks=learner.log.bookmarks??={}
 if(bookmarks[book.c.id]!==page.id){bookmarks[book.c.id]=page.id;save()}
 show('classroom')
}
function figure(body){
 return '<svg class="figure" viewBox="0 0 340 164" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">'+body+'</svg>'
}
function caption(x,y,text,fill='#1d3541',size=15){
 return '<text x="'+x+'" y="'+y+'" fill="'+fill+'" text-anchor="middle" font-size="'+size+'" font-weight="700">'+esc(text)+'</text>'
}
function preschoolBook(){
 return little()&&book.c.min<=0&&canDrill(book.c.id)
}
function classPage(){
 if(book.c.reader)return book.c.reader()
 const {c,pages,index}=book,p=pages[index]
 const practice=canDrill(c.id)?c.id:c.related
 const guided=preschoolBook()
 const link=guided?action('drill:'+c.id,icon('settings'),'replay','くいずの せってい'):
  practice&&canDrill(practice)?action('drill:'+practice,(practice===c.id?'ドリル':'とけい')+icon('right'),'link'):''
 const select=optionList('chapter',pages.map((x,i)=>[i,(i+1)+'　'+x.title]),index,'じゅぎょうを えらぶ')
 shell('<section class="reader"><div class="row"><h1>'+label(c)+'</h1>'+link+action('narrate',icon('speaker'),'replay','せつめいを きく')+'</div>'+
 '<div class="chapter">'+select+'<small>'+ (index+1)+' / '+pages.length+'</small></div>'+
 '<div class="lessonCard"><p>'+esc(p.intro)+'</p><div id="illustration"></div><output id="finding" aria-live="polite"></output>'+
 (guided?'':'<div class="adjust">'+action('explore:-1',esc(p.less),'secondary')+action('explore:1',esc(p.more),'secondary')+'</div>')+'</div>'+
 '<p class="takeaway">'+esc(p.note)+'</p><div class="turn">'+(guided?'':action('turn:-1','まえへ','secondary')+
 action('turn:1',index+1===pages.length?'おわる':'つぎへ '+icon('right'),index+1===pages.length&&practice?'secondary':'primary'))+'</div>'+
 (!guided&&practice&&canDrill(practice)&&index+1===pages.length?action('drill:'+practice,(practice===c.id?'ドリルへ':'とけいの れんしゅうへ')+icon('right'),'primary'):'')+
 '<small id="voiceHint"></small></section>')
 if(!guided)app.querySelector('[data-do="turn:-1"]').disabled=!index
 updateFigure()
 if(learner.voice.auto)readBook()
}
// Each frame contains a picture key or text, a finding, and optional narration.
function defineCards(id,pages){
 defineFigures(id,Object.fromEntries(pages.map(p=>[p.id,n=>{
  const [art,finding]=p.frames[n]
  return [{cards:Array.isArray(art)?art:[art],painted:p.painted},finding]
 }])))
}
function renderCards(cards,painted){
 if(painted)return '<div class="demoCards"><div class="demoCell">'+paintedShape(cards)+'</div></div>'
 return '<div class="demoCards" data-size="'+cards.length+'">'+cards.map(item=>{
  const visual=MEDIA[item]||colors[item]||shapes[item]
  return '<div class="demoCell">'+(visual?mediaImage(item):'<span class="'+(String(item).length>7?'long':'')+'">'+esc(item)+'</span>')+'</div>'
 }).join('')+'</div>'
}
function updateFigure(){
 const {c,pages,index,n}=book,p=pages[index]
 const [body,finding]=diagrams.get(c.id)[p.id](n)
 el('illustration').innerHTML=body.cards?renderCards(body.cards,body.painted):figure(body)
 el('finding').textContent=finding
 if(preschoolBook()){
  const end=n===p.max&&index===pages.length-1
  const turn=app.querySelector('.turn')
  turn.innerHTML=action('explore:-1','まえへ','secondary')+
   action(end?'beginQuiz:'+c.id:'explore:1',(end?'くいずへ':'つぎへ')+icon('right'),'primary')
  turn.firstElementChild.disabled=!index&&n===p.min
  return
 }
 app.querySelector('[data-do="explore:-1"]').disabled=n<=p.min
 app.querySelector('[data-do="explore:1"]').disabled=n>=p.max
}
function readBook(){
 const page=book.pages[book.index]
 const frame=page.frames?.[book.n]
 if(frame?.[3]==='en')return speak(frame[2],'en',()=>{if(el('voiceHint'))el('voiceHint').textContent='おとが でません。'})
 const spoken=frame?(frame[2]||frame[1]):el('finding').textContent
 const text=(page.voice||page.intro+' '+page.note+'。').concat(spoken).replace(/(^|[^a-zA-Z])(mm|cm|km|dL|mL|L|m)(?![a-zA-Z])([²³]?)/g,(_,before,unit,power)=>before+(power==='²'?'へいほう':power==='³'?'りっぽう':'')+unitNames[unit])
 speak(text,'ja',()=>{if(el('voiceHint'))el('voiceHint').textContent='おとが でません。'})
}
function bookAction(name,a){
 if(name==='narrate')return readBook()
 const p=book.pages[book.index]
 if(name==='explore'){
  stopVoice()
  if(preschoolBook()){
   if(a==='1'&&book.n===p.max)return setPage(book.index+1)
   if(a==='-1'&&book.n===p.min)return setPage(book.index-1,true)
  }
  book.n=Math.max(p.min,Math.min(p.max,book.n+Number(a)))
  updateFigure()
  if(learner.voice.auto&&preschoolBook()&&!p.frames)readBook()
  if(learner.voice.auto&&p.frames){
   const f=p.frames[book.n]
   speak(f[2]||f[1],f[3]||'ja')
  }
  return
 }
 const index=book.index+Number(a)
 if(index===book.pages.length){
  learner.log.bookmarks[book.c.id]=book.pages[0].id
  save()
  return goBack()
 }
 setPage(index)
}
function bookAvailable(c){return !!c.guide&&allowed(c.id)}

// Ten counters per row. Crossed counters stay visible so subtraction is traceable.
function tenFrame(blue,total,other='white',removed=0){
 return seq(total).map(i=>{
  const x=24+i%10*32,y=total>10?50+64*Math.floor(i/10):82
  return `<circle cx="${x}" cy="${y}" r="13" fill="${i<blue?'#286db3':other}" stroke="#244567" stroke-width="2"/>`+
   (i>=blue-removed&&i<blue?`<path d="M${x-14} ${y+16}l28-32" stroke="#d03a26" stroke-width="4"/>`:'')
 }).join('')
}
function clockExample(h,m){
 const value=h+'じ '+(m===0?'ちょうど':m+([0,1,3,4,6,8].includes(m%10)?'ぷん':'ふん'))
 const clock=diagram({art:'clock',h,m}).replace('<svg ','<svg x="91" y="3" width="158" height="158" ')
 return [clock,value]
}
