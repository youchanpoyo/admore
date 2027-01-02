defineDrill('tenths',()=>{
 const items=[]
 for(let a=1;a<50;a++)for(let b=1;b<20;b++)for(const op of ['＋','−']){
 const v=op==='＋'?a+b:a-b
 if(v<0)continue
 items.push(num(a+op+b,op==='＋'?'たす':'ひく',a/10+' '+op+' '+b/10,expression(op,a/10,b/10),v/10,{format:'decimal',explain:'0.1 が '+v+'こ',scaled:[a,op,b,10]}))
 }
 return items
})
