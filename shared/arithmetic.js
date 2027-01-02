function drill(op){
 const data=[]
 function add(a,b,g){
  const v=arithmetic(op,a,b)
  data.push(num(a+'_'+b,g,a+' '+op+' '+b,expression(op,a,b),v,{calc:[op,a,b],grade:g==='2けた'?2:g==='3けた'?3:0}))
 }
 for(let a=0;a<=20;a++)for(let b=0;b<=10;b++){
  const v=arithmetic(op,a,b)
  if(v<0||v>20||op==='＋'&&a>10)continue
  const simple=op==='＋'?v<=10:a<=10
  const carry=op==='＋'?a<10&&b<10&&v>=10:b>a%10
  add(a,b,simple?'10まで':carry?op==='＋'?'くりあがり':'くりさがり':'20まで')
 }
 for(let a=21;a<=99;a++)for(let b=11;b<=36;b++){
  const v=arithmetic(op,a,b)
  if(v<0||v>99)continue
  add(a,b,'2けた')
 }
 for(let a=103;a<=943;a+=7)for(let b=101;b<=331;b+=23){
  const v=arithmetic(op,a,b)
  if(v>=0&&v<1000)add(a,b,'3けた')
 }
 return data
}
