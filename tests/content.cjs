const fs=require('fs'),vm=require('vm')
const ctx=require("./load.cjs")()
vm.runInContext(`{
 let total=0
 for(const c of catalog){
 const qs=c.build()
 const set=new Set()
 for(const q of qs){
  if(set.has(q.id)||!q.answer||!q.say||!q.title)throw Error('duplicate or missing '+c.id+' '+q.id)
  set.add(q.id)
  if(q.kind==='text'||q.kind==='image'){
   const chosen=choiceSet(q,4)
   if(chosen.length<2||new Set(chosen).size!==chosen.length||!chosen.includes(q.answer))throw Error('distractors '+q.id)
   if(q.kind==='image')for(const x of q.pool)if(!(MEDIA[x]||shapes[x]||colors[x]))throw Error(x)
  }
  if(q.art&&!['map','count','coins','clock'].includes(q.art)&&!MEDIA[q.art]&&!shapes[q.art]&&!colors[q.art])throw Error('missing '+q.art)
  if(q.calc){
   const [op,a,b,side]=q.calc,v=Number(q.parts[0])
   if(c.id==='hole'?v!==[a,b][side]:op==='÷'?v*b+Number(q.parts[1]||0)!==a:op==='＋'?v!==a+b:op==='−'?v!==a-b:v!==a*b)throw Error('math '+q.id)
  }
  if(q.ratio&&Number(q.answer)!==(q.op==='×'?q.quantity*q.ratio:q.quantity/q.ratio))throw Error('units '+q.id)
  if(q.values&&Number(q.answer)!==q.values.reduce((a,b)=>a+b))throw Error('money')
  if(q.from&&q.delta&&q.from+q.delta!==Number(q.parts[0])*60+Number(q.parts[1]))throw Error('time')
  if(q.to&&q.to-q.from!==+q.answer)throw Error('elapsed')
 }
 total+=qs.length
 console.log(c.id,qs.length)
 }
 console.log('total',total)
}`,ctx)
vm.runInContext(`{
 function check(ok,msg){if(!ok)throw new Error(msg)}
 const day="2026-04-01"
 for (const [birth,when,age,grade] of [
  ['2019-04-02','2026-03-31',6,0],['2019-04-02',day,6,1],
  ['2019-04-02','2026-04-02',7,1],['2020-04-01',day,6,1],
  ['2020-04-02',day,5,0],['2020-04-02','2026-04-02',6,0],
  ['2020-04-02','2027-04-01',6,1],['2014-04-02',day,11,6],
  ['2024-02-29','2026-03-01',2,0]
 ]){
  const result=ageGrade(birth,when)
  check(result.age===age&&result.grade===grade,birth+' on '+when)
 }
 check(catalog.length>=31&&new Set(catalog.map(c=>c.id)).size===catalog.length,'catalog')
 const bank=id=>catalog.find(c=>c.id===id).build()
 check(bank('kuku').length===81&&bank('prefecture').length===47,'coverage')
 for(const c of ['hira','kata'])check(new Set(bank(c).filter(q=>q.group==='おとを きこう').map(q=>q.answer)).size===46,c)
 for(const g of ['おおもじ','こもじ'])check(new Set(bank('english').filter(q=>q.group===g).map(q=>q.answer)).size===26,g)
 const gradesByCharacter=new Map(KANJI.map(([n,c])=>[c,n]))
 check(gradesByCharacter.size===1026,'kanji')
 const totals=[80,160,200,202,193,191]
 totals.forEach((n,i)=>check(KANJI.filter(r=>r[0]===i+1).length===n,'grade '+(i+1)))
 check(new Set(KANJI.map(x=>x[2])).size===1026,'distinct vocabulary')
 const yomi=new Map(KANJI.map(x=>[x[2],x[3]]))
 check(yomi.get('丸い')==='まるい','丸い')
 for(const [g,c,w,y] of KANJI){
  check(w.includes(c)&&/^[ぁ-んー]+$/.test(y),w)
  for(const ch of w)if(/[一-龥]/.test(ch))check(gradesByCharacter.get(ch)<=g,'character introduced too soon '+w)
 }
 for(const q of bank('writeKanji'))check(q.pool.every(s=>yomi.get(s)!==q.title),'homophone '+q.answer)
 for(const c of catalog)for(const q of c.build()){
  if(q.listen)check(!!q.fallback,'no fallback '+q.id)
  if(q.sound)check(MEDIA[q.sound]?.includes('.mp3?'),q.id)
  if(q.kind==='number')check(numericMatch(q,q.parts)&&!spokenAnswer(q).includes('undefined'),q.id)
  if(q.art==='clock')check(q.h>=1&&q.h<=12&&q.m>=0&&q.m<60&&q.answer===q.h+'じ '+q.m+'ふん',q.id)
  if(q.pool){
   const two=q.count===2||q.kind==='recite'||q.pairs||c.id==='moon'&&q.id==='side'||q.group==='偶数と奇数'
   const three=q.group==='ごぜんと ごご'||q.counts||/^(symbol|back)-/.test(q.id)||['たんいの なまえ','たんいを えらぶ'].includes(q.group)
   check(choiceSet(q,q.count||4).length===(two?2:three?3:4),'pool '+q.id)
  }
  if(q.row)for(const key of q.row)check(MEDIA[key]||shapes[key]||colors[key],key)
  if(q.counts)check(q.counts[q.pool.indexOf(q.answer)]===(q.group==='おおい'?Math.max:Math.min)(...q.counts),q.id)
  if(q.sequence){
   const [x,y,z]=q.sequence.map(v=>v==='？'?Number(q.answer):v)
   check(y-x===z-y&&Math.abs(y-x)===1&&q.pool.includes(q.answer),q.id)
  }
  if(String(q.id).startsWith('twice:'))check(q.row.filter(x=>x===q.answer).length===2&&new Set(q.row).size===4,q.id)
  if(q.tray)check(q.tray.filled+Number(q.answer)===q.tray.n&&MEDIA[q.tray.pic],'tray')
  if(q.paint)check(q.pool.every(s=>{const [h,f]=q.paint[s];return colors[h]&&shapes[f]&&s===h+'の '+f}),'colored shape')
  if(c.id==='chain')check(q.pool.filter(k=>q.art.at(-1)===k[0]).join()===q.answer,'chain '+q.id)
  if(q.grid){
   const [reference,dir]=q.title.split('の ')
   const from=q.grid.indexOf(reference),to=q.grid.indexOf(q.answer)
   const delta={'うえ？':-2,'した？':2,'みぎ？':1,'ひだり？':-1}[dir.replace('は？','？')]
   check(from>=0&&to>=0&&to===from+delta&&(Math.abs(delta)===2||Math.floor(from/2)===Math.floor(to/2)),'location '+q.id)
  }
  if(q.pairs)check(q.pairs[0]!==q.pairs[1]&&((q.pairs[0]>q.pairs[1])===(q.group==='おおい'))===(q.answer==='りんご'),'count comparison')
  if(q.strip)check(q.answer===q.strip[(q.strip.length-1)/2]&&q.strip.every(k=>colors[k]||shapes[k]||MEDIA[k]),'repetition')
 }
 const frac=num(1,'','','',[3,4],{format:'fraction'})
 check(spokenAnswer(frac)==='よんぶんのさん'&&numericMatch(frac,['6','8'])&&!numericMatch(frac,['0','0']),'fraction')
 check(numericMatch(num(1,'','','',1.2,{format:'decimal'}),['1.20']),'decimal')
 check(clockVoice(12,30)==='じゅうにじさんじゅっぷん'&&expression('＋',7,8)==='ななたすはちは？','speech')
 console.log('grade boundaries, coverage, vocabulary and input formats OK')
}`,ctx)
