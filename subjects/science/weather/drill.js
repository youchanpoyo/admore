defineDrill('weather',()=>{
 const topics=[
 [
  "雲と天気",
  [
   [
    "空にしめる雲の割合を表すのは？",
    "雲量"
   ],
   [
    "雲量1で雨も雪もない天気は？",
    "快晴"
   ],
   [
    "雲量5で雨も雪もない天気は？",
    "晴れ"
   ],
   [
    "雲量9で雨も雪もない天気は？",
    "くもり"
   ],
   [
    "空気の温度は？",
    "気温"
   ],
   [
    "雨の量をはかる器具は？",
    "雨量計"
   ]
  ]
 ],
 [
  "雲の動きと台風",
  [
   [
    "春や秋、日本付近で天気が変わることが多い向きは？",
    "西から東"
   ],
   [
    "宇宙から広い範囲の雲を観測するものは？",
    "気象衛星"
   ],
   [
    "雨の場所や強さを調べるのは？",
    "雨雲レーダー"
   ],
   [
    "強い風で海面が高くなる災害は？",
    "高潮"
   ],
   [
    "大雨で川の水があふれる災害は？",
    "こう水"
   ]
  ]
 ]
]
 const alternatives=[
  ["快晴", "晴れ", "くもり", "雨"],
  ["気温", "湿度", "雲量", "風速"],
  ["西から東", "東から西", "南から北", "北から南"],
  ["気象衛星", "雨量計", "温度計", "風向計"],
  ["高潮", "こう水", "じしん", "つなみ"]
 ]
 return topics.flatMap(([group,rows])=>[0].flatMap(i=>rows.map(pair=>{
  const answer=pair[1-i],title={"快晴": "快晴と晴れを分けるとき、雲量1で雨も雪もない天気は？"}[answer]||pair[i]
  const options=alternatives.find(set=>set.includes(answer))
  return pick(group+'-'+i+'-'+pair[0],group,title,title+'。あうのは どれ？',answer,options||rows.map(row=>row[1-i]),{count:options?.length===2?2:undefined,guide:'あうのは どれ？'})
 })))
})
