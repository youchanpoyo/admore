defineFigures('timeUnits',{
 clock:n=>[clockExample(n===12?4:3,n*5%60)[0],n*5+'ふん'+(n===12?' ＝ 1じかん':'')],day:n=>[seq(24).map(i=>'<rect x="'+(14+i%12*26)+'" y="'+(32+Math.floor(i/12)*66)+'" width="23" height="35" fill="'+(i<n?(i<12?'#df992a':'#226dac'):'#e0eded')+'"/>').join('')+caption(170,24,'ごぜん')+caption(170,91,'ごご'),n+'じかん'+(n===24?' ＝ 1にち':'')]
})
