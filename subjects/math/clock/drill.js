defineDrill('clock',()=>seq(720).map(i=>{
 const h=Math.floor(i/60)+1,m=i%60
 const q=num(i,!m||m===30?'ちょうど・はん':m%5?'1ぷんごと':'5ふんごと','なんじ なんぷん？','なんじ なんぷん かな？',[h,m],{art:'clock',h,m,fields:['じ','ふん']})
 if(m!==0&&m!==30)return asChoices(q,[h,h%12+1].flatMap(hour=>[m,(m+1)%60,(m+5)%60,(m+59)%60].map(min=>hour+'じ '+min+'ふん')))
 const other=h%12+1
 return asChoices(q,[h,other].flatMap(hour=>[hour+'じ 0ふん',hour+'じ 30ふん']))
}))
