function conversions(pairs){
 const out=[]
 for(const [large,small,k] of pairs){
  const group=large+'・'+small
  const grade=large==='km'||large==='kg'||large==='t'||large==='m'&&small==='mm'?3:2
  const spoken=unitNames[large],short=unitNames[small]
  // Change what is missing: identify the symbol as well as the multiplier.
  const symbols=['kg','t'].includes(large)?['g','kg','t']:['L','dL'].includes(large)?['L','dL','mL']:large==='km'?['cm','m','km']:['mm','cm','m']
  out.push(pick('symbol-'+large+small,group,'1 '+large+' ＝ '+k+' □','1'+spoken+' は '+numberVoice(k)+'。たんいは どれ？',small,symbols,
   {grade,step:2,guide:'□ に あうのは？',answerSay:short,explain:'1 '+large+' ＝ '+k+' '+small}))
  out.push(pick('back-'+small+large,group,k+' '+small+' ＝ 1 □',numberVoice(k)+short+' は 1。たんいは どれ？',large,symbols,
   {grade,step:3,guide:'□ に あうのは？',answerSay:spoken,explain:k+' '+small+' ＝ 1 '+large}))
  for(let x=1;x<=60;x++)for(const forward of [true,false]){
   const [a,u,b,v]=forward?[x,large,x*k,small]:[x*k,small,x,large]
   // Large legacy exercises remain readable in old reports. Do not put
   // two-digit multiples or large reverse conversions in the grade 2 bank.
   const required=x===1||x<=5&&forward&&k<=100?grade:x<=9?3:4
   const q=num(u+a+v,group,a+' '+u+' ＝ □ '+v,numberVoice(a)+unitNames[u]+' は なん'+unitNames[v]+'？',b,
    {unit:v,ratio:k,op:forward?'×':'÷',quantity:a,grade:required,step:x===1?forward?2:3:x<=5&&forward?4:x<=9?5:6,
     explain:'1 '+large+' = '+k+' '+small})
   const values=x===1?(forward?[10,100,1000,1]:[1,2,5,10]):seq(7,1).map(i=>forward?i*k:i)
   out.push(x<=5?asChoices(q,values):q)
  }
 }
 return out
}
function unitSense(rows){
 const units=[rows[0][2],...rows[0][3]]
 const names=units.map(u=>unitNames[u])
 const intro=units.flatMap(u=>[
  pick('symbol:'+u,'たんいの なまえ',unitNames[u]+' は どれ？',unitNames[u]+'は どれ？',u,units,{step:0,answerSay:unitNames[u]}),
  pick('read:'+u,'たんいの なまえ',u+' の よみかたは？','この たんいは なんて よむ？',unitNames[u],names,{step:0})
 ])
 return intro.concat(rows.map(([object,n,u,others])=>{
  const group='たんいを えらぶ',title=object+' '+n+' □'
  return pick('sense:'+object,group,title,object+' '+numberVoice(n)+'。たんいは どれ？',u,[u,...others],{
   step:1,guide:'□ に あう たんいは？',answerSay:unitNames[u],explain:n+' '+u+' だよ'})
 }))
}
