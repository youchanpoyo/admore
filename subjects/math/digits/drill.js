defineDrill('digits',()=>{
 const pool=seq(21).map(String)
 return pool.map((v,i)=>pick(v,i<=5?'0〜5':i<=10?'6〜10':'11〜20','どの すうじ？',numberVoice(v)+'は どれ？',v,pool.slice(i<=5?0:i<=10?5:10,i<=5?6:i<=10?11:21),{listen:true,fallback:v,answerSay:numberVoice(v)})).concat(
 [1,2,3,4,5,6,7,8,9,10].map(i=>pick('o'+i,'ならべかえ','ちいさい じゅんに','ちいさい じゅんに おそう',seq(4,i).join(' '),null,{kind:'order',tokens:seq(4,i).map(String)})))
})
