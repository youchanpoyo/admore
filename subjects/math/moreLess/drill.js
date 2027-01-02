defineDrill('moreLess',()=>{
 const out=[]
 for(let a=1;a<=5;a++)for(let b=1;b<=5;b++)if(a!==b)for(const more of [true,false]){
  const title=more?'おおいのは？':'すくないのは？'
  out.push(pick([a,b,+more].join('-'),more?'おおい':'すくない',title,title,(a>b)===more?'りんご':'いちご',['りんご','いちご'],{kind:'image',pairs:[a,b],explain:'りんご '+a+'こ・いちご '+b+'こ'}))
 }
 return out
})
