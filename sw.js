// The worker stages a complete offline release. Unchanged resources stay local.
const build=21
importScripts('./release.js?v='+build)
const prefix='manabi:'+self.registration.scope+'-'
const cacheName=prefix+build
const url=name=>new URL(name,self.registration.scope).href
const entry=url('study.html')
const files=new Map(Object.entries(RELEASE.files).map(([path,rev])=>[url(path),url(path+'?v='+rev)]))
const index=url('release.js?v='+build)
files.set(url('release.js'),index)
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(cacheName)
 try{
  const page=await fetch(entry+'?build='+build,{cache:'no-store'})
  if(!page.ok||!(await page.clone().text()).includes('<meta name="app-build" content="'+build+'">'))throw Error('Incomplete release')
  const todo=Array.from(files.values())
  async function store(){
   while(todo.length){
    const path=todo.shift()
    const response=await caches.match(path)||await fetch(path,{cache:'no-cache'})
    if(!response.ok)throw Error(path)
    await cache.put(path,response)
   }
  }
  const jobs=await Promise.allSettled(Array.from({length:6},store))
  if(jobs.some(r=>r.status==='rejected'))throw Error('Incomplete cache')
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
 const key=page?entry:files.get(u.href)
 if(!key||!page&&r.url!==u.href&&r.url!==key)return
 event.respondWith((async()=>{
  const cached=await caches.match(key,{cacheName})
  if(!cached)return fetch(r)
  if(!r.headers.has('range')||!key.includes('.mp3'))return cached
  const range=/^bytes=(\d+)-(\d*)$/.exec(r.headers.get('range'))
  if(!range)return cached
  const data=await cached.arrayBuffer()
  const start=+range[1],end=range[2]?Math.min(+range[2],data.byteLength-1):data.byteLength-1
  if(start>end)return new Response(null,{status:416})
  return new Response(data.slice(start,end+1),{status:206,headers:{
   'Content-Type':'audio/mpeg','Content-Range':'bytes '+start+'-'+end+'/'+data.byteLength,
   'Accept-Ranges':'bytes','Content-Length':end-start+1
  }})
 })())
})
