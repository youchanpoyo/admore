// Cross-check the learner's prompt, not the generator ID. Run together with
// content, school, ogura, pathways and the small-screen sweep in audit.py.
const ctx=require('./load.cjs')()
ctx.assert=require('node:assert/strict')
require('node:vm').runInContext('('+audit.toString()+')()',ctx)
function audit(){
 let total=0,math=0
 const scale={mm:1,cm:10,m:1000,km:1000000,g:1,kg:1000,t:1000000,mL:1,dL:100,L:1000}
 const gradeCount={},table=[]
 for(const c of catalog){
  const rows=c.build(),seen=new Map(),valid=new Set()
  const counts={}
  for(let grade=c.min;grade<=6;grade++){
   if(grade<(c.drillMin||-1))continue
   learner={level:grade,birth:'2018-02-01'}
   const set=rows.filter(q=>inProgram(c,q))
   for(const q of set){
    assert.ok(!q.grade||q.grade<=grade)
    if(!valid.has(q.id))counts[grade]=(counts[grade]||0)+1
    valid.add(q.id)
   }
  }
  assert.equal(valid.size,rows.length,c.id+' unreachable')
  for(const q of rows){
   const id=c.id+'/'+q.id,answer=q.answer
   const check=x=>assert.ok(x,id)
   const eq=(a,b)=>assert.equal(a,b,id)
   const context=JSON.stringify([q.title,q.guide,q.listen||q.sound?q.say:null,q.sound,q.fallback,q.art,q.index,q.h,q.m,q.values,q.pic,q.n,q.shown,q.paint,q.pairs,q.counts,q.counts?q.pool:null,q.strip,q.row,q.draw?.(),q.grid,q.sequence,q.tray,q.ten,q.tokens?.slice().sort(),q.unit])
   check(!/NaN|undefined|Infinity/.test(context))
   if(seen.has(context))eq(seen.get(context),answer)
   seen.set(context,answer)
   if(q.pool||q.grid){
    const choices=q.grid||choiceSet(q,q.count||4)
    eq(choices.filter(x=>x===answer).length,1)
    eq(new Set(choices.map(x=>String(x).trim())).size,choices.length)
    check(choices.every(x=>String(x).trim()))
   }
   if(q.kind==='order')eq(q.tokens.join(''),answer.replaceAll(' ',''))
   if(q.kind==='number'){
    check(numericMatch(q,q.parts))
    q.parts.forEach((part,i)=>{
     const wrong=q.parts.slice();wrong[i]=String(+part+1)
     check(!numericMatch(q,wrong))
    })
   }
   if(c.subject!=='数')continue
   math++
   const n=+answer
   if(q.calc){
    const [op,a,b,side]=q.calc
    if(c.id==='hole')eq(n,[a,b][side])
    else if(op==='÷'){
     const [k,r=0]=q.parts.map(Number)
     eq(k*b+r,a);check(r>=0&&r<b)
    }else eq(n,op==='＋'?a+b:op==='−'?a-b:a*b)
   }
   if(q.ratio){
    const [v,u,,w]=q.title.split(' ').filter(t=>t!=='＝')
    eq(+v*scale[u],n*scale[w])
   }
   if(q.id.toString().match(/^(symbol|back)-/)){
    const [a,u,,b]=q.title.split(' ')
    eq(+a*scale[u],+b*scale[answer])
   }
   if(q.shown||q.art==='count')eq(n,q.n)
   if(c.id==='count'&&q.row)eq(n,q.row.filter(x=>x===q.title.split('だけ')[0]).length)
   if(q.ten)eq(n+q.ten[0],q.ten[1])
   if(q.tray)eq(n+q.tray.filled,q.tray.n)
   if(c.id==='stories'){
    const [a,b]=q.title.match(/\d+/g).map(Number)
    eq(n,q.group==='あわせる'?a+b:a-b)
   }
   if(c.id==='position'){
    const [count,pos,right]=q.id.split('-').map(Number)
    eq(n,right?count-pos:pos+1)
   }
   if(c.id==='hundred'){
    const [a,b]=q.title.match(/\d+/g).map(Number)
    eq(n,b!=null?10*Number(q.title.match(/\d+/g)[1])+Number(q.title.match(/\d+/g)[3]):a+(q.title.includes('つぎ')?1:-1))
   }
   if(c.id==='placeValue'){
    const [v,k]=q.id.split('-').map(Number)
    eq(n,Math.floor(v/10**(3-k))%10)
   }
   if(c.id==='measure'){
    const v=+q.id.match(/\d+/)[0]
    eq(n,q.unit==='mL'?v*100:v)
    const art=q.draw()
    if(q.unit.endsWith('L'))eq(+art.match(/y="(\d+)"/)[1],152-v*14)
    else eq(+art.match(/M30 49H(\d+)/)[1],30+28*((v-1)%10+1))
   }
   if(c.id==='timeUnits'){
    if(q.id.startsWith('hand'))eq(n,+q.title.match(/じ(\d+)[ふぷ]ん/)[1])
    if(q.id.startsWith('seconds'))eq(n*(q.unit==='びょう'?1:60),parseInt(q.title)*(q.unit==='びょう'?60:1))
    if(['にちと じかん','じかんと ふん'].includes(q.group)){
     const minutes=u=>u==='にち'?1440:u==='じかん'?60:1
     eq(n*minutes(q.unit),parseInt(q.title)*minutes(q.title.split(' ')[0].replace(/^\d+/,'')))
    }
   }
   if(c.id==='elapsed'){
    const [h,m,d]=q.id.slice(0,-1).split('_').map(Number)
    if(q.to)eq(n,d)
    else eq(+q.parts[0]*60+Number(q.parts[1]),60*h+m+(q.delta<0?0:d))
   }
   if(q.art==='clock')eq(q.h*60+q.m,60+Number(q.id))
   if(c.id==='parts'&&q.draw){
    const art=q.draw()
    eq((art.match(/#2b88cb/g)||[]).length,+q.parts[0])
    eq((art.match(/<rect /g)||[]).length,+q.parts[1])
   }
   if(c.id==='angle'&&q.draw)eq(n,parseInt(q.id.slice(3)))
   if(c.id==='factors'&&!q.factorPair)eq(answer,parseInt(q.title)%2?'奇数':'偶数')
  }
  total+=rows.length
  gradeCount[c.subject]=(gradeCount[c.subject]||0)+rows.length
  table.push([c.id,c.name,rows.length,...seq(8,-1).map(g=>counts[g]||0)])
 }
 for(const row of table)console.log('| '+row.join(' | ')+' |')
 console.log(catalog.length,total,math,JSON.stringify(gradeCount))
}
