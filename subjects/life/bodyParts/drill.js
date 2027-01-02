defineDrill('bodyParts',()=>{
 const data=[['め','め','みる'],['みみ','みみ','きく'],['はなのおと','はな','においを かぐ'],['くち','くち','たべものを いれる'],['は','は','かむ'],['した','した','あじを かんじる'],['て','て','てを たたく'],['あし','あし','くつを はく']]
 return ['なまえ','なにを する？'].flatMap((group,i)=>data.map(([key,name,use])=>pick(i+'-'+key,group,i?use:name,(i?use+'のは':name+'は')+' どれ？',key,data.map(x=>x[0]),{kind:'image',displayAnswer:name,answerSay:name})))
})
