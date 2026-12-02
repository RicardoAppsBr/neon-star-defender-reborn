from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from threading import Thread
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
server=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=str(root)))
Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--no-proxy-server'])
 for name,opts in [('desktop',dict(viewport={'width':1280,'height':800})),('mobile emulado',dict(viewport={'width':390,'height':844},has_touch=True,is_mobile=True,device_scale_factor=2))]:
  page=b.new_page(**opts); errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.goto(f'http://127.0.0.1:{server.server_port}');page.locator('#start').click();page.wait_for_timeout(1600);assert int(page.locator('#time').inner_text())>=1;assert 'FPS ' in page.locator('#diag').inner_text();print(name,': início e diagnóstico OK')
  page.locator('#pause').click();t=page.locator('#time').inner_text();page.wait_for_timeout(1100);assert page.locator('#time').inner_text()==t;page.locator('#start').click();page.wait_for_timeout(1200);assert int(page.locator('#time').inner_text())>int(t);print(name,': pausa e retomada OK')
  if opts.get('has_touch'):page.touchscreen.tap(100,300)
  else:page.keyboard.down('ArrowLeft');page.wait_for_timeout(300);page.keyboard.up('ArrowLeft')
  assert not errors,errors;print(name,': evento de entrada sem exceção JS (posição não verificada)');page.close()
 b.close()
server.shutdown()
