defineDrill('stories',()=>{
 const items=[]
 for(let a=1;a<=9;a++)for(let b=1;b<=9;b++){
  const n=a+b
  items.push(num('sum'+a+'_'+b,'あわせる','あかい はな '+a+'ほんと しろい はな '+b+'ほん。ぜんぶで？','あかい はなが '+a+'ほん、しろい はなが '+b+'ほん。ぜんぶで なんぼん？',n,{unit:'ほん',explain:a+' ＋ '+b+' ＝ '+n}))
  items.push(num('left'+a+'_'+b,'のこり','あめが '+n+'こ。'+b+'こ たべたら のこりは？','あめが '+n+'こ。'+b+'こ たべたら のこりは いくつ？',a,{unit:'こ',explain:n+' − '+b+' ＝ '+a}))
  items.push(num('diff'+a+'_'+b,'ちがい','いしが '+n+'こと '+b+'こ。ちがいは？','いしが '+n+'こと '+b+'こ。ちがいは なんこ？',a,{unit:'こ',explain:n+' − '+b+' ＝ '+a}))
 }
 return items
})
