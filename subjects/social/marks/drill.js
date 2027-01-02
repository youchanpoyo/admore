defineDrill('marks',()=>{
 const list=Object.keys(MEDIA).filter(s=>s.startsWith('地')).map(s=>s.slice(1))
 return list.map(v=>pick(v,'きごうを よむ','なんの しるし？','なんの しるし？',v,list,{art:'地'+v}))
})
