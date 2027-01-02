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
  const pairLetters=['はわ','をお','へえ'].find(x=>x.includes(answer))
  const word=title.match(/（(.+)）/)[1]
  const clue=({わに:'おおきな くちの どうぶつ',おに:'せつぶんに まめを まく あいて',わたし:'じぶんの こと',おかし:'くっきーや あめ',えんぴつ:'もじを かく どうぐ',えき:'でんしゃに のる ところ'})[word]
  const sentence=word.length>1?word:title.split('（')[0].replace('□',word)
  return pick(group+'-'+i+'-'+pair[0],group,word.length>1?title.split('（')[0]:title,
   sentence+'。どちらを かくかな？',answer,[...pairLetters],{guide:clue||'どちらを かくかな？',count:2,explain:title.split('（')[0].replace('□',answer)})
 })))
})
