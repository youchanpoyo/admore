// Independent checks for the visual lessons and generated school exercises.
const ctx=require('./load.cjs')()
ctx.assert=require('node:assert/strict')
ctx.fs=require('node:fs')
require('node:vm').runInContext('('+check.toString()+')()',ctx)
function check(){
 let diagramsChecked=0,fractions=0,scenes=0
 for(const c of catalog){
  assert.ok(c.guide,c.id)
  const pages=JSON.parse(fs.readFileSync(c.guide,'utf8'))
  scenes+=pages.length
  assert.ok(pages.length>0,c.id)
  assert.equal(new Set(pages.map(p=>p.id)).size,pages.length,c.id)
  if(['readKanji','writeKanji'].includes(c.id)){
   for(let grade=1;grade<=6;grade++){
    const actual=pages.filter(p=>p.grade===grade).flatMap(p=>p.frames.map(f=>f.slice(0,2)))
    const expected=KANJI.filter(row=>row[0]===grade).map(([g,k,w,y])=>c.id==='readKanji'?[w,y]:[y,w])
    assert.deepEqual(actual,expected,c.id+' '+grade)
   }
  }
  if(c.id==='prefecture')assert.deepEqual(pages.flatMap(p=>seq(p.max-p.min+1,p.min)),seq(47))
  for(const q of c.build()){
   const key=c.id+' '+q.id
   if(q.draw){
    const s=q.draw()
    assert.match(s,/<(path|circle|text|rect|line|svg)/,key)
    assert.doesNotMatch(s,/NaN|undefined|Infinity/,key)
    diagramsChecked++
   }
   if(q.format==='fraction'){
    const [n,d]=q.parts.map(Number)
    assert.ok(n>=0&&d>0,key)
    assert.ok(numericMatch(q,[String(n*2),String(d*2)]),key)
    assert.ok(!numericMatch(q,[String(n),'0']),key)
    assert.ok(!numericMatch(q,[String(n+1),String(d)]),key)
    if(q.fractionCalc){
     const [a,b,op,x,y]=q.fractionCalc
     const result={'＋':a/b+x/y,'−':a/b-x/y,'×':a/b*x/y,'÷':a/b/(x/y)}[op]
     assert.ok(Math.abs(n/d-result)<1e-10,key)
    }
    fractions++
   }
   const v=Number(q.answer)
   if(q.scaled){
    const [a,op,b,k]=q.scaled
    assert.equal(Math.round(v*k),op==='＋'?a+b:a-b,key)
   }
   if(q.rounding){
    const [n,k]=q.rounding
    assert.equal(v,Math.floor((n+k/2)/k)*k,key)
   }
   if(q.factorPair){
    const [a,b,small]=q.factorPair
    let n=small?Math.max(a,b):Math.min(a,b)
    if(small){while(n%a||n%b)n++}
    else{while(a%n||b%n)n--}
    assert.equal(v,n,key)
   }
   if(q.percentOf)assert.equal(v*q.percentOf[1],q.percentOf[0]*100,key)
   if(q.portion)assert.equal(v*100,q.portion[0]*q.portion[1],key)
   if(q.circle){
    const [r,area]=q.circle
    assert.equal(Math.round(v*100),314*(area?r**2:2*r),key)
   }
   if(c.id==='mean'){
    const a=q.title.match(/\d+/g).map(Number).sort((x,y)=>x-y)
    const mode=a.find((n,i)=>a[i+1]===n)
    assert.equal(v,q.group==='平均'?a.reduce((x,y)=>x+y)/a.length:q.group==='中央値'?a[2]:mode,key)
   }
  }
 }
 console.log(scenes,'scenes,',diagramsChecked,'visual questions,',fractions,'fractions and school calculations OK')
}
