defineDrill('factors',()=>{
 const out=[]
 for(let a=2;a<=20;a++)for(let b=a+1;b<=24;b++){
 const gcd=commonFactor(a,b)
 for(const small of [true,false]){
 const name=small?'最小公倍数':'最大公約数'
 out.push(num(name+a+'-'+b,name,a+' と '+b+' の'+name+'は？',a+'と'+b+'の'+(small?'さいしょうこうばいすう':'さいだいこうやくすう')+'は？',small?a*b/gcd:gcd,{factorPair:[a,b,small],explain:small?'両方の倍数で、一番小さい正の数':'両方をわり切れる一番大きい数'}))
 }
 }
 for(const n of seq(100)){
 const even=n%2===0
 out.push(pick('p'+n,'偶数と奇数',n+' はどちら？',numberVoice(n)+'は、ぐうすう、きすうのどちら？',even?'偶数':'奇数',['偶数','奇数'],{answerSay:even?'ぐうすう':'きすう',explain:even?'2でわり切れる':'2でわると1あまる'}))
 }
 return out
})
