const english='apple:りんご banana:ばなな orange:みかん grapes:ぶどう lemon:れもん peach:もも strawberry:いちご melon:めろん watermelon:すいか carrot:にんじん tomato:とまと corn:とうもろこし bread:ぱん milk:みるく egg:たまご cake:けーき dog:いぬ cat:ねこ panda:ぱんだ bear:くま lion:らいおん tiger:とら elephant:ぞう monkey:さる rabbit:うさぎ horse:うま sheep:ひつじ pig:ぶた cow:うし chick:ひよこ fish:さかな turtle:かめ frog:かえる car:くるま train:でんしゃ bus:ばす bicycle:じてんしゃ airplane:ひこうき ship:ふね book:ほん pencil:えんぴつ chair:いす umbrella:かさ key:かぎ school:がっこう house:いえ sun:たいよう moon:つき star:ほし flower:はな tree:き rainbow:にじ red:あか blue:あお yellow:きいろ green:みどり black:くろ white:しろ pink:ぴんく purple:むらさき otter:らっこ squirrel:りす wolf:おおかみ fox:きつね butterfly:ちょう bee:はち ant:あり owl:ふくろう duck:あひる whale:くじら dolphin:いるか crab:かに octopus:たこ shark:さめ giraffe:きりん zebra:しまうま deer:しか hippo:かば seal:あざらし penguin:ぺんぎん koala:こあら pear:なし blueberry:ぶるーべりー mango:まんごー onion:たまねぎ potato:じゃがいも cucumber:きゅうり pumpkin:かぼちゃ hat:ぼうし shoes:くつ camera:かめら desk:つくえ mirror:かがみ scissors:はさみ spoon:すぷーん helicopter:へりこぷたー truck:とらっく rocket:ろけっと taxi:たくしー'.split(' ').map(x=>x.split(':'))
const englishHints=[...english,['hand','て'],['pen','ぺん']]
defineDrill('english',()=>{
 const list=[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ']
 const items=[false,true].flatMap(lower=>list.map(c=>{
  const other=lower?c.toLowerCase():c,goal=lower?c:c.toLowerCase()
  return pick(other,lower?'おおもじ':'こもじ',other,c,goal,list.map(l=>lower?l:l.toLowerCase()),{lang:'en',guide:lower?'おおもじは？':'こもじは？'})
 }))
 for(const [word,key] of english){
  const related=[['bear','panda'],['car','taxi','truck'],['fish','shark']]
  const pool=english.filter(([w,k])=>!!colors[k]===!!colors[key]&&
   (w===word||!related.some(group=>group.includes(w)&&group.includes(word))))
  items.push(pick('hear'+word,'えいごを きこう','どの え？',word,key,pool.map(r=>r[1]),{kind:'image',listen:true,lang:'en',fallback:word}))
  items.push(pick('see'+word,'えいたんご','えいごでは？','えいごでは なんという？',word,pool.map(r=>r[0]),{art:key,answerLang:'en',grade:5}))
 }
 return items.concat(arrange('cat dog sun book fish star milk hand cake red blue moon apple tiger bus lion car pen egg tree',undefined,true).map(q=>({...q,grade:5})))
})
