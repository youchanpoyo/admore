defineDrill('roman',()=>[...[...kanaBase],...voiced].map((c,i)=>pick(c,i<46?'きほん':'だくおん・ようおん',c,c+' の ろーまじは？',[...roma,...romanMore][i],i<46?roma:romanMore,{guide:'へぼんしき（を は wo）'})))
