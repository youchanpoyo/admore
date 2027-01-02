'use strict'
const avatars=['いぬ','ねこ','ぱんだのかお','うさぎのかお','くまのかお','ひよこ','ぺんぎんのえ','きょうりゅう','くじら','ちょう','ろけっと','さっかーぼーる']
const themes=['#087460','#2559a5','#a33163','#8145a6','#ad4b11','#416f20']
const levelNames=['0〜3さい','4さい〜しゅうがくまえ',...Array.from({length:6},(_,i)=>(i+1)+'ねんせい')]
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function dayKey(ms=Date.now()){
 const d=new Date(ms)
 return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())
}
function ageGrade(birth,today=dayKey()){
 const [y,m,d]=birth.split('-').map(Number),[year,month,date]=today.split('-').map(Number)
 const age=year-y-Number(month*100+date<m*100+d)
 const schoolYear=year-Number(month<4)
 const grade=Math.max(0,schoolYear-(y-Number(m*100+d<=401))-6)
 return {age,grade,level:grade?Math.min(6,grade):age>=4?0:-1}
}
function stage(p){
 const real=ageGrade(p.birth)
 return {...real,level:p.level==='auto'?real.level:Number(p.level)}
}
function gradeLabel(p){
 const {grade,age}=stage(p)
 return age+'さい'+(grade?' ・ '+(grade<=6?grade+'ねんせい':'しょうがくせい いじょう'):'')
}
function newVoice(little){return {auto:little,guide:little,judge:little,answer:little,sfx:true,speed:little?.85:1,volume:80}}
function blankRecord(){return {totals:{},reasons:{},speed:{},best:{}}}
function emptyLog(){return {subjects:{},history:[],days:{}}}
function person(birth,name,avatar=0,color=0){
 const little=ageGrade(birth).grade===0
 return {id:crypto.randomUUID(),name,birth,avatar,color,level:'auto',hidden:[],prefs:{grade:'auto',ruby:true},voice:newVoice(little),settings:{},log:emptyLog()}
}
let db,registry={id:'family',pin:null,migrated:false,last:null},people=[],learner=null,pref={grade:0,ruby:false},stats,kukuClock,admin=false
let editor=null,manageId=null,pinFlow=null,writing=Promise.resolve()
const byId=id=>people.find(p=>p.id===id)
function storageFailure(){
 persistent=false
 if(!el('saveError'))document.body.insertAdjacentHTML('afterbegin','<div id="saveError" role="alert">保存できませんでした。ほかのタブを閉じて開き直し、端末の空き容量をご確認ください。</div>')
}
async function openFamily(){
 try{
  const all=await new Promise((resolve,reject)=>{
   const req=indexedDB.open('manabicho-family',1)
   req.onupgradeneeded=()=>req.result.createObjectStore('state',{keyPath:'id'})
   req.onerror=()=>reject(req.error)
   req.onsuccess=()=>{
    db=req.result
    const get=db.transaction('state').objectStore('state').getAll()
    get.onsuccess=()=>resolve(get.result)
    get.onerror=()=>reject(get.error)
   }
  })
  registry=all.find(item=>item.id==='family')||registry
  people=all.filter(item=>item.id!=='family').sort((a,b)=>a.name.localeCompare(b.name,'ja'))
  picker()
 }catch(e){storageFailure()}
}
// Keep profile creation, one-time migration and deletion atomic.
function persist(entries,remove=null){
 const batch=entries.map(obj=>{
  obj.rev=(obj.rev||0)+1
  return window.structuredClone?structuredClone(obj):JSON.parse(JSON.stringify(obj))
 })
 writing=writing.then(()=>new Promise(resolve=>{
  const tx=db.transaction('state','readwrite')
  const store=tx.objectStore('state')
  tx.oncomplete=()=>resolve(true)
  tx.onabort=()=>{storageFailure();resolve(false)}
  for(const data of batch){
   const read=store.get(data.id)
   read.onsuccess=()=>{
    if((read.result?.rev||0)!==data.rev-1){tx.abort();return}
    store.put(data)
   }
  }
  if(remove)store.delete(remove)
 })).catch(()=>{storageFailure();return false})
 return writing
}
function save(){return persist([learner])}
function migrate(p){
 const old=read('math.kuku',null)
 if(old||['math.kuku.clock','examClock','feedback'].some(k=>read(k,null)))p.settings.kuku={...loadKukuClock(),test:false,random:0}
 if(read('text',null))p.prefs=read('text',p.prefs)
 if(!old)return
 const book=p.log.subjects.kuku={...blankRecord(),totals:old.totals||{},reasons:old.reasons||{}}
 p.log.history=(old.history||[]).map(r=>({...r,lesson:'kuku',legacy:true}))
 for(const r of [...p.log.history].reverse()){
  if(!old.reasons&&(r.test||r.timedOut))collectReasons(book,r)
  tallyDay(p.log,r)
  updateBest(book,r)
 }
 p.imported=true
}
function syncProfile(){
 if(!learner)return
 const g=stage(learner).grade
 pref={grade:learner.prefs.grade==='auto'?Math.min(6,g):Number(learner.prefs.grade),ruby:learner.prefs.ruby}
 document.documentElement.style.setProperty('--accent',themes[learner.color])
 document.body.classList.toggle('junior',stage(learner).level<=0)
}
function activate(p){
 learner=p;syncProfile()
 selected=0;limit=12;report=null;order=0;exam=false
 bankCache=null
 changeLesson('kuku')
}
function face(p){return '<span class="avatar" style="background:'+themes[p.color]+'22;border-color:'+themes[p.color]+'"><img alt="" src="'+(MEDIA['icon:'+avatars[p.avatar]]||MEDIA[avatars[p.avatar]])+'"></span>'}
function card(p,command){
 return action(command,face(p)+'<b>'+esc(p.name)+'</b><small>'+gradeLabel(p)+'</small>'+(registry.last===p.id?'<small class="last">まえに つかったよ</small>':''),'profileCard')
}
function panelPage(title,body,back='picker',extra=''){
 stopVoice()
 app.innerHTML='<header><nav>'+action(back,icon('back')+'もどる','backLink')+extra+'</nav></header><main>'+heading(title,body)+'</main>'
 scrollTo(0,0)
}
function picker(){
 navigation++;book=null
 if(upgrade&&!document.hidden){writing.then(()=>location.reload());return}
 stopVoice();stopSound();trail.length=0
 learner=null;admin=false;editor=pinFlow=null;screen='picker'
 document.body.classList.remove('junior')
 document.documentElement.style.removeProperty('--accent')
 const sorted=[...people].sort((a,b)=>Number(b.id===registry.last)-Number(a.id===registry.last))
 app.innerHTML='<header><nav><strong class="brand">'+icon('book')+'まなびちょう</strong>'+action('parent',icon('settings')+'保護者','')+'</nav></header><main>'+
 (people.length?heading('だれが つかう？','<div class="profileGrid">'+sorted.map(p=>card(p,'use:'+p.id)).join('')+'</div>'):
 heading('保護者の方へ','<div class="panel stack"><p>お子さまのプロフィールを登録してください。名前や生年月日、学習記録はこの端末のブラウザに保存します。</p>'+
 (!registry.migrated&&read('math.kuku',null)?'<p class="tint">これまでの九九の記録は最初のお子さまに引き継ぎます。</p>':'')+
 action('parent',registry.pin?'プロフィールを追加':'保護者の設定を始める','primary')+'</div>'))+
 '<div class="foot">'+action('sources','教材・素材の出典','link')+addHome()+'</div></main>'
 scrollTo(0,0)
}
function pinPage(type='login',first='',msg=''){
 screen='pin'
 pinFlow={type,first,typed:''}
 const title=first?'もう一度入力':type==='login'?'保護者メニュー':'4桁の暗証番号を設定'
 panelPage(title,'<p class="center">'+(msg||'数字を4つ入力してください')+'</p><div id="pins" class="center pin">○ ○ ○ ○</div><div class="grid pinPad">'+[...digits,'erase',0,'reset'].map(n=>action('pin:'+n,n==='erase'?'⌫':n==='reset'?'クリア':n,'cell')).join('')+'</div>',type==='change'?'parent':'picker')
}
async function pinKey(n){
 const f=pinFlow
 if(!f||f.busy||screen!=='pin')return
 f.typed=n==='reset'?'':n==='erase'?f.typed.slice(0,-1):f.typed+n
 el('pins').textContent=[0,1,2,3].map(i=>i<f.typed.length?'●':'○').join(' ')
 if(f.typed.length!==4)return
 if(f.type!=='login'&&!f.first)return pinPage(f.type,f.typed)
 if(f.first&&f.first!==f.typed)return pinPage(f.type,'','一致しません。最初から入力してください。')
 f.busy=true
 const salt=f.type==='login'?registry.pin.salt:crypto.randomUUID()
 const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(salt+f.typed)))).join('.')
 if(pinFlow!==f||screen!=='pin')return
 if(f.type==='login'&&hash!==registry.pin.hash)return pinPage('login','','暗証番号が違います')
 if(f.type!=='login'){registry.pin={hash,salt};if(!await persist([registry]))return}
 if(pinFlow!==f||screen!=='pin')return
 admin=true;pinFlow=null
 if(!people.length)editProfile()
 else parentMenu()
}
function parentMenu(){
 if(!admin)return pinPage(registry.pin?'login':'new')
 screen='parent';editor=null;pinFlow=null
 panelPage('保護者メニュー','<div class="profileGrid">'+people.map(p=>card(p,'manage:'+p.id)).join('')+'</div>'+action('newProfile','＋ プロフィールを追加','primary')+action('newPin','暗証番号の変更')+action('picker','終了してロック'))
}
function management(id=manageId){
 manageId=id;screen='manage'
 activate(byId(id))
 panelPage(esc(learner.name),'<div class="sub">'+gradeLabel(learner)+'　学習レベル　'+levelNames[stage(learner).level+1]+'</div>'+
 action('editProfile','プロフィール・生年月日・学習レベル')+action('visibility','教材の表示・非表示')+
 action('readSettings','文字表示')+action('voiceSettings','音声・効果音')+action('parentHistory','学習履歴を確認','primary')+
 action('waka:parent','百人一首の習得状況')+
 action('confirm:reset','学習履歴をリセット','danger secondary')+action('confirm:delete','プロフィールを削除','danger secondary'),'parent')
}
function optionList(id,items,current,label){
 return '<select id="'+id+'" aria-label="'+label+'">'+items.map(([v,txt])=>'<option value="'+v+'"'+(String(current)===String(v)?' selected':'')+'>'+txt+'</option>').join('')+'</select>'
}
function rangeSelect(id,lo,hi,value,label,reverse=false){
 const seq=Array.from({length:hi-lo+1},(_,i)=>[i+lo,i+lo])
 return optionList(id,reverse?seq.reverse():seq,value,label)
}
function editProfile(p){
 screen='edit';editor=p?{...p}:{name:'',birth:'',level:'auto',color:people.length%themes.length,avatar:people.length%avatars.length}
 const y=new Date().getFullYear()
 const [yr,m,d]=p?p.birth.split('-').map(Number):[y-6,1,1]
 const cells='あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよわをらりるれろんっゃゅょぁぃぅぇぉがぎぐげござじずぜぞだぢづでどばびぶべぼぱぴぷぺぽーゔ'
 panelPage(p?'プロフィールの変更':'プロフィールの追加',
 '<label>名前</label><div class="row"><b id="newName"></b>'+action('kana:erase','ひとつ消す','link')+'</div><details '+(p?'':'open')+'><summary>ひらがな入力</summary><div class="kanaPad">'+[...cells].map(c=>action('kana:'+c,c,'choice')).join('')+'</div></details>'+
 '<h2>生年月日</h2><div class="birth">'+rangeSelect('birthY',y-110,y,yr,'年',true)+'年'+rangeSelect('birthM',1,12,m,'月')+'月'+rangeSelect('birthD',1,31,d,'日')+'日</div><div id="ageNote"></div>'+
 '<label for="level">学習レベル</label>'+optionList('level',[['auto','自動（実年齢・学年）'],...levelNames.map((txt,i)=>[i-1,txt])],editor.level,'学習レベル')+
 '<h2>アイコン</h2><div class="avatarGrid">'+avatars.map((a,i)=>action('avatar:'+i,'<img src="'+(MEDIA['icon:'+a]||MEDIA[a])+'" alt="'+a+'">','choice')).join('')+'</div>'+
 '<h2>テーマカラー</h2><div class="avatarGrid">'+themes.map((color,i)=>action('color:'+i,'<span style="background:'+color+'">✓</span>','choice',['緑','青','赤','紫','茶','黄緑'][i])).join('')+'</div>'+
 '<p class="sub">ブラウザのデータを削除すると記録は消えます。端末内の暗証番号は誤操作防止用です。</p><p id="editError" role="alert"></p>'+action('saveProfile','保存','primary'),p?'manage':'parent')
 updateDraft()
}
function updateDraft(){
 if(screen!=='edit')return
 const y=+el('birthY').value,m=+el('birthM').value,d=+el('birthD').value
 editor.birth=y+'-'+pad(m)+'-'+pad(d)
 editor.level=el('level').value
 el('newName').textContent=editor.name||'なまえを いれてね'
 editor.valid=dayKey(new Date(y,m-1,d))===editor.birth&&editor.birth<=dayKey()
 el('ageNote').textContent=editor.valid?gradeLabel(editor)+'　学習レベル　'+levelNames[stage(editor).level+1]:'正しい生年月日を選んでください'
 app.querySelectorAll('.avatarGrid button').forEach(b=>{
  const [key,n]=b.dataset.do.split(':')
  b.setAttribute('aria-pressed',String(+n===editor[key]))
 })
}
async function storeProfile(){
 updateDraft()
 if(!editor.name||!editor.valid){el('editError').textContent='名前と生年月日を確認してください';return}
 const {id,name,avatar,birth,color,level}=editor
 const p=id?byId(id):person(birth,name,avatar,color)
 Object.assign(p,{name,avatar,birth,color,level})
 if(!id){
  if(!registry.migrated){migrate(p);registry.migrated=true}
  people.push(p)
 }
 screen='saving'
 const ok=await persist([p,registry])
 if(ok&&screen==='saving')parentMenu()
}
function visibilityMenu(){
 screen='visibility'
 panelPage('教材の表示','<p>チェックを外すと「すべて」や履歴からの再出題も非表示になります。記録は残ります。</p>'+
 catalog.map(c=>'<label class="checkRow"><input type="checkbox" data-visible="'+c.id+'" '+(learner.hidden.includes(c.id)?'':'checked')+'>'+c.group+' ・ '+c.name+'</label>').join('')+action('manage','おわる','primary'),'manage')
}
const switches={auto:'問題の自動読み上げ',guide:'操作案内',judge:'正誤の読み上げ',answer:'正解・解説の読み上げ',sfx:'効果音'}
function voiceMenu(){
 screen='voice'
 const v=learner.voice
 panelPage('音声・効果音',Object.entries(switches).map(([k,title])=>'<label class="checkRow"><input type="checkbox" data-voice="'+k+'" '+(v[k]?'checked':'')+'>'+title+'</label>').join('')+
 '<label>速度　<output id="speedText">'+v.speed+'</output><input type="range" min="0.5" max="1.5" step="0.05" id="speed" value="'+v.speed+'"></label>'+
 '<label>音量　<output id="volumeText">'+v.volume+'</output><input type="range" min="0" max="100" step="5" id="volume" value="'+v.volume+'"></label>'+
 action('voiceDemo','聞いてみる')+action('manage','おわる','primary'),'manage')
}
function confirmAction(type){
 screen='confirm'
 panelPage(esc(learner.name),'<p>'+(type==='reset'?'学習履歴・苦手問題・自己ベストを消します。設定は残ります。':'プロフィールと学習記録をすべて削除します。')+'<br>元に戻せません。</p>'+action('manage','キャンセル')+action('remove:'+type,type==='reset'?'履歴をリセットする':'削除する','danger secondary'),'manage')
}
async function removeData(type){
 if(screen!=='confirm')return
 screen='saving'
 const id=learner.id
 if(type==='delete'){
  people=people.filter(p=>p.id!==id)
  if(registry.last===id)registry.last=null
 }else learner.log=emptyLog()
 const ok=await persist(type==='delete'?[registry]:[learner],type==='delete'?id:null)
 if(ok&&learner?.imported)for(const name of ['math.kuku','text','feedback','examClock','math.kuku.clock'])localStorage.removeItem(key+name)
 if(ok&&screen==='saving')parentMenu()
}
app.addEventListener('change',e=>{
 const target=e.target
 if(!admin)return
 if(screen==='edit')updateDraft()
 if(screen==='visibility'&&target.dataset.visible){
  const id=target.dataset.visible
  learner.hidden=learner.hidden.filter(x=>x!==id)
  if(!target.checked)learner.hidden.push(id)
  save()
 }
 if(screen==='voice'&&target.dataset.voice){learner.voice[target.dataset.voice]=target.checked;save()}
})
function familyAction(n,a){
 if(n==='picker'){picker();return true}
 if(n==='parent'){parentMenu();return true}
 if(n==='pin'){pinKey(a);return true}
 if(n==='use'&&screen==='picker'){
  const p=byId(a);activate(p);registry.last=p.id;persist([registry]);navigate('home');return true
 }
 if(!admin)return false
 switch(n){
  case 'manage':management(a);break
  case 'newProfile':editProfile();break
  case 'editProfile':editProfile(learner);break
  case 'kana':editor.name=a==='erase'?editor.name.slice(0,-1):editor.name+a;updateDraft();break
  case 'avatar':case 'color':editor[n]=+a;updateDraft();break
  case 'saveProfile':storeProfile();break
  case 'newPin':pinPage('change');break
  case 'visibility':visibilityMenu();break
  case 'voiceSettings':voiceMenu();break
  case 'voiceDemo':speak('まなびちょう。いっしょにべんきょうしよう。');break
  case 'readSettings':screen='reading';preferences();break
  case 'parentHistory':trail.length=0;historyId='all';whenFilter='';changeLesson('kuku');selected=0;limit=12;screen='history';historyScreen();break
  case 'confirm':confirmAction(a);break
  case 'remove':removeData(a);break
  default:return false
 }
 return true
}
