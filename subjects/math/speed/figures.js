defineFigures('speed',{
 sample:n=>['<path d="M20 80H320" stroke="#d0e1e9" stroke-width="12"/><path d="M20 80h'+60*n+'" stroke="#1872b5" stroke-width="12"/>'+seq(6).map(i=>caption(20+i*60,117,i*40)+'<circle cx="'+(20+i*60)+'" cy="80" r="6" fill="#1e435a"/>').join('')+caption(170,47,'道のり（km）'),n+'時間で '+n*40+' km']
})
