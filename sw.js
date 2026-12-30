// Each release changes the version in study.html, its script URLs, and this worker.
const build=10
const prefix='manabi:'+self.registration.scope
const cacheName=prefix+'-'+build
const url=name=>new URL(name,self.registration.scope).href
const entry=url('study.html')
const files=['manifest.webmanifest','icon-192.png','icon-512.png','icon.svg','SOURCES.md','CC-BY-4.0.txt','TWEMOJI-MIT.txt','UNIDIC-BSD.txt'].map(url)
const scripts=['study.css','kanji.js','media.js','map.js','catalog.js','base.js','family.js','quiz.js','screens.js'].map(name=>url(name+'?v='+build))
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(cacheName)
 try{
  const page=await fetch(entry+'?build='+build,{cache:'no-store'})
  if(!page.ok||!(await page.clone().text()).includes('<meta name="app-build" content="'+build+'">'))throw Error('Incomplete release')
  await cache.addAll([...files,...scripts].map(x=>new Request(x,{cache:'reload'})))
  await cache.put(entry,page)
  await self.skipWaiting()
 }catch(error){
  await caches.delete(cacheName)
  throw error
 }
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==cacheName)await caches.delete(k)
 await clients.claim()
})()))
self.addEventListener('message',event=>{
 if(event.data==='manabi-version')event.source.postMessage({app:'manabi',build})
})
self.addEventListener('fetch',event=>{
 const r=event.request,u=new URL(r.url)
 if(r.method!=='GET')return
 u.search='';u.hash=''
 const page=r.mode==='navigate'&&[entry,self.registration.scope,url('index.html')].includes(u.href)
 if(!page&&!files.includes(u.href)&&!scripts.includes(r.url))return
 event.respondWith((async()=>{
  const cached=await caches.match(page?entry:r.url,{cacheName})
  return cached||fetch(r)
 })())
})
