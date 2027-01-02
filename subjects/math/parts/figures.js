defineFigures('parts',{
 sample:n=>[seq(5).map(i=>'<rect x="'+(20+60*i)+'" y="38" width="60" height="88" stroke="#1c4662" fill="'+(i<n?'#2b88cb':'#fff')+'"/>').join(''),'1/5 が '+n+'こで '+n+'/5']
})
