defineFigures('placeValue',{
 columns:n=>[String(n).padStart(4,'0').split('').map((v,i)=>{
 const x=12+i*80
 return '<rect x="'+x+'" y="6" width="76" height="151" rx="8" fill="'+(i%2?'#edf4fd':'#e4f5ee')+'"/>'+caption(x+38,26,['せん','ひゃく','じゅう','いち'][i])+seq(+v).map(j=>'<circle cx="'+(x+17+21*(j%3))+'" cy="'+(47+22*Math.floor(j/3))+'" r="9" fill="#087460"/>').join('')+caption(x+38,139,v,'#12427c',28)
 }).join(''),n===1000?'100が 10こで 1000！':n+' は どんな まとまり？']
})
