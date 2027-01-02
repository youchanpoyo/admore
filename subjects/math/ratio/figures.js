defineFigures('ratio',{
 sample:n=>[[2,3].map((k,i)=>seq(k*n).map(j=>'<rect x="'+(18+j*18)+'" y="'+(30+i*62)+'" width="17" height="38" fill="'+(i?'#176bad':'#d13e37')+'"/>').join('')).join(''),'2：3 ＝ '+n*2+'：'+n*3]
})
