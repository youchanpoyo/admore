defineFigures('rounding',{
 point:n=>['<path d="M30 90H310" stroke="#134777" stroke-width="2"/>'+seq(11).map(i=>'<path d="M'+(30+i*28)+' 82v16" stroke="#134777"/>'+caption(30+i*28,118,i+20,undefined,13)).join('')+'<circle cx="'+(30+28*(n-20))+'" cy="90" r="7" fill="#cb3929"/>'+caption(30+28*(n-20),64,n),n+' → '+Math.round(n/10)*10]
})
