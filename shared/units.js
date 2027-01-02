function conversions(pairs){
 return pairs.flatMap(([large,small,k])=>seq(60,1).flatMap(x=>{
  const group=large+'・'+small
  function make(a,u,v,b,op){
   return num(u+a+v,group,a+' '+u+' = □ '+v,numberVoice(a)+unitNames[u]+' は なん'+unitNames[v]+'？',b,{unit:v,ratio:k,op,quantity:a,explain:'1 '+large+' = '+k+' '+small})
  }
  return [make(x,large,small,x*k,'×'),make(x*k,small,large,x,'÷')]
 }))
}
