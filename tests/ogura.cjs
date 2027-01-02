const ctx=require('./load.cjs')('ogura')
ctx.assert=require('node:assert/strict')
require('node:vm').runInContext('('+check.toString()+')()',ctx)
function check(){
 const qs=unitsById.get('ogura').build()
 const by=new Map(qs.map(q=>[q.id,q]))
 assert.equal(by.size,900)
 const words=oguraPoems.map(p=>p.lines.join('').replace('あうことの','おおことの'))
 assert.equal(new Set(oguraPoems.map(wakaBottom)).size,100)
 for(const [i,p] of oguraPoems.entries()){
  assert.equal(p.n,i+1)
  assert.equal(p.lines.length,5)
  assert.equal(p.old.split(' ').length,5)
  assert.ok(p.meaning&&p.kana&&p.author)
  assert.ok(words[i].startsWith(p.key))
  assert.equal(words.filter(w=>w.startsWith(p.key)).length,1)
  assert.ok(words.filter(w=>w.startsWith(p.key.slice(0,-1))).length>=2)
  for(const mode in oguraModes){
   const q=by.get(mode+p.n)
   assert.equal(q.poem,p.n)
   if(q.pool)assert.equal(choiceSet(q,q.count||4).filter(x=>x===q.answer).length,1)
   if(mode==='gap')assert.equal(q.title.replace('［？］',q.answer),p.lines.join('　'))
  }
 }
 assert.deepEqual(seq(6,1).map(i=>oguraPoems.filter(p=>p.key.length===i).length),[7,42,37,6,2,6])
 assert.equal(wakaSequence.slice(0,7).map(p=>p.key).join(''),'むすめふさほせ')
 const songs={}
 for(let i=0;i<130;i++){
  const ms=+new Date(2026,0,1+i)
  const {ids,fresh}=wakaPlan(songs,dayKey(ms))
  assert.ok(ids.length<=18&&fresh.length<=3)
  assert.equal(new Set(ids).size,ids.length)
  const r={by,ids,times:[],miss:[]}
  wakaUpdate(songs,r,ms)
  const copy=JSON.stringify(songs)
  wakaUpdate(songs,r,ms)
  assert.equal(copy,JSON.stringify(songs))
 }
 assert.equal(Object.keys(songs).length,100)
 assert.ok(Object.values(songs).every(s=>s.recited))
 wakaUpdate(songs,{by,ids:['gap2'],miss:['gap2'],times:[1000]},Date.now())
 assert.equal(songs[2].retry,'gap')
 console.log('100 poems, 900 items, 130-day plan, recitation and mistakes OK')
}
