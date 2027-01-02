defineDrill('mean',()=>{
 const out=[]
 for(let a=2;a<=30;a++)for(let n=1;n<=6;n++){
 const b=a+n,c=a+2*n
 out.push(num('avg'+a+'-'+n,'平均',[b+1,a,c-1].join('、')+' の平均は？',[b+1,a,c-1].join('、')+'の へいきんは？',b,{calc:['÷',a+b+c,3],explain:'合計 '+(a+b+c)+' ÷ 3'}))
 const data=[a,b,b+1,c+2,c+3]
 out.push(num('mid'+a+'-'+n,'中央値',[data[3],a,b,data[4],b+1].join('、')+' の中央値は？',[data[3],a,b,data[4],b+1].join('、')+'の ちゅうおうちは？',b+1,{grade:6,explain:data.join('、')+' の中央'}))
 out.push(num('mode'+a+'-'+n,'最頻値',[b,c,a,b,c+1].join('、')+' の最頻値は？',[b,c,a,b,c+1].join('、')+'の さいひんちは？',b,{grade:6,explain:b+' が2回'}))
 }
 return out
})
