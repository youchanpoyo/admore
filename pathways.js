'use strict'
// A plan selects existing IDs. No question, score or answer is copied into settings.
const coursePaths=Object.create(null)
function step(name,items,choices=0){return {name,items,choices}}
function bySkill(names,which=q=>q.step,counts=[]){
 return (items,grade)=>{
  const bins=names.map((name,i)=>step(name,[],counts[i]))
  for(const q of items)bins[which(q,grade)].items.push(q)
  return bins
 }
}
function byTopic(items){
 const groups=new Map()
 for(const q of items){
  if(!groups.has(q.group))groups.set(q.group,[])
  groups.get(q.group).push(q)
 }
 return [...groups].map(([name,rows],i)=>step(name,rows,Math.min(4,2+i)))
}
// Learn one theme at a time with fewer alternatives before mixed recall.
function concepts(items){
 const topics=byTopic(items)
 if(topics.length===1)return recognition(items)
 return [...topics,step('まとめ ・ 4たく',items,4)]
}
function recognition(items){
 return [2,3,4].map(n=>step(n+'つから えらぶ',items,n))
}
function pathFor(c,items,grade){
 const plan=coursePaths[c.id]
 if(!plan)return []
 const steps=plan(items,grade).filter(s=>s.items.length)
 return steps.map((s,i)=>({...s,key:'@'+(i+1)+'　'+s.name}))
}
function stepFor(bank,range){
 return bank.steps.find(s=>s.key===range)
}
function nextStep(r){
 if(!r||r.weak||r.review||r.test||r.little||r.lesson!==lesson.id)return
 const steps=bankFor(lesson).steps
 const i=steps.findIndex(s=>s.key===r.range)
 return i<0?null:steps[i+1]
}
function chooseScope(bank){
 const steps=bank.steps.map(s=>[s.key,s.key.slice(1)])
 const groups=bank.groups.map((g,i)=>[i,g])
 const auto=little()&&lesson.min<=0
 const sel=settings.range
 const current=sel==='auto'&&auto?-2:stepFor(bank,sel)?sel:bank.groups.indexOf(sel)
 const choices=(auto?[[-2,'おまかせ']]:[]).concat(steps,groups,[[-1,'ぜんぶ']])
 return '<label>ステップ・はんい'+optionList('scope',choices,current,'ステップ・はんい')+'</label>'
}

// Keep direct-start preschool sets accessible without reading. Tiny groups are
// combined so a familiar ten-question session doesn't collapse to a few items.
function juniorStage(bank){
 const items=preschoolItems(lesson,bank.items,learningGrade())
 const plans=pathFor(lesson,items,learningGrade())
 const blocks=[]
 let pending=[]
 for(const plan of plans){
  pending=[...new Set([...pending,...plan.items])]
  if(pending.length>=20){blocks.push(step(plan.name,pending,plan.choices));pending=[]}
 }
 if(pending.length&&blocks.length)blocks.at(-1).items=[...new Set([...blocks.at(-1).items,...pending])]
 if(blocks.length<2){
  blocks.length=0
  blocks.push(...recognition(items))
 }
 const index=Math.min(stats.junior?.[learningGrade()]||0,blocks.length-1)
 const chosen=blocks[index]
 return {...chosen,choices:lesson.puzzle?4:learningGrade()<0?Math.min(index+2,3):chosen.choices||4,
  index,hasNext:index+1<blocks.length}
}
function kukuSuggestion(){
 if(exam)return 0
 const next=bankFor(lesson).steps.find(s=>s.items.some(q=>{
  const [ok,n]=stats.totals[q.id]||[0,0]
  return !n||ok/n<0.8
 }))
 return next?.items[0].calc[1]||0
}
