'use strict'
// Fixed content and deterministic generators share a stable per-lesson question namespace.
const subjects={
 数:'さんすう',国:'こくご',理:'りか',社:'しゃかい',生:'せいかつ',英:'えいご',
 字:'もじ',量:'かず',命:'いきもの',物:'もの・せいかつ',色:'いろ・かたち'
}
const catalog=[]
function registerLesson(id,subject,name,min,max,build,options={}){
 catalog.push({id,subject,name,min,max,build,group:subjects[subject],...options})
}
const seq=(n,start=0)=>Array.from({length:n},(_,i)=>i+start)
const jDigits=['れい','いち','に','さん','よん','ご','ろく','なな','はち','きゅう']
function numberVoice(value){
 const n=Number(value)
 if(!Number.isInteger(n))return numberVoice(String(n).split('.')[0])+'てん'+[...String(n).split('.')[1]].map(c=>jDigits[c]).join('')
 if(n<10)return jDigits[n]
 for(const [k,unit] of [[10000,'まん'],[1000,'せん'],[100,'ひゃく'],[10,'じゅう']]){
  if(n<k)continue
  const a=Math.floor(n/k),b=n%k
  const irregular={300:'さんびゃく',600:'ろっぴゃく',800:'はっぴゃく',3000:'さんぜん',8000:'はっせん'}
  return (irregular[k*a]||((a===1&&k<10000?'':numberVoice(a))+unit))+(b?numberVoice(b):'')
 }
}
function clockVoice(h,m){
 const hr=({4:'よ',7:'しち',9:'く'})[h]||numberVoice(h)
 const prefix=hr+'じ'
 if(!m)return prefix+'ちょうど'
 const end=['じゅっぷん','いっぷん','にふん','さんぷん','よんぷん','ごふん','ろっぷん','ななふん','はっぷん','きゅうふん']
 return prefix+(m>10?(m%10?numberVoice(m-m%10):numberVoice(Math.floor(m/10))):'')+end[m%10]
}
function spokenAnswer(q){
 if(q.answerSay)return q.answerSay
 if(q.kind!=='number')return q.answer
 if(q.format==='fraction')return numberVoice(q.parts[1])+'ぶんの'+numberVoice(q.parts[0])
 if(q.unit==='ふん')return clockVoice(1,+q.answer).slice(3)
 if(q.fields?.[0]==='じ')return clockVoice(...q.parts.map(Number))
 if(q.fields)return numberVoice(q.parts[0])+'あまり'+numberVoice(q.parts[1])
 return numberVoice(q.answer)+(unitNames[q.unit]||q.unit||'')
}
const unitNames={mm:'みりめーとる',cm:'せんちめーとる',m:'めーとる',km:'きろめーとる',g:'ぐらむ',kg:'きろぐらむ',t:'とん',mL:'みりりっとる',dL:'でしりっとる',L:'りっとる'}
function num(id,group,title,say,value,options={}){
 const parts=(Array.isArray(value)?value:[value]).map(String)
 const answer=options.format==='fraction'?parts.join('/'):options.fields&&options.calc?parts[0]+' あまり '+parts[1]:options.fields?parts.map((n,i)=>n+options.fields[i]).join(' '):parts[0]
 return {id:String(id),group,kind:'number',title,say,answer,parts,...options}
}
const arithmetic=(op,a,b)=>op==='＋'?a+b:op==='−'?a-b:op==='×'?a*b:Math.floor(a/b)
const operator={'＋':'たす','−':'ひく','×':'かける','÷':'わる'}
const expression=(op,a,b)=>numberVoice(a)+operator[op]+numberVoice(b)+'は？'
function drill(op){
 const data=[]
 function add(a,b,g){
  const v=arithmetic(op,a,b)
  data.push(num(a+'_'+b,g,a+' '+op+' '+b,expression(op,a,b),v,{calc:[op,a,b]}))
 }
 for(let a=0;a<=20;a++)for(let b=0;b<=10;b++){
  const v=arithmetic(op,a,b)
  if(v<0||v>20||op==='＋'&&a>10)continue
  const simple=op==='＋'?v<=10:a<=10
  const carry=op==='＋'?a<10&&b<10&&v>=10:b>a%10
  add(a,b,simple?'10まで':carry?op==='＋'?'くりあがり':'くりさがり':'20まで')
 }
 for(let a=21;a<=99;a++)for(let b=11;b<=36;b++){
  const v=arithmetic(op,a,b)
  if(v<0||v>99)continue
  add(a,b,'2けた')
 }
 for(let a=103;a<=943;a+=7)for(let b=101;b<=331;b+=23){
  const v=arithmetic(op,a,b)
  if(v>=0&&v<1000)add(a,b,'3けた')
 }
 return data
}
registerLesson('add','数','たしざん',1,3,()=>drill('＋'),{listen:true})
registerLesson('sub','数','ひきざん',1,3,()=>drill('−'),{listen:true})
registerLesson('hole','数','あなうめ けいさん',1,3,()=>{
 const out=[]
 for(const op of ['＋','−','×','÷'])for(let a=1;a<=9;a++)for(let b=1;b<=9;b++)for(const side of [0,1]){
  const left=op==='÷'?a*b:op==='−'?a+b:a,right=b
  const x=side?left:'□',y=side?'□':right,v=arithmetic(op,left,right)
  out.push(num(op+a+'_'+b+'_'+side,operator[op],x+' '+op+' '+y+' = '+v,(side?numberVoice(left):'しかく')+operator[op]+(side?'しかく':numberVoice(right))+'は'+numberVoice(v)+'。しかくは？',side?right:left,{calc:[op,left,right,side]}))
 }
 return out
})
const kukuYomi=['','いち いち|いん に|いん さん|いん し|いん ご|いん ろく|いん しち|いん はち|いん く','に いち|に にん|に さん|に し|に ご|に ろく|に しち|に はち|に く','さん いち|さん に|さざん|さん し|さん ご|さぶ ろく|さん しち|さん ぱ|さん く','し いち|し に|し さん|し し|し ご|し ろく|し しち|し は|し く','ご いち|ご に|ご さん|ご し|ご ご|ご ろく|ご しち|ご は|ご く','ろく いち|ろく に|ろく さん|ろく し|ろく ご|ろく ろく|ろく しち|ろく は|ろっ く','しち いち|しち に|しち さん|しち し|しち ご|しち ろく|しち しち|しち は|しち く','はち いち|はち に|はち さん|はち し|はち ご|はち ろく|はち しち|はっぱ|はっ く','く いち|く に|く さん|く し|く ご|く ろく|く しち|く は|く く']
registerLesson('kuku','数','くく',2,3,()=>all.map(id=>{
 const [a,b]=parts(id)
 return {...num(id,a+'のだん',expr(id),kukuYomi[a].split('|')[b-1]+'？',a*b,{calc:['×',a,b]}),id}
}))
function divide(remainder){
 const out=[]
 for(let b=1;b<=9;b++)for(let k=0;k<=19;k++)for(let r=remainder?1:0;r<(remainder?b:1);r++){
  const a=b*k+r
  if(a>99||remainder&&!k)continue
  const group=k>9?'2けたの こたえ':'1けたの こたえ'
  out.push(num(a+'_'+b,group,a+' ÷ '+b,expression('÷',a,b),remainder?[k,r]:k,{fields:remainder?['',' あまり']:undefined,calc:['÷',a,b],explain:b+' × '+k+(r?' ＋ '+r:'')+' = '+a}))
 }
 return out
}
registerLesson('div','数','わりざん',3,4,()=>divide(false))
registerLesson('rem','数','あまりのある わりざん',3,4,()=>divide(true))
registerLesson('clock','数','とけいの よみかた',1,2,()=>seq(720).map(i=>{
 const h=Math.floor(i/60)+1,m=i%60
 return num(i,!m||m===30?'ちょうど・はん':m%5?'1ぷんごと':'5ふんごと','なんじ なんぷん？','なんじ なんぷん かな？',[h,m],{art:'clock',h,m,fields:['じ','ふん']})
}))
registerLesson('elapsed','数','じこくと じかん',2,4,()=>{
 const out=[]
 for(let h=1;h<=9;h++)for(let m=0;m<60;m+=5)for(const delta of [5,10,15,20,30,45,50,60,70,90,105,120]){
  const k=h+Math.floor((m+delta)/60),n=(m+delta)%60,t=h+':'+pad(m),u=k+':'+pad(n),id=h+'_'+m+'_'+delta
  const read=clockVoice(h,m),end=clockVoice(k,n),amount=clockVoice(1,delta).replace('いちじ','')
  out.push(num(id+'a','あとの じこく',t+' の '+delta+'ふんご',read+' の '+amount+'ごは？',[k,n],{fields:['じ','ふん'],delta,from:h*60+m}))
  out.push(num(id+'b','かかった じかん',t+' → '+u,read+' から '+end+' まで、なんぷん？',delta,{unit:'ふん',from:h*60+m,to:k*60+n}))
  out.push(num(id+'c','まえの じこく',u+' の '+delta+'ふんまえ',end+' の '+amount+'まえは？',[h,m],{fields:['じ','ふん'],delta:-delta,from:k*60+n}))
 }
 return out
})
registerLesson('money','数','おかねの けいさん',1,3,()=>{
 const out=[]
 for(const [g,coins] of [['こうか',[1,5,10,50,100,500]],['おさつと こうか',[1,5,10,50,100,500,1000,2000,5000,10000]]]){
  for(let i=0;i<coins.length;i++)for(let j=0;j<=i;j++)for(let k=0;k<=j;k++){
   if(g!=='こうか'&&coins[i]<1000)continue
   for(let n=1;n<=3;n++){
    const values=[...Array(n).fill(coins[i]),coins[j],coins[k]]
    out.push(num(values.join('_'),g,'ぜんぶで いくら？','ぜんぶで なんえん かな？',values.reduce((a,b)=>a+b),{art:'coins',values,unit:'えん'}))
   }
  }
 }
 for(const pay of [100,500,1000,5000])for(let cost=10;cost<pay;cost+=pay<1000?5:25)out.push(num(pay+'c'+cost,'おつり',cost+'えんの ものに '+pay+'えん。おつりは？',numberVoice(cost)+'えんのものに'+numberVoice(pay)+'えん。おつりは？',pay-cost,{unit:'えん',calc:['−',pay,cost]}))
 return out
})
function conversions(pairs){
 return pairs.flatMap(([large,small,k])=>seq(60,1).flatMap(x=>{
  const group=large+'・'+small
  function make(a,u,v,b,op){
   return num(u+a+v,group,a+' '+u+' = □ '+v,numberVoice(a)+unitNames[u]+' は なん'+unitNames[v]+'？',b,{unit:v,ratio:k,op,quantity:a,explain:'1 '+large+' = '+k+' '+small})
  }
  return [make(x,large,small,x*k,'×'),make(x*k,small,large,x,'÷')]
 }))
}
registerLesson('length','数','ながさの たんい',2,4,()=>conversions([['cm','mm',10],['m','cm',100],['m','mm',1000],['km','m',1000]]))
registerLesson('weight','数','おもさの たんい',3,4,()=>conversions([['kg','g',1000],['t','kg',1000]]))
registerLesson('volume','数','かさの たんい',2,4,()=>conversions([['L','dL',10],['dL','mL',100],['L','mL',1000]]))
// Fixed question banks. Only distractors and their positions are sampled at play time.
const kanaBase='あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん'
const kata=s=>[...s].map(c=>c>='ぁ'&&c<='ゖ'?String.fromCharCode(c.charCodeAt(0)+96):c).join('')
const roma='a i u e o ka ki ku ke ko sa shi su se so ta chi tsu te to na ni nu ne no ha hi fu he ho ma mi mu me mo ya yu yo ra ri ru re ro wa wo n'.split(' ')
const voiced='が ぎ ぐ げ ご ざ じ ず ぜ ぞ だ ぢ づ で ど ば び ぶ べ ぼ ぱ ぴ ぷ ぺ ぽ きゃ きゅ きょ しゃ しゅ しょ ちゃ ちゅ ちょ にゃ にゅ にょ ひゃ ひゅ ひょ みゃ みゅ みょ りゃ りゅ りょ ぎゃ ぎゅ ぎょ じゃ じゅ じょ びゃ びゅ びょ ぴゃ ぴゅ ぴょ'.split(' ')
const romanMore='ga gi gu ge go za ji zu ze zo da ji zu de do ba bi bu be bo pa pi pu pe po kya kyu kyo sha shu sho cha chu cho nya nyu nyo hya hyu hyo mya myu myo rya ryu ryo gya gyu gyo ja ju jo bya byu byo pya pyu pyo'.split(' ')
function pick(id,group,title,say,answer,pool,opts={}){
 return {id:String(id),kind:'text',group,title,say,answer:String(answer),pool,...opts}
}
function arrange(words,group='ならべかえ',english=false){
 return words.split(' ').map(word=>pick('sort'+word,group,english?'きこえた ことばを つくろう':word+' を つくろう',word,word,null,{kind:'order',lang:english?'en':'ja',tokens:[...word],listen:english,fallback:english?(new Map(englishHints).get(word)||word):word}))
}
function kanaBank(katakana){
 const list=[...(katakana?kata(kanaBase):kanaBase)]
 const ids=list.map((c,i)=>{
  const name=kanaBase[i]
  const sameSound=['お','を'].includes(name)
  return pick(c,'おとを きこう','どの もじ？',name==='を'?'ほんを よむ、の、を':name,c,sameSound?list.filter((_,j)=>!['お','を'].includes(kanaBase[j])||j===i):list,{listen:true,fallback:c,answerSay:name})
 })
 const convert=list.map((c,i)=>pick('pair'+c,'もじを あわせる',katakana?kanaBase[i]:kata(c),kanaBase[i]+' と おなじ おとの もじは？',c,list.filter((_,j)=>i===j||!['お','を'].includes(kanaBase[i])||!['お','を'].includes(kanaBase[j])),{guide:katakana?'かたかなに しよう':'ひらがなに しよう'}))
 const words='さくら くるま うさぎ りんご えんぴつ ぞう あひる きつね いぬ くじら たいこ ぱんだ とけい ふうせん らいおん たぬき めがね ひまわり あさがお ほし'
 return [...ids,...convert,...arrange(katakana?kata(words):words).map(q=>({...q,listen:true,art:MEDIA[q.answer]?q.answer:null,title:'もじを ならべよう',fallback:q.answer}))]
}
registerLesson('hira','国','ひらがな',-1,1,()=>kanaBank(false),{child:'字'})
registerLesson('kata','国','かたかな',0,1,()=>kanaBank(true),{child:'字'})
registerLesson('voiced','国','だくおん・はんだくおん・ようおん',1,2,()=>voiced.map((c,i)=>{
 const g=i<20?'だくおん':i<25?'はんだくおん':'ようおん'
 return pick(c,g,kata(c),c+' を ひらがなに しよう',c,voiced.filter((v,j)=>i<25?j<25:j>=25),{guide:'ひらがなに しよう'})
}))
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
registerLesson('readKanji','国','かんじの よみ',1,6,()=>kanjiBank(false),{graded:true})
registerLesson('writeKanji','国','かんじを えらぶ',1,6,()=>kanjiBank(true),{graded:true})
const opposites='うえ:した みぎ:ひだり なか:そと まえ:うしろ あさ:よる きた:みなみ ひがし:にし おおきい:ちいさい ながい:みじかい たかい:ひくい おもい:かるい あつい:うすい ひろい:せまい ふかい:あさい あかるい:くらい ちかい:とおい あたらしい:ふるい つよい:よわい すくない:おおい かたい:やわらかい はやい:おそい ふとい:ほそい くろい:しろい あける:しめる あげる:さげる たつ:すわる かう:うる かす:かりる はいる:でる ふえる:へる おす:ひく わらう:なく かつ:まける そとがわ:うちがわ はじまり:おわり'.split(' ').map(x=>x.split(':'))
registerLesson('opposite','国','はんたいことば',1,3,()=>opposites.flatMap(([a,b],i)=>[[a,b],[b,a]].map(([x,y])=>{
 const cat=n=>n<7||n>=33?'なまえ':n<23?'ようす':'うごき'
 const clue=({あつい:'ほんが ',うすい:'ほんが ',あげる:'てを ',さげる:'てを ',はやい:'あしが ',おそい:'あしが ',かたい:'ぱんが ',やわらかい:'ぱんが '})[x]||''
 const avoid=({なか:'そとがわ',そと:'うちがわ',そとがわ:'なか',うちがわ:'そと',ひくい:'やすい',たつ:'ねる',はいる:'でかける'})[x]
 return pick(x,cat(i),clue+x,clue+x+' の はんたいは？',y,opposites.filter((_,j)=>cat(j)===cat(i)).flat().filter(z=>z!==x&&z!==avoid),{guide:'はんたいは？'})
})))
registerLesson('roman','国','ろーまじ',3,6,()=>[...[...kanaBase],...voiced].map((c,i)=>pick(c,i<46?'きほん':'だくおん・ようおん',c,c+' の ろーまじは？',[...roma,...romanMore][i],i<46?roma:romanMore,{guide:'へぼんしき（を は wo）'})))
const pictures={
 animals:'ぞう きりん さる ぱんだ しか とら しまうま ごりら こあら かば ひつじ やぎ ぺんぎん ぶた うさぎ ふらみんご あらいぐま かんがるー くま らいおん いぬ ねこ にわとり うし うま かえる かめ いるか たこ きつね ねずみ',
 produce:'にんじん めろん りんご ぶどう すいか なす とうもろこし かぼちゃ きゅうり いちご ばなな みかん とまと じゃがいも ぶろっこりー れもん たまねぎ もも ぱいなっぷる さくらんぼ',
 rides:'くるま ばす しょうぼうしゃ ぱとかー きゅうきゅうしゃ じてんしゃ ばいく でんしゃ しんかんせん ふね へりこぷたー ひこうき ろけっと たくしー とらっく とらくたー きかんしゃ きっくぼーど かぬー',
 daily:'はぶらし はさみ すぷーん ふぉーくとないふ かさ めざましどけい くつ めがね くつした しゃつ えんぴつ ほん さっかーぼーる かぎ かめら でんわ せっけん いす といれ おふろ ほうき べっど ぬいぐるみ らんどせる',
 insect:'かぶとむし のこぎりくわがた あぶらぜみ なみあげは おにやんま あきあかね とのさまばった おおかまきり せいようみつばち えんまこおろぎ',
 plant:'あさがお ひまわり ほうせんか へちま あじさい つばき こすもす ひがんばな いちょう しろつめくさ いね ちゅーりっぷ'
}
const colors={あか:'#eb292e',あお:'#1959db',きいろ:'#ffe22b',みどり:'#17a747',しろ:'#fff',くろ:'#16171d',ぴんく:'#ff95c7',むらさき:'#8f3dc4',おれんじ:'#ff8811',ちゃいろ:'#88472b',はいいろ:'#8c939c',みずいろ:'#83ddff'}
const shapes={まる:'M50 7a43 43 0 1 0 0 86a43 43 0 1 0 0-86',さんかく:'M50 6L96 88H4Z',しかく:'M9 9H91V91H9Z',ほし:'M50 3L64 35L98 38L72 61L79 96L50 77L21 96L28 61L2 38L36 35Z',はーと:'M50 93C-47 31 32 -14 50 24C68 -14 147 31 50 93',はんえん:'M5 73A45 45 0 0 1 95 73Z',ごかくけい:'M50 2L98 37L80 95H20L2 37Z',ろっかくけい:'M25 7H75L99 50L75 93H25L1 50Z'}
function picturePairs(names,topic=''){
 return [false,true].flatMap(reverse=>names.map(name=>{
  const title=reverse?'これは なに？':name
  const related=(a,b)=>a==='くるま'&&['ぱとかー','しょうぼうしゃ','きゅうきゅうしゃ','たくしー','とらっく','ばす','とらくたー'].includes(b)||
   a==='でんしゃ'&&['しんかんせん','きかんしゃ'].includes(b)||a==='ふね'&&b==='かぬー'||a==='くま'&&b==='ぱんだ'
  const pool=names.filter(x=>!related(name,x)&&!related(x,name))
  return pick((reverse?'name:':'pic:')+name,topic+(reverse?'なまえ':'えらぶ'),title,reverse?title:name+' は どれ？',name,pool,reverse?{art:name}:{kind:'image',guide:'どれかな？'})
 }))
}
for(const [id,name,child] of [['animals','どうぶつ','命'],['produce','やさい・くだもの','物'],['rides','のりもの','物'],['daily','みぢかな どうぐ','物'],['colors','いろ','色'],['shapes','かたち','色']]){
 registerLesson(id,'生',name,-1,2,()=>{
  const names=id==='colors'?Object.keys(colors):id==='shapes'?Object.keys(shapes):pictures[id].split(' ')
  const items=picturePairs(names)
  if(id==='animals'){
   const calls=['いぬ','ねこ','にわとり','ひつじ']
   for(const c of calls)items.push(pick('call:'+c,'なきごえ','だれの こえ？','なきごえを きこう',c,calls,{kind:'image',listen:true,sound:'call:'+c,fallback:c}))
  }
  return items
 },{child})
}
registerLesson('digits','数','すうじ',-1,1,()=>{
 const pool=seq(21).map(String)
 return pool.map((v,i)=>pick(v,i<=5?'0〜5':i<=10?'6〜10':'11〜20','どの すうじ？',numberVoice(v)+'は どれ？',v,pool.slice(i<=5?0:i<=10?5:10,i<=5?6:i<=10?11:21),{listen:true,fallback:v,answerSay:numberVoice(v)})).concat(
 [1,2,3,4,5,6,7,8,9,10].map(i=>pick('o'+i,'ならべかえ','ちいさい じゅんに','ちいさい じゅんに おそう',seq(4,i).join(' '),null,{kind:'order',tokens:seq(4,i).map(String)})))
},{child:'量'})
registerLesson('count','数','いくつ あるかな',-1,1,()=>['りんご','ほし','さかな','ひよこ','はな','いちご','ぱんだのかお','くるま','たまご','ちょう'].flatMap(pic=>seq(10,1).map(n=>pick(pic+n,n<=5?'1〜5':'6〜10','いくつ？','いくつ あるかな？',n,seq(5,n<=5?1:6).map(String),{art:'count',pic,n,answerSay:numberVoice(n)}))),{child:'量'})
registerLesson('nature','理','こんちゅう・しょくぶつ',3,6,()=>[...picturePairs(pictures.insect.split(' '),'むしの '),...picturePairs(pictures.plant.split(' '),'しょくぶつの ' )])
const prefReadings='ほっかいどう あおもりけん いわてけん みやぎけん あきたけん やまがたけん ふくしまけん いばらきけん とちぎけん ぐんまけん さいたまけん ちばけん とうきょうと かながわけん にいがたけん とやまけん いしかわけん ふくいけん やまなしけん ながのけん ぎふけん しずおかけん あいちけん みえけん しがけん きょうとふ おおさかふ ひょうごけん ならけん わかやまけん とっとりけん しまねけん おかやまけん ひろしまけん やまぐちけん とくしまけん かがわけん えひめけん こうちけん ふくおかけん さがけん ながさきけん くまもとけん おおいたけん みやざきけん かごしまけん おきなわけん'.split(' ')
registerLesson('prefecture','社','とどうふけん',4,6,()=>JP.map(([label],i)=>{
 const g=['ほっかいどう・とうほく','かんとう','ちゅうぶ','きんき','ちゅうごく','しこく','きゅうしゅう・おきなわ'][[7,14,23,30,35,39,47].findIndex(n=>i<n)]
 return pick(String(i+1),g,'あかい ところは？','あかい ところは どこ？',label,JP.map(r=>r[0]),{art:'map',index:i,answerSay:prefReadings[i]})
}))
registerLesson('marks','社','ちずきごう',3,6,()=>{
 const list=Object.keys(MEDIA).filter(s=>s.startsWith('地')).map(s=>s.slice(1))
 return list.map(v=>pick(v,'きごうを よむ','なんの しるし？','なんの しるし？',v,list,{art:'地'+v}))
})
const english='apple:りんご banana:ばなな orange:みかん grapes:ぶどう lemon:れもん peach:もも strawberry:いちご melon:めろん watermelon:すいか carrot:にんじん tomato:とまと corn:とうもろこし bread:ぱん milk:みるく egg:たまご cake:けーき dog:いぬ cat:ねこ panda:ぱんだ bear:くま lion:らいおん tiger:とら elephant:ぞう monkey:さる rabbit:うさぎ horse:うま sheep:ひつじ pig:ぶた cow:うし chick:ひよこ fish:さかな turtle:かめ frog:かえる car:くるま train:でんしゃ bus:ばす bicycle:じてんしゃ airplane:ひこうき ship:ふね book:ほん pencil:えんぴつ chair:いす umbrella:かさ key:かぎ school:がっこう house:いえ sun:たいよう moon:つき star:ほし flower:はな tree:き rainbow:にじ red:あか blue:あお yellow:きいろ green:みどり black:くろ white:しろ pink:ぴんく purple:むらさき'.split(' ').map(x=>x.split(':'))
const englishHints=[...english,['hand','て'],['pen','ぺん']]
registerLesson('english','英','あるふぁべっと・えいたんご',-1,6,()=>{
 const list=[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ']
 const items=[false,true].flatMap(lower=>list.map(c=>{
  const other=lower?c.toLowerCase():c,goal=lower?c:c.toLowerCase()
  return pick(other,lower?'おおもじ':'こもじ',other,c,goal,list.map(l=>lower?l:l.toLowerCase()),{lang:'en',guide:lower?'おおもじは？':'こもじは？'})
 }))
 for(const [word,key] of english){
  const pool=english.filter(row=>!!colors[row[1]]===!!colors[key])
  items.push(pick('hear'+word,'えいごを きこう','どの え？',word,key,pool.map(r=>r[1]),{kind:'image',listen:true,lang:'en',fallback:word+'（'+key+'）'}))
  items.push(pick('see'+word,'えいたんご','えいごでは？','えいごでは なんという？',word,pool.map(r=>r[0]),{art:key,answerLang:'en'}))
 }
 return items.concat(arrange('cat dog sun book fish star milk hand cake red blue moon apple tiger bus lion car pen egg tree',undefined,true))
},{child:'英'})
