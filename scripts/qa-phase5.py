from pathlib import Path
from playwright.sync_api import sync_playwright
import time,json,os
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from threading import Thread
class Handler(SimpleHTTPRequestHandler):
 def __init__(self,*a,**kw): super().__init__(*a,directory="dist",**kw)
 def log_message(self,*args): pass
 def send_error(self,code,message=None,explain=None):
  if code==404:
   b=Path('dist/404.html').read_bytes();self.send_response(404);self.send_header("Content-Type","text/html; charset=utf-8");self.send_header("Content-Length",str(len(b)));self.end_headers();self.wfile.write(b)
  else: super().send_error(code,message,explain)
server=ThreadingHTTPServer(('127.0.0.1',4173),Handler);Thread(target=server.serve_forever,daemon=True).start()
out=Path(os.environ.get('ORBI_QA_SCREENSHOTS','/tmp/orbi5-qa'));out.mkdir(exist_ok=True);docs=Path('docs/qa/fase5')
routes=['/','/divisiones/desarrollo/','/divisiones/empresas/','/divisiones/academy/','/divisiones/instalaciones/','/divisiones/sleep/','/juegos/','/juegos/orbi-dash/','/juegos/orbi-energy-swarm/','/juegos/orbi-nexus-serpent/','/juegos/orbi-blocks-kids/','/juegos/orbi-nexus-chess/','/nosotros/','/contacto/','/privacidad/','/terminos/','/climate-recovery/','/climate-recovery/en/','/projects/orbi-pvmetrics/','/juegos/ruta-inexistente-qa']
institutions=routes[13:16]+[routes[-1]];base='http://127.0.0.1:4173';results=[];interactions=[];axe=[]
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage','--single-process','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
 ctx=browser.new_context(permissions=['clipboard-read','clipboard-write'])
 page=ctx.new_page();errors=[];external=[];console_errors=[]
 page.on('pageerror',lambda err:errors.append(str(err)))
 page.on('console',lambda msg:console_errors.append(msg.text) if msg.type=='error' and 'status of 404' not in msg.text else None)
 page.on('request',lambda req:external.append(req.url.split('/')[2]) if req.url.startswith('http') and not req.url.startswith(base) else None)
 for width,height in [(320,720),(360,800),(390,844),(768,1024),(1366,768),(1920,1080)]:
  page.set_viewport_size({'width':width,'height':height})
  for path in routes:
   errors.clear();external.clear();console_errors.clear()
   response=page.goto(base+path,wait_until='domcontentloaded',timeout=20000)
   page.evaluate("document.fonts.ready")
   page.evaluate("Array.from(document.images).forEach(i=>i.loading='eager')")
   try: page.wait_for_function('Array.from(document.images).every(i=>i.complete)',timeout=5000)
   except: pass
   result=page.evaluate("""() => ({docWidth:document.documentElement.scrollWidth,h1:document.querySelectorAll('h1').length,title:document.title,missingImages:Array.from(document.images).filter(i=>!i.complete||!i.naturalWidth).map(i=>i.getAttribute('src')),brokenAnchors:Array.from(document.querySelectorAll('a[href^="#"]')).map(a=>a.getAttribute('href')).filter(h=>h.length>1&&!document.getElementById(h.slice(1)))})""")
   result.update({'width':width,'height':height,'path':path,'status':response.status,'expectedStatus':404 if path==routes[-1] else 200,'errors':list(errors),'consoleErrors':list(console_errors),'overflow':result['docWidth']>width,'externalRequests':sorted(set(external))});results.append(result)
   if path in institutions:
    slug='404' if path==routes[-1] else path.strip('/')
    if width in (390,1366) or slug=='contacto':page.screenshot(path=str(out/f'{slug}_{width}.jpg'),type='jpeg',quality=82)
    if width in (390,1366):
     selector={'contacto':'#consulta','privacidad':'#orbi-blocks-kids','terminos':'#proyectos','404':'.institutional-page > .institution-section'}[slug]
     page.locator(selector).evaluate("(e)=>e.scrollIntoView({block:'start'})")
     page.wait_for_timeout(200)
     page.screenshot(path=str(out/f'{slug}_detail_{width}.jpg'),type='jpeg',quality=82)
     if width==1366 and os.environ.get('AXE_JS') and Path(os.environ['AXE_JS']).exists():
      page.add_script_tag(path=os.environ['AXE_JS'])
      a=page.evaluate("""async()=>{const r=await axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}});return {passes:r.passes.length,violations:r.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary})).slice(0,10)}))}}""")
      axe.append({'path':path,'view':width,**a});print('AXE',slug,a['passes'],[v['id'] for v in a['violations']],flush=True)
   if any([result['overflow'],result['h1']!=1,result['missingImages'],result['errors'],result['consoleErrors'],result['brokenAnchors'],result['status']!=result['expectedStatus']]):print('FAIL',result,flush=True)
  print('Completed',width,flush=True)
 page.set_viewport_size({'width':390,'height':844});page.goto(base+'/contacto/');external.clear()
 select=page.locator('#orbi-contact-topic');select.focus();page.keyboard.press('End');page.keyboard.press('Enter');page.wait_for_timeout(100);assert select.input_value()=='other'
 select.select_option('privacy');draft=page.locator('#orbi-contact-draft');assert 'privacidad' in draft.input_value()
 btn=page.get_by_role('button',name='Copiar mensaje');btn.focus();page.keyboard.press('Enter');page.wait_for_function("document.querySelector('[role=status]').textContent.includes('Listo.')")
 assert page.evaluate("navigator.clipboard.readText()")==draft.input_value()
 assert page.get_by_role('button',name='Mensaje copiado').count()==1
 page.screenshot(path=str(out/'contact_copy_390.jpg'),type='jpeg',quality=82)
 select.select_option('services');assert 'energética' in draft.input_value()
 page.evaluate("Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:()=>Promise.reject(new Error('denied'))}})")
 page.get_by_role('button',name='Copiar mensaje').click();page.wait_for_function("document.querySelector('[role=status]').textContent.includes('Seleccionamos')")
 assert draft.evaluate('e=>e.selectionEnd>e.selectionStart')
 assert not external and page.evaluate('localStorage.length===0 && sessionStorage.length===0')
 interactions.append({'contactKeyboard':True,'copySuccess':True,'copyFallback':True,'noNetworkOrStorage':True})
 page.goto(base+'/privacidad/');page.locator('.legal-index a[href="#orbi-blocks-kids"]').click();assert page.evaluate('location.hash')=='#orbi-blocks-kids'
 page.wait_for_timeout(170);assert page.locator('#orbi-blocks-kids').evaluate("e=>e.getBoundingClientRect().top")>=0
 interactions.append({'legalAnchor':True})
 page.emulate_media(reduced_motion='reduce');page.goto(base+'/contacto/')
 assert page.locator('.contact-network').first.evaluate('(e)=>getComputedStyle(e).transitionDuration') in ('0s','0s, 0s')
 interactions.append({'reducedMotion':True})
 page.goto(base+'/juegos/orbi-blocks-kids/');assert page.locator('a[href*="facebook.com"],a[href*="instagram.com"],a[href*="youtube.com"],a[href*="m.me"]').count()==0
 interactions.append({'kidsNoSocialLinks':True})
 # Static access: no JavaScript; actual 404 and contact/Privacy links still usable.
 nojs=browser.new_context(java_script_enabled=False);q=nojs.new_page();r=q.goto(base+'/contacto/');assert r.status==200 and q.get_by_role('link',name='Abrir Messenger').first.count()==1
 r=q.goto(base+'/url-inexistente');assert r.status==404 and q.get_by_role('link',name='Volver al inicio').count()==1
 interactions.append({'noJsContactAnd404':True})
 # single process Chrome may close all targets on context teardown; write data before closing.
 (docs/'qa-results.json').write_text(json.dumps({'checks':results,'interactions':interactions,'axe':axe},ensure_ascii=False,indent=2))
 try: browser.close()
 except Exception: pass
(docs/'qa-results.json').write_text(json.dumps({'checks':results,'interactions':interactions,'axe':axe},ensure_ascii=False,indent=2))
print('Checks:',len(results),'Problems:',sum(bool(r['overflow'] or r['h1']!=1 or r['missingImages'] or r['errors'] or r['consoleErrors'] or r['brokenAnchors'] or r['status']!=r['expectedStatus']) for r in results),flush=True)
server.shutdown()
assert len(results)==120
assert not any(r['overflow'] or r['h1']!=1 or r['missingImages'] or r['errors'] or r['consoleErrors'] or r['brokenAnchors'] or r['status']!=r['expectedStatus'] for r in results)
assert not any(r['externalRequests'] for r in results if r['path'] in institutions)
assert not any(a['violations'] for a in axe)
