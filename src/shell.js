/* shell */
const root=document.documentElement,store={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
function lang(l){root.dataset.lang=l;document.querySelectorAll("[data-l]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.l===l));store.set("zh-lang",l);setTimeout(()=>dispatchEvent(new Event("resize")),0)}
document.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>lang(b.dataset.l));lang(store.get("zh-lang")||"both");
function mode(m){root.dataset.mode=m;store.set("zh-mode",m)}
$("mode").onclick=()=>mode(root.dataset.mode==="dark"?"light":"dark");mode(store.get("zh-mode")==="dark"?"dark":"light");
function tab(n,scroll){document.querySelectorAll("main section").forEach(s=>s.hidden=s.id!==n);document.querySelectorAll("nav button").forEach(b=>b.setAttribute("aria-selected",b.dataset.t===n));if(scroll)scrollTo({top:0,behavior:"instant"});store.set("zh-tab",n)}
document.querySelectorAll("nav button").forEach(b=>b.onclick=()=>{tab(b.dataset.t,true);try{history.replaceState(null,"","#"+b.dataset.t)}catch(e){}});
const start=(location.hash||"").slice(1)||store.get("zh-tab");if(start&&$(start)&&$(start).tagName==="SECTION")tab(start);

/* keep the tab bar clear of floating toolbars */
const nav=document.querySelector("nav");
function fix(){nav.style.paddingBottom="";let lift=0;nav.querySelectorAll("button").forEach(l=>{const b=l.getBoundingClientRect();[[b.left+b.width/2,b.top+b.height/2],[b.left+6,b.top+6],[b.right-6,b.top+6]].forEach(pt=>{const el=document.elementFromPoint(pt[0],pt[1]);if(el&&!nav.contains(el)&&el!==document.body&&el!==root){const o=el.getBoundingClientRect();if(o.height<innerHeight*.5)lift=Math.max(lift,innerHeight-o.top+8)}})});lift=Math.min(lift,180);if(lift)nav.style.paddingBottom=`calc(${lift}px + env(safe-area-inset-bottom))`;document.body.style.paddingBottom=(nav.offsetHeight+16)+"px"}
addEventListener("load",fix);addEventListener("resize",fix);[600,1500,3000,6000].forEach(x=>setTimeout(fix,x));
