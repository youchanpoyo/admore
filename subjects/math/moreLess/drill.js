defineDrill('moreLess',()=>{
 const out=[]
 for(let a=1;a<=5;a++)for(let b=1;b<=5;b++)if(a!==b)for(const more of [true,false]){
  const title=more?'おおいのは？':'すくないのは？'
  out.push(pick([a,b,+more].join('-'),more?'おおい':'すくない',title,title,(a>b)===more?'りんご':'いちご',['りんご','いちご'],{kind:'image',pairs:[a,b],explain:'りんご '+a+'こ・いちご '+b+'こ'}))
 }
 for(const objects of [['ねこ','いぬ','りす'],['かに','えび','さかな'],['いちご','りんご','てんとうむし']]){
  for(let n=1;n<=4;n++)for(let i=0;i<3;i++)for(const high of [false,true]){
   const counts=seq(3).map(j=>n+(i+j)%3)
   const target=high?n+2:n
   const title=high?'いちばん おおいのは？':'いちばん すくないのは？'
   const record=objects.map((k,j)=>k+counts[j]).join('・')
   out.push(pick(objects[0]+n+i+Number(high),high?'おおい':'すくない',title,title,objects[counts.indexOf(target)],objects,
    {kind:'image',counts,record:title+record,explain:record}))
  }
 }
 return out
})
