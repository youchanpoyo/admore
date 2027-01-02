defineDrill('forces',()=>{
 const topics=[
 [
  "じしゃく",
  [
   [
    "じしゃくに つく 金ぞくは？",
    "鉄"
   ],
   [
    "Nきょくと Sきょくを 近づけると？",
    "引き合う"
   ],
   [
    "Nきょくどうしを 近づけると？",
    "しりぞけ合う"
   ],
   [
    "自由に 回る じしゃくの 北を さす はしは？",
    "Nきょく"
   ],
   [
    "自由に 回る じしゃくの 南を さす はしは？",
    "Sきょく"
   ]
  ]
 ],
 [
  "光と 電気",
  [
   [
    "日光を はね返す 道具は？",
    "かがみ"
   ],
   [
    "光を さえぎると 後ろに できるのは？",
    "かげ"
   ],
   [
    "光を 一か所に 集める レンズの 道具は？",
    "虫めがね"
   ],
   [
    "かん電池と 豆電球を わに つないだ 電気の 通り道は？",
    "回路"
   ],
   [
    "電気を よく 通す 金ぞくの 線は？",
    "どう線"
   ]
  ]
 ]
]
 const alternatives=[
  ["鉄", "どう", "アルミニウム", "金"],
  ["引き合う", "しりぞけ合う"],
  ["Nきょく", "Sきょく"],
  ["かがみ", "虫めがね", "方位じしん", "温度計"],
  ["どう線", "毛糸", "たこ糸", "ゴムひも"],
  ["回路", "電池", "電球", "スイッチ"]
 ]
 return topics.flatMap(([group,rows])=>[0].flatMap(i=>rows.map(pair=>{
  const answer=pair[1-i],title={"かがみ": "平らな 面で 日光を はね返して、光を 当てる 道具は？", "どう線": "電気を よく 通すのは？"}[answer]||pair[i]
  const original=answer==='どう線'?'電気を よく 通すのは 紙・木・ゴム・どう線の どれ？':pair[0]
  const options=alternatives.find(set=>set.includes(answer))
  return pick(group+'-'+i+'-'+original,group,title,title+'。あうのは どれ？',answer,options||rows.map(row=>row[1-i]),{count:options?.length===2?2:undefined,guide:'あうのは どれ？'})
 })))
})
