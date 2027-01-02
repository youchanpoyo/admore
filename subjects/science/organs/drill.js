defineDrill('organs',()=>{
 const topics=[
 [
  "食べ物の通り道",
  [
   [
    "口と胃をつなぐ管は？",
    "食道"
   ],
   [
    "胃液で食べ物を消化するのは？",
    "胃"
   ],
   [
    "養分の多くを吸収する器官は？",
    "小腸"
   ],
   [
    "小腸のあとで水分を吸収するのは？",
    "大腸"
   ],
   [
    "口の中ででんぷんの消化を始める液は？",
    "だ液"
   ],
   [
    "吸収した養分の一部をたくわえるのは？",
    "かん臓"
   ]
  ]
 ],
 [
  "呼吸と血液",
  [
   [
    "血液を全身に送り出す器官は？",
    "心臓"
   ],
   [
    "空気と血液の間で気体を交換する器官は？",
    "肺"
   ],
   [
    "肺で空気から血液に取り入れる気体は？",
    "酸素"
   ],
   [
    "肺で血液から空気へ出す気体は？",
    "二酸化炭素"
   ],
   [
    "血液から不要な物を取りのぞいて尿を作るのは？",
    "じん臓"
   ],
   [
    "血液の通り道は？",
    "血管"
   ]
  ]
 ]
]
 const alternatives=[
  ["食道", "小腸", "大腸", "胃"],
  ["かん臓", "心臓", "じん臓", "肺"],
  ["酸素", "二酸化炭素"],
  ["だ液", "胃液", "血液", "尿"]
 ]
 return topics.flatMap(([group,rows])=>[0].flatMap(i=>rows.map(pair=>{
  const title=pair[i],answer=pair[1-i]
  const options=alternatives.find(set=>set.includes(answer))
  return pick(group+'-'+i+'-'+pair[0],group,title,title+'。あうのは どれ？',answer,options||rows.map(row=>row[1-i]),{count:options?.length===2?2:undefined,guide:'あうのは どれ？'})
 })))
})
