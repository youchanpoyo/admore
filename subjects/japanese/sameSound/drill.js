defineDrill('sameSound',()=>{
 const topics=[
 [
  "同じ訓読み",
  [
   [
    "友だちに「あう」",
    "会う"
   ],
   [
    "二人の答えが「あう」",
    "合う"
   ],
   [
    "病気が「なおる」",
    "治る"
   ],
   [
    "あたたかいコートを「きる」",
    "着る"
   ],
   [
    "はさみで紙を「きる」",
    "切る"
   ],
   [
    "人の話を「きく」",
    "聞く"
   ],
   [
    "薬が「きく」",
    "効く"
   ],
   [
    "まちがいが「なおる」",
    "直る"
   ]
  ]
 ],
 [
  "同音異義語",
  [
   [
    "地球の動きを研究する自然「かがく」",
    "科学"
   ],
   [
    "物質が別の物質に変わる「かがく」変化",
    "化学"
   ],
   [
    "川の「かこう」に近い海",
    "河口"
   ],
   [
    "木材を「かこう」する",
    "加工"
   ],
   [
    "音楽会の「かいじょう」へ行く",
    "会場"
   ],
   [
    "午前十時に「かいじょう」する",
    "開場"
   ]
  ]
 ]
]
 const alternatives=[
  ["会う", "合う"],
  ["治る", "直る"],
  ["着る", "切る"],
  ["聞く", "効く"],
  ["科学", "化学"],
  ["河口", "加工"],
  ["会場", "開場"]
 ]
 return topics.flatMap(([group,rows])=>[0].flatMap(i=>rows.map(pair=>{
  const title=pair[i],answer=pair[1-i]
  const options=alternatives.find(set=>set.includes(answer))
  return pick(group+'-'+i+'-'+pair[0],group,title,title+'。あうのは どれ？',answer,options||rows.map(row=>row[1-i]),{count:options?.length===2?2:undefined,guide:'あうのは どれ？'})
 })))
})
