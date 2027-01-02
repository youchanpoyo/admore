"""Check a v9 game can finish before a worker upgrade. Run from the repository root."""
import http.server, threading, tempfile, shutil, subprocess, os
from pathlib import Path
from playwright.sync_api import sync_playwright
with tempfile.TemporaryDirectory() as folder, sync_playwright() as pw:
 root=Path(folder)
 for folder in ("assets","subjects","shared"):
    shutil.copytree(folder,root/folder)
 for f in Path('.').glob('*'):
    if f.is_file():shutil.copy(f,root)
 for f in ('study.html','sw.js'):
    (root/f).write_bytes(subprocess.check_output(['git','show','9900eca:'+f]))
 class Server(http.server.SimpleHTTPRequestHandler):
    def __init__(self,*a,**kw):super().__init__(*a,directory=root,**kw)
    def log_message(self,*args):pass
 srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),Server)
 threading.Thread(target=srv.serve_forever,daemon=True).start()
 url='http://127.0.0.1:%d/study.html'%srv.server_port
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'))
 ctx=b.new_context(viewport=dict(width=360,height=640),has_touch=True,is_mobile=True,locale='ja')
 p=ctx.new_page()
 p.set_default_timeout(15000)
 p.goto(url)
 p.wait_for_selector('[data-do="install"]')
 p.wait_for_function("!!navigator.serviceWorker.controller")
 cdp=ctx.new_cdp_session(p)
 manifest=cdp.send('Page.getAppManifest')
 print(manifest['url'],manifest['errors'])
 assert not manifest['errors']
 print('installability',cdp.send('Page.getInstallabilityErrors'))
 print('native prompt event',p.evaluate('!!installEvent'))
 p.evaluate("installEvent=null")
 p.evaluate("write('math.kuku.clock',{circle:7,cross:20,sound:false,limit:14,total:405,timed:true});start(7,0,null,true);input('5')")
 for f in ('study.html','sw.js'):shutil.copy(f,root)
 p.evaluate("window.dispatchEvent(new Event('online'))")
 p.wait_for_function('upgrade')
 assert p.evaluate("build===9&&round.typed==='5'")
 print('upgrade deferred during input')
 ctx.set_offline(True)
 with p.expect_navigation():p.evaluate('pause();dispatch("quit")')
 p.wait_for_function('build>=10 && !!db')
 assert p.evaluate("(()=>{let child=person('2017-02-01','こ');migrate(child);activate(child);return kukuClock.limit===14&&kukuClock.circle===7&&!kukuClock.sound&&kukuClock.timed&&testLimit(81)===405000&&testLimit(9)===45000})()")
 print('v9 upgrade and offline migration OK')
 b.close()
 srv.shutdown()
