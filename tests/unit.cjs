// Run one selected lesson with only its direct dependencies.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const id=process.argv[2]
const ctx=require('./load.cjs')(id)
const units=vm.runInContext('catalog',ctx)
for(const unit of units.filter(c=>!id||c.id===id)){
 const qs=unit.build()
 assert.ok(qs.length)
 assert.equal(qs.length,new Set(qs.map(q=>q.id)).size)
 if(!unit.guide)continue
 const pages=JSON.parse(fs.readFileSync(unit.guide,'utf8'))
 const views=vm.runInContext('diagrams',ctx).get(unit.id)
 assert.deepEqual(pages.map(p=>p.id),Object.keys(views))
 for(const p of pages){
  assert.ok(p.title&&p.intro&&p.note&&p.more&&p.less)
  assert.ok(p.min<=p.start&&p.start<=p.max&&p.min<p.max)
  assert.ok(p.grade>=unit.min&&p.grade<=unit.max)
  for(let i=p.min;i<=p.max;i++){
   const [graphic,description]=views[p.id](i)
   assert.match(graphic,/<(rect|circle|path)/)
   assert.doesNotMatch(graphic+description,/NaN|undefined|Infinity/)
   assert.ok(description.length)
  }
 }
 console.log(unit.id,qs.length,'drill items,',pages.length,'scenes OK')
}
