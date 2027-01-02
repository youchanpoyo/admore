'use strict'
// The automatic range keeps spoken/picture prompts accessible without reading.
function preschoolItems(unit,items,level){
 if(unit.id==='english')return items.filter(q=>q.group==='えいごを きこう')
 if(unit.id==='digits'&&level<0)return items.filter(q=>q.group==='0〜5')
 if(unit.id==='count'&&level<0)return items.filter(q=>q.group==='1〜5')
 if(unit.id==='hira'||unit.id==='kata')return items.filter(q=>q.group==='おとを きこう'||level===0&&q.art&&q.pool)
 if(unit.id==='digits')return items.filter(q=>q.kind!=='order')
 if(items.some(q=>q.kind==='image'))return items.filter(q=>q.kind==='image'||q.paint)
 return items
}
function preschoolSettings(unit,set,groups){
 if(set.rotationVersion)return
 // v15 did not mark manually chosen defaults. Migrate only the old starter range.
 const old=[groups[0]]
 if(['patterns','moreLess','helpers','uses','count'].includes(unit.id))old.push('*')
 if(unit.id==='digits')old.push('6〜10')
 if(unit.id==='bodyParts')old.push('なまえ','なにを する？')
 if(unit.id==='english')old.push('えいごを きこう')
 if(old.includes(set.range)&&set.count===5&&set.random&&!set.test&&!set.limit&&!set.difficulty){
  set.count=10
  set.range='auto'
 }
 set.rotationVersion=1
}
// A cycle advances only when the round is finished. Replays, mistakes and abandoned
// rounds must not consume the next questions. Store one bounded list per range.
function preschoolBatch(ids,count,random,prior){
 const pool=new Set(ids)
 const seen=new Set((prior?.seen||[]).filter(id=>pool.has(id)))
 const recent=new Set(prior?.last||[])
 const size=Math.min(count||ids.length,ids.length)
 const selected=[]
 for(let pass=0;pass<2&&selected.length<size;pass++){
  if(seen.size===pool.size)seen.clear()
  const candidates=ids.filter(id=>!seen.has(id)&&!selected.includes(id))
  if(random)shuffle(candidates)
  // At the seam of two cycles avoid the previous batch whenever possible.
  if(recent.size)candidates.sort((a,b)=>Number(recent.has(a))-Number(recent.has(b)))
  for(const id of candidates){
   seen.add(id)
   selected.push(id)
   if(selected.length===size)break
  }
 }
 return {ids:selected,state:{seen:[...seen],last:selected}}
}
function drawBatch(ids,random){
 const key=learningGrade()+'|'+settings.range
 let prior=stats.cycles?.[key]
 if(!prior){
  const last=learner.log.history.find(r=>r.lesson===lesson.id&&r.little===little()&&(r.range===settings.range||settings.range==='auto')&&!r.review&&!r.weak)
  if(last)prior={seen:last.ids,last:last.ids}
 }
 const batch=preschoolBatch(ids,settings.count,random,prior)
 return {...batch,key}
}
