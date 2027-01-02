defineFigures('tenths',{
 sample:n=>[seq(20).map(i=>'<rect x="'+(20+i%10*30)+'" y="'+(20+Math.floor(i/10)*65)+'" width="29" height="50" fill="'+(i<n?'#217ab6':'#dee9f2')+'"/>').join(''),'0.1 が '+n+'こで '+n/10]
})
