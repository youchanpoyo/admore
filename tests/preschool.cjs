const vm=require('node:vm')
const ctx=require('./load.cjs')()
ctx.assert=require('node:assert/strict')
vm.runInContext(`{
 for(const level of [-1,0]){
  let count=0,items=0
  for(const c of catalog.filter(c=>c.min<=level&&c.max>=level)){
   count++
   const qs=preschoolItems(c,c.build(),level)
   items+=qs.length
   assert.ok(qs.length>=20,c.id)
   const ids=qs.map(q=>q.id)
   for(const random of [0,1]){
    let state=null
    const rounds=[]
    let previous=[]
    for(let i=0;i<Math.ceil(3*ids.length/10);i++){
     const batch=preschoolBatch(ids,10,random,state)
     assert.equal(new Set(batch.ids).size,10,c.id)
     assert.ok(batch.ids.every(k=>!previous.includes(k)),c.id+' consecutive repeat')
     rounds.push(...batch.ids)
     previous=batch.ids
     state=JSON.parse(JSON.stringify(batch.state))
    }
    for(let i=0;i<3;i++)assert.equal(new Set(rounds.slice(i*ids.length,(i+1)*ids.length)).size,ids.length,c.id+' cycle')
   }
  }
  console.log('level',level,count,'units',items,'automatic prompts, 3 passes in both orders OK')
 }
 for(const size of [1,4,5,9,10,11,13,15,19,20,21,29,40]){
  const ids=seq(size)
  for(const n of [0,5,10,20,50]){
   let state=null
   for(let i=0;i<10;i++){
    const {ids:out,state:s}=preschoolBatch(ids,n,1,state)
    assert.equal(new Set(out).size,Math.min(size,n||size))
    state=s
   }
  }
 }
 const legacy={range:'6〜10',count:5,random:1}
 preschoolSettings({id:'digits'},legacy,['0〜5','6〜10'])
 assert.equal(legacy.count,10)
 assert.equal(legacy.range,'auto')
 legacy.count=5
 preschoolSettings({id:'digits'},legacy,['0〜5','6〜10'])
 assert.equal(legacy.count,5)
 assert.ok(MEDIA['icon:みかん']&&MEDIA['icon:たまご'])
}`,ctx)
