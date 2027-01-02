function commonFactor(a,b){
 while(b)[a,b]=[b,a%b]
 return a
}
function fractionProblem(a,b,op,c,d,group){
 let [n,m]=op==='×'?[a*c,b*d]:op==='÷'?[a*d,b*c]:[a*d+(op==='＋'?1:-1)*b*c,b*d]
 const factor=commonFactor(n,m)
 const title=a+'/'+b+' '+op+' '+c+'/'+d
 const say=b+'ぶんの'+a+operator[op]+d+'ぶんの'+c+'は？'
 const lcm=b*d/commonFactor(b,d)
 const explain=op==='×'?a+'×'+c+' を分子、'+b+'×'+d+' を分母に':op==='÷'?d+'/'+c+' をかける':(a*lcm/b)+'/'+lcm+' '+op+' '+(c*lcm/d)+'/'+lcm
 return num(title,group,title,say,[n/factor,m/factor],{format:'fraction',fractionCalc:[a,b,op,c,d],explain})
}
