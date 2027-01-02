function kanjiBank(reverse){
 // Compare whole words, excluding identical readings even when spellings differ.
 const groups=new Map()
 const shape=w=>w.length+(/([ぁ-ん])$/.exec(w)?.[1]||'')
 for(const row of KANJI){
  for(const k of [row[0],row[0]+'-'+shape(row[2])]){
   if(!groups.has(k))groups.set(k,[])
   groups.get(k).push(row)
  }
 }
 return KANJI.map(([grade,target,w,y])=>{
  const eligible=r=>r[2]!==w&&r[3]!==y
  const same=groups.get(grade+'-'+shape(w)).filter(eligible)
  const rows=same.length>=6?same:groups.get(grade).filter(eligible)
  const pool=rows.map(r=>r[reverse?2:3])
  return pick(target,grade+'ねんせい',reverse?y:w,reverse?y+'。どの かきかた？':'この ことばを どう よむ？',reverse?w:y,pool,{grade,target,answerSay:y,guide:reverse?'かんじを えらぼう':'よみかたは？'})
 })
}
