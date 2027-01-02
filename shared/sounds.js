function kanaBank(katakana){
 const list=[...(katakana?kata(kanaBase):kanaBase)]
 const ids=list.map((c,i)=>{
  const name=kanaBase[i]
  const sameSound=['お','を'].includes(name)
  return pick(c,'おとを きこう','どの もじ？',name==='を'?'ほんを よむ、の、を':name,c,sameSound?list.filter((_,j)=>!['お','を'].includes(kanaBase[j])||j===i):list,{listen:true,fallback:c,answerSay:name})
 })
 const convert=list.map((c,i)=>pick('pair'+c,'もじを あわせる',katakana?kanaBase[i]:kata(c),kanaBase[i]+' と おなじ おとの もじは？',c,list.filter((_,j)=>i===j||!['お','を'].includes(kanaBase[i])||!['お','を'].includes(kanaBase[j])),{guide:katakana?'かたかなに しよう':'ひらがなに しよう'}))
 const words='さくら くるま うさぎ りんご えんぴつ ぞう あひる きつね いぬ くじら たいこ ぱんだ とけい ふうせん らいおん たぬき めがね ひまわり あさがお ほし'
 return [...ids,...convert,...arrange(katakana?kata(words):words).map(q=>({...q,listen:true,art:MEDIA[q.answer]?q.answer:null,title:'もじを ならべよう',fallback:q.answer}))]
}
