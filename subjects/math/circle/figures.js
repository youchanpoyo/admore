defineFigures('circle',{
 rim:n=>['<circle cx="130" cy="82" r="'+n*7.5+'" fill="#bbe9ff" stroke="#166497" stroke-width="3"/><path d="M'+(130-n*7.5)+' 82h'+(n*15)+'" stroke="#b8321d" stroke-width="3"/><circle cx="130" cy="82" r="3"/>'+caption(267,76,'直径')+caption(267,105,n*2+' cm','#b8321d',22),'半径 '+n+' cm ・ 円周 '+n*628/100+' cm'],
 sample:n=>['<circle cx="130" cy="82" r="'+n*7.5+'" fill="#bbe9ff" stroke="#166497" stroke-width="2"/><path d="M130 82h'+n*7.5+'" stroke="#b8321d" stroke-width="3"/><circle cx="130" cy="82" r="3"/>'+caption(267,76,'半径')+caption(267,105,n+' cm','#b8321d',22),'円周 '+n*628/100+' cm ・ 面積 '+n*n*314/100+' cm²']
})
