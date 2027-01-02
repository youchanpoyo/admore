defineDrill('hole',()=>{
 const out=[]
 for(const op of ['＋','−','×','÷'])for(let a=1;a<=9;a++)for(let b=1;b<=9;b++)for(const side of [0,1]){
  const left=op==='÷'?a*b:op==='−'?a+b:a,right=b
  const x=side?left:'□',y=side?'□':right,v=arithmetic(op,left,right)
  out.push(num(op+a+'_'+b+'_'+side,operator[op],x+' '+op+' '+y+' = '+v,(side?numberVoice(left):'しかく')+operator[op]+(side?'しかく':numberVoice(right))+'は'+numberVoice(v)+'。しかくは？',side?right:left,{calc:[op,left,right,side]}))
 }
 return out
})
