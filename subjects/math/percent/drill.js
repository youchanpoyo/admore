defineDrill('percent',()=>{
 const out=[]
 for(const all of [20,40,60,80,100,120,160,200,240,300,400,500])for(let p=5;p<=100;p+=5){
 const part=all*p/100
 out.push(num(all+'p'+p,'百分率',all+'人のうち '+part+'人は何％？',all+'にんのうち'+part+'にんはなんぱーせんと？',p,{unit:'％',explain:part+' ÷ '+all+' × 100',percentOf:[part,all]}))
 out.push(num(all+'n'+p,'比べる量',all+'人の '+p+'％は何人？',all+'にんの'+p+'ぱーせんとは なんにん？',part,{unit:'人',explain:all+' × '+p/100,portion:[all,p]}))
 }
 return out
})
