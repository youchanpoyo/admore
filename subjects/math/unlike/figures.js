defineFigures('unlike',{
 common:n=>{
 const strip=(y,d,b,color)=>seq(d).map(i=>'<rect x="'+(20+300*i/d)+'" y="'+y+'" width="'+300/d+'" height="36" fill="'+(i<b?color:'#eff6fa')+'" stroke="#285370"/>').join('')
 const sum=n===2?seq(6).map(i=>'<rect x="'+(20+50*i)+'" y="116" width="50" height="36" fill="'+(i<3?'#1782cd':i<5?'#f7ab29':'#eff6fa')+'" stroke="#285370"/>').join(''):''
 return [strip(10,n?6:2,n?3:1,'#1782cd')+strip(63,n?6:3,n?2:1,'#f7ab29')+sum,['1/2 と 1/3','3/6 と 2/6','合わせて 5/6'][n]]
 }
})
