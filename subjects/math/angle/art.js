function angleFace(deg){
 const polar=(r,a)=>[170+r*Math.cos(Math.PI*a/180),151-r*Math.sin(Math.PI*a/180)]
 return '<path d="M25 151a145 145 0 0 1 290 0Z" fill="#e6f0f7" stroke="#385777"/>'+
  seq(37).map(n=>n*5).map(i=>'<path d="M'+polar(145,i)+'L'+polar(i%10===0?128:i%5?133:140,i)+'" stroke="#36516a"/>').join('')+
  '<path d="M320 151H170L'+polar(150,deg)+'" stroke="#c83828" stroke-width="3" fill="none"/><circle cx="170" cy="151" r="4" fill="#1b4050"/>'+seq(13).map(i=>caption(...polar(113,i*15).map((v,k)=>v+4*k),i*15,'#123659',13).replace('<text ','<text paint-order="stroke" stroke="white" stroke-width="3" ')).join('')
}
