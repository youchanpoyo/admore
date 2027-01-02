;(()=>{
 function kana(items){
  return bySkill(['あ〜こ の おと','ほかの おと','もじを あわせる','ぬけた もじ','ならべかえ'],q=>
   q.tokens?4:q.group==='おとを きこう'?('あいうえおかきくけこアイウエオカキクケコ'.includes(q.answer)?0:1):q.group==='もじを あわせる'?2:3,[2,3,4,4])(items)
 }
 function kanji(items,grade){
  const year=Math.max(1,grade)
  const rows=items.filter(q=>q.grade===year)
  const entries=[]
  const width=Math.ceil(rows.length/Math.ceil(rows.length/20))
  for(let i=0;i<rows.length;i+=width){
   const block=rows.slice(i,i+width)
   const name=year+'ねん '+(i+1)+'〜'+(i+block.length)+'じ'
   entries.push(step(name+' ・ 2たく',block,2),step(name+' ・ 4たく',block,4))
  }
  return [...entries,step(year+'ねん まとめ',rows,4)]
 }
 Object.assign(coursePaths,{
  hira:kana,kata:kana,voiced:concepts,readKanji:kanji,writeKanji:kanji,
  opposite:concepts,roman:concepts,
  firstSound:bySkill(['2もじ','3もじ','ながい ことば'],q=>Math.max(0,Math.min(2,q.id.length-2)),[2,3,4]),
  particles:bySkill(['は・わ','を・お','へ・え'],q=>'はわ'.includes(q.answer)?0:'をお'.includes(q.answer)?1:2,[2,3,4]),
  chain:recognition,
  dateWords:bySkill(['つき','1日から 10日','11日から 31日'],q=>q.group==='つき'?0:parseInt(q.title)<=10?1:2,[2,3,4]),
  sentence:concepts,proverbs:concepts,honorific:concepts,sameSound:concepts
 })
})()
