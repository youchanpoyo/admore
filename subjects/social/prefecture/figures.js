defineFigures('prefecture',{
r0:n=>mapStudy(n),
r1:n=>mapStudy(n),
r2:n=>mapStudy(n),
r3:n=>mapStudy(n),
r4:n=>mapStudy(n),
r5:n=>mapStudy(n),
r6:n=>mapStudy(n)
})

function mapStudy(n){
 const map=diagram({art:'map',index:n}).replace('<svg ','<svg x="0" y="0" width="340" height="164" ')
 return [map,JP[n][0]+'（'+prefReadings[n]+'）']
}
