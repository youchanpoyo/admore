defineDrill('placeValue',()=>{
 const out=[]
 for(let i=100;i<=9999;i+=13){
 const d=String(i).padStart(4,'0').split('')
 for(let k=0;k<4;k++){
 if(k===0&&i<1000)continue
 const pos=['せん','ひゃく','じゅう','いち'][k]
 out.push(num(i+'-'+k,i<1000?'3けた':'4けた',i+' の '+pos+'の くらいは？',numberVoice(i)+'の'+pos+'のくらいは？',d[k],{explain: d.map((v,j)=>Number(v)*10**(3-j)).filter(Boolean).join(' ＋ ')}))
 }
 }
 return out
})
