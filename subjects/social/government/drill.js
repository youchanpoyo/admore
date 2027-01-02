defineDrill('government',()=>{
 const topics=[
 [
  "憲法の三つの原則",
  [
   [
    "政治のあり方を最終的に国民が決める原則は？",
    "国民主権"
   ],
   [
    "戦争を放棄し平和を求める原則は？",
    "平和主義"
   ],
   [
    "一人一人が持つ権利を大切にする原則は？",
    "基本的人権の尊重"
   ],
   [
    "日本の国の政治の基本を定めた最高法規は？",
    "日本国憲法"
   ],
   [
    "投票で代表を選ぶしくみは？",
    "選挙"
   ],
   [
    "国や自治体に納め、公共の仕事に使うお金は？",
    "税金"
   ]
  ]
 ],
 [
  "三権分立",
  [
   [
    "立法を担当する機関は？",
    "国会"
   ],
   [
    "行政を担当する機関は？",
    "内閣"
   ],
   [
    "司法を担当する機関は？",
    "裁判所"
   ],
   [
    "立法・行政・司法に権力を分けるしくみは？",
    "三権分立"
   ],
   [
    "衆議院とともに国会をつくるもう一つの議院は？",
    "参議院"
   ],
   [
    "国会が指名する内閣の長は？",
    "内閣総理大臣"
   ]
  ]
 ]
]
 const alternatives=[
  ["国会", "内閣", "裁判所", "市役所"],
  ["国民主権", "基本的人権の尊重", "平和主義", "三権分立"],
  ["参議院", "都議会", "市議会", "県議会"]
 ]
 return topics.flatMap(([group,rows])=>[0].flatMap(i=>rows.map(pair=>{
  const title=pair[i],answer=pair[1-i]
  const options=alternatives.find(set=>set.includes(answer))
  return pick(group+'-'+i+'-'+pair[0],group,title,title+'。あうのは どれ？',answer,options||rows.map(row=>row[1-i]),{count:options?.length===2?2:undefined,guide:'あうのは どれ？'})
 })))
})
