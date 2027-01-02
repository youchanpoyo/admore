defineDrill('utilities',()=>{
 const topics=[
 [
  "水の旅",
  [
   [
    "川の水を飲めるようにするしせつは？",
    "じょう水場"
   ],
   [
    "川の水をためる大きなしせつは？",
    "ダム"
   ],
   [
    "飲み水を家へ運ぶ管は？",
    "水道管"
   ],
   [
    "使った水を集めるしくみは？",
    "下水道"
   ],
   [
    "集めた下水をきれいにする場所は？",
    "下水しょり場"
   ],
   [
    "水をむだにしないことは？",
    "節水"
   ]
  ]
 ],
 [
  "ごみをへらす",
  [
   [
    "いらないふくろをことわってごみをへらすのは？",
    "リデュース"
   ],
   [
    "びんを洗い、そのまま何度も使うのは？",
    "リユース"
   ],
   [
    "古紙を原料にして新しい紙を作るのは？",
    "リサイクル"
   ],
   [
    "種類ごとにごみを分けることは？",
    "分別"
   ],
   [
    "ごみを集めて運ぶ車は？",
    "ごみしゅうしゅう車"
   ]
  ]
 ]
]
 const alternatives=[
  ["じょう水場", "下水しょり場", "ダム", "ごみしょり場"],
  ["リユース", "リサイクル", "リデュース", "分別"]
 ]
 return topics.flatMap(([group,rows])=>[0].flatMap(i=>rows.map(pair=>{
  const title=pair[i],answer=pair[1-i]
  const options=alternatives.find(set=>set.includes(answer))
  return pick(group+'-'+i+'-'+pair[0],group,title,title+'。あうのは どれ？',answer,options||rows.map(row=>row[1-i]),{count:options?.length===2?2:undefined,guide:'あうのは どれ？'})
 })))
})
