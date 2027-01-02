defineDrill('hundred',()=>{
 return seq(100,1).flatMap(n=>{
 const a=Math.floor(n/10),b=n%10
 return [num('make'+n,'10の まとまり','10が '+a+'こ、1が '+b+'こ',numberVoice(a)+'この じゅうと、'+numberVoice(b)+'この いち。あわせて？',n,{explain:a*10+' ＋ '+b+' ＝ '+n}),
 num('after'+n,'じゅんばん',(n-1)+' の つぎは？',numberVoice(n-1)+'の つぎは？',n),
 num('before'+n,'じゅんばん',n+' の まえは？',numberVoice(n)+'の まえは？',n-1)]
 })
})
