"""Run: python3 -I build.py  ->  ../artifact.html (private claude.ai page) and ../app/ (installable phone app)."""
import pathlib
from PIL import Image, ImageDraw
src=pathlib.Path(__file__).resolve().parent; out=src.parent
r=lambda n:(src/n).read_text()
html=r("template.html").replace("__APP__",r("app.js").replace("__SHELL__",r("shell.js"))).replace("__LAND__",r("land.txt")).replace("__CONTENT__",r("content.js"))
(out/"artifact.html").write_text(html)
app=out/"app"; app.mkdir(exist_ok=True)
def icon(size,pad,name):
    s=1024; im=Image.new("RGB",(s,s),"#0b6b78"); d=ImageDraw.Draw(im)
    p=lambda x,y:(int(s*(pad+x*(1-2*pad))),int(s*(pad+y*(1-2*pad))))
    d.polygon([p(.08,.64),p(.92,.64),p(.76,.84),p(.24,.84)],fill="#f2e6c4")
    for x,top in ((.3,.24),(.52,.1),(.74,.24)):
        d.rectangle([p(x-.008,top),p(x+.008,.64)],fill="#f2e6c4")
        d.polygon([p(x-.09,top+.06),p(x+.08,top+.04),p(x+.1,.56),p(x-.08,.57)],fill="#d8492c")
    for y in (.91,):
        for i in range(5): d.arc([p(.08+i*.17,y-.05),p(.25+i*.17,y+.05)],0,180,fill="#bfe3e8",width=int(s*.018))
    im.resize((size,size),Image.LANCZOS).save(app/name)
icon(192,.08,"icon-192.png"); icon(512,.08,"icon-512.png"); icon(512,.18,"icon-maskable.png"); icon(180,.08,"apple-touch-icon.png")
(app/"manifest.webmanifest").write_text('{"name":"郑和全史","short_name":"郑和全史","start_url":"./","scope":"./","display":"standalone","background_color":"#f5f8f8","theme_color":"#f5f8f8","icons":[{"src":"icon-192.png","sizes":"192x192","type":"image/png"},{"src":"icon-512.png","sizes":"512x512","type":"image/png"},{"src":"icon-maskable.png","sizes":"512x512","type":"image/png","purpose":"maskable"}]}')
(app/"sw.js").write_text('const C="zhenghe-v1",F=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png"];\nself.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));\nself.addEventListener("activate",e=>e.waitUntil(clients.claim()));\nself.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request)))});\n')
head='<link rel="manifest" href="manifest.webmanifest">\n<link rel="apple-touch-icon" href="apple-touch-icon.png">\n<link rel="icon" href="icon-192.png">'
sw='<script>if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});</script>'
(app/"index.html").write_text(html.replace("<!--PWA-->",head).replace("<!--SW-->",sw))
print("built",len(html))
