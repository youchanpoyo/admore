defineFigures('money',{
 coins:n=>[seq(n+2).map(i=>{
 const x=i<2?137+i*66:54+(i-2)%5*58,y=i<2?30:i<7?88:138
 return '<circle cx="'+x+'" cy="'+y+'" r="23" fill="'+(i<2?'#ffd3a1':'#e3ecef')+'" stroke="#887c75"/>'+caption(x,y+6,i<2?10:1)
 }).join(''),'20 ＋ '+n+' ＝ '+(20+n)+'えん']
})
