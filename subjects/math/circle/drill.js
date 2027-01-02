defineDrill('circle',()=>{
 return seq(30,1).flatMap(r=>[true,false].map(area=>{
 const k=area?r*r:r*2,u=area?'cm²':'cm'
 const v=k*314/100
 const title='半径 '+r+' cm の円の'+(area?'面積':'円周')+'は？'
 return num((area?'a':'c')+r,area?'面積':'円周',title,'はんけい'+r+'せんちめーとるの えんの'+(area?'めんせき':'えんしゅう')+'は？ えんしゅうりつは さんてんいちよん',v,{grade:area?6:5,guide:'円周率は 3.14',format:'decimal',unit:u,answerSay:numberVoice(v)+(area?'へいほう':'')+'せんちめーとる',circle:[r,area],explain:r+' × '+(area?r:2)+' × 3.14'})
 }))
})
