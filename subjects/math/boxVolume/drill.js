defineDrill('boxVolume',()=>{
 return seq(10,1).flatMap(a=>seq(10,1).flatMap(b=>seq(10,1).map(c=>num([a,b,c].join('-'),'直方体',a+' cm × '+b+' cm × '+c+' cm の体積は？',[a,b,c].join('せんちめーとる、')+'せんちめーとるのちょくほうたいのたいせきは？',a*b*c,{unit:'cm³',answerSay:numberVoice(a*b*c)+'りっぽうせんちめーとる',calc:['×',a*b,c],explain:a+' × '+b+' × '+c}))))
})
