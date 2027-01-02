// Ten intervals fill the width. In mm mode the labels are absolute distances
// from zero, so no one has to read a 100-tick scale on a phone.
function measureRuler(n,unit='mm'){
 const origin=unit==='cm'?0:Math.max(0,Math.ceil(n/10)-1)*10
 const x=i=>30+28*i,end=x(n-origin)
 const note=origin?origin+'〜'+(origin+10)+' mm を かくだい':'0 から よもう'
 const ticks=seq(11).map(i=>{
  const major=i%5===0
  const line='<path d="M'+x(i)+' 72v'+(major?36:22)+'" stroke="#243b48" stroke-width="'+(major?3:2)+'"/>'
  return line+(major||unit==='cm'?caption(x(i),132,origin+i,'#182f41',17):'')
 }).join('')
 return caption(147,20,note,'#304858',16)+caption(304,20,unit,'#12599a',18)+
 '<rect x="8" y="71" width="324" height="77" fill="#ffedbe" rx="8"/>'+ticks+
 '<path d="M30 49H'+end+'" stroke="#1565b1" stroke-width="12"/>'+
 (origin?'<path d="M16 49l12 -9v18Z" fill="#1565b1"/>':'')+
 '<path d="M'+end+' 36V94" stroke="#ae381f" stroke-dasharray="5 3" stroke-width="3"/>'+
 '<path d="M'+(end-7)+' 58h14l-7 12Z" fill="#ae381f"/>'
}
function measureCup(n,ml=false){
 const y=152-n*14
 return '<rect x="98" y="'+y+'" width="140" height="'+(14*n)+'" fill="#82d9ff"/>'+
 '<path d="M98 12v140h140V12" stroke="#23486c" stroke-width="3" fill="none"/>'+
 seq(11).map(i=>'<path d="M98 '+(152-i*14)+'h'+(i%5?29:54)+'" stroke="#153546" stroke-width="2"/>'+
 (i%5?'':caption(49,157-i*14,ml?i*100+' mL':i+' dL','#19364b',16))).join('')+
 '<path d="M98 '+y+'h140" stroke="#1265a5" stroke-width="2"/><path d="M244 '+y+'l14 -8v16Z" fill="#ae381f"/>'+caption(295,22,'1 L')
}
