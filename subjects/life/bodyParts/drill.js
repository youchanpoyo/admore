defineDrill('bodyParts',()=>{
 const data=[['め','め','みる'],['みみ','みみ','きく'],['はなのおと','はな','においを かぐ'],['くち','くち','たべものを いれる'],['は','は','かむ'],['した','した','あじを かんじる'],['て','て','はくしゅを する'],['あし','あし','くつを はく']]
 const examples=[['め','にじの いろを みる'],['みみ','でんわの こえを きく'],['はなのおと','はなの においを かぐ'],['くち','あくびを するときに おおきく ひらく'],['は','はぶらしで みがく'],['した','ぺろっと だして なめる'],['て','てぶくろを はめる'],['あし','くつしたを はく']]
 const extra=examples.map(([key,text])=>{
  const name=data.find(row=>row[0]===key)[1]
  return pick('use:'+key,'せいかつ',text,text+'のは どこ？',key,data.map(x=>x[0]),{kind:'image',answerSay:name,displayAnswer:name})
 })
 return extra.concat(['なまえ','なにを する？'].flatMap((group,i)=>data.map(([key,name,use])=>pick(i+'-'+key,group,i?use:name,(i?use+'のは':name+'は')+' どれ？',key,data.map(x=>x[0]),{kind:'image',displayAnswer:name,answerSay:name}))))
})
