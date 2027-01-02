defineDrill('cooking',()=>{
 const topics=[
 [
  "食事の役割",
  [
   [
    "ごはんやパンなど食事の中心になるものは？",
    "主食"
   ],
   [
    "魚や肉などが中心のおかずは？",
    "主菜"
   ],
   [
    "野菜や海そうなどが中心のおかずは？",
    "副菜"
   ],
   [
    "ごはんに多く、エネルギーのもとになる栄養素は？",
    "炭水化物"
   ],
   [
    "筋肉など体をつくるもとになる栄養素は？",
    "たんぱく質"
   ],
   [
    "骨や歯をつくる無機質の一つは？",
    "カルシウム"
   ]
  ]
 ],
 [
  "調理の準備",
  [
   [
    "日本の料理用計量カップ1杯は？",
    "200 mL"
   ],
   [
    "大さじ1杯は？",
    "15 mL"
   ],
   [
    "小さじ1杯は？",
    "5 mL"
   ],
   [
    "食材の重さをはかるのは？",
    "はかり"
   ],
   [
    "包丁で切るときに食材をのせるのは？",
    "まな板"
   ]
  ]
 ]
]
 const alternatives=[
  ['200 mL','15 mL','5 mL','100 mL'],
  ["主食", "主菜", "副菜", "汁物"],
  ["炭水化物", "たんぱく質", "カルシウム", "ビタミンC"]
 ]
 return topics.flatMap(([group,rows])=>[0].flatMap(i=>rows.map(pair=>{
  const title=pair[i],answer=pair[1-i]
  const options=alternatives.find(set=>set.includes(answer))
  return pick(group+'-'+i+'-'+pair[0],group,title,title+'。あうのは どれ？',answer,options||rows.map(row=>row[1-i]),{count:options?.length===2?2:undefined,guide:'あうのは どれ？'})
 })))
})
