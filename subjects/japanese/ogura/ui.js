'use strict'
;(()=>{
 const c=unitsById.get('ogura')
 const songs=()=>learner.log.subjects.ogura?.songs||{}
 const btn=(key,text,cls)=>action('waka:'+key,text,cls)
 const ranges=[['all','ぜんぶ'],...seq(10).map(i=>['b'+i,(10*i+1)+'〜'+(10*i+10)+'ばん']),...seq(6,1).map(i=>['k'+i,i+'じ きまり'])]
 function selected(){
  const key=settings.wakaRange||'all'
  return oguraPoems.filter(p=>key==='all'||key==='b'+Math.floor((p.n-1)/10)||key==='k'+p.key.length)
 }
 function summary(){
  const a=Object.values(songs())
  return '<p class="sub">れんしゅう '+a.length+' / 100　いえた '+a.filter(s=>s.recited).length+' / 100</p>'
 }
 c.onFinish=(report,r)=>{
  wakaUpdate(stats.songs??={},r,report.when)
  if(r.wakaBatch)settings.wakaCursor[r.wakaBatch.key]=r.wakaBatch.remaining
 }
 c.setup=()=>{
  const plan=wakaPlan(songs()),n=Object.values(songs()).filter(s=>s.retry).length
  const text=plan.ids.length?'あたらしい '+plan.fresh.length+'しゅ　ふくしゅう '+plan.due.length+'しゅ':'きょうの ぶんは おわり！'
  const mode=settings.wakaMode||'pair'
  shell('<div class="waka"><h1>'+label(c)+'</h1>'+summary()+
   (plan.ids.length?btn('today','きょうの べんきょう<small>'+text+'</small>','primary wakaToday'):'<p class="note">'+text+'</p>')+
   '<div class="row">'+btn('list','100しゅ いちらん')+(n?btn('weak','にがて '+n+'しゅ'):btn('how','おぼえかた'))+'</div>'+
   '<div class="panel waka"><h2>えらんで れんしゅう</h2>'+
   optionList('wakaRange',ranges,settings.wakaRange,'はんい')+optionList('wakaMode',Object.entries(oguraModes),mode,'れんしゅうの しかた')+
   '<div class="row">'+optionList('wakaCount',[[3,'3しゅ'],[5,'5しゅ'],[10,'10しゅ'],[0,'ぜんぶ']],settings.wakaCount??5,'うたの かず')+optionList('wakaRandom',[[0,'じゅんばん'],[1,'らんだむ']],settings.wakaRandom||0,'じゅんばん')+'</div>'+
   '<div class="row">'+btn('read','よむ・いみ')+btn('run','はじめる','primary')+'</div></div></div>')
 }
 c.selected=a=>{
  if(['wakaMode','wakaRange','wakaCount','wakaRandom'].includes(a.id))settings[a.id]=a.id==='wakaCount'||a.id==='wakaRandom'?+a.value:a.value
 }
 function view(data,push=true){
  if(push)remember()
  book={c,...data}
  show('classroom')
 }
 function card(rows,index=0,plan=null,push=true,old=false){
  view({rows,index,plan,old},push)
  if(plan||learner.voice.auto)listen('poem')
 }
 function listen(which){
  const p=book.rows[book.index]
  const text=which==='gloss'?p.kana+'。'+p.meaning:wakaRead(p.lines.join('　'))
  speak(text,'ja',()=>{if(el('wakaAudio'))el('wakaAudio').hidden=false})
 }
 function list(parent){
  const data=songs()
  return summary()+oguraPoems.map(p=>{
   const s=data[p.n],status=!s?'これから':s.retry?'もういちど':s.recited?'いえた':'れんしゅう'
   const text='<span>'+p.n+'　'+p.lines[0]+'</span><small>'+status+'</small>'
   return parent?'<div class="panel"><div class="row">'+text+'</div>'+(s?'<small>復習予定 '+s.due+' ・ 暗唱 '+(s.recited==null?'未確認':s.recited?'できた':'再挑戦')+'（自己申告）</small>':'')+'</div>':btn('p'+p.n,text,'secondary wakaRow')
  }).join('')
 }
 function scene(tags){
  const night=/月|夜|星/.test(tags),sea=/海|川|舟|波/.test(tags)
  return '<svg class="wakaArt" viewBox="0 0 300 44" aria-hidden="true"><rect width="300" height="44" fill="'+(night?'#31466a':'#d8edf0')+'"/><circle cx="216" cy="16" r="11" fill="'+(night?'#fff3c0':'#ffbc85')+'"/><path fill="#81aaa4" d="M0 30L70 6L182 40L260 18L300 29V44H0"/><path fill="#46787a" d="M0 19Q96 52 178 26T300 35V44H0"/>'+
  (sea?'<path fill="#72b7cc" d="M0 33H300V44H0"/><path stroke="#fff" d="M200 36h30m-25 4h17M20 39h60"/>':'')+
  (/花|春|紅|秋|雪/.test(tags)?'<path stroke="#654b3f" stroke-width="2" d="M0 30L43 11L82 7M32 16L64 20"/><g fill="'+(tags.includes('雪')?'white':/紅|秋/.test(tags)?'#db7546':'#ffaab9')+'">'+[18,32,44,53,62,73,82].map((x,i)=>'<circle cx="'+x+'" cy="'+[22,13,12,18,21,9,6][i]+'" r="5"/>').join('')+'</g>':'')+'</svg>'
 }
 c.reader=()=>{
  if(book.how)return shell('<div class="waka"><h1>おぼえかた</h1>'+[
   'きょうの べんきょうを おそう。1にちに あたらしい うたは 3しゅまで。',
   'まず きいて、まねして こえに だそう。はじめの 3つが かみのく。あとの 2つが しものく。',
   'どんな けしきかな？ いみを よんで、おもいうかべて みよう。',
   'くいずで つづきを えらぼう。ならべたら、こんどは みないで いえるかな？',
   'あんしょうは こたえを みて、じぶんで たしかめよう。まちがえた うたは また でるよ。'
  ].map((s,i)=>'<p class="panel">'+(i+1)+'　'+s+'</p>').join('')+action('back','もどる','primary')+'</div>')
  if(!book.rows)return shell('<div class="waka"><h1>100しゅ いちらん</h1>'+list(false)+'</div>')
  const {rows,index,plan,old}=book,p=rows[index],lines=old?p.old.split(' '):p.lines.slice()
  let left=p.key.length
  if(!old&&p.n!==44)for(let i=0;left>0;i++){
   const word=lines[i]
   lines[i]='<mark>'+word.slice(0,left)+'</mark>'+word.slice(left)
   left-=word.length
  }
  const next=index+1<rows.length
  const header='<div class="row"><b>'+p.n+'ばん　'+(index+1)+' / '+rows.length+'</b>'+btn('old',old?'よみかた':'むかしの かな','link')+'</div>'
  const body='<div class="wakaVerse">'+scene(p.scene)+'<div class="row"><small>かみのく</small><b>'+lines.slice(0,3).join('<br>')+'</b>'+btn('poem',icon('speaker')+'きく','replay')+'</div><div class="row"><small>しものく</small><b>'+lines.slice(3).join('<br>')+'</b><span></span></div></div>'
  shell('<div class="waka">'+header+body+'<small hidden id="wakaAudio">おとが でません。よみかたを みてね。</small>'+
   '<div class="row"><b>'+p.kana+(pref.grade>=6?'<small>（'+p.author+'）</small>':'')+'</b>'+btn('gloss','いみを きく','link')+'</div><p>'+p.meaning+'</p>'+
   '<p class="sub">きまりじ <b class="tint">'+p.key+'</b>　ここまで きけば わかるよ'+(p.n===44?'（かるたでは おおことの）':'')+'</p>'+
   '<div class="row">'+(index?btn('prev','まえへ'):'')+(next?btn('next','つぎへ','primary'):'')+(!next&&plan?btn('check','くいずへ','primary'):'')+(!plan?btn('one','この うたの くいず',next?'secondary':'primary'):'')+'</div></div>')
 }
 function run(ids,name,fromCard=false){
  if(!fromCard)remember()
  changeLesson(c.id)
  start(0,0,ids,false,false,{range:name,level:4})
 }
 c.handle=a=>{
  if(admin){
   if(a==='parent'&&screen==='manage')panelPage('百人一首 ・ '+esc(learner.name),'<div class="waka">'+list(true)+'</div>','manage')
   return
  }
  if(!allowed(c.id))return
  if(a==='how')return view({how:true})
  if(a==='list')return view({})
  if(/^p\d+$/.test(a))return card(oguraPoems,+a.slice(1)-1)
  if(a==='read')return card(selected())
  if(a==='today'){
   const plan=wakaPlan(songs())
   if(plan.fresh.length)return card(plan.fresh,0,plan)
   if(plan.ids.length)return run(plan.ids,'きょうの ふくしゅう')
   return show('lesson')
  }
  if(a==='weak'){
   const ids=Object.entries(songs()).filter(([,s])=>s.retry).map(([n,s])=>s.retry+n)
   return run(shuffle(ids),'にがてな うた')
  }
  if(a==='run'){
   const rows=selected(),mode=settings.wakaMode||'pair',count=settings.wakaCount??5
   const random=settings.wakaRandom
   const cursor=settings.wakaCursor??={},key=(settings.wakaRange||'all')+mode+random
   const remaining=count&&cursor[key]?.length?cursor[key].slice():random?shuffle(rows.map(p=>p.n)):rows.map(p=>p.n)
   const ids=remaining.splice(0,count||rows.length).map(n=>mode+n)
   run(ids,oguraModes[mode]+' ・ '+ranges.find(([k])=>k===(settings.wakaRange||'all'))[1]+(random?' ・ らんだむ':''))
   round.wakaBatch={key,remaining}
   return
  }
  if(screen!=='classroom'||book.c!==c||!book.rows)return
  const {rows,index,plan}=book
  if(a==='next'||a==='prev')return card(rows,index+(a==='next'?1:-1),plan,false,book.old)
  if(a==='poem'||a==='gloss')return listen(a)
  if(a==='old')return view({...book,old:!book.old},false)
  if(a==='check')return run(plan.ids,'きょうの べんきょう',true)
  if(a==='one')return run(['pair','four','gap','sort','recite'].map(m=>m+rows[index].n),rows[index].n+'ばん ・ あんしょうは じぶんで かくにん')
 }
})()
