'use strict'
;(()=>{
 const green='#087665',ink='#1d3541',red='#be4731'
 const line=(x,y,h)=>`<path d="M${x} ${y}v${h}" stroke="${red}" stroke-width="2" stroke-dasharray="4 3"/>`
 function pencil(x,y,w,color=green){
  return `<g transform="translate(${x} ${y})"><rect rx="3" width="${w-14}" height="24" fill="${color}"/>
  <path d="M${w-15} 0l15 12-15 12Z" fill="#f4c27e"/><path d="M${w-5} 8l5 4-5 4Z" fill="${ink}"/>
  <path d="M3 6H${w-15}" stroke="white" stroke-opacity=".4" stroke-width="5"/>
  <rect width="6" height="24" rx="1" fill="#b3c7ca"/></g>`
 }
 function blocks(n,count,x,y,span){
  const width=span/count
  return seq(count).map(i=>`<rect x="${x+i*width}" y="${y}" width="${width}" height="31" rx="3" stroke="white" stroke-width="2" fill="${i<n?i%2?'#50ae99':green:'#e3ebe9'}"/>`+caption(x+(i+.5)*width,y+21,i+1,i<n?'white':'#536975')).join('')
 }
 function ruler(from,to,cm,label){
  const dx=264/(cm*10),left=38+from*dx,right=38+to*dx
  const marks=seq(cm*10+1).filter(i=>cm<=3||i%10===0).map(i=>{
   const x=38+i*dx
   return `<path d="M${x} 82v${i%10===0?32:i%5===0?23:14}" stroke="${ink}" stroke-width="${i%10===0?2:1}"/>`+
    (i%10===0?caption(x,134,i/10,i===0?red:ink,17):'')
  }).join('')
  return caption(170,21,label,green,16)+pencil(left,39,right-left)+
    '<rect x="11" y="82" width="318" height="66" rx="5" fill="#ffedbd" stroke="#c3953e"/>'+
    `<rect x="${left}" width="${right-left}" y="82" height="34" fill="#9ee6ce"/>`+
    marks+caption(21,134,'cm',ink,12)+line(left,32,50)+line(right,32,50)
 }
 defineFigures('length',{
  align(n){
   const x=26+n*24
   return [caption(170,21,'ひだりの はしに ちゅうもく')+pencil(26,42,284,'#d8642c')+
    pencil(x,97,212)+line(26,32,101)+line(310,32,101),
    n?'みどりを ひだりへ うごかそう':'うえの ほうが ながいね']
  },
  tile:n=>[pencil(38,27,264)+blocks(n,6,38,72,264)+line(38,19,97)+line(302,19,97)+caption(170,142,'ひとつぶんが 1 cm'),n===6?'ぴったり！ 6 cm':'1 cm が '+n+'こで '+n+' cm'],
  ruler:n=>[ruler(0,n*10,6,'0 から '+n+' まで'),n+' つぶんで '+n+' cm'],
  millimetre(n){
   const a=Math.floor(n/10),b=n%10
   const value=a+' cm'+(b?' '+b+' mm':'')
   return [ruler(0,n,3,'ちいさい ひとめもりは 1 mm'),value+' ＝ '+n+' mm']
  },
  move:n=>[ruler(n*10,n*10+30,6,n+' cm から '+(n+3)+' cm まで'),(n+3)+' − '+n+' ＝ 3 cm'],
  metre:n=>['<rect x="16" y="37" width="308" height="90" rx="7" fill="#f9e1c0" stroke="#b27b43" stroke-width="2"/><path d="M35 128v22M305 128v22" stroke="#ad754c" stroke-width="14"/>'+blocks(n,10,16,66,308)+caption(170,24,'つくえの はばは 1 m'),n===10?'100 cm ＝ 1 m':'10 cm が '+['','1ぽん','2ほん','3ぼん','4ほん','5ほん','6ぽん','7ほん','8ほん','9ほん'][n]+'で '+n*10+' cm'],
  kilometre(n){
   return [caption(28,55,'いえ')+caption(290,55,'がっこう')+
    '<path d="M20 88H320" stroke="#d5e2e7" stroke-width="20"/>'+
    `<path d="M20 88h${n*30}" stroke="${green}" stroke-width="20"/>`+
    seq(11).map(i=>`<circle cx="${20+i*30}" cy="88" r="${i===n?9:3}" fill="${i===n?red:ink}"/>`).join('')+
    caption(28,130,'0 m')+caption(170,130,'500 m')+caption(300,130,'1 km'),n===10?'1000 m ＝ 1 km':n*100+' m すすんだよ']
  }
 })
})()
