;(()=>{
 const pictures=bySkill(['なまえから えを えらぶ','ふたつ さがす','おとや かたちで','えから なまえを えらぶ'],q=>
  q.group==='えらぶ'?0:q.row?1:q.group==='なまえ'?3:2,[2,3,4,4])
 Object.assign(coursePaths,{
  animals:pictures,produce:pictures,rides:pictures,daily:pictures,colors:pictures,shapes:pictures,
  seaLife:pictures,birds:pictures,littleLife:pictures,plants:pictures,meals:pictures,
  bodyParts:concepts,matching:concepts,helpers:concepts,uses:concepts,school:recognition,riddles:recognition,
  location:bySkill(['うえ・した','みぎ・ひだり'],q=>/うえ|した/.test(q.title)?0:1),
  paint:recognition,
  seasons:bySkill(['きせつの ようす','つきと きせつ','ぎょうじと きせつ'],q=>Math.floor(Number(q.id.slice(1))/4),[2,3,4])
 })
})()
