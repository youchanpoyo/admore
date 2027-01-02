defineDrill('parts',()=>{
 const out=[]
 for(let d=2;d<=10;d++)for(let a=1;a<=d;a++){
 out.push(num(a+'of'+d,'図から よむ','青い ところを 分数で 表そう','あおい ところを ぶんすうで あらわそう',[a,d],{format:'fraction',draw:()=>seq(d).map(i=>'<rect x="'+(20+300*i/d)+'" y="38" width="'+300/d+'" height="88" stroke="#1c4662" fill="'+(i<a?'#2b88cb':'#fff')+'"/>').join(''),record:d+'等分の '+a+'こ',explain:d+'つに 分けた うちの '+a+'こ'}))
 for(let b=1;b<d;b++)for(const sign of ['＋','−']){
 const c=sign==='＋'?a+b:a-b
 if(c<1||c>d)continue
 out.push(num([a,d,sign,b].join('_'),'同じ 分母',a+'/'+d+' '+sign+' '+b+'/'+d,d+'ぶんの'+a+operator[sign]+d+'ぶんの'+b+'は？',[c,d],{grade:a===d?4:3,format:'fraction',fractionCalc:[a,d,sign,b,d],explain:'1/'+d+' が '+c+'こ'}))
 }
 }
 return out
})
