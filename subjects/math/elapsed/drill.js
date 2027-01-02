defineDrill('elapsed',()=>{
 const out=[]
 for(let h=1;h<=9;h++)for(let m=0;m<60;m+=5)for(const delta of [5,10,15,20,30,45,50,60,70,90,105,120]){
  const k=h+Math.floor((m+delta)/60),n=(m+delta)%60,t=h+':'+pad(m),u=k+':'+pad(n),id=h+'_'+m+'_'+delta
  const read=clockVoice(h,m),end=clockVoice(k,n),amount=clockVoice(1,delta).replace('いちじ','')
  out.push(num(id+'a','あとの じこく',t+' の '+delta+'ふんご',read+' の '+amount+'ごは？',[k,n],{fields:['じ','ふん'],delta,from:h*60+m}))
  out.push(num(id+'b','かかった じかん',t+' → '+u,read+' から '+end+' まで、なんぷん？',delta,{unit:'ふん',from:h*60+m,to:k*60+n}))
  out.push(num(id+'c','まえの じこく',u+' の '+delta+'ふんまえ',end+' の '+amount+'まえは？',[h,m],{fields:['じ','ふん'],delta:-delta,from:k*60+n}))
 }
 return out
})
