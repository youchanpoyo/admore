defineDrill('voiced',()=>voiced.map((c,i)=>{
 const g=i<20?'だくおん':i<25?'はんだくおん':'ようおん'
 return pick(c,g,kata(c),c+' を ひらがなに しよう',c,voiced.filter((v,j)=>i<25?j<25:j>=25),{guide:'ひらがなに しよう'})
}))
