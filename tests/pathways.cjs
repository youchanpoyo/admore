const ctx=require('./load.cjs')()
ctx.assert=require('node:assert/strict')
require('node:vm').runInContext('('+check.toString()+')()',ctx)
function check(){
 const totals=new Map()
 let tested=0
 for(const c of catalog){
  const bank=c.build()
  for(let level=c.min;level<=c.max;level++){
   if(c.drillMin&&level<c.drillMin)continue
   learner={birth:'2018-04-02',level}
   const rows=bank.filter(q=>inProgram(c,q))
   const stages=pathFor(c,rows,level)
   const context=c.id+' grade '+level
   assert.ok(stages.length>=2,context)
   assert.equal(new Set(stages.map(s=>s.key)).size,stages.length,context)
   const all=new Set(stages.flatMap(s=>s.items))
   const expected=rows.filter(q=>!c.graded||q.grade===level)
   assert.equal(all.size,expected.length,context)
   for(const q of expected)assert.ok(all.has(q),context+' '+q.id)
   for(const s of stages){
    assert.ok(s.items.length>=3,context+' '+s.key)
    for(const q of s.items){
     if(!q.pool)continue
     const choices=choiceSet(q,s.choices||4)
     assert.ok(choices.length>=2&&choices.includes(q.answer),context+' '+q.id)
     assert.equal(choices.length,new Set(choices).size)
    }
   }
   if(c.id==='circle'&&level===5)assert.ok(rows.every(q=>!q.circle[1]))
   if(c.id==='mean'&&level===5)assert.ok(rows.every(q=>q.group==='平均'))
   if(c.id==='div'&&level===3)assert.ok(rows.every(q=>{
    const [,a,b]=q.calc
    return a/b<10||Math.floor(a/10)%b===0&&a%10%b===0
   }))
   if(c.id==='english'&&level<5)assert.ok(rows.every(q=>q.kind!=='order'&&q.group!=='えいたんご'))
   if(level===2){
    if(c.id==='measure'){
     assert.ok(stages[0].items.every(q=>q.unit==='cm'))
     assert.ok(stages[1].items.every(q=>q.unit==='dL'))
     assert.ok(rows.every(q=>choiceSet(q,4).length===4))
     for(const q of rows.filter(q=>q.unit==='mm')){
      const marks=q.draw().match(/stroke="#243b48"/g)
      assert.equal(marks.length,11)
     }
    }
    if(c.id==='timeUnits'){
     assert.ok(rows.every(q=>q.kind==='text'&&!q.title.includes('168')))
     assert.ok(rows.some(q=>q.id==='じかんと ふん1false'&&q.answer==='60'))
     assert.ok(rows.some(q=>q.id==='にちと じかん1false'&&q.answer==='24'))
    }
    if(c.id==='length'||c.id==='volume'){
     const symbols=c.id==='length'?['m','mm','cm']:['mL','L','dL']
     assert.ok(stages[0].items.every(q=>q.group==='たんいの なまえ'))
     assert.ok(stages[1].items.every(q=>q.group==='たんいを えらぶ'))
     assert.ok(symbols.every(u=>stages[0].items.some(q=>q.answer===u)))
     assert.ok(rows.every(q=>q.kind==='text'&&!q.title.includes('43 L')&&!q.id.includes('km')))
     for(const q of rows.filter(q=>q.ratio)){
      assert.equal(choiceSet(q,4).length,4)
      assert.ok(q.op==='×'?q.quantity<=5:q.quantity===q.ratio)
     }
     if(c.id==='volume'){
      const litre=stages[2].items.find(q=>q.id==='L1mL')
      assert.equal(litre.answer,'1000')
      assert.deepEqual(litre.pool.map(Number).sort((a,b)=>a-b),[1,10,100,1000])
     }
    }
   }
   totals.set(c.id,stages.length)
   tested++
  }
 }
 console.log(totals.size,'lessons,',tested,'grade/lesson combinations,',Array.from(totals.values()).reduce((n,m)=>n+m,0),'steps at top levels OK')
}
