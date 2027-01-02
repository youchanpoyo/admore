defineDrill('production',()=>{
 const topics=[
 [
  "食料生産",
  [
   [
    "乳牛を育て牛乳を生産する仕事は？",
    "酪農"
   ],
   [
    "魚をいけすなどで育てる漁業は？",
    "養しょく"
   ],
   [
    "港に水揚げした魚を遠くまで冷やして運ぶ車は？",
    "冷ぞう車"
   ],
   [
    "海外から食料を買って国内に入れることは？",
    "輸入"
   ],
   [
    "国内で食べる食料を国内生産でまかなう割合は？",
    "食料自給率"
   ],
   [
    "水を引いて米を作る場所は？",
    "水田"
   ]
  ]
 ],
 [
  "工業と運輸",
  [
   [
    "鉄鉱石を原料に鉄を作る工業は？",
    "鉄鋼業"
   ],
   [
    "自動車などを作る工業は？",
    "機械工業"
   ],
   [
    "牛乳からチーズを作る工業は？",
    "食料品工業"
   ],
   [
    "製品を外国へ売ることは？",
    "輸出"
   ],
   [
    "原油を大量に運ぶ船は？",
    "タンカー"
   ],
   [
    "太平洋側に工業地域が帯状に続く所は？",
    "太平洋ベルト"
   ]
  ]
 ]
]
 const alternatives=[
  ["輸入", "輸出"],
  ["鉄鋼業", "機械工業", "食料品工業", "せんい工業"],
  ["酪農", "養しょく", "稲作", "林業"]
 ]
 return topics.flatMap(([group,rows])=>[0].flatMap(i=>rows.map(pair=>{
  const title=pair[i],answer=pair[1-i]
  const options=alternatives.find(set=>set.includes(answer))
  return pick(group+'-'+i+'-'+pair[0],group,title,title+'。あうのは どれ？',answer,options||rows.map(row=>row[1-i]),{count:options?.length===2?2:undefined,guide:'あうのは どれ？'})
 })))
})
