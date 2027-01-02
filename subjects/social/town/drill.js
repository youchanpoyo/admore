defineDrill('town',()=>{
 const topics=[
 [
  "まちを まもる",
  [
   [
    "火事を 知らせる 電話は？",
    "119"
   ],
   [
    "事件で けいさつを よぶ 電話は？",
    "110"
   ],
   [
    "火を 消す 車は？",
    "しょうぼうしゃ"
   ],
   [
    "急病の 人を 病院へ はこぶ 車は？",
    "きゅうきゅうしゃ"
   ],
   [
    "けいさつの 人が まちを 見回る 車は？",
    "ぱとかー"
   ],
   [
    "火事に そなえて 水を ためる ところは？",
    "ぼう火水そう"
   ]
  ]
 ],
 [
  "つくる・売る",
  [
   [
    "作物を そだてる 仕事は？",
    "農業"
   ],
   [
    "きかいなどで 品物を つくる 場所は？",
    "工場"
   ],
   [
    "品物を つくった 土地を 何という？",
    "さん地"
   ],
   [
    "店で ねだんや 代金を 計算する きかいは？",
    "レジ"
   ],
   [
    "品物を まとめて しまう たてものは？",
    "そうこ"
   ],
   [
    "きゃくに 安売りを 知らせる 紙は？",
    "ちらし"
   ]
  ]
 ]
]
 const alternatives=[
  ["119", "110"],
  ["しょうぼうしゃ", "きゅうきゅうしゃ", "ぱとかー", "ごみしゅうしゅう車"],
  ["農業", "漁業", "工業", "商業"],
  ["工場", "そうこ", "交番", "市役所"]
 ]
 return topics.flatMap(([group,rows])=>[0].flatMap(i=>rows.map(pair=>{
  const title=pair[i],answer=pair[1-i]
  const options=alternatives.find(set=>set.includes(answer))
  return pick(group+'-'+i+'-'+pair[0],group,title,title+'。あうのは どれ？',answer,options||rows.map(row=>row[1-i]),{count:options?.length===2?2:undefined,guide:'あうのは どれ？'})
 })))
})
