function divide(remainder){
 const out=[]
 for(let b=1;b<=9;b++)for(let k=0;k<=(remainder?19:99);k++)for(let r=remainder?1:0;r<(remainder?b:1);r++){
  const a=b*k+r
  if(a>99||remainder&&!k)continue
  const group=k>9?'2けたの こたえ':'1けたの こたえ'
  out.push(num(a+'_'+b,group,a+' ÷ '+b,expression('÷',a,b),remainder?[k,r]:k,{grade:k>9&&(remainder||Math.floor(a/10)%b!==0||a%10%b!==0)?4:3,fields:remainder?['',' あまり']:undefined,calc:['÷',a,b],explain:b+' × '+k+(r?' ＋ '+r:'')+' = '+a}))
 }
 return out
}
