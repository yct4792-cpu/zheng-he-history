(function(){
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");
const t=p=>`<span class="zh">${esc(p[0])}</span><span class="en">${esc(p[1])}</span>`;
const ti=p=>`<span class="i"><span class="zh">${esc(p[0])}</span> <span class="en">${esc(p[1])}</span></span>`;
const h2=(a,b)=>`<h2>${ti([a,b])}</h2>`, h3=(a,b)=>`<h3>${ti([a,b])}</h3>`;
const note=(a,b)=>`<div class="mute">${t([a,b])}</div>`;
const card=(title,body,extra)=>`<div class="card"><b class="i">${title}</b> ${extra||""}${body}</div>`;
const tag=s=>`<span class="tag">${s}</span>`;
const X=l=>(l-30)*10, Y=a=>(44-a)*10;
const land=`<path class="land" d="${LAND}"/>`;

/* 生平 */
let h=`<div class="card"><div class="kv">${D.facts.map(f=>`<span>${f[0]}</span><span>${t(f[1])}</span>`).join("")}</div></div>`+h2("时间线","Timeline");
h+=`<div class="chips" id="eras"><button data-e="all" aria-pressed="true">${ti(["全部","All"])}</button>`+D.eras.map(e=>`<button data-e="${e[0]}" aria-pressed="false">${e[1]}</button>`).join("")+`</div>`;
h+=`<input type="search" id="q" aria-label="Search the timeline" placeholder="搜索 Search: 满剌加, 麒麟…">`+note("红点是关键节点。","Red dots mark turning points.")+`<p id="none" class="mute" hidden>${ti(["没有匹配的事件。","No event matches."])}</p>`;
h+=D.eras.map(e=>`<div class="eraBlock" data-e="${e[0]}"><h3 class="era">${ti(e[2])} ${tag(e[1])}</h3><div class="tl">`+e[3].map(v=>`<div class="ev${v[3]?" key":""}"><div class="yr">${v[0]}</div><b>${t(v[1])}</b><p>${t(v[2])}</p></div>`).join("")+`</div></div>`).join("");
h+=h2("为什么下西洋","Why the voyages")+D.aims.map(a=>card(ti(a[0]),`<p>${t(a[1])}</p>`,tag(a[2]))).join("")+h2("为什么停了","Why they stopped")+note("史家说法不一，多半是几个原因叠加。","Historians differ; probably several causes together.")+D.why.map(a=>card(ti(a[0]),`<p>${t(a[1])}</p>`)).join("");
$("life").innerHTML=h;
let era="all";
function filter(){const q=$("q").value.trim().toLowerCase();let n=0;
 document.querySelectorAll(".eraBlock").forEach(b=>{let k=0;b.querySelectorAll(".ev").forEach(ev=>{const show=!q||ev.textContent.toLowerCase().includes(q);ev.hidden=!show;if(show)k++});const on=(era==="all"||b.dataset.e===era)&&k>0;b.style.display=on?"":"none";if(on)n+=k});$("none").hidden=n>0}
$("q").addEventListener("input",filter);
$("eras").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;era=b.dataset.e;$("eras").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b));filter()});

