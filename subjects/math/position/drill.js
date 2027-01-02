defineDrill('position',()=>{
 const out=[]
 for(let n=3;n<=10;n++)for(let i=0;i<n;i++)for(const right of [true,false]){
 const dir=right?'みぎ':'ひだり',title='あかは '+dir+'から なんばんめ？'
 out.push(num([n,i,+right].join('-'),'ならんだ かず',title,title,right?n-i:i+1,{record:title+'（'+n+'こ、ひだりから '+(i+1)+'）',unit:'ばんめ',draw:()=>seq(n).map(j=>'<circle cx="'+(170+31*(j-(n-1)/2))+'" cy="80" r="13" fill="'+(i===j?'#dc352a':'#217bc2')+'"/>').join('')}))
 }
 return out
})
