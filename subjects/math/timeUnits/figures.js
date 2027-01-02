defineFigures('timeUnits',{
 clock:n=>[clockExample(n===12?4:3,n*5%60)[0],n*5+minuteSuffix(n*5)+(n===12?' ＝ 1じかん':'')],day:n=>[seq(24).map(i=>'<rect x="'+(14+i%12*26)+'" y="'+(32+Math.floor(i/12)*66)+'" width="23" height="35" fill="'+(i<n?(i<12?'#df992a':'#226dac'):'#e0eded')+'"/>').join('')+caption(170,24,'ごぜん')+caption(170,91,'ごご'),n+'じかん'+(n===24?' ＝ 1にち':'')],
 seconds:n=>[clockExample(3,n/6)[0].replace('</svg>','<path d="M100 100V12" stroke="#b33426" stroke-width="3" transform="rotate('+n*60+' 100 100)"/></svg>')+caption(47,83,n*10+'びょう'),n===6?'60びょう ＝ 1ぷん':'あと '+(60-n*10)+'びょうで 1ぷん']
})
