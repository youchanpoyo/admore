"""Check the classroom with an isolated second grader. No production data."""
import os,sys,threading,http.server
from playwright.sync_api import sync_playwright

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),Quiet)
threading.Thread(target=server.serve_forever,daemon=True).start()
url=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:%d/study.html'%server.server_port
with sync_playwright() as pw:
 browser=pw.webkit.launch(executable_path=pw.webkit.executable_path) if os.getenv('ENGINE')=='webkit' else pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'))
 ctx=browser.new_context(viewport={'width':360,'height':640},is_mobile=True,has_touch=True,locale='ja',service_workers='block')
 page=ctx.new_page()
 page.set_default_timeout(12000)
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 def tap(s):page.locator('[data-do="'+s+'"]').first.tap()
 def snap(s):
    if os.getenv('SNAPSHOTS'):page.screenshot(path=os.environ['SNAPSHOTS']+'/'+s+'.png')
 ev=page.evaluate
 wait=page.wait_for_function
 page.goto(url)
 wait("!!db&&screen==='picker'")
 ev("""async()=>{const child=person('2017-08-08','てすと');child.level=2;child.voice=newVoice(false);
 people.push(child);await persist([child]);picker()}""")
 tap('use:'+ev("people[0].id"))
 tap('subject:数');tap('quizMode:0')
 for topic,n in [('length',6),('volume',6),('elapsed',4)]:
    tap('course:'+topic)
    wait("screen==='classroom'")
    assert ev("book.pages.length")==n
    for i in range(n):
        wait("book.index==="+str(i))
        scene=ev("book.pages[book.index].id")
        assert ev("!!document.querySelector('svg.figure')&&book.pages[book.index].grade===2")
        snap('class-'+scene)
        before=ev('book.n')
        delta=1 if ev('book.n<book.pages[book.index].max') else -1
        tap('explore:'+str(delta))
        assert ev('book.n')==before+delta
        tap('explore:'+str(-delta))
        assert ev('book.n')==before
        assert ev('document.documentElement.scrollWidth<=innerWidth')
        assert ev("document.querySelector('.turn').getBoundingClientRect().bottom<=innerHeight+1"),scene
        if i==1:
            tap('history');wait("screen==='history'");tap('back')
            assert ev("book.index===1&&screen==='classroom'")
        tap('turn:1')
    wait("screen==='subject'")
 assert ev("learner.log.history.length===0")
 assert ev("performance.getEntriesByType('resource').filter(x=>x.name.includes('drill.js')).every(x=>x.name.includes('kuku'))")
 tap('course:length');tap('drill:length');wait("screen==='lesson'")
 assert ev("!bankFor(lesson).groups.includes('km・m')")
 tap('back');tap('turn:1');tap('turn:1');tap('back')
 tap('course:length');wait("screen==='classroom'")
 assert ev('book.index===2')
 tap('back');tap('course:elapsed');wait("screen==='classroom'")
 assert not page.locator('[data-do="drill:elapsed"]').count()
 tap('drill:clock');wait("screen==='lesson'");tap('back');tap('back')
 ev("learner.level=3")
 tap('course:elapsed');wait("screen==='classroom'")
 assert ev("book.pages.length===6")
 page.locator('#chapter').select_option('5')
 snap('class-bridge')
 tap('drill:elapsed');wait("screen==='lesson'")
 assert ev("bankFor(lesson).items.length===3888")
 tap('back');tap('back')
 tap('course:length');wait("screen==='classroom'")
 assert ev("book.pages.length===7")
 tap('drill:length');wait("screen==='lesson'")
 assert ev("bankFor(lesson).groups.includes('km・m')")
 assert not errors,errors
 print("16 grade 2 scenes, grade 3 boundaries, independent loading, bookmarks and history OK")
 browser.close()
server.shutdown()
