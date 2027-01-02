defineDrill('animals',()=>{
 const items=picturePairs('ぞう きりん さる ぱんだ しか とら しまうま ごりら こあら かば ひつじ やぎ ぺんぎん ぶた うさぎ ふらみんご あらいぐま かんがるー くま らいおん いぬ ねこ にわとり うし うま かえる かめ いるか たこ きつね ねずみ さい らくだ らま なまけもの あなぐま かわうそ りす こうもり わに はりねずみ へび とかげ いのしし たぬき かぴばら ちーたー れっさーぱんだ みーあきゃっと かものはし びーばー ひょう おおかみ しろくま らっこ'.split(' '))
   const calls=['いぬ','ねこ','にわとり','ひつじ']
   for(const c of calls)items.push(pick('call:'+c,'なきごえ','だれの こえ？','なきごえを きこう',c,calls,{kind:'image',listen:true,sound:'call:'+c,fallback:c}))
 return items
})
