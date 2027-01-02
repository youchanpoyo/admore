defineDrill('count',()=>{
 const items=['りんご','ほし','さかな','ひよこ','はな','いちご','ぱんだのかお','くるま','たまご','ちょう','いぬ','ねこ','ふくろう','あひる','らっこ','そり','かに','てんとうむし','りす','かさ']
 const out=items.flatMap(pic=>seq(10,1).map(n=>pick(pic+n,n<=5?'1〜5':'6〜10','いくつ？','いくつ あるかな？',n,seq(5,n<=5?1:6).map(String),{art:'count',pic,n,answerSay:numberVoice(n)})))
 for(const [a,b] of [['ねこ','いぬ'],['りんご','いちご'],['かに','えび'],['ふくろう','あひる'],['ほし','まる'],['かさ','はさみ']]){
  for(let n=1;n<=5;n++)for(const target of [a,b]){
   const row=Array(6).fill(target===a?b:a)
   for(let i=0;i<n;i++)row[(i*5+n)%6]=target
   const title=target+'だけ いくつ？'
   out.push(pick('only:'+target+n,'えらんで かぞえる',title,title,n,seq(5,1).map(String),{row,answerSay:numberVoice(n),record:row.join('・')+' '+title}))
  }
 }
 return out
})
