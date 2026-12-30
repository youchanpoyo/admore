const prefix='manabi:'+self.registration.scope
const cacheName=prefix+'-2'
const entry=new URL('study.html',self.registration.scope).href
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(cacheName)
 await cache.add(new Request(entry,{cache:'reload'}))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==cacheName)await caches.delete(k)
 await clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const r=event.request,url=new URL(r.url)
 if(r.method!=='GET'||r.mode!=='navigate')return
 url.hash='';url.search=''
 if(![entry,self.registration.scope,new URL('index.html',entry).href].includes(url.href))return
 event.respondWith((async()=>{
  const cache=await caches.open(cacheName)
  const update=fetch(entry,{cache:'no-cache'}).then(async res=>{
   if(!res.ok)throw Error('offline')
   await cache.put(entry,res.clone()).catch(()=>{})
   return res
  })
  const saved=await cache.match(entry)
  return saved?Promise.race([update.catch(()=>saved),new Promise(done=>setTimeout(()=>done(saved),1800))]):update
 })())
})
