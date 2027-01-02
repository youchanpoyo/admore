defineDrill('fractionOps',()=>{
 const out=[]
 for(let b=2;b<=9;b++)for(let d=2;d<=9;d++)
 for(let a=1;a<b;a++)for(let c=1;c<d;c++){
 if(commonFactor(a,b)>1||commonFactor(c,d)>1)continue
 for(const op of ['×','÷'])out.push(fractionProblem(a,b,op,c,d,op==='×'?'かけ算':'わり算'))
 }
 return out
})
