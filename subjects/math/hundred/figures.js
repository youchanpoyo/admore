defineFigures('hundred',{
 bundle:n=>[seq(100).map(i=>'<circle cx="'+(44+28*Math.floor(i/10))+'" cy="'+(12+15*(i%10))+'" r="6" fill="'+(i>=n?'#e0e9ee':i<n-n%10?'#246caf':'#eb9421')+'"/>').join(''),'10が '+Math.floor(n/10)+'こ、1が '+n%10+'こで '+n]
})
