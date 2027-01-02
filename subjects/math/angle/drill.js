defineDrill('angle',()=>{
 const out=[]
 for(let i=5;i<=180;i+=5){
 out.push(asChoices(num('deg'+i,'分度器','右の 0 から読むと何度？','みぎの ゼロから よむと なんど？',i,{unit:'度',answerSay:i+'ど',record:'分度器 '+i+'度',draw:()=>angleFace(i),guide:'ひと目盛りは 5 度'}),seq(7,Math.max(1,Math.min(30,i/5-3))).map(v=>v*5)))
 if(i<180)out.push(num('flat'+i,'角の計算','合わせて180度。一方が '+i+'度なら もう一方は？','あわせて ひゃくはちじゅうど。'+i+'どの のこりは？',180-i,{unit:'度',answerSay:180-i+'ど',calc:['−',180,i]}))
 }
 return out
})
