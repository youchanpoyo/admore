defineDrill('measure',()=>{
 const out=[]
 for(const cm of [true,false])for(let n=1;n<=(cm?10:100);n++){
  const unit=cm?'cm':'mm',unitName=unitNames[unit]
  const origin=cm?0:Math.floor((n-1)/10)*10
  const q=num((cm?'cm':'r')+n,'ものさし',origin?'せんの みぎはしは なん mm？':'あおい せんは なん '+unit+'？',origin?'みぎはしの めもりは なんみりめーとる？':'あおい せんは なん'+unitName+'？',n,{
   unit,draw:()=>measureRuler(n,unit),record:'ものさし '+n+' '+unit,
   explain:origin+' '+unit+' から '+(n-origin)+' めもりで '+n+' '+unit,step:cm?0:origin?4:2})
  out.push(asChoices(q,seq(10,origin+1)))
 }
 for(let n=1;n<=10;n++)for(const type of ['dL','mL','change']){
  const ml=type!=='dL',unit=ml?'mL':'dL'
  const q=num(type==='mL'?'ml'+n:'v'+n+ml,'ます','みずは なん '+unit+'？','みずは なん'+unitNames[unit]+'？',ml?100*n:n,{
   draw:()=>measureCup(n,type==='mL'),unit,step:type==='dL'?1:type==='mL'?3:5,
   explain:type==='change'?n+' dL ＝ '+100*n+' mL':'ひとめもりは '+(ml?'100 mL':'1 dL'),
   record:'ます '+n+' dL → '+unit,guide:type==='change'?'1 dL は 100 mL':''})
  out.push(asChoices(q,seq(10,1).map(i=>ml?100*i:i)))
 }
 return out
})
