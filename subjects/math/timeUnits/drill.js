defineDrill('timeUnits',()=>{
 const items=[]
 for(const [group,u,v,m,max] of [['じかんと ふん','じかん','ふん',60,12],['にちと じかん','にち','じかん',24,7]]){
  for(let x=1;x<=max;x++)for(const rev of [false,true]){
   const [a,b,k,w]=rev?[m*x,x,v,u]:[x,m*x,u,v]
   items.push(num(group+x+rev,group,a+k+' は なん'+w+'？',a+k+'は なん'+w+'？',b,{unit:w,explain:'1'+u+' ＝ '+m+v,answerSay:b+w}))
  }
 }
 return items
})
