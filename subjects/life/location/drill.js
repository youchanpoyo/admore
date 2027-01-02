defineDrill('location',()=>{
 const groups=['いぬ ねこ うさぎ りす','りんご ぶどう みかん ばなな','くるま ばす でんしゃ ふね','ぞう きりん らいおん ぱんだ','かさ はさみ えんぴつ ほん']
 const directions=[['みぎ',1],['ひだり',-1],['うえ',-2],['した',2]]
 return groups.flatMap(s=>directions.flatMap(([dir,step],d)=>seq(4).map(i=>{
  const items=s.split(' ')
  const grid=items.slice(i).concat(items.slice(0,i))
  if(d%2)grid.splice(1,2,grid[2],grid[1])
  const pos=[i%2*2,1+i%2*2,2+i%2,i%2][d]
  const title=grid[pos]+'の '+dir+'は？'
  return pick(grid[0]+dir,'どこかな',title,title,grid[pos+step],items,{kind:'image',grid,record:title+'（'+grid.join('・')+'）',explain:grid[pos]+'の '+dir+'だね'})
 })))
})
