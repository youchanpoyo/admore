function kanaBank(katakana){
 const list=[...(katakana?kata(kanaBase):kanaBase)]
 const ids=list.map((c,i)=>{
  const name=kanaBase[i]
  const sameSound=['お','を'].includes(name)
  return pick(c,'おとを きこう','どの もじ？',name==='を'?'ほんを よむ、の、を':name,c,sameSound?list.filter((_,j)=>!['お','を'].includes(kanaBase[j])||j===i):list,{listen:true,fallback:c,answerSay:name})
 })
 const convert=list.map((c,i)=>pick('pair'+c,'もじを あわせる',katakana?kanaBase[i]:kata(c),kanaBase[i]+' と おなじ おとの もじは？',c,list.filter((_,j)=>i===j||!['お','を'].includes(kanaBase[i])||!['お','を'].includes(kanaBase[j])),{guide:katakana?'かたかなに しよう':'ひらがなに しよう'}))
 const words='さくら くるま うさぎ りんご えんぴつ ぞう あひる きつね いぬ くじら たいこ ぱんだ とけい ふうせん らいおん たぬき めがね ひまわり あさがお ほし'
 const pictures='あひる いぬ うさぎ えんぴつ おにぎり かさ きりん くま けしごむ こっぷ さる しか すずめ せみ そり たこ ちょう つき てれび とまと なす にんじん ぬいぐるみ ねこ のこぎり はさみ ひつじ ふね へび ほし まくら みみ めがね もも やぎ ゆきだるま よっと らっこ りす れもん ろけっと わに'.split(' ')
 const complete=pictures.map(word=>{
  const text=katakana?kata(word):word
  return pick('gap:'+word,'ぬけた もじ','□'+text.slice(1),word+'。はじめに はいる もじは？',text[0],list,{art:word,record:text,answerSay:word[0],explain:text})
 })
 return [...ids,...convert,...complete,...arrange(katakana?kata(words):words).map(q=>({...q,listen:true,art:MEDIA[q.answer]?q.answer:null,title:'もじを ならべよう',fallback:q.answer}))]
}
