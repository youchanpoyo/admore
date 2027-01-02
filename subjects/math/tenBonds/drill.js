defineDrill('tenBonds',()=>{
 const items=[]
 for(const total of [10,5,6,7,8,9])for(let n=0;n<=total;n++)
  items.push(num(total+'-'+n,total+'を つくる',n+' と □ で '+total,numberVoice(n)+' と いくつで '+numberVoice(total)+'？',total-n,{ten:[n,total],explain:n+' ＋ '+(total-n)+' ＝ '+total}))
 return items
})
