defineFigures('rem',{
 share:n=>{
 const k=Math.floor(n/3),r=n%3
 const art=seq(3).map(i=>'<rect x="6" y="'+(i*53+6)+'" width="238" height="46" rx="12" fill="#e3f0fa"/>'+seq(k).map(j=>'<circle cx="'+(24+j*33)+'" cy="'+(i*53+29)+'" r="12" fill="#246caf"/>').join('')).join('')
 return [art+caption(290,37,'あまり')+seq(r).map(i=>'<circle cx="290" cy="'+(67+i*34)+'" r="12" fill="#e98c20"/>').join(''),n+' ÷ 3 ＝ '+k+' あまり '+r]
 }
})
