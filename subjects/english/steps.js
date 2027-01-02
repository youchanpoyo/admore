Object.assign(coursePaths,{
 english:bySkill(['きいて えらぶ','おおもじ','こもじ','えいたんご','つづり'],q=>q.tokens?4:q.kind==='image'?0:q.group==='おおもじ'?1:q.group==='こもじ'?2:3,[2,3,3,4]),
 paintEn:recognition,greetings:concepts,schoolEnglish:concepts,months:concepts,englishPhrases:concepts
})
