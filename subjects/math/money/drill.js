defineDrill('money',()=>{
 const out=[]
 for(const [g,coins] of [['こうか',[1,5,10,50,100,500]],['おさつと こうか',[1,5,10,50,100,500,1000,2000,5000,10000]]]){
  for(let i=0;i<coins.length;i++)for(let j=0;j<=i;j++)for(let k=0;k<=j;k++){
   if(g!=='こうか'&&coins[i]<1000)continue
   for(let n=1;n<=3;n++){
    const values=[...Array(n).fill(coins[i]),coins[j],coins[k]]
    out.push(num(values.join('_'),g,'ぜんぶで いくら？','ぜんぶで なんえん かな？',values.reduce((a,b)=>a+b),{art:'coins',values,unit:'えん',grade:values.reduce((a,b)=>a+b)>10000?3:values.reduce((a,b)=>a+b)>100?2:1}))
   }
  }
 }
 for(const pay of [100,500,1000,5000])for(let cost=10;cost<pay;cost+=pay<1000?5:25)out.push(num(pay+'c'+cost,'おつり',cost+'えんの ものに '+pay+'えん。おつりは？',numberVoice(cost)+'えんのものに'+numberVoice(pay)+'えん。おつりは？',pay-cost,{unit:'えん',grade:pay===100&&cost%10===0?1:pay<=100||pay===500&&cost%100===0?2:3,calc:['−',pay,cost]}))
 return out
})
