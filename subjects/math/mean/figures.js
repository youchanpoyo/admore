defineFigures('mean',{
 sample:n=>[[7-n,5,3+n].map((v,i)=>seq(v).map(j=>'<rect x="'+(60+i*80)+'" y="'+(122-17*j)+'" width="55" height="16" fill="#2078b8"/>').join('')+caption(88+i*80,157,v)).join('')+'<path d="M42 53H300" stroke="#ae251e" stroke-dasharray="4 3"/>','合計 15 ÷ 3 ＝ 平均 5'],
 median:n=>{
  const a=n===2?[2,2,6,8]:[2,2,5,7,9]
  const graphic=a.map((v,i)=>{
   const hit=n===0?i===2:n===1?i<2:i===1||i===2
   const x=170+(i-(a.length-1)/2)*61
   return '<rect x="'+(x-26)+'" y="50" width="52" height="58" rx="10" fill="'+(hit?'#126654':'#e3edf6')+'"/>'+caption(x,88,v,hit?'white':'#203950',26)
  }).join('')
  return [graphic+caption(170,138,['まん中の値','同じ数を数える','まん中の二つの平均'][n]),['中央値は 5','2 が2回でいちばん多い。最頻値は 2','中央値は (2 ＋ 6) ÷ 2 ＝ 4'][n]]
 }
})
