defineDrill('patterns',()=>{
 const rows=[]
 const sets=['あか あお みどり きいろ むらさき','ほし まる さんかく しかく はーと','いぬ ねこ りす うさぎ きりん','ふね ぱとかー じてんしゃ ひこうき でんしゃ','いちご りんご ぶどう れもん ばなな']
 for(const set of sets){
  const names=set.split(' ')
  for(let i=0;i<5;i++)for(let j=1;j<=4;j++){
   const [a,b,c]=seq(3).map(n=>names[(i+j*n)%5])
   for(const pattern of [[a,b],[a,b,c],[a,a,b],[a,b,b]]){
    const strip=pattern.concat(pattern.slice(0,-1))
    const group=pattern.length===2?'2つずつ':new Set(pattern).size===3?'3つずつ':'おなじ ものが つづくよ'
    rows.push(pick(strip.join('-'),group,'つぎは どれ？','くりかえしだよ。つぎは どれ？',pattern.at(-1),names,{kind:'image',strip,explain:pattern.join('・')+' の くりかえし'}))
   }
  }
 }
 return rows
})
