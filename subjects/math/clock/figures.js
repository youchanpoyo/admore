defineFigures('clock',{
 hour:n=>clockExample(n,0),half:n=>clockExample(n===12?8:7,n*5%60),minute:n=>clockExample(7,n)
})
