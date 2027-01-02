defineFigures('boxVolume',{
 sample:n=>[seq(n).map(h=>seq(2).map(j=>seq(3).map(i=>{
 const x=140+(i-j)*29,y=104+(i+j)*9-20*h
 return '<g transform="translate('+x+' '+y+')" stroke="#1b546c"><path fill="#c8e8ff" d="M0 0l29 -9 29 9 -29 9Z"/><path fill="#77bfd6" d="M0 0l29 9v20l-29 -9Z"/><path fill="#3183a1" d="M29 9l29 -9v20l-29 9Z"/></g>'
 }).join('')).join('')).join(''),'2 × 3 × '+n+' ＝ '+6*n+' cm³']
})
