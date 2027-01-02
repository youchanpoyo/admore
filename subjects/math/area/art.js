function areaGrid(w,h){
 const s=Math.min(28,280/w,125/h),x=180-w*s/2,y=86-h*s/2
 return seq(w*h).map(i=>'<rect x="'+(x+i%w*s)+'" y="'+(y+Math.floor(i/w)*s)+'" width="'+s+'" height="'+s+'" fill="'+(Math.floor(i/w)%2?'#99c8ed':'#c7efe6')+'" stroke="#245873"/>').join('')+caption(180,y-5,w)+caption(x-14,90,h)
}
