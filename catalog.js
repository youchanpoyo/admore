'use strict'
// Fixed content and deterministic generators share a stable per-lesson question namespace.
const subjectKeys=RELEASE.subjects.map(s=>s.subject)
const subjects={
 ...Object.fromEntries(RELEASE.subjects.map(s=>[s.subject,s.title])),
 字:'もじ',量:'かず',命:'いきもの',物:'もの・せいかつ',色:'いろ・かたち'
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
 return prefix+minuteVoice(m)
}
function minuteSuffix(m){return [0,1,3,4,6,8].includes(m%10)?'ぷん':'ふん'}
function minuteVoice(m){
 const end=['じゅっぷん','いっぷん','にふん','さんぷん','よんぷん','ごふん','ろっぷん','ななふん','はっぷん','きゅうふん']
 if(!m)return 'れいふん'
 if(m%10)return (m>10?numberVoice(m-m%10):'')+end[m%10]
 return numberVoice(m).replace(/じゅう$/,'じゅっ').replace(/ひゃく$/,'ひゃっ')+'ぷん'
}
function spokenAnswer(q){
 if(q.answerSay)return q.answerSay
 if(q.kind!=='number')return q.answer
 if(q.format==='fraction')return numberVoice(q.parts[1])+'ぶんの'+numberVoice(q.parts[0])
 if(q.unit==='ふん'||q.unit==='ぷん')return minuteVoice(+q.answer)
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
function pick(id,group,title,say,answer,pool,opts={}){
 return {id:String(id),kind:'text',group,title,say,answer:String(answer),pool,...opts}
}
function arrange(words,group='ならべかえ',english=false){
 return words.split(' ').map(word=>pick('sort'+word,group,english?'きこえた ことばを つくろう':word+' を つくろう',word,word,null,{kind:'order',lang:english?'en':'ja',tokens:[...word],listen:english,fallback:english?(new Map(englishHints).get(word)||word):word}))
}
const colors={あか:'#eb292e',あお:'#1959db',きいろ:'#ffe22b',みどり:'#17a747',しろ:'#fff',くろ:'#16171d',ぴんく:'#ff95c7',むらさき:'#8f3dc4',おれんじ:'#ff8811',ちゃいろ:'#88472b',はいいろ:'#8c939c',みずいろ:'#83ddff'}
const shapes={まる:'M50 7a43 43 0 1 0 0 86a43 43 0 1 0 0-86',さんかく:'M50 6L96 88H4Z',しかく:'M9 9H91V91H9Z',ほし:'M50 3L64 35L98 38L72 61L79 96L50 77L21 96L28 61L2 38L36 35Z',はーと:'M50 93C-47 31 32 -14 50 24C68 -14 147 31 50 93',はんえん:'M5 73A45 45 0 0 1 95 73Z',ごかくけい:'M50 2L98 37L80 95H20L2 37Z',ろっかくけい:'M25 7H75L99 50L75 93H25L1 50Z'}
function picturePairs(names,topic=''){
 return [false,true].flatMap(reverse=>names.map(name=>{
  const title=reverse?'これは なに？':name
  const related=(a,b)=>a==='くるま'&&['ぱとかー','しょうぼうしゃ','きゅうきゅうしゃ','たくしー','とらっく','ばす','とらくたー','くれーんしゃ','しょべるかー','ぶるどーざー','みきさーしゃ','ごみしゅうしゅうしゃ'].includes(b)||
   a==='でんしゃ'&&['しんかんせん','きかんしゃ'].includes(b)||a==='ふね'&&['かぬー','よっと','せんすいかん'].includes(b)||
   a==='くま'&&['ぱんだ','しろくま'].includes(b)||a==='ぱんだ'&&b==='れっさーぱんだ'||a==='えんぴつ'&&b==='いろえんぴつ'
  const pool=names.filter(x=>!related(name,x)&&!related(x,name))
  return pick((reverse?'name:':'pic:')+name,topic+(reverse?'なまえ':'えらぶ'),title,reverse?title:name+' は どれ？',name,pool,reverse?{art:name}:{kind:'image',guide:'どれかな？'})
 })).concat(findPair(names))
}
// One subject occurs twice. Every alternative appears, so the distractors are meaningful.
function findPair(names){
 return names.map((answer,i)=>{
  const pool=seq(4).map(n=>names[(i+n)%names.length])
  const line=pool.slice()
  line.splice(2+i%3,0,answer)
  const offset=(i*3)%line.length
  const row=line.slice(offset).concat(line.slice(0,offset))
  return pick('twice:'+answer,'ふたつ さがす','ふたつ あるのは？','おなじ えが ふたつ あるのは どれかな？',answer,pool,
   {kind:'image',row,record:row.join('・'),explain:answer+' が ふたつ'})
 })
}

const assetURL=path=>'./'+path+'?v='+RELEASE.files[path]
const MEDIA=Object.fromEntries(Object.entries(RELEASE.media).map(([key,path])=>[key,assetURL(path)]))
const catalog=RELEASE.units.map(c=>({...c,group:subjects[c.subject]}))
const unitsById=new Map(catalog.map(c=>[c.id,c]))
const resources=new Map()
function loadOnce(path,fn){
 if(!resources.has(path))resources.set(path,fn().catch(error=>{resources.delete(path);throw error}))
 return resources.get(path)
}
function loadScript(path){
 return loadOnce(path,()=>new Promise((resolve,reject)=>{
  const tag=document.createElement('script')
  tag.onload=resolve
  tag.onerror=()=>reject(Error(path))
  tag.src=assetURL(path)
  document.head.appendChild(tag)
 }))
}
function loadJSON(path){
 return loadOnce(path,async()=>{
  const response=await fetch(assetURL(path))
  if(!response.ok)throw Error(path)
  return response.json()
 })
}
function defineDrill(id,build){unitsById.get(id).build=build}
async function loadDrill(id){
 const unit=unitsById.get(id)
 if(!unit.build)for(const path of unit.scripts)await loadScript(path)
 if(!unit.build)throw Error('Missing drill '+id)
}
let CREDITS
async function loadCredits(){
 CREDITS=(await Promise.all(RELEASE.credits.map(loadJSON))).flatMap(group=>Object.values(group).map(row=>row.slice(1)))
}

// Keep the numeric solution and stable ID for history and validation.
function asChoices(q,values){
 const pool=[...new Set([q.answer,...values.map(String)])]
 return {...q,kind:'text',pool,optionUnit:q.unit,answerSay:spokenAnswer(q)}
}
