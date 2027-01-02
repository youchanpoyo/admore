// Hints also disambiguate words across different school years.
const kanjiHints={
 名まえ:'なまえを かく（かんじ 1じ）',名前:'なまえを かく（かんじ 2じ）',
 子ども:'こどもが あそぶ（かんじ 1じ）',子供:'こどもが あそぶ（かんじ 2じ）',
 週間:'あと いっしゅうかん',週刊:'まいしゅう 出る しゅうかんし',
 上記:'うえに かいた こと',蒸気:'水が 気体に なったもの',
 帰る:'いえに かえる',変える:'よていを かえる',
 汽車:'せんろを はしる きしゃ',記者:'しんぶんの きしゃ',
 公正:'えこひいき しない こと',厚生:'くらしや 健康を よくする こと',
 感じ:'やさしい かんじの 人',漢字:'かんじの れんしゅう',
 暑い:'なつは あつい',熱い:'おちゃが あつい',
 期間:'はじめから おわりまで',機関:'国の しごとを する ところ',
 心配:'しんぱいで ねむれない',心肺:'心ぞうと 肺',
 以上:'10いじょうの 数',異常:'ふつうと ちがう こと',
 特典:'会員だけの とくてん',得点:'試合の とくてん',
 清算:'お金の かしかりを なくす',生産:'品物を 作る こと',
 事故:'こうつう じこ',自己:'じぶん じしん'
}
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
  const context=reverse&&kanjiHints[w]
  return pick(target,grade+'ねんせい',reverse?y:w,reverse?(context?context+'。':'')+y+'。どの かきかた？':'この ことばを どう よむ？',reverse?w:y,pool,{grade,target,answerSay:y,guide:context||(reverse?'かんじを えらぼう':'よみかたは？'),record:context?context+' ・ '+y:undefined})
 })
}