/* 航程 */
const line=s=>"M"+s.split(" ").map(k=>X(W[k][0])+" "+Y(W[k][1])).join("L");
const marks=[["南京",118.8,32.1,-52,0],["长乐",119.6,26,-52,8],["占城",109.2,13.8,10,6],["满剌加",102.2,2.2,6,-8],["爪哇",112.7,-7.3,-4,40],["锡兰",80.2,6.5,-48,30],["古里",75.8,11.3,8,-4],["忽鲁谟斯",56.4,27,-40,-12],["阿丹",45,12.8,-6,34],["麻林",40.1,-3.2,-12,32],["榜葛剌",91.8,22.3,-28,-12]];
let v=h2("七次航线","The seven routes")+note("点次数切换。路线为示意，按记载港口连线，并非实测航迹。","Pick a voyage. Lines are schematic, joining recorded ports.")+
`<div class="chips" id="vs">${D.voy.map((x,i)=>`<button data-v="${i}" aria-pressed="false">${ti([x.n[0],x.n[1]])}</button>`).join("")}</div>
<div class="card" style="padding:6px"><svg class="map" viewBox="60 30 900 560" role="img" aria-label="Map of the voyage routes">${land}<g id="routes"></g>${marks.map(m=>`<circle cx="${X(m[1])}" cy="${Y(m[2])}" r="5" fill="var(--ink)"/><text x="${X(m[1])+m[3]}" y="${Y(m[2])+m[4]}">${m[0]}</text>`).join("")}</svg></div><div class="card" id="vinfo" aria-live="polite"></div>`;
v+=h2("一览","At a glance")+`<div class="scroll"><table><tr><th>${ti(["次","No."])}</th><th>${ti(["年份","Years"])}</th><th>${ti(["主要目的地","Main ports"])}</th></tr>${D.voy.map((x,i)=>`<tr><td>${i+1}</td><td style="white-space:nowrap">${x.y}</td><td>${t(x.p)}</td></tr>`).join("")}</table></div>`+note("年份为出航至返国的公历约数。","Years run from sailing to return.");
v+=h2("到过哪里","Places visited")+note("点地图上的点或下面的地名。","Tap a dot or a name.")+
`<div class="card" style="padding:6px"><svg class="map" id="pm" viewBox="60 40 900 540" role="img" aria-label="Map of places visited">${land}${D.places.map((p,i)=>`<g class="pin" data-i="${i}"><circle cx="${X(p[4])}" cy="${Y(p[5])}" r="14"><title>${p[0]} ${p[1]}</title></circle></g>`).join("")}</svg></div><div class="card" id="pinfo" aria-live="polite"></div><div class="chips" style="flex-wrap:wrap">${D.places.map((p,i)=>`<button data-i="${i}">${ti([p[0],p[1]])}</button>`).join("")}</div>`;
$("voyages").innerHTML=v;
function voy(i){const x=D.voy[i];$("routes").innerHTML=x.r.map(s=>`<path class="rt" d="${line(s)}"/>`).join("");$("vinfo").innerHTML=`<b class="i">${ti([x.n[0]+"下西洋",x.n[1]+" voyage"])}</b> ${tag(x.y)}<p>${t(x.p)}</p><p>${t(x.e)}</p>`;$("vs").querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.v==i))}
function place(i){const p=D.places[i];$("pinfo").innerHTML=`<b class="i">${ti([p[0],p[1]])}</b> <span class="tag">${p[2]} ${p[3]}</span><p>${t(p[6])}</p>`;document.querySelectorAll("#pm .pin").forEach(g=>g.classList.toggle("on",g.dataset.i==i))}
$("voyages").addEventListener("click",e=>{const a=e.target.closest("[data-v]");if(a)voy(a.dataset.v);const b=e.target.closest("[data-i]");if(b)place(b.dataset.i)});
voy(0);place(4);

/* 船队 */
const ship=n=>{const w=110;let s=`<path d="M4 46H106L92 66H18Z" fill="var(--teal)"/>`;for(let i=0;i<n;i++){const x=14+i*(84/(n-1)),ht=20+((i%2)?10:18);s+=`<path d="M${x} 46V${46-ht}" stroke="var(--ink)" stroke-width="1.5"/><rect x="${x-4}" y="${46-ht+2}" width="8" height="${ht-10}" fill="var(--copper)"/>`}return `<svg viewBox="0 0 ${w} 70" aria-hidden="true">${s}</svg>`};
let f=h2("一支海上城市","A city at sea")+card(ti(["第一次航行","First voyage"]),`<p>${t(["官兵约27,800人，宝船62或63艘，连同其他船只常说共200多艘。第三次记有宝船48艘。","About 27,800 men and 62 or 63 treasure ships, some 250 vessels in all by one reckoning. The third voyage records 48 treasure ships."])}</p>`)+
h2("船的种类","Ship types")+note("分类和桅数出自1597年的小说《西洋记》等晚出材料，仅供参考。图为示意。","Types and mast counts come largely from a 1597 novel, so treat them as indicative. Sketches only.")+
D.ships.map(s=>`<div class="card ship">${ship(s[2])}<div><b class="i">${ti([s[0],s[1]])}</b> ${tag(s[2]+"桅")}<p>${t(s[3])}</p></div></div>`).join("")+
h2("宝船到底多大","How big was a treasure ship?")+`<div class="card">${D.size.map((s,i)=>`<div class="sz${i===5?" c":""}">${t([s[0],s[1]])} <span class="yr">≈${s[2]} m</span><i style="width:${s[2]/136*100}%"></i></div>`).join("")}</div>`+
note("另有学者估约50–70米；也有据南京出土11米舵杆推算达149–166米。同时代碑刻记的是1500–2000料的较小船只。","Other scholars say about 50–70 m; an 11 m rudder post found in Nanjing has been read as 149–166 m. Inscriptions of the time record smaller 1,500–2,000 liao ships.")+
h2("船上的人","Who sailed")+D.crew.map(c=>card(ti([c[0],c[1]]),`<p>${t([c[2],c[3]])}</p>`)).join("")+
h2("航海技术","How they navigated")+D.tech.map(c=>card(ti([c[0],c[1]]),`<p>${t(c[2])}</p>`)).join("")+
h2("带去与带回","Cargo")+card(ti(["带去","Outbound"]),`<p>${t(["丝绸、瓷器、铜钱、铁器、茶叶、赏赐品。","Silk, porcelain, copper coins, ironware, tea and gifts."])}</p>`)+card(ti(["带回","Homeward"]),`<p>${t(["胡椒、苏木、香料、药材、宝石、珍珠、珍禽异兽、各国使臣。","Pepper, sappanwood, spices, medicines, gems, pearls, animals and envoys."])}</p>`);
$("fleet").innerHTML=f;

