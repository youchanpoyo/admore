defineDrill('unlike',()=>{
 const out=[]
 for(let b=2;b<=9;b++)for(let d=2;d<=9;d++)if(b!==d)
 for(let a=1;a<b;a++)for(let c=1;c<d;c++){
 if(commonFactor(a,b)>1||commonFactor(c,d)>1)continue
 out.push(fractionProblem(a,b,'＋',c,d,'たし算'))
 if(a*d>b*c)out.push(fractionProblem(a,b,'−',c,d,'ひき算'))
 }
 return out
})
