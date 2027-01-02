defineFigures('location',{
 where:n=>{
  const points=[[265,82],[75,82],[170,26],[170,138]]
  const [x,y]=points[n]
  const dot='<circle cx="'+x+'" cy="'+y+'" r="22" fill="#df3948"/>'
  return ['<path transform="translate(137 49) scale(.66)" fill="#1959db" d="'+shapes.ほし+'"/>'+dot,
   'ほしの '+['みぎ','ひだり','うえ','した'][n]+'に あかい まるが あるね。']
 }
})
