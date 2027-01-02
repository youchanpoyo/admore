'use strict'
let lesson,settings,bankCache,screen='picker',selected=0,order=0,exam=false,limit=12,subject='',whenFilter='',historyId='all'
const trail=[]
const lessonOf=id=>unitsById.get(id)
const allowed=id=>learner&&!learner.hidden.includes(id)
const little=()=>stage(learner).level<=0
const visibleLessons=()=>catalog.filter(c=>allowed(c.id)&&stage(learner).level>=c.min&&stage(learner).level<=c.max)
// Keep the full catalog independent of the last subject visited.
const modeKey=()=>screen==='all'?'all':subject
const quizSelected=()=>learner.prefs.quizMode?.[modeKey()]??true
const practiceLabel=()=>little()?'くいず':'ドリル'
const field=c=>little()?c.child||c.subject:c.subject
Object.assign(paths,{speaker:'M3 9H7L12 5V19L7 15H3Z M16 9Q19 12 16 15 M19 5Q26 12 19 19'})
Object.assign(grades,{
 'ひゃくにんいっしゅ':[2,'百人一首'],
 'こくご':[2,'国語'],'りか':[2,'理科'],'しゃかい':[2,'社会'],'せいかつ':[2,'生活'],'えいご':[4,'英語'],
 'たしざん':[2,'たし算'],'ひきざん':[2,'引き算'],'あなうめ けいさん':[2,'あなうめ計算'],'わりざん':[2,'わり算',6,'割り算'],
 'あまりのある わりざん':[2,'あまりのあるわり算',6,'あまりのある割り算'],'とけいの よみかた':[2,'時計の読み方'],
 'じこくと じかん':[2,'じこくと時間',6,'時刻と時間'],'おかねの けいさん':[2,'お金の計算'],
 'ながさの たんい':[2,'長さのたんい',4,'長さの単位'],'おもさの たんい':[3,'重さのたんい',4,'重さの単位'],'かさの たんい':[4,'かさの単位'],
 'ひらがな':[],'かたかな':[1,'カタカナ'],'かんじの よみ':[3,'漢字の読み'],'かんじを えらぶ':[3,'漢字をえらぶ',4,'漢字を選ぶ'],
 'はんたいことば':[3,'反対ことば'],'ろーまじ':[2,'ローマ字'],'ちずきごう':[3,'地図記号'],'とどうふけん':[4,'都道府県'],
 'こんちゅう・しょくぶつ':[3,'こん虫・植物'],'すうじ':[2,'数字'],'あるふぁべっと・えいたんご':[4,'アルファベット・英単語']
})
function bankFor(c){
 if(bankCache?.id!==c.id||bankCache.grade!==learningGrade()){
  const full=c.build(),items=full.filter(q=>inProgram(c,q))
  bankCache={id:c.id,grade:learningGrade(),items,steps:pathFor(c,items,learningGrade()),groups:[...new Set(items.map(q=>q.group))],by:new Map(full.concat(c.archive||[]).map(q=>[q.id,q]))}
 }
 return bankCache
}
function changeLesson(id){
 lesson=lessonOf(id)
 const p=learner,set=p.settings
 kukuClock=set.kuku||(set.kuku={limit:little()?0:10,circle:6,cross:12,sound:true,total:405,timed:false})
 if(!set[id])set[id]={test:false,random:1,limit:0,total:0,count:10,difficulty:0,circle:7,cross:18}
 settings=set[id]
 stats=p.log.subjects[id]||(p.log.subjects[id]=blankRecord())
 if(id!=='kuku'){
  const bank=bankFor(lesson),auto=little()&&lesson.min<=0
  if(auto)preschoolSettings(lesson,settings,bank.groups)
  // Old default ranges mixed all levels. Start once on the introductory step.
  // Custom ranges, timers and question counts remain available.
  const initial=auto?'auto':bank.steps[0]?.key||bank.groups[0]
  const valid=settings.range==='*'||(auto&&settings.range==='auto')||stepFor(bank,settings.range)||bank.groups.includes(settings.range)
  if(!settings.staged||!valid){
   if(settings.range&&!settings.staged)settings.previousRange=settings.range
   settings.range=initial
   settings.staged=true
  }
 }
 order=settings.random||0;exam=!!settings.test
}
function questionSet(row=0){
 if(lesson.id==='kuku')return all.filter(id=>!row||Math.floor(id/10)===row)
 const bank=bankFor(lesson),stage=stepFor(bank,settings.range)
 if(stage)return stage.items.map(q=>q.id)
 if(settings.range==='auto'&&little())return juniorStage(bank).items.map(q=>q.id)
 return bankFor(lesson).items.filter(q=>settings.range==='auto'||settings.range==='*'||q.group===settings.range).map(q=>q.id)
}
function label(c){return c.id==='kuku'?'9 × 9（'+t('くく')+'）':t(c.name)}
function shell(content){
 if(!learner)return panelPage('まなびちょう',content)
 if(admin)return panelPage(screen==='reading'?'文字表示':esc(learner.name)+'の記録',content,screen==='result'?'back':'manage')
 const back=screen!=='home'
 const compact=['kuku','clockSetup','subject','all','result','weak','lesson'].includes(screen)
 const localSettings=['kuku','lesson','weak'].includes(screen)
 const gear=action(localSettings?'clockSetup':'prefs',icon('settings'),'',localSettings?'きょうざいの せってい':'せってい')
 const first=back?action('back',icon('back')+'もどる','backLink')+action('home',icon('home')+'<span>ほーむ</span>','homeLink','ほーむ'):action('picker',face(learner)+'<b>'+esc(learner.name)+'</b>','userLink','つかう ひとを かえる')
 app.innerHTML='<header><nav>'+first+action('history',icon('stats')+t('きろく'),'')+gear+'</nav></header><main class="'+(compact?'compactPage':'')+'" data-page="'+screen+'">'+content+'</main>'
 scrollTo(0,0)
}
function preferences(){
 const list=['auto',0,...digits.slice(0,6)].map(i=>readingChoice('grade:'+i,i==='auto'?'がくねんに あわせる':i?i+'ねんせい':'ひらがな',learner.prefs.grade===i)).join('')
 const ruby=[false,true].map(v=>readingChoice('ruby:'+Number(v),v?'あり':'なし',pref.ruby===v)).join('')
 shell(heading('もじの よみかた','<div class="reading">'+list+'</div><h2>ふりがな</h2><div class="reading ruby">'+ruby+'</div><div class="panel readingSample"><span>'+t('さんすう')+'の '+t('もんだい')+'</span></div>'+action(admin?'manage':'back','おわる','primary')+(admin?'':action('parent','保護者メニュー')+action('sources','教材・素材の出典'))))
}
const subjectPics={...Object.fromEntries(RELEASE.subjects.map(s=>[s.subject,s.picture])),字:'えんぴつ',量:'ほし',命:'いぬ',物:'くるま',色:'にじ'}
const lessonPics={hira:'えんぴつ',kata:'ほん',animals:'いぬ',produce:'りんご',rides:'くるま',daily:'はぶらし',colors:'にじ',shapes:'ほし',count:'ひよこ',digits:'たいこ',english:'ねこ'}
function home(){
 const available=visibleLessons()
 const categories=[...(little()?'字量命物色英':subjectKeys)].filter(k=>available.some(c=>field(c)===k))
 const tiles=categories.map(k=>action('subject:'+k,(k==='数'?'<span class="arith">＋−<br>× ÷</span>':mediaImage(subjectPics[k]))+'<b class="'+(subjects[k].length>=6?'long':'')+'">'+t(subjects[k]).replace('・','・<wbr>')+'</b>','panel subject')).join('')
 const today=learner.log.days[dayKey()]
 const summary=today?figures([['book',t('もんだい'),today.n],['ok',t('せいかいりつ'),percent(today.ok,today.n)],['time',t('じかん'),time(today.ms,false)]]):'<p class="sub">きょうは これからです</p>'
 shell('<div class="row"><h1>なにを まなぶ？</h1>'+action('guide',icon('speaker'),'replay','あんない')+'</div><div class="subjectGrid">'+tiles+'</div>'+action('all','すべての べんきょう'+icon('right'))+
 '<section class="block"><div class="row"><h2>'+t('きょう')+'の '+t('きろく')+'</h2>'+action('history','くわしく'+icon('right'),'link')+'</div>'+summary+'</section>'+
 '<div class="foot">'+action('picker','つかう ひとを かえる','link')+action('parent','保護者','link')+'</div>'+addHome())
}
function courseLink(c,every){
 const picture=c.picture||lessonPics[c.id]
 const subtitle=every?(c.min<1?'ようじから':c.min+'ねんせいから'):''
 const name='<span>'+label(c)+(subtitle?'<small>'+subtitle+'</small>':'')+'</span>'
 return action('course:'+c.id,(picture?mediaImage(picture):'')+name+icon('right'),'panel course')
}
function listLessons(every=false){
 const practice=quizSelected()
 const available=every?catalog.filter(c=>allowed(c.id)):visibleLessons().filter(c=>field(c)===subject)
 const list=available.filter(c=>practice?canDrill(c.id):bookAvailable(c))
 const groups=every?subjectKeys:[subject]
 const preschool=!every&&little()
 const mode='<div class="courseMode">'+tabs('quizMode',['せつめい',practiceLabel()],Number(practice),'べんきょうの しかた')+'</div>'
 const level=learningGrade()
 const rank=c=>c.id==='kuku'?-1:preschool&&c.puzzle?2:Math.abs(c.min-level)
 const body=groups.map(g=>{
  const items=list.filter(c=>!every||g===c.subject).sort((a,b)=>rank(a)-rank(b))
  return items.length?(every?'<h2>'+t(subjects[g])+'</h2>':'')+'<div class="courseList">'+items.map(c=>courseLink(c,every)).join('')+'</div>':''
 }).join('')
 const empty=available.length?(practice?practiceLabel():'せつめい')+'は ありません':'ほごしゃに きいてね'
 shell(heading(every?'すべての べんきょう':t(subjects[subject]),mode+(body||'<p>'+empty+'</p>')))
 app.querySelector('.courseMode').style.top=app.querySelector('header').offsetHeight+'px'
}
function selector(hint=true){
 return tabs('format',[formatName(false),formatName(true)],Number(exam),'こたえかた')+(hint?'<p class="how">'+(exam?'さいごに まるつけ':'すぐに まるつけ')+'</p>':'')
}
function modeLabel(){return lesson.id==='kuku'?t('くく'):label(lesson)}
function rangeName(range){
 return range==='auto'?'おまかせ':range==='*'?'ぜんぶ':esc(String(range).replace(/^@/,''))
}
function lessonSetup(){
 if(lesson.setup)return lesson.setup()
 const bank=bankFor(lesson),n=questionSet().length
 const teach=bookAvailable(lesson)?action('teach:'+lesson.id,'えで まなぶ','link'):''
 const counts=[5,10,20,30,50,100].filter(k=>k<n).map(k=>[k,k+'もん'])
 const range=chooseScope(bank)
 const size=optionList('count',[...counts,[0,'ぜんぶ '+n+'もん']],settings.count>=n?0:settings.count,'もんだいすう')
 const first=bank.by.get(questionSet()[0])
 const choice=!first.grid&&!first.optionUnit&&first.pool&&new Set(first.pool).size>=4&&!stepFor(bank,settings.range)?.choices
 const difficulty=choice?'<label>えらぶ かず'+optionList('difficulty',[[0,'おまかせ'],[2,'2つ'],[3,'3つ'],[4,'4つ']],settings.difficulty,'えらぶかず')+'</label>':''
 const hearing=lesson.listen?'<label class="checkRow"><input type="checkbox" id="listen" '+(settings.listen?'checked':'')+'>きいて とく</label>':''
 const hint=exam?settings.total?time(settings.total*1000,false):'せいげんなし':settings.limit?'1もん '+settings.limit+'びょう':'せいげんなし'
 shell('<div class="kukuTitle"><h1>'+label(lesson)+'</h1><small>'+hint+'</small></div><div class="stack kukuMenu">'+selector(false)+tabs('order',modes(),order,'じゅんばん')+
  '<div class="panel settingsForm">'+range+'<div class="fields"><label>もんだいすう'+size+'</label>'+difficulty+'</div>'+hearing+'</div>'+
  action('run','はじめる　'+Math.min(settings.count||n,n)+'もん','primary')+teach+weakLink(weakIds().length)+'</div>')
}
function saveClock(){save()}
function choose(){
 const next=kukuSuggestion()
 const rows=digits.map(i=>action('row:'+i,i+'<small>の'+t('だん')+'</small>'+(next===i?'<small class="recommended">おすすめ</small>':''),'cell')).join('')
 const orders=tabs('order',modes(),order,'もんだいの じゅんばん')
 const full=action('row:0','ぜんぶ　81'+t('もん'),'primary')
 const hint=exam?paceText():kukuClock.limit?'1もん '+kukuClock.limit+'びょう':'せいげんなし'
 shell('<div class="kukuTitle"><h1>9 × 9（'+t('くく')+'）</h1><small>'+hint+'</small></div><div class="stack kukuMenu">'+selector(false)+orders+full+'<div class="grid">'+rows+'</div>'+weakLink(weakIds().length)+action('teach:kuku','えで まなぶ','link')+'</div>')
}
function showClockSetup(){
 if(lesson.id!=='kuku')return otherClock()
 const practice='<section class="panel"><h2>れんしゅう</h2>'+durationControl('limit','1'+t('もん')+' あたり')+'</section>'
 const test='<section class="panel"><h2>てすと　81'+t('もん')+'の '+t('じかん')+'</h2>'+
  tabs('timed',['せいげんなし','せいげんあり'],Number(kukuClock.timed),'てすとの じかんせいげん')+
  '<div class="sum">'+selectTime('minutes','ふん',99)+selectTime('seconds','びょう',59)+'</div>'+
  '<output for="minutes seconds" class="clockPreview" id="limitPreview"></output></section>'
 const marks='<section class="panel marks"><h2>まるばつを だす '+t('じかん')+'</h2><p class="sub">れんしゅう のときだけ</p>'+durationControl('circle','まる')+durationControl('cross','ばつ')+
  '<div class="row sound"><b>まるばつの おと</b><button data-do="sound" role="switch" aria-label="まるばつの おと" aria-checked="'+kukuClock.sound+'">'+soundLabel()+'</button></div></section>'
 shell('<div class="clockSetup"><h1>'+t('くく')+'の せってい</h1>'+practice+test+marks+action('back','おわる','primary')+'</div>')
 refreshClockSetup()
}
function refreshClockSetup(){
 const {total,timed}=kukuClock
 el('minutes').value=Math.floor(total/60)
 el('seconds').value=total%60
 el('minutes').disabled=el('seconds').disabled=!timed
 app.querySelector('.sum').classList.toggle('disabled',!timed)
 const count=trail[trail.length-1]?.screen==='weak'?weakIds().length:9
 const sample=count&&count!==9?'<small>にがて '+count+'もん　'+budgetText(testLimit(count))+'</small>':''
 el('limitPreview').innerHTML=timed?'<span>めやす　'+paceText()+'</span><small>9もんで '+budgetText(testLimit(9))+'</small>'+sample:'じかんぎれは ありません'
}
app.addEventListener('change',event=>{
 if(screen!=='clockSetup'||!['minutes','seconds'].includes(event.target.id))return
 const total=60*Number(el('minutes').value)+Number(el('seconds').value)
 if(lesson.id!=='kuku'){settings.total=total;save();return}
 kukuClock.total=Math.max(1,total)
 saveClock()
 refreshClockSetup()
})
function otherClock(){
 const canRetry=bankFor(lesson).items.some(q=>q.pool)
 const retry=canRetry?'<label class="checkRow"><input type="checkbox" id="retryChoice" '+(settings.retry?'checked':'')+'>まちがえたら えらびなおす</label><small>はじめの こたえを きろくします</small>':''
 shell('<div class="clockSetup"><h1>'+label(lesson)+'の せってい</h1><section class="panel"><h2>れんしゅう</h2>'+durationControl('limit','1もん あたり')+retry+'</section><section class="panel"><h2>てすと ・ ぜんぶの じかん</h2><div class="sum">'+selectTime('minutes','ふん',99)+selectTime('seconds','びょう',59)+'</div><p class="sub">0ふん 0びょうで せいげんなし</p></section><section class="panel marks"><h2>まるばつの じかん</h2>'+durationControl('circle','まる')+durationControl('cross','ばつ')+'</section>'+action('back','おわる','primary')+'</div>')
 el('minutes').value=Math.floor(settings.total/60)
 el('seconds').value=settings.total%60
}
app.addEventListener('input',e=>{
 const field=e.target
 if(field.type!=='range')return
 const id=field.id,n=field.valueAsNumber
 if(screen==='voice'&&admin){
  learner.voice[id]=n;el(id+'Text').textContent=n
 }else if(screen==='clockSetup'){
  settings[id]=n
  el(id+'Time').value=durationText(id,n)
  field.setAttribute('aria-valuetext',durationText(id,n))
 }
})
app.addEventListener('change',e=>{
 const a=e.target
 if(a.type==='range'&&(screen==='clockSetup'||screen==='voice'))save()
 if(a.id==='retryChoice'&&screen==='clockSetup'){settings.retry=a.checked;save()}
 if(screen==='classroom'&&a.id==='chapter')return setPage(+a.value)
 if(screen==='lesson'){
  lesson.selected?.(a)
  if(a.id==='scope'){
   const bank=bankFor(lesson)
   settings.range=a.value==='-2'?'auto':stepFor(bank,a.value)?.key||bank.groups[+a.value]||'*'
  }
  if(a.id==='difficulty'||a.id==='count')settings[a.id]=+a.value
  if(a.id==='listen')settings.listen=a.checked
  save();lessonSetup()
 }
 if(screen==='history'&&a.id==='dateFilter'){whenFilter=a.value;limit=12;historyScreen()}
 if(screen==='history'&&a.id==='lessonFilter'){historyId=a.value;limit=12;historyScreen()}
})
function collectReasons(book,r){
 for(const id of r.miss){
  const counts=book.reasons[id]||(book.reasons[id]={mistake:0,expired:0})
  if(r.timedOut?.includes(id))counts.expired++
  else counts.mistake++
 }
}
function tallyDay(log,r){
 const key=dayKey(r.when)
 const d=log.days[key]||(log.days[key]={n:0,ok:0,count:0,ms:0,lessons:{}})
 d.count++;d.n+=r.ids.length;d.ok+=r.ids.length-r.miss.length;d.ms+=r.ms
 d.lessons[r.lesson]=(d.lessons[r.lesson]||0)+1
 r.dayNumber=d.count
}
function updateBest(book,r){
 if(r.review||r.little)return
 const id=[r.range||(r.row?r.row+'のだん':'ぜんぶ'),r.test,r.random,r.ids.length,r.limitMs||0,r.level||0,r.listen||false].join('|')
 if(!r.miss.length&&(book.best[id]==null||book.best[id]>r.ms)){r.newBest=true;book.best[id]=r.ms}
 r.best=book.best[id]
}
function finish(){
 const r=round
 const {ids,row,random,review,miss,elapsed,test,weak,timedOut,times,mode,limitMs,little,level,listen,range}=r
 report={lesson:lesson.id,ids,row,random,review,miss,test,weak,timedOut,times,mode,limitMs,little,level,listen,range,ms:Math.floor(elapsed),when:Date.now()}
 if(!r.review&&!test&&!weak&&r.range==='auto'&&r.little&&!r.kuku){
  const sequence=juniorStage(bankFor(lesson))
  if(miss.length*5<=ids.length&&sequence.hasNext){
   const progress=stats.junior??={}
   progress[learningGrade()]=sequence.index+1
  }
 }
 clean()
 lesson.onFinish?.(report,r)
 if(r.batch){
  const cycles=stats.cycles??={}
  cycles[r.batch.key]=r.batch.state
 }
 const incorrect=new Set(miss)
 ids.forEach((id,i)=>{
  const score=stats.totals[id]||(stats.totals[id]=[0,0])
  score[1]++
  if(!incorrect.has(id))score[0]++
  if(times[i]!=null)stats.speed[id]=Math.round(stats.speed[id]==null?times[i]:stats.speed[id]*.65+times[i]*.35)
 })
 collectReasons(stats,report)
 updateBest(stats,report)
 const log=learner.log
 tallyDay(log,report)
 log.history.unshift(report)
 // Keep recent question-level detail. Long-term counts and dates are independent.
 let attempts=0
 const end=log.history.findIndex((item,i)=>(attempts+=item.ids.length)>80000||i>=1500)
 if(end>0)log.history.length=end
 save()
 show('result')
 if(!miss.length)celebrate()
 if(learner.voice.guide||learner.voice.judge)speak(miss.length?'おつかれさま。おわったよ。':'ぜんぶ せいかい！おめでとう！')
}
function weakIds(){
 const bank=bankFor(lesson)
 const wrong=q=>{
  const [ok,n]=stats.totals[q.id]||[0,0]
  return n-ok
 }
 const priority=q=>{
  const [ok,n]=stats.totals[q.id]
  return (n-ok)/n+.06*Math.log2(1+n-ok)+.06*Math.min(1,(stats.speed[q.id]||0)/15000)
 }
 return bank.items.filter(q=>wrong(q)>0).sort((a,b)=>priority(b)-priority(a)).map(q=>q.id)
}
function weakName(random){return random?'にがて ・ らんだむ':'にがてな じゅん'}
function weakLink(count){
 return action('weak',icon('again')+'にがてな '+t('もんだい')+'<small>'+count+t('もん')+'</small>'+icon('right'),'secondary weakLink')
}
function itemLabel(id){
 const q=bankFor(lesson).by.get(id)
 if(!q)return esc(id)
 if(q.record)return esc(q.record)
 if(q.strip)return q.strip.join('・')+'…'
 if(q.pairs)return q.title+' りんご'+q.pairs[0]+' いちご'+q.pairs[1]
 if(q.displayAnswer)return esc(q.title)
 if(q.calc&&lesson.id==='kuku')return expr(id)
 if(q.art==='clock')return q.h+':'+pad(q.m)
 if(q.art==='coins')return q.values.join(' + ')
 if(q.art==='count')return q.pic+'（'+q.n+'）'
 if(q.kind==='order')return q.answer
 if(q.art==='map')return displayChoice(q,q.answer)
 if(q.art||q.listen)return esc(q.displayAnswer||q.answer)
 return q.title
}
function weakness(){
 const ids=weakIds(),title='にがてな '+t('もんだい')
 if(!ids.length)return shell(heading(title,'<div class="panel">まだ ばつの ついた もんだいは ありません。</div>'+action('back','もどる','primary')))
 const list=ids.map(id=>{
  const [ok,n]=stats.totals[id]
  return '<div class="row"><b>'+itemLabel(id)+'</b><small>'+t('せいかい')+' '+ok+' / '+n+'</small>'+attemptBadges(id)+'</div>'
 }).join('')
 const summary='<h2>'+label(lesson)+' ・ '+ids.length+t('もん')+'</h2>'
 shell(heading(title,summary+selector()+
  menuOption('weakStart:0','order',weakName(0),'ばつの かずと わりあい、じかんから')+
  menuOption('weakStart:1','random','らんだむ',ids.length+t('もん')+'　ぜんぶ 1かいずつ','blue')+
  '<section class="panel weakList">'+list+'</section>'))
}
function resultName(r){
 const clock=!r.test?(r.limitMs?' ・ 1もん '+r.limitMs/1000+'びょう':''):r.mode==='total'?' ・ ぜんぶで '+budgetText(r.limitMs):r.mode==='each'?' ・ 1もん '+r.limitMs/1000+'びょう':' ・ せいげんなし'
 if(r.lesson==='ogura')return (r.review?'ふくしゅう ・ ':'')+rangeName(r.range)+clock
 const range=r.weak?weakName(r.random):(r.review?t('ふくしゅう')+' ・ ':'')+(r.row?r.row+'の'+t('だん')+' ・ ':r.lesson==='kuku'&&!r.review?'ぜんぶ ・ ':r.range&&r.lesson!=='kuku'?rangeName(r.range)+' ・ ':'')+modes()[r.random]
 return formatName(r.test)+' ・ '+range+clock
}
function result(){
 const r=report,n=r.ids.length,correct=n-r.miss.length,wrong=r.miss.length
 const groups=reasonGroups(r)
 const hideDetails=r.little&&!admin
 const short='<div class="center"><p>'+esc(learner.name)+'　'+label(lesson)+'</p><p>'+n+'もん がんばったね！</p></div>'
 const summary='<div class="panel center"><b>'+esc(learner.name)+' ・ '+label(lesson)+'</b><p class="sub">'+new Date(r.when).getFullYear()+'/'+dateText(r.when)+'　このひ '+r.dayNumber+'かいめ</p><p class="sub">'+resultName(r)+'</p><div class="result">'+time(r.ms)+'</div><p>'+t('せいかいりつ')+'　<b class="tint">'+percent(correct,n)+'</b></p><b>'+correct+' / '+n+' '+t('もん')+'　✕ '+wrong+'</b>'+reasonBadges(groups)+
 (r.times?.length&&r.times.length===n?'<p class="sub">1もん へいきん '+(r.ms/n/1000).toFixed(2)+'びょう</p>':'')+
 (r.best!=null?'<p class="tint">'+(r.newBest?'じこべすと！':'じこべすと')+' '+time(r.best)+'</p>':'')+'</div>'
 const wrongList=Object.entries(groups).map(([key,ids])=>{
  if(!ids.length)return ''
  const items=ids.map(id=>{
   const q=bankFor(lesson).by.get(id),name=itemLabel(id)
   return '<span>'+name+(!r.test&&q&&name!==(q.displayAnswer||q.answer)?' = '+(q.displayAnswer||q.answer)+(q.unit||''):'')+'</span>'
  }).join('')
  return '<section class="panel '+key+'"><h2>'+reasonLabels[key]+'　'+ids.length+t('もん')+'</h2><div class="pills">'+items+'</div></section>'
 }).join('')
 const canRepeat=!admin&&canDrill(r.lesson)&&r.ids.every(id=>{const q=bankFor(lesson).by.get(id);return q&&inProgram(lesson,q)})
 const total=canRepeat&&!lesson.setup&&lesson.id!=='kuku'?(settings.count?questionSet().length:0):0
 const next=Math.min(settings.count||total,total)
 const more=next&&next<total
 const upcoming=canRepeat?nextStep(r):null
 const advance=upcoming?action('advance','つぎへ　'+esc(upcoming.name)+icon('right'),correct*5>=n*4?'primary':'secondary'):''
 const buttons=!canRepeat?'':(correct*5>=n*4?advance:'')+(more?action('nextBatch','つぎの '+next+'もん'+icon('right'),'primary'):'')+
  (wrong?action('retry','ばつの '+wrong+t('もん')+' をやる',more?'secondary':'primary'):'')+
  action('again',icon('again')+(more?'おなじ もんだい':'もういちど'),wrong||more||advance?'secondary':'primary')+(correct*5<n*4?advance:'')
 const detail='<details id="answersLog" class="panel"><summary>1もんずつの きろく</summary></details>'
 const showAnswers=()=>{
  const missed=new Set(r.miss),late=new Set(r.timedOut)
  const rows=r.ids.map((id,i)=>{
  const status=late.has(id)?'じかんぎれ':missed.has(id)?'✕':'◎'
  return '<div class="row history"><span>'+status+'　'+itemLabel(id)+'</span><small>'+(r.times?.[i]!=null?(r.times[i]/1000).toFixed(2)+'びょう':'')+'</small></div>'
  }).join('')
  el('answersLog')?.insertAdjacentHTML('beforeend',rows)
 }
 shell(heading(hideDetails?'できたね！':'けっか',(hideDetails?short:summary)+buttons+action('back','もどる')+(hideDetails?'':wrongList+detail)))
 el('answersLog')?.addEventListener('toggle',showAnswers,{once:true})
 if(!wrong&&!admin)app.querySelector('main h1').outerHTML=hanamaru()
}
function attemptBadges(id){
 const [ok,n]=stats.totals[id]||[0,0]
 const {mistake=0,expired=0}=stats.reasons[id]||{}
 return reasonBadges({mistake,expired,unknown:n-ok-mistake-expired},'かい')
}
function detail(id){
 const [ok,n]=stats.totals[id]||[0,0]
 const badges=attemptBadges(id)
 return '<b>'+expr(id)+' = '+product(id)+'</b>　'+(n?t('せいかい')+' '+ok+' / '+n+'　'+percent(ok,n):'まだです')+badges
}
function heatMap(){
 const totals=stats.totals
 const errors=weakIds()
 if(!selected)selected=errors[0]||all.find(id=>totals[id])||11
 let table='<b>×</b>'+digits.map(n=>'<b>'+n+'</b>').join('')
 for(const id of all){
  const [a,b]=parts(id)
  if(b===1)table+='<b>'+a+'</b>'
  const [ok,n]=totals[id]||[0,0]
  const cls=n===0?'':ok===n?'high':ok/n>=.7?'mid':'low'
  table+=action('pick:'+id,n?Math.round(100*ok/n):'–',cls+(selected===id?' focus':''),expr(id)+' '+percent(ok,n))
 }
 return '<div class="panel"><h2>'+t('くく')+'の '+t('せいかいりつ')+'（%）</h2><p class="sub">すうじを おすと くわしく みられます</p><div class="heat">'+table+'</div><div class="center" id="detail">'+detail(selected)+'</div></div>'
}
function historyScreen(){
 const log=learner.log
 const dates=Object.keys(log.days).sort().reverse()
 const items=log.history.map((r,i)=>[r,i]).filter(([r])=>(!whenFilter||dayKey(r.when)===whenFilter)&&(historyId==='all'||historyId===r.lesson))
 const rows=items.slice(0,limit).map(([r,i])=>{
  const correct=r.ids.length-r.miss.length
  const header='<span class="row"><small>'+dateText(r.when)+'</small><b class="score">'+percent(correct,r.ids.length)+icon('right')+'</b></span>'
  const info='<b>'+label(lessonOf(r.lesson))+'</b><span class="name">'+resultName(r)+'</span><small>'+time(r.ms)+'　'+correct+' / '+r.ids.length+'</small>'
  return action('past:'+i,header+info+reasonBadges(reasonGroups(r)),'history')
 }).join('')
 const selection=optionList('dateFilter',[['','すべての ひ'],...dates.map(d=>[d,d+' ・ '+log.days[d].count+'かい'])],whenFilter,'ひづけ')+
 optionList('lessonFilter',[['all','すべての きょうざい'],...catalog.filter(c=>log.subjects[c.id]).map(c=>[c.id,c.name])],historyId,'きょうざい')
 const summary=whenFilter?'<div class="panel">'+Object.entries(log.days[whenFilter].lessons).map(([id,n])=>label(lessonOf(id))+' '+n+'かい').join(' ／ ')+'</div>':''
 const quick=admin?'':catalog.filter(c=>canDrill(c.id)&&learner.log.subjects[c.id]).map(c=>{
  const scores=learner.log.subjects[c.id].totals
  const n=Object.entries(scores).filter(([id,[ok,total]])=>ok<total&&!c.archive?.some(q=>q.id===id)&&inProgram(c,{id})).length
  if(!n&&c.id!=='kuku')return ''
  return action('weakCourse:'+c.id,label(c)+' ・ にがて '+n+'もん'+icon('right'),'weakLink secondary')
 }).join('')
 const chart=(admin||allowed('kuku'))&&(historyId==='kuku'||historyId==='all'&&log.subjects.kuku&&Object.keys(log.subjects.kuku.totals).length)?heatMap():''
 shell(heading(t('がくしゅう')+'の '+t('きろく'),'<div class="stack filters">'+selection+'</div>'+summary+quick+chart+'<div class="panel">'+(rows||'<p class="sub">くわしい きろくは ありません</p>')+(items.length>limit?action('more','もっと みる'):'')+'</div><small>くわしい きろくは さいきんの ものから ほぞんします。</small>'))
}
let installEvent=null,installed=false,upgrade=false
const build=Number(document.querySelector('meta[name="app-build"]').content)
const standalone=()=>installed||matchMedia('(display-mode: standalone)').matches||navigator.standalone
window.addEventListener('beforeinstallprompt',event=>{
 event.preventDefault()
 installEvent=event
})
window.addEventListener('appinstalled',()=>{
 installed=true;installEvent=null
 if(screen==='home')show('home')
})
function addHome(){
 if(standalone()||location.protocol==='file:')return ''
 return '<div style="display:flex;justify-content:center;margin-top:25px">'+action('install',icon('download')+'ほーむがめんに ついか','link')+'</div>'
}
async function install(){
 if(installEvent){
  try{
   const event=installEvent;installEvent=null
   await event.prompt()
   await event.userChoice
   return
  }catch(e){}
 }
 navigate('install')
}
function installHelp(){
 shell(heading('ほーむがめんに ついか','<div class="panel"><h2>Android の Chrome</h2><p style="margin-top:1em">① みぎうえの「︙」を おす</p><p style="margin-top:1em">② 「ホーム画面に追加」か「アプリをインストール」を おす</p><p style="margin-top:1em">③ 「インストール」か「追加」を おす</p><h2>iPhone の Safari</h2><p>共有ボタンから「ホーム画面に追加」を選びます。</p></div>'+action('back','もどる','primary')))
}
function sourceScreen(){
 const links=CREDITS.map(([label,title,author,license,url,source])=>'<p><b>'+esc(label)+'</b>　<a target="_blank" rel="noopener noreferrer" href="'+esc(source)+'">'+esc(title)+'</a><br>'+esc(author)+' ・ <a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(license)+'</a></p>').join('')
 panelPage('教材と素材の出典','<div class="panel sources"><p><a href="./SOURCES.md">出典一覧・利用条件</a></p><p>小倉百人一首の本文・作者名は日本語版 Wikisource の投稿者による<a href="https://ja.wikisource.org/wiki/小倉百人一首?oldid=240235">第240235版</a>を整え、読み・要旨を追加。<a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a></p><p>学年・漢字配当は文部科学省「小学校学習指導要領（平成29年告示）」。用例の作成に UniDic と wordfreq を参照。日本地図は Natural Earth を簡略化。沖縄は別枠で、離島の一部は省略しています。</p><p>写真・鳴き声は Wikimedia Commons を縮小・変換。各作品のライセンスを継承します。イラストは Twemoji。地図記号は国土地理院「地図記号一覧」から記号部分を切り出し白黒化しました。</p>'+links+'</div>',learner?'back':'picker')
}
function remember(){
 trail.push({screen,book:screen==='classroom'?book:null,scroll:scrollY,selected,limit,report:screen==='result'?report:null,subject,id:lesson?.id,whenFilter,historyId})
}
function navigate(name,arg){
 if(name==='home')trail.length=0
 else if(name===screen)return
 else remember()
 if(name==='history'){selected=0;limit=12;whenFilter='';historyId='all';changeLesson('kuku')}
 if(name==='subject')subject=arg
 if(name==='result'){report=arg;changeLesson(report.lesson)}
 if(name==='lesson'||name==='weak')changeLesson(arg||lesson.id)
 show(name)
}
function goBack(){
 if(admin&&!trail.length)return management()
 const prev=trail.pop()
 if(!prev)return learner?show('home'):picker()
 selected=prev.selected;limit=prev.limit;subject=prev.subject;historyId=prev.historyId;whenFilter=prev.whenFilter
 if(prev.book)book=prev.book
 if(prev.report)report=prev.report
 if(prev.id)changeLesson(prev.id)
 show(prev.screen)
 scrollTo(0,prev.scroll)
}
function guide(){
 const text=screen==='home'?'べんきょうするものを えらんでね':(screen==='subject'||screen==='all')?(screen==='all'?'すべての べんきょう':subjects[subject])+'。'+(quizSelected()?practiceLabel():'せつめい')+'を えらんでね':screen==='lesson'?lesson.name+'。はじめるを おしてね':screen==='kuku'?'くく。だんを えらんでね':''
 if(text)speak(text,'ja',()=>{if(el('speechNotice'))return;app.insertAdjacentHTML('beforeend','<div class="note" id="speechNotice">おとが でません。たんまつの おんせいを かくにんしてね。</div>')})
}
function show(name){
 if((name==='home'||name==='picker')&&upgrade&&!round){writing.then(()=>location.reload());return}
 stopVoice();stopSound()
 screen=name
 if(name==='picker')return picker()
 if(name==='sources')return sourceScreen()
 syncProfile()
 if(name==='install')installHelp()
 if(name==='classroom')classPage()
 if(name==='home')home()
 if(name==='subject'||name==='all')listLessons(name==='all')
 if(name==='kuku')choose()
 if(name==='lesson')lessonSetup()
 if(name==='weak')weakness()
 if(name==='result')result()
 if(name==='history')historyScreen()
 if(name==='prefs')preferences()
 if(name==='clockSetup')showClockSetup()
 if(learner?.voice.guide&&!admin)guide()
}
// Cancel a pending navigation if a newer tap or profile switch supersedes it.
let navigation=0
async function dispatch(value){
 const token=++navigation
 const [cmd,arg]=value.split(':')
 if(!round){
  const id=cmd==='past'?learner?.log.history[+arg]?.lesson:
   ['course','teach','drill','weakCourse','beginQuiz'].includes(cmd)?arg:
   ['history','parentHistory'].includes(cmd)?'kuku':null
  const unit=id&&lessonOf(id)
  const fromList=cmd==='course'&&(screen==='subject'||screen==='all')
  const teaching=unit&&(cmd==='teach'||fromList&&!quizSelected())
  if(teaching&&!bookAvailable(unit))return
  const quickStart=unit&&little()&&unit.min<=0&&canDrill(id)&&(
   fromList&&!teaching||cmd==='beginQuiz'&&screen==='classroom'&&book.c===unit)
  try{
   if(cmd==='waka'&&learner){
    await loadDrill('ogura')
    if(token===navigation)return lessonOf('ogura').handle(arg)
    return
   }
   if(teaching){
    if(id==='ogura')await loadDrill(id)
    await loadBook(unit)
   }
   else if(unit&&!unit.build)await loadDrill(id)
   if(cmd==='sources'&&!CREDITS)await loadCredits()
  }catch(e){
   if(token===navigation&&!el('loadFail'))app.insertAdjacentHTML('afterbegin','<p id="loadFail" class="note">よみこめません。もういちど おしてね。</p>')
   return
  }
  if(token!==navigation)return
  if(quickStart&&!admin){
   remember()
   changeLesson(id)
   return start(0,order)
  }
  if(teaching&&allowed(id)&&!admin)return openBook(unit)
  if(cmd==='drill'||cmd==='course'){
   if(!canDrill(id))return
   value='course:'+id
  }
  if(screen==='classroom'&&['explore','turn','narrate'].includes(cmd))return bookAction(cmd,arg)
 }
 performAction(value)
}
function performAction(value){
 const [name,a]=value.split(':')
 if(round){
  if(name==='pause')return pause()
  if(name==='resume')return resume()
  if(name==='quit'){clean();return goBack()}
  if(name==='speak')return readQuestion()
  if(name==='digit')return input(a)
  if(name==='erase'||name==='next')return manual(name)
  if(['undo','tile','number','field','pickAnswer','submit','reveal'].includes(name))return respond(name,a)
  return
 }
 if(familyAction(name,a))return
 if(name==='install')return install()
 if(name==='sources')return learner?navigate('sources'):show('sources')
 if(name==='back'&&!learner)return picker()
 if(!learner)return
 if(name==='back')return goBack()
 if(name==='guide')return guide()
 if(name==='quizMode'&&(screen==='subject'||screen==='all')){
  if(quizSelected()===(a==='1'))return
  const modes=learner.prefs.quizMode??={}
  modes[modeKey()]=a==='1'
  save()
  const y=scrollY
  listLessons(screen==='all')
  scrollTo(0,y)
  app.querySelector('[data-do="'+value+'"]').focus({preventScroll:true})
  if(learner.voice.guide)guide()
  return
 }
 if(name==='course'&&canDrill(a)){
  if(a==='kuku'){remember();changeLesson(a);return show('kuku')}
  return navigate('lesson',a)
 }
 if(name==='weakCourse'&&canDrill(a))return navigate('weak',a)
 if(name==='format'||name==='order'){
  if(name==='format')settings.test=exam=!!Number(a)
  else settings.random=order=+a
  save()
  if(screen==='weak')weakness()
  else if(screen==='kuku')choose()
  else lessonSetup()
  return
 }
 if(name==='timed'){
  settings.timed=!!Number(a)
  save();return showClockSetup()
 }
 if(name==='weakStart'||name==='row'||name==='run')remember()
 if(name==='weakStart')return start(0,+a,weakIds(),exam,true)
 if(name==='row'||name==='run')return start(+a||0,order)
 if(name==='advance'&&screen==='result'&&!admin&&canDrill(lesson.id)){
  const target=nextStep(report)
  if(!target)return
  settings.range=target.key
  save()
  return start(0,order,null,false)
 }
 if(name==='nextBatch'&&screen==='result'&&canDrill(lesson.id)&&!admin)return start(0,order)
 if(name==='again'){
  if(!allowed(report.lesson))return goBack()
  return start(report.row,report.random,report.ids,!!report.test,!!report.weak,report)
 }
 if(name==='retry')return start(report.row,report.random,report.miss,!!report.test,false,report,true)
 if(name==='past')return navigate('result',learner.log.history[+a])
 if(name==='pick'){
  selected=+a
  app.querySelector('.heat .focus')?.classList.remove('focus')
  app.querySelector('[data-do="'+value+'"]').classList.add('focus')
  el('detail').innerHTML=detail(selected)
  return
 }
 if(name==='more'){const y=scrollY;limit+=12;historyScreen();scrollTo(0,y);return}
 if(name==='sound'){
  settings.sound=!settings.sound
  save()
  const control=app.querySelector('[data-do="sound"]')
  control.setAttribute('aria-checked',settings.sound)
  control.textContent=soundLabel()
  if(settings.sound){prepareSound();playMark(true)}else stopSound()
  return
 }
 if(name==='grade'||name==='ruby'){
  if(name==='grade')learner.prefs.grade=a==='auto'?a:+a
  else learner.prefs.ruby=!!Number(a)
  syncProfile();save();return preferences()
 }
 navigate(name,a)
}
app.addEventListener('click',e=>{
 const button=e.target.closest('button[data-do]')
 if(button&&!button.disabled)dispatch(button.dataset.do)
})
let lastDay=dayKey()
function refreshDay(){
 if(dayKey()===lastDay||round||admin)return
 lastDay=dayKey()
 if(screen==='picker')picker()
 else if(learner&&screen==='home')show('home')
}
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){stopVoice();if(admin||screen==='pin')picker();else pause()}
 else refreshDay()
})
setInterval(refreshDay,60000)
openFamily()
if('serviceWorker' in navigator&&location.protocol!=='file:'){
 const service=navigator.serviceWorker
 let registration,checking=false
 function ask(){if(service.controller)service.controller.postMessage('manabi-version')}
 async function check(){
  if(document.hidden||checking||!registration||!navigator.onLine)return
  checking=true
  try{await registration.update()}catch(e){}finally{checking=false}
  ask()
 }
 service.addEventListener('controllerchange',ask)
 service.addEventListener('message',e=>{
  if(e.source===service.controller&&e.data?.app==='manabi'&&e.data.build>build){
   upgrade=true
   if(['home','picker'].includes(screen)&&!document.hidden&&!round)writing.then(()=>location.reload())
  }
 })
 service.register('./sw.js',{updateViaCache:'none'}).then(reg=>{
  registration=reg;ask()
  setInterval(check,60000)
  window.addEventListener('online',check)
  window.addEventListener('pageshow',check)
  document.addEventListener('visibilitychange',()=>{
   if(!document.hidden){ask();check()}
  })
 }).catch(()=>{})
}
