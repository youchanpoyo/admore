defineDrill('englishPhrases',()=>{
 const rows=[
 [
  "相手を知る",
  "What is your name?",
  "名前は何ですか"
 ],
 [
  "相手を知る",
  "How old are you?",
  "何歳ですか"
 ],
 [
  "相手を知る",
  "Where do you live?",
  "どこに住んでいますか"
 ],
 [
  "相手を知る",
  "When is your birthday?",
  "誕生日はいつですか"
 ],
 [
  "相手を知る",
  "What sport do you like?",
  "好きなスポーツは何ですか"
 ],
 [
  "相手を知る",
  "What time is it?",
  "今何時ですか"
 ],
 [
  "相手を知る",
  "How much is it?",
  "いくらですか"
 ],
 [
  "相手を知る",
  "How are you?",
  "元気ですか"
 ],
 [
  "自分のことを言う",
  "I like soccer.",
  "サッカーが好きです"
 ],
 [
  "自分のことを言う",
  "I can swim.",
  "泳げます"
 ],
 [
  "自分のことを言う",
  "I want to be a teacher.",
  "先生になりたいです"
 ],
 [
  "自分のことを言う",
  "I live in Japan.",
  "日本に住んでいます"
 ],
 [
  "自分のことを言う",
  "I went to the park.",
  "公園に行きました"
 ],
 [
  "自分のことを言う",
  "I want to go to Canada.",
  "カナダに行きたいです"
 ],
 [
  "自分のことを言う",
  "I am good at cooking.",
  "料理が得意です"
 ],
 [
  "自分のことを言う",
  "I have a dog.",
  "犬を飼っています"
 ]
]
 return rows.map(([g,en,ja])=>pick(en,g,'きいて えらぼう',en,ja,rows.filter(r=>r[0]===g).map(r=>r[2]),{listen:true,lang:'en',fallback:en,record:en}))
})
