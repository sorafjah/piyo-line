import sys,http.server,threading,functools,os
from playwright.sync_api import sync_playwright
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))));threading.Thread(target=srv.serve_forever,daemon=True).start();PORT=srv.server_port
pw=sync_playwright().start();br=pw.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
def op(w,h,q='',dpr=1):
    p=br.new_page(viewport={'width':w,'height':h},device_scale_factor=dpr);p.on('console',lambda m:print('C',m.text[:900]) if m.type in('error','warning') and 'GPU stall' not in m.text and 'GL Driver' not in m.text else 0);p.on('pageerror',lambda e:print('E',e));p.goto(f'http://127.0.0.1:{PORT}/index.html?test&{q}');p.wait_for_function('window.__G',timeout=60000);p.evaluate('__G.run()');return p
RUN='([n,d])=>{for(let i=0;i<n;i++)__G.step(d||1/40);__G.draw()}'
def run(p,s):p.evaluate(RUN,[int(s*40),1/40])
def sh(p,n,ui=True):p.screenshot(path=f'/tmp/o/{n}.png')
os.makedirs('/tmp/o',exist_ok=True)
