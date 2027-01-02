const fs=require('node:fs'),vm=require('node:vm')
function script(file,ctx){
 vm.runInContext(fs.readFileSync(file,'utf8'),ctx,{filename:file})
}
function load(id){
 const ctx=vm.createContext({console,document:{querySelector:()=>({addEventListener(){}})}})
 for(const src of ['release','pathways','catalog','base','family','preschool','quiz','classroom'])script(src+'.js',ctx)
 const units=vm.runInContext('catalog',ctx).filter(c=>!id||c.id===id)
 if(!units.length)throw Error('Unknown unit '+id)
 const files=new Set()
 for(const c of units){
  for(const file of c.scripts)files.add(file)
  if(c.figures)files.add(c.figures)
 }
 for(const file of files)script(file,ctx)
 return ctx
}
module.exports=load
