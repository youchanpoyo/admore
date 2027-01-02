defineDrill('school',()=>{
 const topics=[
 [
  "ばしょ",
  [
   [
    "ほんを かりる へや",
    "としょしつ"
   ],
   [
    "けがを したら いく へや",
    "ほけんしつ"
   ],
   [
    "おおきな ぴあので うたう へや",
    "おんがくしつ"
   ],
   [
    "うわばきに はきかえる ところ",
    "しょうこうぐち"
   ],
   [
    "そとで かけっこを する ところ",
    "こうてい"
   ],
   [
    "せんせいの つくえが あつまる へや",
    "しょくいんしつ"
   ],
   [
    "ちょうりの じっしゅうを する へや",
    "かていかしつ"
   ],
   [
    "たいいくで つかう ひろい たてもの",
    "たいいくかん"
   ]
  ]
 ]
]
 return topics.flatMap(([group,rows])=>[0].flatMap(i=>rows.map(pair=>{
  const title=pair[i],answer=pair[1-i]
  return pick(group+'-'+i+'-'+pair[0],group,title,title+'。あうのは どれ？',answer,rows.map(row=>row[1-i]),{guide:'あうのは どれ？'})
 })))
})
