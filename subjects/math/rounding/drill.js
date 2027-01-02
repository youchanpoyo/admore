defineDrill('rounding',()=>{
 return [10,100,1000].flatMap((k,i)=>seq(90,1).map(x=>{
 const n=k*x+(x*37%k),place=['十','百','千'][i]
 return num(k+'-'+n,place+'の位',n+' を四捨五入して'+place+'の位までの がい数に',numberVoice(n)+'を ししゃごにゅうして '+['じゅう','ひゃく','せん'][i]+'のくらいまでの がいすうにしよう',Math.round(n/k)*k,{rounding:[n,k],explain:'すぐ右の数字は '+Math.floor(n%(k)/(k/10))})
 }))
})
