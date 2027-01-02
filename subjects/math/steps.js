;(()=>{
 const units=bySkill(['たんいの よみかた','あう たんいは？','1を べつの たんいに','もとに もどそう','いくつぶん？','たんいを かえる','大きな 数で'])
 const sums=bySkill(['10まで','20まで','10を またぐ','2けた','2けたで 10を またぐ','3けた','3けたで 10を またぐ'],q=>{
  const [op,a,b]=q.calc
  if(q.grade<2)return q.group==='10まで'?0:q.group==='20まで'?1:2
  const carry=[1,10].some(k=>op==='＋'?Math.floor(a/k)%10+Math.floor(b/k)%10>=10:Math.floor(a/k)%10<Math.floor(b/k)%10)
  return (q.grade===2?3:5)+Number(carry)
 })
 const division=bySkill(['九九の 2・5のだんから','1けたで わる','2けたの こたえ'],q=>Math.floor(q.calc[1]/q.calc[2])>=10?2:[2,5].includes(q.calc[2])?0:1)
 const fractions=bySkill(['図で 2〜5等分','図で 6〜10等分','同じ分母で たす','同じ分母で ひく'],q=>q.draw?(+q.parts[1]<=5?0:1):q.fractionCalc[2]==='＋'?2:3)
 const decimal=bySkill(['0.1が いくつ','1を こえる たし算','小数の ひき算','くり下がり'],q=>{
  const [a,op,b]=q.scaled
  return op==='＋'?a+b<10?0:1:a%10>=b%10?2:3
 })
 Object.assign(coursePaths,{
  add:sums,sub:sums,
  hole:bySkill(['10までの たし算','10までの ひき算','20まで','かけ算','わり算'],q=>{
   const [op,a,b]=q.calc
   return op==='×'?3:op==='÷'?4:op==='＋'?a+b<=10?0:2:a<=10?1:2
  }),
  kuku:items=>[2,5,3,4,6,7,8,9,1].map(row=>step(row+'のだん',items.filter(q=>q.calc[1]===row))),
  div:division,rem:division,
  clock:bySkill(['ちょうど','はん','5ふんずつ','1ぷんずつ'],q=>q.m===0?0:q.m===30?1:q.m%5===0?2:3),
  elapsed:bySkill(['5ふんずつ かぞえる','あとの じこく','つぎの 時まで','時を またぐ','まえの じこく','1時間より ながい 計算'],q=>{
   const d=q.delta??(q.to-q.from)
   return Math.abs(d)>60?5:d<0?4:q.from%60+d<60?(q.to?0:1):q.from%60+d===60?2:3
  }),
  money:bySkill(['おなじ こうか','いろいろな こうか','おさつと こうか','おつり'],q=>!q.values?3:q.values[0]>=1000?2:new Set(q.values).size===1?0:1),
  length:units,volume:units,weight:units,
  measure:bySkill(['ものさし ・ cm','ます ・ dL','1 cm を 10こに','ます ・ mL','つづきの mm','dL から mL']),
  timeUnits:bySkill(['にち・じかん・ふん','1にちと 1じかん','はりと じかん','じかんの よみかえ','ふんと びょう']),
  digits:bySkill(['0〜5','6〜10','11〜20','ふえる ならび','へる ならび','ならべかえ'],q=>q.tokens?5:q.sequence?q.id.startsWith('line:1:')?3:4:q.group==='0〜5'?0:q.group==='6〜10'?1:2,[2,3,4]),
  count:bySkill(['1〜3','4と 5','6〜10','えらんで かぞえる'],q=>q.row?3:q.n<=3?0:q.n<=5?1:2,[2,3,4,4]),
  patterns:byTopic,
  moreLess:bySkill(['おおい','すくない','3つを くらべる'],q=>q.counts?2:q.group==='おおい'?0:1),
  tenBonds:bySkill(['5と 6','7〜9','10を つくる'],q=>q.ten[1]<=6?0:q.ten[1]<10?1:2),
  stories:bySkill(['10まで あわせる','10まで のこり','10を こえる','ちがい'],q=>q.id.startsWith('diff')?3:q.id.startsWith('sum')?+q.answer<=10?0:2:q.id.slice(4).split('_').map(Number).reduce((a,b)=>a+b)<=10?1:2),
  fillUp:bySkill(['5まで','6〜8','9と 10'],q=>q.tray.n<=5?0:q.tray.n<=8?1:2,[2,3,4]),
  hundred:bySkill(['20まで','10の まとまり','つぎの かず','まえの かず'],q=>+q.answer<20?0:q.id.startsWith('make')?1:q.id.startsWith('after')?2:3),
  position:bySkill(['ひだりから 5まで','ひだりから 10まで','みぎから'],q=>q.id.endsWith('1')?2:parseInt(q.id)<=5?0:1),
  placeValue:bySkill(['一と十の くらい','百の くらい','4けたの かず','0の ある かず'],q=>parseInt(q.id)>=1000?String(parseInt(q.id)).includes('0')?3:2:q.id.endsWith('-1')?1:0),
  tenths:decimal,parts:fractions,
  area:bySkill(['正方形','長方形','二けたの辺','面積から辺を求める'],q=>q.calc[0]==='÷'?3:Math.max(...q.calc.slice(1))>=10?2:q.calc[1]===q.calc[2]?0:1),
  angle:bySkill(['直角と30度ごと','10度ごと','5度ごと','180度から引く'],q=>q.calc?3:q.answer%30===0?0:q.answer%10===0?1:2),
  rounding:byTopic,
  unlike:bySkill(['一方の分母にそろえる','通分してたす','通分してひく'],q=>{
   const [,b,op,,d]=q.fractionCalc
   return op==='−'?2:b%d===0||d%b===0?0:1
  }),
  factors:bySkill(['偶数と奇数','小さい数の公倍数','小さい数の公約数','大きな数で'],q=>!q.factorPair?0:q.factorPair[1]>12?3:q.factorPair[2]?1:2),
  percent:bySkill(['100人のうち','半分と4分の1','百分率を求める','比べる量を求める'],q=>q.percentOf?.[1]===100?0:[25,50,75].includes(q.portion?.[1]??+q.answer)?1:q.percentOf?2:3),
  speed:bySkill(['1時間あたり','道のり','速さ','時間'],q=>q.group==='速さ'&&q.calc[2]===1?0:q.group==='道のり'?1:q.group==='速さ'?2:3),
  boxVolume:bySkill(['1段の積み木','立方体','小さい直方体','直方体の体積'],q=>{
   const [a,b,c]=q.id.split('-').map(Number)
   return c===1?0:a===b&&b===c?1:Math.max(a,b,c)<=5?2:3
  }),
  fractionOps:bySkill(['単位分数をかける','分数のかけ算','単位分数でわる','分数のわり算'],q=>(q.fractionCalc[2]==='×'?0:2)+Number(q.fractionCalc[3]!==1)),
  circle:bySkill(['円周 ・ 半径5まで','円周','面積 ・ 半径5まで','円の面積'],q=>Number(q.circle[1])*2+Number(q.circle[0]>5)),
  ratio:bySkill(['2倍の比','等しい比','比例 ・ 1から','比例 ・ 単位量から'],q=>q.id.startsWith('p')?q.id.startsWith('p1-')?2:3:q.calc[2]===2?0:1),
  mean:bySkill(['1けたの平均','2けたをふくむ平均','中央値','最頻値'],q=>q.group==='平均'?(q.title.match(/\d+/g).every(n=>+n<10)?0:1):q.group==='中央値'?2:3)
 })
})()
