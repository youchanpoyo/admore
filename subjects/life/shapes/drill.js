defineDrill('shapes',()=>{
 const items=picturePairs(Object.keys(shapes))
 const forms=Object.keys(shapes)
 for(const hue of ['あか','みどり','むらさき'])for(const form of forms){
  const keys=forms.map(k=>hue+'の '+k)
  items.push(pick(hue+form,'いろが ちがっても','おなじ かたちは？','いろが ちがっても、おなじ かたちは どれ？',hue+'の '+form,keys,
   {art:form,paint:Object.fromEntries(forms.map(k=>[hue+'の '+k,[hue,k]])),answerSay:form,displayAnswer:form,record:'かたち '+form}))
 }
 return items
})
