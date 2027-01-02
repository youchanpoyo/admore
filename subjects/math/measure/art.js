function measureRuler(n){
 return '<path d="M20 42h'+3*n+'" stroke="#1571c4" stroke-width="10"/><rect x="8" y="56" width="324" height="88" fill="#ffedbe" rx="6"/>'+seq(101).map(i=>{
 const x=20+i*3
 return '<path d="M'+x+' 56v'+(i%10===0?34:i%5?13:23)+'" stroke="#27374b"/>'+(i%10?'':caption(x,111,i/10))
 }).join('')+caption(303,134,'cm')
}
function measureCup(n){
 return '<rect x="92" y="'+(152-n*14)+'" width="148" height="'+(14*n)+'" fill="#82d9ff"/><path d="M92 12v140h148V12" stroke="#23486c" stroke-width="3" fill="none"/>'+seq(11).map(i=>'<path d="M92 '+(152-i*14)+'h'+(i%5?25:48)+'" stroke="#153546"/>'+(i%5?'':caption(56,157-i*14,i+' dL'))).join('')+caption(271,17,'1 L')
}