/* 人物 */
const tree=n=>`<li><div class="node"><b>${n[0]}</b><span>${t(n[1])}</span></div>${n[2]?`<ul class="tree">${n[2].map(tree).join("")}</ul>`:""}</li>`;
const node=(a,b)=>`<div class="node"><b>${a}</b><span>${t(b)}</span></div>`;
$("people").innerHTML=h2("皇帝世系","The emperors")+`<ul class="tree">${tree(D.tree.court)}</ul>`+
h2("郑和身边","Around Zheng He")+`<ul class="tree"><li>${node("马哈只",["父亲，云南穆斯林","father"])}<ul class="tree"><li>${node("郑和",["原名马和","born Ma He"])}<ul class="tree"><li>${node("嗣子",["族谱载以兄长之子为嗣","a nephew adopted as heir, per family records"])}</li><li>${node("同行",["王景弘 · 洪保 · 侯显 · 马欢 · 费信 · 巩珍","colleagues and chroniclers"])}</li></ul></li></ul></li></ul>`+
h2("海外的朋友与对手","Allies and foes abroad")+`<ul class="tree"><li>${node("明朝船队",["","the Ming fleet"])}<ul class="tree"><li>${node("扶助",["拜里米苏拉(满剌加) · 施进卿(旧港)","backed"])}</li><li>${node("交战",["陈祖义(旧港) · 亚烈苦奈儿(锡兰) · 苏干剌(苏门答腊)","fought"])}</li></ul></li></ul>`+
h2("人物小传","Who's who")+D.people.map(p=>card(ti([p[0],p[1]]),`<p>${t(p[3])}</p>`,tag(p[2]))).join("")+
h2("故事","Stories")+D.stories.map(s=>card(ti(s[0]),`<p>${t(s[1])}</p>`)).join("");

/* 影响考证 */
$("legacy").innerHTML=h2("今天的纪念地","Where he is remembered")+D.sea.map(s=>card(ti(s[0]),`<p>${t(s[1])}</p>`)).join("")+
h2("历史意义","What it changed")+card(ti(["外交与贸易","Diplomacy and trade"]),`<p>${t(["数十国使臣来华，满剌加兴起为重要转口港，华人在南洋的联系加深。","Many states sent envoys, Melaka rose as a great entrepot and Chinese links with Southeast Asia deepened."])}</p>`)+card(ti(["没有延续","No follow-through"]),`<p>${t(["航行停止后明朝收缩海上力量；数十年后葡萄牙人进入印度洋，1511年占领马六甲。","China drew back from the sea; decades later the Portuguese arrived and took Melaka in 1511."])}</p>`)+
h2("争议与传说","Disputes and legends")+D.debate.map(d=>card(ti(d[0]),`<p>${t(d[2])}</p>`,tag(d[1]))).join("")+
h2("史料","Primary records")+D.books.map(b=>card(`<span>${b[0]}</span>`,`<p>${t([b[2],b[3]])}</p>`,tag(b[1]))).join("")+
h2("核查情况","What was checked")+card(ti(["网上核对过 (2026年12月27日)","Checked on the web, 27 Dec 2026"]),`<p>${t(["生卒与受姓、七次航行的年份与主要事件、宝船尺寸各家估算和南京出土物、郑和之死的两种说法。主要依据维基百科条目，并非逐条查对原始史料。","Birth and naming, voyage years and main events, ship-size estimates and Nanjing finds, the two accounts of his death. Mostly from Wikipedia articles, not the original records."])}</p>`)+card(ti(["未逐条复核","Not re-checked"]),`<p>${t(["各地风土、东南亚纪念地、人物小传、航海技术、故事细节等来自一般历史知识。地图为示意。","Place notes, memorial sites, biographies, navigation methods and story details rest on general historical knowledge. Maps are schematic."])}</p>`)+
card(ti(["来源","Sources"]),D.sources.map(s=>`<p><a href="${s[1]}" target="_blank" rel="noopener">${esc(s[0])}</a></p>`).join(""));

__SHELL__
})();
