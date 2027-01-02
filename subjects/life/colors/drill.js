defineDrill('colors',()=>{
 const items=picturePairs(Object.keys(colors))
 const hues=Object.keys(colors)
 for(const form of ['ほし','まる','さんかく'])for(const hue of hues){
  const keys=hues.map(k=>k+'の '+form)
  items.push(pick(hue+form,'かたちが ちがっても','おなじ いろは？','おなじ いろを さがそう',hue+'の '+form,keys,
   {art:hue,paint:Object.fromEntries(hues.map(k=>[k+'の '+form,[k,form]])),answerSay:hue,displayAnswer:hue,record:'いろ '+hue}))
 }
 return items
})
