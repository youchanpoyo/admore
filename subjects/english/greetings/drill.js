defineDrill('greetings',()=>{
 const rows=[
 [
  "あいさつ",
  "Good morning.",
  "おはよう"
 ],
 [
  "あいさつ",
  "Hello.",
  "こんにちは"
 ],
 [
  "あいさつ",
  "Good evening.",
  "こんばんは"
 ],
 [
  "あいさつ",
  "Good night.",
  "おやすみ"
 ],
 [
  "あいさつ",
  "See you.",
  "またね"
 ],
 [
  "あいさつ",
  "Thank you.",
  "ありがとう"
 ],
 [
  "あいさつ",
  "Nice to meet you.",
  "はじめまして"
 ],
 [
  "あいさつ",
  "I am sorry.",
  "ごめんなさい"
 ],
 [
  "うごき",
  "Stand up.",
  "立って"
 ],
 [
  "うごき",
  "Sit down.",
  "すわって"
 ],
 [
  "うごき",
  "Jump.",
  "とんで"
 ],
 [
  "うごき",
  "Run.",
  "走って"
 ],
 [
  "うごき",
  "Walk.",
  "歩いて"
 ],
 [
  "うごき",
  "Stop.",
  "止まって"
 ],
 [
  "うごき",
  "Clap your hands.",
  "手を たたいて"
 ],
 [
  "うごき",
  "Open your book.",
  "本を 開いて"
 ]
]
 return rows.map(([g,en,ja])=>pick(en,g,'きいて えらぼう',en,ja,rows.filter(r=>r[0]===g).map(r=>r[2]),{listen:true,lang:'en',fallback:en,record:en}))
})
