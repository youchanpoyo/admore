defineFigures('weight',{
 scale:n=>['<rect x="18" y="40" width="304" height="78" rx="10" fill="#eef6fc"/>'+seq(21).map(i=>'<path d="M'+(30+14*i)+' 49v'+(i%5?14:26)+'" stroke="#21465b" stroke-width="2"/>'+(i%5?'':caption(30+14*i,102,i*100))).join('')+'<path d="M'+(30+n*14)+' 45l-8 -18h16z" fill="#d94428"/>',n*100+' g ＝ '+Math.floor(n/10)+' kg '+(n%10)*100+' g']
})
