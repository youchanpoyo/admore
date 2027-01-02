defineDrill('timeUnits',()=>{
 const items=[]
 for(const [label,n,u] of [
  ['きゅうしょくを たべる じかん',20,'ふん'],['よるに ねる じかん',9,'じかん'],
  ['2しゅうかんの ながさ',14,'にち'],['がっこうの じゅぎょう 1かい',45,'ふん'],
  ['1しゅうかんの ながさ',7,'にち'],['はを みがく じかん',3,'ふん'],
  ['まよなかから おひるまで',12,'じかん'],['あさ 7じから あさ 8じまで',1,'じかん']
 ]){
  items.push(pick('sense:'+label,'たんいを えらぶ',label+' '+n+' □',label+'、'+n+'。どの たんいかな？',u,['にち','じかん','ふん'],{step:0,guide:'□ に あうのは？',explain:n+u+' だね'}))
 }
 for(const n of [12,30,24,60]){
  const u=n>=30?'ぷん':'じかん'
  const title={12:'とけいの みじかい はりが 1しゅう',30:'ながい はりが はんしゅう',24:'みじかい はりが 2しゅう',60:'ながい はりが 1しゅう'}[n]
  items.push(asChoices(num('turn'+n,'はりの うごき',title+'。なん'+u+'？',title+'。なん'+u+'？',n,
   {unit:u,step:1,answerSay:n+u,explain:n>=30?'ながい はりは 1しゅうで 60ぷん':'みじかい はりは 1しゅうで 12じかん'}),[12,24,30,60]))
 }
 for(const [group,u,v,m,max] of [['じかんと ふん','じかん','ふん',60,12],['にちと じかん','にち','じかん',24,7]]){
  for(let x=1;x<=max;x++)for(const rev of [false,true]){
   const [a,b,k,w]=rev?[m*x,x,v,u]:[x,m*x,u,v]
   const q=num(group+x+rev,group,a+(k==='ふん'?'ぷん':k)+' は なん'+(w==='ふん'?'ぷん':w)+'？',a+(k==='ふん'?'ぷん':k)+'は なん'+(w==='ふん'?'ぷん':w)+'？',b,{unit:w==='ふん'?'ぷん':w,explain:'1'+u+' ＝ '+m+(v==='ふん'?'ぷん':v),answerSay:b+(w==='ふん'?'ぷん':w),step:x===1?1:rev?3:2,grade:x===1?2:x<=3||!rev&&x<=5?3:4})
   items.push(x<=3?asChoices(q,x===1&&!rev?[12,24,30,60]:[1,2,3,4].map(i=>rev?i:m*i)):q)
  }
 }
 for(let h=1;h<=12;h++)for(const m of [5,10,15,20,30,40,45,50,55]){
  const title=h+'じから '+h+'じ'+m+(m%10?'ふん':'ぷん')+'まで、なんぷん？'
  items.push(asChoices(num('hand'+h+'-'+m,'はりで はかる',title,clockVoice(h,0)+'から '+clockVoice(h,m)+'まで、なんぷん？',m,
   {unit:m%10?'ふん':'ぷん',answerSay:clockVoice(1,m).slice(3),step:m<=30?2:3,grade:2,explain:'5ふんが '+m/5+'こで '+m+(m%10?'ふん':'ぷん'),draw:()=>minuteArc(m)}),[5,10,15,20,25,30,35,40,45,50,55,60]))
 }
 return items
})
function minuteArc(m){
 const xy=(r,i)=>[170+r*Math.sin(i*Math.PI/30),82-r*Math.cos(i*Math.PI/30)]
 return '<circle cx="170" cy="82" r="78" fill="#f3f9fd" stroke="#1e4661" stroke-width="2"/>'+
 '<path d="M170 82V5A77 77 0 '+Number(m>30)+' 1 '+xy(77,m)+'Z" fill="#96d9f9"/>'+
 seq(12).map(i=>'<path d="M'+xy(68,i*5)+'L'+xy(76,i*5)+'" stroke="#254663" stroke-width="2"/>'+
 caption(...xy(55,i*5).map((v,k)=>v+k*5),i||12,'#173957',14)).join('')+
 '<path d="M170 82L'+xy(72,m)+'" stroke="#ab3427" stroke-width="4"/>'+caption(48,83,'ながい はり','#ab3427',13)
}
