"""Exercise both catalog modes in every school grade, with isolated profiles."""
import os, threading, http.server
from playwright.sync_api import sync_playwright

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args): pass

server=http.server.ThreadingHTTPServer(('127.0.0.1',0),Quiet)
threading.Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'))
    p=browser.new_page(viewport={'width':360,'height':640},is_mobile=True,has_touch=True,locale='ja',service_workers='block')
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.goto('http://127.0.0.1:%d/study.html'%server.server_port)
    p.wait_for_function("!!db && screen==='picker'")
    for grade in range(1,7):
        print(grade,p.evaluate("""async grade=>{
          const child=person('2017-04-02','てすと')
          child.level=grade
          child.voice=newVoice(false)
          people.push(child)
          await dispatch('use:'+child.id)
          const buttons=selector=>[...document.querySelectorAll(selector)].map(b=>b.dataset.do)
          const check=(test,label)=>{if(!test)throw Error(grade+' '+label)}
          let total=0
          for(const group of [...buttons('.subject'),'all']){
            await dispatch(group)
            const page=screen
            check(quizSelected(),group+' initial setting')
            for(const mode of [1,0]){
              await dispatch('quizMode:'+mode)
              check(buttons('.courseMode [aria-pressed=true]')[0]==='quizMode:'+mode,group)
              const ids=buttons('.course')
              if(group==='all'&&!mode)check(ids.length===catalog.length,'all explanations')
              if(grade===2&&group==='subject:数'){
                check(ids.includes('course:length')&&ids.includes('course:kuku'),'grade 2')
                check(ids.includes('course:elapsed')===!mode,'time grade boundary')
              }
              if(group==='all'&&grade!==6)continue
              for(const action of ids){
                const id=action.split(':')[1]
                await dispatch(action)
                const expected=mode?(id==='kuku'?'kuku':'lesson'):'classroom'
                check(screen===expected && (mode?lesson:book.c).id===id,action+' → '+screen)
                check(!mode||id==='kuku'||questionSet().length>0,'no questions '+id)
                await dispatch('back')
                check(screen===page&&quizSelected()===!!mode,group+' back')
                total++
              }
            }
            await dispatch('home')
            await dispatch(group)
            check(!quizSelected(),group+' remembered')
            await dispatch('home')
          }
          await writing
          await dispatch('picker')
          return total
        }""",grade),'school lesson routes OK')
    assert not errors,errors
    browser.close()
server.shutdown()
