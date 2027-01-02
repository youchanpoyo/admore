defineDrill('living',()=>{
 const topics=[
 [
  "衣服の手入れ",
  [
   [
    "洗う前に中身を取り出す場所は？",
    "ポケット"
   ],
   [
    "洗い方を決めるときに見るものは？",
    "洗たく表示"
   ],
   [
    "衣服のよごれを落とすために適量を使うものは？",
    "洗剤"
   ],
   [
    "洗剤を水で洗い流す作業は？",
    "すすぎ"
   ],
   [
    "洗った衣服から余分な水を取りのぞく作業は？",
    "脱水"
   ]
  ]
 ],
 [
  "住まいと環境",
  [
   [
    "室内の空気を外の空気と入れかえることは？",
    "換気"
   ],
   [
    "夏に窓の外で日ざしをさえぎる道具は？",
    "すだれ"
   ],
   [
    "冬に窓から熱が逃げるのを防ぐ厚い布は？",
    "カーテン"
   ],
   [
    "暗い机の手元を明るくする道具は？",
    "電気スタンド"
   ],
   [
    "空気中の水分の多さを表すのは？",
    "湿度"
   ],
   [
    "部屋の温度を調べる道具は？",
    "温度計"
   ]
  ]
 ]
]
 const alternatives=[
  ["すすぎ", "脱水", "乾そう", "洗い"],
  ["温度計", "湿度計", "時計", "体温計"]
 ]
 return topics.flatMap(([group,rows])=>[0].flatMap(i=>rows.map(pair=>{
  const title=pair[i],answer=pair[1-i]
  const options=alternatives.find(set=>set.includes(answer))
  return pick(group+'-'+i+'-'+pair[0],group,title,title+'。あうのは どれ？',answer,options||rows.map(row=>row[1-i]),{count:options?.length===2?2:undefined,guide:'あうのは どれ？'})
 })))
})
