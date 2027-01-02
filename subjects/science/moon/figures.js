defineFigures('moon',{
 light:n=>[
  '<rect width="340" height="164" rx="12" fill="#162f50"/><circle cx="46" cy="71" r="35" fill="#ffb945"/><circle cx="263" cy="71" r="40" fill="#415571"/><path d="M263 31a40 40 0 0 0 0 80Z" fill="#fff2bb"/>'+
  [53,71,89].map(y=>'<path d="M90 '+y+'h120l-9 -6m9 6l-9 6" stroke="#ffdc77" stroke-width="3" fill="none"/>').join('')+
  (n?'<path d="M233 95l-37 33h12m-12 0v-12" fill="none" stroke="white" stroke-width="3"/>'+caption(139,137,'地球の方へ','white'):'')+caption(46,136,'太陽','white')+caption(263,136,'月','white'),
  n?'反射した光が地球に届く':'太陽の光が月に当たる'],
 shape:n=>{
  const lit=['','<path d="M170 14a51 51 0 0 1 0 102Z"/>','<circle cx="170" cy="65" r="51"/>','<path d="M170 14a51 51 0 0 0 0 102Z"/>',''][n]
  return ['<rect width="340" height="164" rx="12" fill="#162f50"/><circle cx="170" cy="65" r="51" fill="#415571"/><g fill="#fff2bb">'+lit+'</g>'+caption(170,146,['新月','上弦の月','満月','下弦の月','新月'][n],'white',18),
  ['太陽とほぼ同じ方向にあり、見えない','夕方、右半分が明るく見える','太陽と反対の方向にあり、丸く見える','明け方、左半分が明るく見える','新月にもどったね'][n]]
 }
})
