'use strict'
;(()=>{
 const blue='#1769ae',ink='#245268'
 function tank(x,y,w,h,amount){
  const depth=h*amount,top=y+h-depth
  const box=(t,height,fill)=>`<rect x="${x}" y="${t}" width="${w}" height="${height}" fill="${fill}"/>`
  return box(y,h,'#eef7fb')+box(top,depth,'#8dd9fa')+
   (amount?`<path d="M${x} ${top}h${w}" stroke="${blue}" stroke-width="3"/>`:'')+
   `<path d="M${x} ${y-4}v${h+4}h${w}v-${h+4}" stroke="${ink}" fill="none" stroke-width="3" stroke-linecap="round"/>`
 }
 function gauge(x,y,w,n,total,step,unit,other=0){
  const h=total*step
  return tank(x,y,w,h,n/total)+seq(total+1).map(i=>{
   const pos=y+h-i*step
   const label=i%2===0||i===n||i===total||total===5
   const color=i===n?blue:ink
   return `<path d="M${x} ${pos}h${label?13:7}M${x+w} ${pos}h-${label?13:7}" stroke="${color}" stroke-width="1.7"/>`+
    (label?caption(x-30,pos+5,i*unit,color,14)+(other?caption(x+w+32,pos+5,i*other,color,14):''):'')
  }).join('')
 }
 function cups(n,multiplier){
  let s=''
  for(let i=0;i<10;i++){
   const x=10+27*(i%5),y=i<5?32:83
   s+=tank(x,y,20,31,i<n?1:0)
  }
  return s+caption(74,144,'1ぱい '+multiplier)
 }
 defineFigures('volume',{
  compare(n){
   const flow=n===4?'ぜんぶ うつしたよ':n===0?'ひだりから みぎへ':'うつしている ところ'
   return [tank(44,22,58,110,(4-n)/4)+tank(198,61,116,71,55*n/(71*4))+
    '<path d="M122 68h48l-12-10m12 10-12 10" stroke="#087460" stroke-width="4" fill="none"/>'+
    caption(73,155,'ほそい はこ')+caption(256,155,'ひろい はこ'),flow]
  },
  cup:n=>[tank(34,59,55,55,1)+caption(61,140,'1 dL')+caption(116,96,'→',blue,24)+
   gauge(195,24,110,n,5,23,1)+caption(250,158,'dL'),['0はい','1ぱい','2はい','3ばい','4はい','5はい'][n]+'ぶん ＝ '+n+' dL'],
  litre:n=>[cups(n,'1 dL')+gauge(215,16,95,n,10,12,1)+caption(262,158,'dL'),n===10?'10 dL ＝ 1 L':n+' dL'],
  small:n=>[cups(n,'10 mL')+gauge(215,16,95,n,10,12,10)+caption(262,158,'mL'),n===10?'100 mL ＝ 1 dL':n*10+' mL'],
  scale:n=>[gauge(92,16,156,n,10,12,1,100)+caption(62,162,'dL')+caption(280,162,'mL'),
   n===10?'1 L ＝ 10 dL ＝ 1000 mL':n+' dL ＝ '+n*100+' mL'],
  together:n=>[gauge(57,16,92,10,10,12,1)+gauge(226,16,92,n,10,12,1)+caption(103,158,'1 L')+caption(272,158,n+' dL'),
   n===10?'2 L ＝ 20 dL':n===0?'1 L ＝ 10 dL':'1 L '+n+' dL ＝ '+(10+n)+' dL']
 })
})()
