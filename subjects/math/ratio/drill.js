defineDrill('ratio',()=>{
 const out=[]
 for(let a=1;a<=8;a++)for(let b=1;b<=9;b++)if(a!==b)for(let n=2;n<=9;n++){
 if(a===n)continue
 out.push(num(a+'-'+b+'-'+n,'等しい比',a+'：'+b+' ＝ '+a*n+'：□',a+'たい'+b+'は、'+a*n+'たい いくつ？',b*n,{calc:['×',b,n],explain:'両方を '+n+' 倍する'}))
 out.push(num('p'+a+'-'+b+'-'+n,'比例',a+' m で '+a*b+' g の同じ太さの針金。'+n+' m は何g？',a+'めーとるで'+a*b+'ぐらむの おなじふとさのはりがね。'+n+'めーとるは なんぐらむ？',n*b,{unit:'g',calc:['×',b,n],explain:'1 m は '+b+' g'}))
 }
 return out
})
