defineDrill('measure',()=>{
 const out=[]
 for(let n=1;n<=100;n++){
 const a=Math.floor(n/10),b=n%10
 out.push(num('r'+n,'ものさし','あおい せんは なんmm？','あおい せんは なんみりめーとる？',n,{unit:'mm',draw:()=>measureRuler(n),explain:a+' cm '+b+' mm',record:'ものさし '+a+' cm '+b+' mm'}))
 }
 for(let n=1;n<=10;n++){
 for(const ml of [false,true])out.push(num('v'+n+ml,'ます',ml?'みずは なんmL？':'みずは なんdL？',ml?'みずは なんみりりっとる？':'みずは なんでしりっとる？',ml?100*n:n,{draw:()=>measureCup(n),unit:ml?'mL':'dL',explain:n+' dL ＝ '+100*n+' mL',record:'ます '+n+' dL → '+(ml?'mL':'dL')}))
 }
 return out
})
