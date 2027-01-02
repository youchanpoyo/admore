"""Verify real v10 migration and that only changed files are fetched in the next release."""
import http.server, threading, tempfile, subprocess, os, shutil, re
from pathlib import Path
from playwright.sync_api import sync_playwright

with tempfile.TemporaryDirectory() as tmp, sync_playwright() as pw:
    root=Path(tmp)
    for name in subprocess.check_output(['git','ls-tree','--name-only','2f86197']).decode().splitlines():
        if name!='tests':
            (root/name).write_bytes(subprocess.check_output(['git','show','2f86197:'+name]))
    requests=[]
    class Server(http.server.SimpleHTTPRequestHandler):
        def __init__(self,*a,**kw): super().__init__(*a,directory=root,**kw)
        def log_message(self,*args): pass
        def do_GET(self):
            requests.append(self.path)
            super().do_GET()
    srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),Server)
    threading.Thread(target=srv.serve_forever,daemon=True).start()
    b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'))
    ctx=b.new_context()
    p=ctx.new_page()
    p.set_default_timeout(45000)
    p.goto('http://127.0.0.1:%d/study.html'%srv.server_port)
    wait=p.wait_for_function
    ev=p.evaluate
    wait("!!db&&!!navigator.serviceWorker.controller&&build===10")
    ev("""async()=>{
     const child=person('2018-11-11','てすと')
     child.level=2;child.voice=newVoice(false)
     people.push(child);await persist([child]);picker()
     dispatch('use:'+child.id);dispatch('all');dispatch('course:kuku')
     start(1,0,null,true);input('1')
    }""")
    for folder in ('assets','shared','subjects','tools'):
        shutil.copytree(folder,root/folder)
    for f in Path('.').glob('*'):
        if f.is_file(): shutil.copy(f,root/f)
    ev("window.dispatchEvent(new Event('online'))")
    wait('upgrade')
    assert ev("build===10&&round.typed==='1'")
    ev("""()=>{manual('next');while(round){input(round.q.answer);manual('next')}}""")
    wait('screen==="result"')
    with p.expect_navigation():ev("dispatch('home')")
    wait('build>10&&people.length===1')
    assert ev("people[0].log.history[0].ids.length===9&&!people[0].log.history[0].miss.length")
    current=ev("build")
    print('v10 profile and active quiz preserved',current)
    requests.clear()
    guide=root/'subjects/math/length/guide.json'
    guide.write_text(guide.read_text()+'\n')
    subprocess.run(['python3','tools/prepare.py','--release'],cwd=root,check=True)
    with p.expect_navigation():ev("window.dispatchEvent(new Event('online'))")
    wait('build==='+str(current+1)+'&&people.length===1')
    units=[r for r in requests if r.startswith(('/subjects/','/assets/','/shared/'))]
    assert len(units)==1 and units[0].startswith('/subjects/math/length/guide.json?'),units[:8]
    print('Updated only', units)
    ctx.set_offline(True)
    ev("dispatch('use:'+people[0].id);dispatch('subject:数');dispatch('quizMode:0');dispatch('course:length')")
    wait("screen==='classroom'&&!!document.querySelector('svg.figure')")
    print('Offline lesson OK')
    b.close()
    srv.shutdown()
