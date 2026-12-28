import re,os,shutil,hashlib,zipfile,json
from playwright.sync_api import sync_playwright
R=lambda n:open('src/'+n).read()
mp4=re.search(r'mp4:\s*"([^"]+)"',open('media.js').read()).group(1)
html='''<!DOCTYPE html>
<html lang="nl-BE"><head><meta charset="utf-8"><title>Veerkracht</title>
<meta name="robots" content="noindex,nofollow"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Veerkracht"><meta name="apple-mobile-web-app-status-bar-style" content="default"><meta name="theme-color" content="#F1F4EC">
<link rel="manifest" href="manifest.webmanifest"><link rel="apple-touch-icon" href="logo-180.png"><link rel="icon" href="logo-192.png">
<style>'''+R('style.css')+'''</style></head><body><main id="app"></main>
<script>/* stille video om het scherm aan te houden op oudere iPads: NoSleep.js, Rich Tibbett, MIT-licentie */window.STILVIDEO="'''+mp4+'''";</script>
<script>'''+R('figuur.js')+'\n'+R('data.js')+'\n'+R('app.js')+'''</script></body></html>'''
v=hashlib.sha1(html.encode()).hexdigest()[:8];import datetime
html=html.replace('<main id="app">','<script>window.VERSIE="'+datetime.date.today().strftime('%d-%m-%Y')+' '+v[:4]+'";/*bouw-'+v+'*/</script><main id="app">')
shutil.rmtree('dist',ignore_errors=True);os.makedirs('dist');open('dist/index.html','w').write(html)
json.dump(dict(name='Veerkracht',short_name='Veerkracht',lang='nl-BE',start_url='./',scope='./',display='standalone',orientation='any',background_color='#F1F4EC',theme_color='#F1F4EC',icons=[dict(src=f'logo-{s}.png',sizes=f'{s}x{s}',type='image/png',purpose='any') for s in(192,512)]),open('dist/manifest.webmanifest','w'))
open('dist/sw.js','w').write('''const V='%s',C='veerkracht-'+V,F=['manifest.webmanifest','logo-180.png','logo-192.png','logo-512.png'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const r=await fetch('./?v='+V,{cache:'reload'}),t=await r.text();if(!r.ok||!t.includes('bouw-'+V))throw new Error('nog niet volledig online');const c=await caches.open(C);await c.addAll(F.map(u=>new Request(u,{cache:'reload'})));await c.put('./',new Response(t,{headers:{'Content-Type':'text/html; charset=utf-8'}}));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('veerkracht-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
e.respondWith((async()=>{const c=await caches.open(C),h=await c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true});return h||fetch(e.request)})())});
'''%v)
ico='''<body style="margin:0"><svg viewBox="0 0 512 512" style="display:block;width:100vw;height:100vh"><rect width="512" height="512" fill="#0F5F5B"/><circle cx="256" cy="282" r="178" fill="#F6B23C"/>
<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M200 372L104 112M312 372L408 112" stroke="#EBAA88" stroke-width="50"/><path d="M204 384L160 262M308 384L352 262" stroke="#fff" stroke-width="66"/></g>
<path d="M172 380Q172 338 214 338H298Q340 338 340 380V530H172Z" fill="#fff"/><path d="M232 300H280V340Q256 366 232 340Z" fill="#D08D6B"/><g transform="translate(256 232) scale(3.15)"><circle cy="-27" r="12" fill="#5A3324"/><circle r="25" cy="-1" fill="#5A3324"/><ellipse rx="19" ry="20.5" cy="4" fill="#EBAA88"/><path d="M-20 0Q-10 -16 4 -13Q16 -10 20 0Q18 -23 0 -23Q-18 -23 -20 0Z" fill="#5A3324"/><path d="M-10 3q3 -4 6 0M4 3q3 -4 6 0" stroke="#2B1B33" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M-7 11Q0 18 7 11" stroke="#2B1B33" stroke-width="2.6" fill="none" stroke-linecap="round"/></g></svg>'''
with sync_playwright() as p:
    b=p.chromium.launch()
    for s in(180,192,512):
        g=b.new_page(viewport=dict(width=s,height=s));g.set_content(ico);g.screenshot(path=f'dist/logo-{s}.png')
with zipfile.ZipFile('/tmp/veerkracht.zip','w',zipfile.ZIP_DEFLATED) as z:
    for f in sorted(os.listdir('dist')):z.write('dist/'+f,f)
print(len(html),v)
