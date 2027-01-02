// Keep the old wording for dated reports. Earth's orbital viewpoint is not a grade 6 drill.
const oldOrbit='月が地球のまわりを回る運動は？'
unitsById.get('moon').archive=[{id:'月が光るわけ-0-'+oldOrbit,title:oldOrbit,answer:'公転',retired:true}]
defineDrill('moon',()=>{
 const topics=[
 [
  "月が光るわけ",
  [
   [
    "月の表面を照らす天体は？",
    "太陽"
   ],
   [
    "月の形が日ごとに変わって見えることは？",
    "満ち欠け"
   ],
   [
    "月の満ち欠けが一周するのは約何日？",
    "29.5日"
   ],
   [
    "月の明るい側と暗い側、太陽があるのはどちら？",
    "明るい側"
   ],
   [
    "月の表面にある丸いくぼみは？",
    "クレーター"
   ]
  ]
 ],
 [
  "月の形",
  [
   [
    "地球から見て太陽とほぼ同じ方向にある月は？",
    "新月"
   ],
   [
    "太陽とほぼ反対の方向にある丸い月は？",
    "満月"
   ],
   [
    "新月から満月へ向かう途中の半月は？",
    "上弦の月"
   ],
   [
    "満月から新月へ向かう途中の半月は？",
    "下弦の月"
   ],
   [
    "満月がのぼる方角はおよそどちら？",
    "東"
   ]
  ]
 ]
]
 const alternatives=[
  ["太陽", "地球", "火星", "金星"],
  ["29.5日", "7日", "14日", "365日"],
  ["新月", "満月", "上弦の月", "下弦の月"],
  ["東", "西", "南", "北"]
 ]
 return topics.flatMap(([group,rows])=>[0].flatMap(i=>rows.map(pair=>{
  const title=pair[i],answer=pair[1-i]
  if(answer==='明るい側')return pick('side',group,title,title,answer,['明るい側','暗い側'])
  const options=alternatives.find(set=>set.includes(answer))
  return pick(group+'-'+i+'-'+pair[0],group,title,title,answer,options||rows.map(row=>row[1-i]).filter(x=>x!=='明るい側'),{count:options?.length===2?2:undefined,guide:'あうのは どれ？'})
 })))
})
