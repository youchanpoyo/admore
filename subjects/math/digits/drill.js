defineDrill('digits',()=>{
 const pool=seq(21).map(String)
 const band=n=>n<=5?'0〜5':n<=10?'6〜10':'11〜20'
 const options=i=>pool.slice(i<=5?0:i<=10?5:10,i<=5?6:i<=10?11:21)
 const items=pool.map((v,i)=>pick(v,band(i),'どの すうじ？',numberVoice(v)+'は どれ？',v,options(i),{listen:true,fallback:v,answerSay:numberVoice(v),record:v}))
 // Count individual photographs or counters, including the empty tray for zero.
 for(const pic of ['りんご','いちご','たまご','ほし'])for(const i of seq(11)){
  items.push(pick('show:'+pic+i,band(i),'すうじで いうと？','いくつかな？ すうじを おしてね',i,options(i),
   {shown:pic,n:i,answerSay:numberVoice(i),record:pic+' '+i}))
 }
 for(const step of [1,-1])for(const n of seq(19,1))for(const gap of [0,1,2]){
  const sequence=[n-step,n,n+step]
  const answer=sequence[gap]
  sequence[gap]='？'
  const title=step===1?'ひとつずつ ふえるよ':'ひとつずつ へるよ'
  const say=title+'。'+sequence.map(x=>x==='？'?'はてな':numberVoice(x)).join('、')+'。はてなは いくつ？'
  items.push(pick(['line',step,n,gap].join(':'),'すうじの ならび',title,say,answer,seq(5,Math.min(16,Math.max(0,answer-2))).map(String),
   {sequence,answerSay:numberVoice(answer),record:sequence.join('・'),explain:[n-step,n,n+step].join(' → ')}))
 }
 return items.concat(seq(10,1).map(i=>pick('o'+i,'ならべかえ','ちいさい じゅんに','ちいさい じゅんに おそう',seq(4,i).join(' '),null,{kind:'order',tokens:seq(4,i).map(String)})))
})
