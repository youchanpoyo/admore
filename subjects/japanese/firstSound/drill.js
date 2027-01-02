defineDrill('firstSound',()=>{
 const words='あさがお いぬ うさぎ えんぴつ おにぎり かさ きつね くるま けーき こあら さかな しか すいか せっけん たいこ ちょう つき て とまと にんじん ねこ はさみ ひよこ ふね ほし みかん めろん もも やぎ りんご れもん ろけっと わに'.split(' ')
 return words.map(w=>pick(w,'ことばの あたま','さいしょの もじは？',w+'。さいしょの もじは？',w[0],words.map(x=>x[0]),{art:w,record:w+' の はじめ',explain:w+' の '+w[0]}))
})
