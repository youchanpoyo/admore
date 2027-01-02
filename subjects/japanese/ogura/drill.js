'use strict'
const oguraModes={
 pair:'しものく ・ 2たく',four:'しものく ・ 4たく',hear:'かるた ・ きく',key:'かるた ・ きまりじ',
 gap:'あなうめ',sort:'ならべかえ',recite:'あんしょう ・ じぶんで かくにん',meaning:'いみから うたへ',poet:'よんだ ひと'
}
const wakaTop=p=>p.lines.slice(0,3).join('　')
const wakaBottom=p=>p.lines.slice(3).join('　')
const wakaRead=s=>s.replaceAll('　','、').replaceAll('を','お').replace(/は(?=、|$)/g,'わ')
const wakaPriority=p=>p.key.length===1?'むすめふさほせ'.indexOf(p.key):p.key.length*100+p.n
const wakaSequence=oguraPoems.slice().sort((a,b)=>wakaPriority(a)-wakaPriority(b))
coursePaths.ogura=byTopic
defineDrill('ogura',()=>{
 const lowers=oguraPoems.map(wakaBottom),uppers=oguraPoems.map(wakaTop),authors=oguraPoems.map(p=>p.kana)
 return oguraPoems.flatMap(p=>{
  const {n,lines,key,kana,meaning}=p,top=wakaTop(p),bottom=wakaBottom(p)
  const add=(mode,title,say,answer,pool,extra={})=>pick(mode+n,oguraModes[mode],title,say,answer,pool,{
   poem:n,mode,record:n+'ばん '+lines[0]+' ・ '+oguraModes[mode],answerSay:wakaRead(answer),...extra
  })
  const blank=3+n%2,missing=lines.map((v,i)=>i===blank?'［？］':v).join('　')
  const karuta=n===44?top.replace('あう','おお'):top
  return [
   add('pair',top,wakaRead(top),bottom,lowers,{count:2,guide:'つづきは どっち？'}),
   add('four',top,wakaRead(top),bottom,lowers,{guide:'しものくを えらぼう'}),
   add('hear','きいて ふだを とろう',wakaRead(karuta),bottom,lowers,{listen:true,fallback:karuta}),
   add('key',key,key.replace('を','お'),bottom,lowers,{guide:'きまりじで とろう'}),
   add('gap',missing,wakaRead(missing.replace('［？］','なにかな')),lines[blank],oguraPoems.map(x=>x.lines[blank]),{guide:'ぬけた ところは？'}),
   add('sort',lines[0]+'…',lines[0]+'。じゅんに おそう',lines.join(''),null,{kind:'order',guide:'5つを じゅんに おそう',tokens:lines,displayAnswer:lines.join(' ')}),
   add('recite',lines[0]+'…',lines[0]+'。さいごまで いえるかな','いえた',['いえた','もういちど'],{kind:'recite',guide:'こえに だして みよう',verse:lines.join('　'),displayAnswer:lines.join(' '),answerSay:wakaRead(lines.join('　'))}),
   add('meaning',meaning,meaning,top,uppers,{guide:'この いみの うたは？'}),
   add('poet',lines.join('　'),wakaRead(lines.join('　')),kana,authors,{guide:'だれが よんだ うた？'})
  ]
 })
})
// A completed session moves a poem at most one interval per calendar day.
// Guessing a poet or getting a 2-way choice right cannot establish recall.
function wakaUpdate(songs,r,ms){
 const today=dayKey(ms),miss=new Set(r.miss),groups=new Map()
 r.ids.forEach((id,i)=>{
  const {poem:n,mode}=r.by.get(id)
  if(!groups.has(n))groups.set(n,[])
  groups.get(n).push({mode,wrong:miss.has(id),slow:r.times[i]>16000})
 })
 for(const [n,answers] of groups){
  const s=songs[n]??={first:today,level:0}
  const bad=answers.find(a=>a.wrong)
  const recall=answers.some(a=>['four','hear','key','gap','sort','recite'].includes(a.mode))
  if(bad){
   s.level=0;s.retry=bad.mode;s.due=today
  }else if(!s.retry||answers.some(a=>a.mode===s.retry)){
   delete s.retry
   if(!s.due||s.due<=today){
    if(recall&&s.promoted!==today){
     s.level=Math.min(5,s.level+1)
     s.promoted=today
    }
    const days=answers.some(a=>a.slow)?1:[1,1,3,7,14,30][s.level]
    const d=new Date(ms);d.setDate(d.getDate()+days)
    s.due=dayKey(d)
   }
  }
  for(const a of answers)if(a.mode==='recite')s.recited=!a.wrong
 }
}
function wakaPlan(songs,today=dayKey()){
 const seen=p=>songs[p.n]
 const due=wakaSequence.filter(p=>seen(p)?.due<=today).sort((a,b)=>seen(a).due.localeCompare(seen(b).due)).slice(0,9)
 const count=Math.max(0,3-wakaSequence.filter(p=>seen(p)?.first===today).length)
 const fresh=wakaSequence.filter(p=>!seen(p)).slice(0,count)
 const repeat=due.map(p=>(seen(p).retry||['four','gap','hear','sort','recite','recite'][seen(p).level])+p.n)
 const ids=[...fresh.map(p=>'pair'+p.n),...repeat,...fresh.map(p=>'four'+p.n),...fresh.map(p=>'sort'+p.n),...fresh.map(p=>'recite'+p.n)]
 return {fresh,due,ids}
}
