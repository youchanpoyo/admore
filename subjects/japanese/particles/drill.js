defineDrill('particles',()=>{
 const topics=[
 [
  "ことばを つなぐ",
  [
   [
    "ぼく□ げんき（わ）",
    "は"
   ],
   [
    "きょう□ あめ（わ）",
    "は"
   ],
   [
    "□に（わに）",
    "わ"
   ],
   [
    "□たし（わたし）",
    "わ"
   ],
   [
    "みず□ のむ（お）",
    "を"
   ],
   [
    "ほん□ よむ（お）",
    "を"
   ],
   [
    "□に（おに）",
    "お"
   ],
   [
    "□かし（おかし）",
    "お"
   ],
   [
    "そら□ とぶ（え）",
    "へ"
   ],
   [
    "やま□ いく（え）",
    "へ"
   ],
   [
    "□んぴつ（えんぴつ）",
    "え"
   ],
   [
    "□き（えき）",
    "え"
   ]
  ]
 ]
]
 return topics.flatMap(([group,rows])=>[0].flatMap(i=>rows.map(pair=>{
  const title=pair[i],answer=pair[1-i]
  return pick(group+'-'+i+'-'+pair[0],group,title,title+'。あうのは どれ？',answer,rows.map(row=>row[1-i]),{guide:'あうのは どれ？'})
 })))
})
