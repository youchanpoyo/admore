defineDrill('fillUp',()=>{
 const items=[]
 for(const pic of ['りんご','いちご','みかん','たまご'])for(let n=4;n<=10;n++){
  for(let left=1;left<=Math.min(5,n-1);left++){
   const title=n+'こに するには あと いくつ？'
   const say=['よんこ','ごこ','ろっこ','ななこ','はっこ','きゅうこ','じゅっこ'][n-4]+'に するには、あと いくつ いるかな？'
   items.push(pick([pic,n,left].join('-'),'あきを かぞえよう',title,say,left,seq(5,1).map(String),
    {tray:{pic,n,filled:n-left},answerSay:numberVoice(left),explain:(n-left)+' と '+left+' で '+n,record:pic+' '+(n-left)+' → '+n}))
  }
 }
 return items
})
