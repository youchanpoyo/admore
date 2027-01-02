"""Verify the 2nd-grade phone workflow, feedback, switching, and storage."""
import os, sys, threading, http.server
from playwright.sync_api import sync_playwright
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),Quiet)
threading.Thread(target=server.serve_forever,daemon=True).start()
url=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:%d/study.html'%server.server_port
with sync_playwright() as pw:
    browser=pw.webkit.launch(executable_path=pw.webkit.executable_path) if os.getenv('ENGINE')=='webkit' else pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'))
    p=browser.new_page(viewport={'width':360,'height':640},is_mobile=True,has_touch=True,locale='ja',service_workers='block')
    p.set_default_timeout(12000)
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    ev=p.evaluate
    wait=p.wait_for_function
    def tap(key):p.locator('[data-do="'+key+'"]').first.tap()
    def snap(name):
        if os.getenv('SNAPSHOTS'):p.screenshot(path=os.environ['SNAPSHOTS']+'/step-'+name+'.png')
    p.goto(url)
    wait("!!db && screen==='picker'")
    ev("""async()=>{const c=person('2017-04-02','てすと',1,1)
        c.level=2;c.prefs.grade=2;c.voice=newVoice(false)
        c.settings.volume={range:'*',count:10,random:1,circle:1,cross:1}
        people.push(c);await persist([c]);picker();await dispatch('use:'+c.id)}""")
    tap('subject:数');tap('course:volume');wait("screen==='lesson'")
    snap('setup')
    assert ev("settings.range.startsWith('@1') && settings.count===10")
    tap('run')
    for j in range(3):
        wait("round?.phase==='answer'")
        assert ev('round.q.step')==j
        if j==0:snap('symbol')
        if j==1:snap('sense')
        for i in range(ev('round.ids.length')):
            wait("round?.phase==='answer' && round.index==="+str(i))
            assert ev("round.q.step")==j
            if ev("round.id==='L1mL'"):
                assert sorted(p.locator('.choiceKey').all_text_contents())==sorted(['1 mL','10 mL','100 mL','1000 mL'])
                snap('litre')
            tap('pickAnswer:'+str(ev('round.choices.indexOf(round.q.answer)')))
        wait("screen==='result'")
        assert ev('!report.miss.length')
        if j<2:tap('advance')
    assert ev("report.ids.includes('L1mL') && learner.log.history.length===3")
    tap('back');wait("screen==='lesson'")
    assert ev("settings.range.startsWith('@3')")
    ev('writing')
    p.reload()
    wait('people.length===1')
    tap('use:'+ev('people[0].id'));tap('subject:数');tap('course:volume')
    wait("screen==='lesson'")
    assert ev("settings.range.startsWith('@3') && learner.log.history.length===3")
    tap('back');tap('course:measure');wait("screen==='lesson'")
    assert ev("questionSet().every(id=>bankFor(lesson).by.get(id).unit==='cm')")
    p.locator('#scope').select_option(index=4)
    assert ev("questionSet().includes('r79')")
    for w,h in [(360,640),(320,480),(390,730)]:
        p.set_viewport_size({'width':w,'height':h})
        for key,answer in [('r79','79'),('r10','10'),('cm6','6'),('v5false','5'),('ml5','500'),('v5true','500')]:
            ev("id=>start(0,0,[id],false)",key)
            assert ev('round.q.answer')==answer
            assert p.locator('.choiceKey').count()==4
            assert ev("document.documentElement.scrollWidth<=innerWidth && document.documentElement.scrollHeight<=innerHeight+1")
            assert ev("document.querySelector('.visual svg').getScreenCTM().a * 28 >= 14")
            if w<=360:snap(key+str(w))
            ev('clean()')
    assert not errors,errors
    print("Build",ev("build"),"step advancement, persistence, 1L, rulers and scales OK")
    browser.close()
server.shutdown()
