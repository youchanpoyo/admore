// Both attributes matter. The other three cards differ in colour, shape, or both.
function paintedQuiz(english){
 const hues=[['あか','red'],['あお','blue'],['みどり','green'],['きいろ','yellow'],['むらさき','purple'],['ぴんく','pink'],['おれんじ','orange'],['くろ','black'],['ちゃいろ','brown']]
 const forms=[['まる','circle'],['さんかく','triangle'],['しかく','square'],['ほし','star'],['はーと','heart'],['ろっかくけい','hexagon']]
 return hues.flatMap(([color,enColor],i)=>forms.map(([shape,enShape],j)=>{
  const other=hues[(i+1+j%3)%hues.length][0],second=forms[(j+1+i%3)%forms.length][0]
  const label=color+'の '+shape,word=enColor+' '+enShape
  const options=[color,other].flatMap(c=>[shape,second].map(s=>[c+'の '+s,[c,s]]))
  return pick(color+'-'+shape,'いろと かたち',english?word+' ?':label+'は どれ？',english?word:label+'は どれ？',label,
   options.map(x=>x[0]),{paint:Object.fromEntries(options),lang:english?'en':'ja',listen:english,fallback:english?word:undefined,record:english?word:label})
 }))
}
