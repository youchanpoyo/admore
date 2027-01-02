defineDrill('chain',()=>{
 const links=[
  'かさ さかな','しか かめ','かめ めがね','いす すいか','すいか かさ','ねこ こあら',
  'こあら らくだ','とら らくだ','うし しか','ぶた たこ','たこ こあら','かに にわとり',
  'りす すいか','きつね ねこ','いちご ごりら','くるま まふらー',
  'ひよこ こあら','うま まふらー','りんご ごりら','くじら らくだ',
  'はな なす','さかな なす','ぞう うさぎ','ひつじ じてんしゃ','き きつね'
 ].map(s=>s.split(' '))
 const words=[...new Set(links.flat())]
 return links.map(([first,next])=>{
  const tail=first.at(-1)
  const pool=words.filter(w=>w!==first&&(w===next||w[0]!==tail))
  return pick(first,'しりとり',first+' → ？','しりとりだよ。'+first+'。さいごの おとで はじまるのは どれ？',next,pool,
   {art:first,kind:'image',explain:first+' → '+next,record:first+' の つぎ'})
 })
})
