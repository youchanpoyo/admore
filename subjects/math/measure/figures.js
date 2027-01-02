defineFigures('measure',{
 ruler:n=>[measureRuler(n),Math.floor(n/10)+' cm '+n%10+' mm ＝ '+n+' mm'],cup:n=>[measureCup(n),n+' dL ＝ '+100*n+' mL']
})
