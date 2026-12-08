(function(){
const P=window.PROJECTS||[],$=s=>document.querySelector(s);
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
const ph=(t,p)=>`this.outerHTML='<div class=ph>PLACEHOLDER: ${t} → ${p}</div>'`;
function tile(p,href,v){const a=document.createElement("a");a.className="tile";a.href=href;
 a.innerHTML=`<img src="${p.cover}" alt="${p.coverAlt}" width="1600" height="1200" loading="lazy" onerror="${ph("upload 1600×1200 cover",p.cover)}"><span class="cap">${p.title}: ${p.caption}</span><span class="view" aria-hidden="true">${v||"View case study →"}</span>`;return a}
if($("#featured")){
 P.filter(p=>p.featured).forEach(p=>$("#featured").append(tile(p,"work/project.html?p="+p.slug)));
 P.slice(0,3).forEach(p=>{const d=document.createElement("div");d.className="tile";d.innerHTML=`<img src="${p.cover}" alt="${p.coverAlt}" width="400" height="400" onerror="${ph("upload cover",p.cover)}">`;$("#hero-stack").append(d)});
 const cats=["All",...new Set(P.map(p=>p.category))],f=$("#filters"),g=$("#more");
 const draw=c=>{g.innerHTML="";P.filter(p=>c=="All"||p.category==c).forEach(p=>g.append(tile(p,"work/project.html?p="+p.slug)))};
 cats.forEach((c,i)=>{const b=document.createElement("button");b.textContent=c;b.setAttribute("aria-pressed",i==0);b.onclick=()=>{f.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x==b));draw(c)};f.append(b)});draw("All");
 const w=["brands people remember","social posts that stop the scroll","sites ready to sell"];let i=0;
 const r=$("#rot");if(!RM)setInterval(()=>{r.classList.add("out");setTimeout(()=>{i=(i+1)%w.length;r.textContent=w[i];r.classList.remove("out")},450)},3400);
 const links=[...document.querySelectorAll("nav a")];
 document.querySelectorAll("main section[id]").forEach(s=>new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(l=>l.classList.toggle("active",l.hash=="#"+s.id))}),{rootMargin:"-40% 0px -55%"}).observe(s));
 let k="";addEventListener("keydown",e=>{k=(k+e.key).slice(-5).toLowerCase();if(k=="hello"){const x=$("#egg");x.style.display="grid";setTimeout(()=>x.style.display="none",2500)}});
}
const cs=document.body.dataset.project||new URLSearchParams(location.search).get("p");
if(cs){const i=P.findIndex(p=>p.slug==cs),p=P[i];if(!p&&$("#cs"))$("#cs").innerHTML="<h1>Project not found</h1><p><a href=\"../index.html#work\">Back to all work</a></p>";if(p){document.title=p.title+" | [YOUR NAME]";
 const dir=p.cover.slice(0,p.cover.lastIndexOf("/")+1);
 $("#cs").innerHTML=`<h1>${p.title}</h1><p>${p.client} · ${p.year} · ${p.role} · ${p.tools.join(", ")}</p>
 <div class="tile" style="aspect-ratio:16/9"><img src="../${p.cover}" alt="${p.coverAlt}" width="1600" height="900" onerror="${ph("upload 1600×900 hero",p.cover)}"></div>
 ${[["Problem",p.problem],["Approach",p.approach],["Deliverables",p.deliverables],["Result",p.outcome]].filter(x=>x[1]).map(([h,t])=>`<h2>${h}</h2><p>${t}</p>`).join("")}
 <div class="grid">${(p.gallery.length?p.gallery:["process-1.webp","process-2.webp"]).map((s,gi)=>`<button type="button" class="tile gbtn" aria-label="Enlarge image ${gi+1}"><img src="../${dir}${s}" alt="${s.replace(/\.\w+$/,"").replace(/[-_]+/g," ")}" width="1600" height="1200" loading="lazy" onerror="${ph("upload process visual",dir+s)}"></button>`).join("")}</div>`;
 const n=P[(i+1)%P.length];$("#next").href="project.html?p="+n.slug;$("#next").textContent="Next project: "+n.title}}
const lb=$("#lb");if(lb&&$("#cs")){
 const imgs=()=>[...document.querySelectorAll("#cs .gbtn img")];let k=0;
 const show=i=>{const L=imgs();if(!L.length)return;k=(i+L.length)%L.length;const im=lb.querySelector("img");im.src=L[k].src;im.alt=L[k].alt;lb.classList.add("open");$("#lbx").focus()};
 const close=()=>lb.classList.remove("open");
 document.addEventListener("click",e=>{const b=e.target.closest(".gbtn");if(b&&b.querySelector("img"))show(imgs().indexOf(b.querySelector("img")))});
 $("#lbx").onclick=close;$("#lbp").onclick=()=>show(k-1);$("#lbn").onclick=()=>show(k+1);
 addEventListener("keydown",e=>{if(!lb.classList.contains("open"))return;if(e.key=="Escape")close();if(e.key=="ArrowLeft")show(k-1);if(e.key=="ArrowRight")show(k+1)});
}
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add("in")));document.querySelectorAll(".rv").forEach(x=>io.observe(x));
const cur=$("#cur");if(cur&&!RM)addEventListener("pointermove",e=>{cur.style.transform=`translate(${e.clientX-9}px,${e.clientY-9}px)`});
})();
