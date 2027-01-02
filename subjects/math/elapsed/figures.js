'use strict'
;(()=>{
 const blue='#1466b1',green='#087460',red='#c43525',ink='#1d3541'
 function dial(h,m,seconds=null){
  const s=seconds||0,minute=m+s/60,progress=seconds===null?m:s
  const color=seconds===null?blue:red
  const ticks=seq(60).map(i=>{
   const a=i*Math.PI/30
   const label=i%5===0?caption(83+50*Math.sin(a),87-50*Math.cos(a),i/5||12,ink,14):''
   return label+`<path d="M83 11v${i%5?5:10}" stroke="${ink}" stroke-width="${i%5?1.2:2.4}" transform="rotate(${i*6} 83 82)"/>`
  }).join('')
  const hand=(turn,reach,width,c)=>`<path d="M83 82v-${reach}" stroke="${c}" stroke-linecap="round" stroke-width="${width}" transform="rotate(${turn} 83 82)"/>`
  return '<circle cx="83" cy="82" r="76" fill="#fff" stroke="#d7e6ea" stroke-width="6"/>'+
   `<circle cx="83" cy="82" r="76" fill="none" stroke="${color}" stroke-width="6" pathLength="60" stroke-dasharray="${progress} 60" transform="rotate(-90 83 82)"/>`+
   ticks+hand(h*30+minute/2,34,7,ink)+hand(minute*6,67,4,blue)+(seconds===null?'':hand(s*6,70,2,red))+
   '<circle cx="83" cy="82" r="5" fill="#253b46"/>'
 }
 function minutes(n){
  return n+([0,1,3,4,6,8].includes(n%10)?'ぷん':'ふん')
 }
 function clock(h,m){
  const total=h*60+m
  return (Math.floor(total/60)%12||12)+'じ '+(total%60?minutes(total%60):'ちょうど')
 }
 function clockScene(hour,m){
  return [dial(hour,m)+caption(250,26,'はじめ')+caption(250,55,hour+'じ ちょうど',ink,19)+caption(250,87,'↓',blue,23)+caption(250,111,'いまの じこく')+caption(250,142,clock(hour,m),blue,20),
   m===60?'60ぷん ＝ 1じかん':minutes(m)+' たったよ']
 }
 defineFigures('elapsed',{
  moment:n=>clockScene(3,n*5),
  minute:n=>[dial(4,n)+caption(250,44,'いまの じこく')+caption(250,80,clock(4,n),blue,21)+caption(250,124,'1めもり ＝ 1ぷん'),
   n>=5?'1 から '+(n-5)+'めもり すすんだよ':'12 から '+n+'めもり すすんだよ'],
  hour:n=>clockScene(10,n*5),
  day(n){
   const bg=n>=6&&n<18?'#d9f3ff':'#233758'
   const bar=seq(24).map(i=>`<rect x="${14+i*13}" y="83" width="12" height="26" rx="2" fill="${i>=n?'#e2e8ec':i<12?blue:green}"/>`).join('')
   const label=n===24?'つぎの ひの 0じ':n===12?'ひるの 12じ':(n<12?'ごぜん ':'ごご ')+n%12+'じ'
   return [`<rect x="14" y="2" width="312" height="52" rx="12" fill="${bg}"/><circle cx="43" cy="28" r="14" fill="#ffd250"/>`+
    (bg==='#233758'?'<circle cx="49" cy="24" r="12" fill="#233758"/>':'')+caption(184,35,label,bg==='#233758'?'white':ink,20)+
    caption(92,75,'ごぜん',blue)+caption(248,75,'ごご',green)+bar+
    `<path d="M${14+n*13} 109l-7 12h14Z" fill="${red}"/>`+caption(40,147,'0じ')+caption(170,147,'ひるの 12じ')+caption(300,147,'24じ'),
    n<24?'まよなかから '+n+'じかん':'12 ＋ 12 ＝ 24じかん']
  },
  second:n=>[dial(2,0,n*10)+caption(248,42,'びょうしん',red)+caption(248,79,n*10+'びょう',red,24)+caption(248,126,'ながい はり '+(n===6?'1':'0')+'ぷん',blue),n===6?'60びょう ＝ 1ぷん':'10びょうずつ すすめよう'],
  bridge(n){
   const bars=seq(7).map(i=>`<rect x="${16+44*i}" y="72" width="43" height="34" rx="3" fill="${i>=n?'#e1e9ec':i<4?blue:green}"/>`+caption(37+44*i,95,5,i>=n?ink:'white')).join('')
   const a=Math.min(n,4)*5,b=Math.max(0,n-4)*5
   return [caption(170,27,'いま '+clock(8,40+n*5),ink,19)+caption(37,61,'8:40')+caption(192,61,'9:00')+caption(298,61,'9:15')+bars+
    `<path d="M${16+n*44} 107l-6 11h12Z" fill="${red}"/>`+
    caption(104,144,'9じまで '+minutes(a),blue)+caption(258,144,'9じから '+minutes(b),green),a+' ＋ '+b+' ＝ '+minutes(a+b)]
  }
 })
})()
