defineDrill('area',()=>{
 const out=[]
 for(const a of seq(12,1))for(const b of seq(12,1)){
  const line=a===b?'一辺 '+a+' cmの正方形':'たて '+a+' cm、横 '+b+' cmの長方形'
  out.push(num(a+'x'+b,'面積',line+'の面積は？',line.replaceAll('cm','せんちめーとる')+'のめんせきは？',a*b,{unit:'cm²',answerSay:numberVoice(a*b)+'へいほうせんちめーとる',calc:['×',a,b],draw:()=>areaGrid(b,a),explain:a+' × '+b+' ＝ '+a*b}))
  out.push(num('w'+a+'x'+b,'辺の長さ','面積 '+a*b+' cm²、たて '+a+' cm。長方形の横は？','めんせき'+a*b+'へいほうせんちめーとる、たて'+a+'せんちめーとる。ちょうほうけいの よこは？',b,{unit:'cm',calc:['÷',a*b,a],explain:a*b+' ÷ '+a+' ＝ '+b}))
 }
 return out
})
