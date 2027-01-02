defineFigures('factors',{
 steps:n=>[seq(12,1).map(i=>caption(14+26*(i-1),40,i)+(i>n?'':(i%2?'':'<circle cx="'+(14+26*(i-1))+'" cy="75" r="10" fill="#126eb1"/>')+(i%3?'':'<rect x="'+(4+26*(i-1))+'" y="102" width="20" height="20" fill="#f3b11c"/>'))).join(''),n%6===0?n+' は公倍数！':'青は2の倍数、黄色は3の倍数']
})
