defineFigures('position',{
 line:n=>[seq(7,1).map(i=>'<circle cx="'+(2+42*i)+'" cy="74" r="16" fill="'+(i===n?'#dc352a':'#217bc2')+'"/>'+caption(2+42*i,115,i)).join(''),'ひだりから '+n+'ばんめ、みぎから '+(8-n)+'ばんめ']
})
