defineDrill('speed',()=>{
 const out=[]
 for(let v=10;v<=120;v+=5)for(let t=1;t<=8;t++){
 const d=v*t
 for(const [group,text,x,u,op,a,b] of [['速さ',d+' km を '+t+'時間。時速は？',v,'km/h','÷',d,t],['道のり','時速 '+v+' kmで '+t+'時間。道のりは？',d,'km','×',v,t],['時間','時速 '+v+' kmで '+d+' km。何時間？',t,'時間','÷',d,v]]){
 out.push(num(group+v+'_'+t,group,text,text.replaceAll('km','きろめーとる'),x,{unit:u,answerSay:group==='速さ'?'じそく'+v+'きろめーとる':numberVoice(x)+(u==='km'?'きろめーとる':'じかん'),calc:[op,a,b],explain:a+' '+op+' '+b+' ＝ '+x}))
 }
 }
 return out
})
