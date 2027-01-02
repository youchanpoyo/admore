defineFigures('percent',{
 sample:n=>[seq(100).map(i=>'<rect x="'+(95+i%10*15)+'" y="'+(7+Math.floor(i/10)*15)+'" width="14" height="14" fill="'+(i<n*5?'#147969':'#daebed')+'"/>').join(''),n*5+' ます ＝ '+n/20+' ＝ '+n*5+'％']
})
