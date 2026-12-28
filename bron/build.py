import re,os,shutil,hashlib,zipfile,json
from playwright.sync_api import sync_playwright
R=lambda n:open('src/'+n).read()
mp4=re.search(r'mp4:\s*"([^"]+)"',open('media.js').read()).group(1)
html='''<!DOCTYPE html>
<html lang="nl-BE"><head><meta charset="utf-8"><title>Veerkracht</title>
<meta name="robots" content="noindex,nofollow"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Veerkracht"><meta name="apple-mobile-web-app-status-bar-style" content="default"><meta name="theme-color" content="#F1F4EC">
<link rel="manifest" href="manifest.webmanifest"><link rel="apple-touch-icon" href="icoon-180.png"><link rel="icon" href="icoon-192.png">
<style>'''+R('style.css')+'''</style></head><body><main id="app"></main>
<script>/* stille video om het scherm aan te houden op oudere iPads: NoSleep.js, Rich Tibbett, MIT-licentie */window.STILVIDEO="'''+mp4+'''";</script>
<script>'''+R('figuur.js')+'\n'+R('data.js')+'\n'+R('app.js')+'''</script></body></html>'''
v=hashlib.sha1(html.encode()).hexdigest()[:8];import datetime
html=html.replace('<main id="app">','<script>window.VERSIE="'+datetime.date.today().strftime('%d-%m-%Y')+' '+v[:4]+'";/*bouw-'+v+'*/</script><main id="app">')
shutil.rmtree('dist',ignore_errors=True);os.makedirs('dist');open('dist/index.html','w').write(html)
json.dump(dict(name='Veerkracht',short_name='Veerkracht',lang='nl-BE',start_url='./',scope='./',display='standalone',orientation='any',background_color='#F1F4EC',theme_color='#F1F4EC',icons=[dict(src=f'icoon-{s}.png',sizes=f'{s}x{s}',type='image/png',purpose='any') for s in(192,512)]),open('dist/manifest.webmanifest','w'))
open('dist/sw.js','w').write('''const V='%s',C='veerkracht-'+V,F=['manifest.webmanifest','icoon-180.png','icoon-192.png','icoon-512.png'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const r=await fetch('./?v='+V,{cache:'reload'}),t=await r.text();if(!r.ok||!t.includes('bouw-'+V))throw new Error('nog niet volledig online');const c=await caches.open(C);await c.addAll(F.map(u=>new Request(u,{cache:'reload'})));await c.put('./',new Response(t,{headers:{'Content-Type':'text/html; charset=utf-8'}}));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('veerkracht-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
e.respondWith((async()=>{const c=await caches.open(C),h=await c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true});return h||fetch(e.request)})())});
'''%v)
ico='''<body style="margin:0"><svg id=s viewBox="0 0 512 512" style="display:block;width:100vw;height:100vh"><rect width="512" height="512" fill="#0F5F5B"/><circle cx="256" cy="256" r="196" fill="#F6B23C"/><g fill="none" stroke="#2B1B33" stroke-linecap="round" stroke-linejoin="round" stroke-width="40"><path d="M256 338L196 420M256 338L316 420" /><path d="M150 128L256 226L362 128" stroke="#fff" stroke-width="34"/><path d="M256 232V330" stroke="#fff" stroke-width="60"/></g><circle cx="256" cy="140" r="42" fill="#fff"/></svg>'''
with sync_playwright() as p:
    b=p.chromium.launch()
    for s in(180,192,512):
        g=b.new_page(viewport=dict(width=s,height=s));g.set_content(ico);g.screenshot(path=f'dist/icoon-{s}.png')
with zipfile.ZipFile('/tmp/veerkracht.zip','w',zipfile.ZIP_DEFLATED) as z:
    for f in sorted(os.listdir('dist')):z.write('dist/'+f,f)
print(len(html),v)
