defineDrill('clock',()=>seq(720).map(i=>{
 const h=Math.floor(i/60)+1,m=i%60
 return num(i,!m||m===30?'ちょうど・はん':m%5?'1ぷんごと':'5ふんごと','なんじ なんぷん？','なんじ なんぷん かな？',[h,m],{art:'clock',h,m,fields:['じ','ふん']})
}))
