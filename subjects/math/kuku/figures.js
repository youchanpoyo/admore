defineFigures('kuku',{
 row1:n=>plates(1,n),
 row2:n=>plates(2,n),
 row3:n=>plates(3,n),
 row4:n=>plates(4,n),
 row5:n=>plates(5,n),
 row6:n=>plates(6,n),
 row7:n=>plates(7,n),
 row8:n=>plates(8,n),
 row9:n=>plates(9,n)
})

function plates(size,n){
 const art=seq(n).map(i=>{
  const x=18+(i%3)*105,y=3+Math.floor(i/3)*54
  return '<rect x="'+x+'" y="'+y+'" width="93" height="48" rx="14" fill="#e0f2fb" stroke="#5599bc"/>'+seq(size).map(j=>'<circle cx="'+(x+19+(j%3)*27)+'" cy="'+(y+10+Math.floor(j/3)*14)+'" r="6" fill="#d65725"/>').join('')
 }).join('')
 return [art,size+' × '+n+' ＝ '+(size*n)]
}
