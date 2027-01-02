defineFigures('fractionOps',{
 times:n=>[seq(6).map(i=>'<rect x="'+(50+80*(i%3))+'" y="'+(18+64*Math.floor(i/3))+'" width="79" height="63" stroke="#124873" fill="'+(i%3===2?'#fff':n===0?'#369ddd':i<3?'#10745b':n===1?'#aed3f1':'#fff')+'"/>').join(''),['全体の 2/3','青だった部分の半分を緑に','緑は全体の 2/6 ＝ 1/3'][n]],
 inverse:n=>[seq(4).map(i=>'<path d="M'+(24+80*i)+' 30v80h54V30" fill="'+(i<n?'#92dbfb':'#fff')+'" stroke="#316591" stroke-width="3"/>'+caption(51+i*80,136,'1/4 L')).join(''),n+'杯で '+n+'/4 L']
})
