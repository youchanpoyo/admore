defineDrill('patterns',()=>{
 const rows=[]
 for(const names of [['あか','あお','みどり','きいろ','むらさき'],['ほし','まる','さんかく','しかく','はーと']]){
  for(const length of [2,3])for(let i=0;i<5;i++)for(let j=1;j<=3;j++){
   const pattern=seq(length).map(n=>names[(i+j*n)%5])
   const strip=seq(2*length-1).map(n=>pattern[n%length])
   rows.push(pick(strip.join('-'),length+'つずつ','つぎは どれ？','くりかえしだよ。つぎは どれ？',pattern.at(-1),names,{kind:'image',strip,explain:pattern.join('・')+' の くりかえし'}))
  }
 }
 return rows
})
