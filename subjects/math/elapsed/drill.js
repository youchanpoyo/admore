// In introductory exercises, the bar groups the time into 5-minute blocks.
// If the interval crosses an hour the boundary has its own marker.
function elapsedBar(m,d,t,u){
 const x=j=>20+300*j/12
 const bars=seq(d/5).map(i=>'<rect x="'+x(i)+'" y="68" width="23" height="32" rx="3" fill="'+(m+i*5<60?'#20659d':'#087460')+'"/>').join('')
 const edge=x(d/5),boundary=x((60-m)/5)
 return caption(170,21,'ひとつが 5ふん','#184968',17)+caption(30,54,t,'#1d3541',18)+bars+
  '<path stroke="#173751" stroke-width="2" d="M20 58V105M'+edge+' 65V112"/>'+caption(Math.max(31,edge),136,u,'#1d3541',18)+
  (d+m>60?caption(Math.max(100,boundary),53,'ちょうど','#087460',14)+'<path d="M'+Math.max(100,boundary)+' 56L'+boundary+' 68" stroke="#087460" stroke-width="2"/>':'')
}
defineDrill('elapsed',()=>{
 const out=[]
 for(let h=1;h<=9;h++)for(let m=0;m<60;m+=5)for(const delta of [5,10,15,20,30,45,50,60,70,90,105,120]){
  const k=h+Math.floor((m+delta)/60),n=(m+delta)%60,t=h+':'+pad(m),u=k+':'+pad(n),id=h+'_'+m+'_'+delta
  const read=clockVoice(h,m),end=clockVoice(k,n),amount=minuteVoice(delta)
  const before=num(id+'c','まえの じこく',u+' の '+delta+minuteSuffix(delta)+'まえ',end+' の '+amount+'まえは？',[h,m],{fields:['じ','ふん'],delta:-delta,from:k*60+n})
  const after=num(id+'a','あとの じこく',t+' の '+delta+minuteSuffix(delta)+'ご',read+' の '+amount+'ごは？',[k,n],{fields:['じ','ふん'],delta,from:h*60+m})
  const interval=num(id+'b','かかった じかん',t+' から '+u+' まで なんぷん？',read+' から '+end+' まで、なんぷん？',delta,
   {unit:minuteSuffix(delta),from:h*60+m,to:k*60+n,explain:m+delta>60?(60-m)+' ＋ '+(m+delta-60)+' ＝ '+delta:'5ふんが '+delta/5+'こ'})
  if(delta<=60){
   interval.draw=()=>elapsedBar(m,delta,t,u)
   const times=[h,k===h?h+1:k].flatMap(hour=>[m,n,(n+5)%60,(n+10)%60].map(min=>hour+'じ '+min+'ふん'))
   out.push(asChoices(after,times),asChoices(interval,seq(12,1).map(i=>i*5)),before)
  }else out.push(after,interval,before)
 }
 return out
})
