defineDrill('prefecture',()=>JP.map(([label],i)=>{
 const g=['ほっかいどう・とうほく','かんとう','ちゅうぶ','きんき','ちゅうごく','しこく','きゅうしゅう・おきなわ'][[7,14,23,30,35,39,47].findIndex(n=>i<n)]
 return pick(String(i+1),g,'あかい ところは？','あかい ところは どこ？',label,JP.map(r=>r[0]),{art:'map',index:i,answerSay:prefReadings[i]})
}))
