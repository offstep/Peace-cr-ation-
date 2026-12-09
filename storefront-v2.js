const demoItems=[["amina","Robe Amina","Robes",28000,"Coup de cœur","#e7d9cc","#9a6f65"],["sena","Ensemble Séna","Ensembles",35000,"Signature","#d8c7b9","#66504a"],["nadia","Robe Nadia","Robes",32000,"Édition atelier","#e6d8d1","#b38d83"],["mia","Ensemble Mia","Ensembles",40000,"Nouvelle pièce","#d6d0c5","#847c70"],["elise","Robe Élise","Robes",30000,"Essentiel","#e8d6c9","#a77f70"],["sira","Ensemble Sira","Ensembles",45000,"Atelier","#d9c9bd","#563b3c"],["foulard","Foulard Nuance","Accessoires",8500,"Accessoire","#e5d9cb","#9a6f65"],["pochette","Pochette Élégance","Accessoires",12000,"Accessoire","#d8c5b9","#704c4a"]].map(x=>({id:x[0],name:x[1],cat:x[2],price:x[3],tag:x[4],tone:x[5],fabric:x[6],is_demo:true}));
let items=demoItems.slice();
const SUPABASE_URL="https://dwipknpnoiwpgpcvdkis.supabase.co",SUPABASE_KEY="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR3aXBrbnBub2l3cGdwY3Zka2lzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY3NzMwNzUsImV4cCI6MjExMjM0OTA3NX0.envoDI3KDZ0NHJrcy3FH0JNPce2bQXbAcLaCDs0x2u0";
const db=window.supabase.createClient(SUPABASE_URL,SUPABASE_KEY);
const $=s=>document.querySelector(s),money=n=>new Intl.NumberFormat("fr-FR").format(n)+" FCFA";
const read=(key)=>{try{return JSON.parse(localStorage.getItem(key)||"[]")}catch{return[]}};
let cart=read("peace-cart"),favs=read("peace-favs"),cat="Tout",q="",sort="featured";
function toast(message){let el=$("#pc-toast");if(!el){el=document.createElement("div");el.id="pc-toast";el.setAttribute("role","status");el.setAttribute("aria-live","polite");document.body.appendChild(el)}el.textContent=message;el.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove("show"),2600)}
function save(){localStorage.setItem("peace-cart",JSON.stringify(cart));localStorage.setItem("peace-favs",JSON.stringify(favs));$("#cart-count").textContent=cart.reduce((n,x)=>n+x.qty,0);$("#fav-count").textContent=favs.length}
function render(){let a=items.filter(p=>(cat==="Tout"||p.cat===cat)&&(p.name+" "+p.cat).toLowerCase().includes(q));if(sort==="low")a.sort((x,y)=>x.price-y.price);if(sort==="high")a.sort((x,y)=>y.price-x.price);$("#products").innerHTML=a.map(p=>'<article class="card"><div class="visual" data-open="'+p.id+'" style="--tone:'+p.tone+';--fabric:'+p.fabric+'">'+(p.image_url?'<img class="product-thumb" src="'+p.image_url+'" alt="" loading="lazy">' : '')+'<span class="tag">'+p.tag+'</span><button class="heart" data-fav="'+p.id+'" aria-label="'+(favs.includes(p.id)?"Retirer des favoris":"Ajouter aux favoris")+'" aria-pressed="'+favs.includes(p.id)+'">'+(favs.includes(p.id)?"♥":"♡")+'</button><button class="view" data-open="'+p.id+'">Voir la pièce ↗</button></div><div class="meta"><div><h3>'+p.name+'</h3><small>'+p.cat+'</small><p>'+money(p.price)+'</p></div><button data-open="'+p.id+'" aria-label="Voir '+p.name+'">↗</button></div></article>').join("");$("#empty").hidden=!!a.length}
function close(){ $("#drawer").classList.remove("open");$("#modal").classList.remove("show");$("#shade").classList.remove("show");document.body.classList.remove("lock")}
function shade(){close();$("#shade").classList.add("show");document.body.classList.add("lock")}
function openDrawer(fav){shade();$("#drawer").classList.add("open");$("#drawer h2").textContent=fav?"Mes favoris":"Mon panier";let list=fav?favs.map(id=>items.find(p=>p.id===id)).filter(Boolean):cart.map(x=>({...items.find(p=>p.id===x.id),...x,price:Number(x.price??items.find(p=>p.id===x.id)?.price??0),qty:x.qty,size:x.size}));$("#drawer-body").innerHTML=list.length?list.map(p=>'<div class="lineitem"><div class="swatch" style="--tone:'+p.tone+';--fabric:'+p.fabric+'"></div><div><h3>'+p.name+'</h3><p>'+money(p.price)+(p.size?" · "+p.size:"")+'</p>'+(fav?"":'<p><button data-qty="'+p.id+'" data-size="'+(p.size||"")+'" data-d="-1" aria-label="Diminuer">−</button> '+p.qty+' <button data-qty="'+p.id+'" data-size="'+(p.size||"")+'" data-d="1" aria-label="Augmenter">+</button></p>')+'</div><button class="remove" data-remove="'+p.id+'" data-fav-mode="'+(fav?"1":"0")+'" aria-label="Retirer">×</button></div>').join(""):'<p class="empty">'+(fav?"Aucun favori pour le moment. Explorez le catalogue et touchez le cœur d’une pièce.":"Votre panier est encore vide. Découvrez les pièces Peace Creation.")+'</p>';let total=cart.reduce((n,x)=>n+Number(x.price??items.find(p=>p.id===x.id)?.price??0)*x.qty,0);$("#drawer-foot").innerHTML=fav?"":(cart.length?'<p>Total estimé <b style="float:right">'+money(total)+'</b></p><a class="btn" id="checkout" href="panier.html">Voir mon panier ↗</a>':'<p class="empty">Votre total apparaîtra ici après l’ajout d’une pièce.</p>')}
function quick(id){const p=items.find(x=>x.id===id);if(!p)return;location.href="product.html?"+(p.real?"id="+encodeURIComponent(p.id):"produit="+encodeURIComponent(p.id));}

$("#products").addEventListener("click",e=>{let f=e.target.closest("[data-fav]");if(f){e.stopPropagation();favs=favs.includes(f.dataset.fav)?favs.filter(x=>x!==f.dataset.fav):favs.concat(f.dataset.fav);save();render();toast(favs.includes(f.dataset.fav)?"Ajouté à vos favoris":"Retiré des favoris");return}let o=e.target.closest("[data-open]");if(o)quick(o.dataset.open)});
$("#drawer-body").addEventListener("click",e=>{let r=e.target.closest("[data-remove]");if(r){if(r.dataset.favMode==="1")favs=favs.filter(x=>x!==r.dataset.remove);else cart=cart.filter(x=>x.id!==r.dataset.remove);save();openDrawer(r.dataset.favMode==="1");toast("Pièce retirée");return}let b=e.target.closest("[data-qty]");if(b){let x=cart.find(x=>x.id===b.dataset.qty&&x.size===(b.dataset.size||""));if(!x)return;x.qty+=Number(b.dataset.d);if(x.qty<1)cart=cart.filter(y=>y!==x);save();openDrawer(false)}});
$("#drawer-foot").addEventListener("click",e=>{if(e.target.closest("#checkout"))location.href="panier.html"});
$("#cart-open").onclick=()=>openDrawer(false);$("#fav-open").onclick=()=>{$("#nav").classList.remove("open");$("#menu").setAttribute("aria-expanded","false");openDrawer(true)};$("#shade").onclick=close;$("#close").onclick=close;
$("#filters").onclick=e=>{let b=e.target.closest("[data-cat]");if(!b)return;cat=b.dataset.cat;document.querySelectorAll("#filters button").forEach(x=>x.classList.toggle("active",x===b));render()};
$("#search").oninput=e=>{q=e.target.value.toLowerCase().trim();render()};$("#sort").onchange=e=>{sort=e.target.value;render()};
$("#custom-link").href="sur-mesure.html";
$("#newsletter").onsubmit=e=>{e.preventDefault();$("#newsletter-msg").textContent="Merci pour votre intérêt ! L’inscription sera activée dès la connexion du service newsletter.";toast("Merci, votre intérêt est bien noté.")};
$("#menu").onclick=()=>{$("#nav").classList.toggle("open");let opened=$("#nav").classList.contains("open");$("#menu").setAttribute("aria-expanded",opened?"true":"false");$("#menu").setAttribute("aria-label",opened?"Fermer le menu":"Ouvrir le menu")};
$("#nav").onclick=e=>{if(e.target.tagName==="A"){$("#nav").classList.remove("open");$("#menu").setAttribute("aria-expanded","false")}};
document.addEventListener("keydown",e=>{if(e.key==="Escape"){close();$("#nav").classList.remove("open");$("#menu").setAttribute("aria-expanded","false")}});
document.addEventListener("click",e=>{if(window.innerWidth<=650&&!e.target.closest("header")&&$("#nav").classList.contains("open")){$("#nav").classList.remove("open");$("#menu").setAttribute("aria-expanded","false")}});
async function loadLiveProducts(){try{const {data,error}=await db.from("products").select("id,name,category,description,price_xof,image_url,stock,is_active").eq("is_active",true).order("created_at",{ascending:false});if(error)throw error;if(data&&data.length){const palette=[["#e7d9cc","#9a6f65"],["#d8c7b9","#66504a"],["#e6d8d1","#b38d83"],["#d6d0c5","#847c70"]];items=data.map((p,i)=>({id:p.id,name:p.name,cat:p.category,price:Number(p.price_xof),tag:"Pièce de l’atelier",tone:palette[i%palette.length][0],fabric:palette[i%palette.length][1],image_url:p.image_url,stock:p.stock,description:p.description,real:true}));render()}}catch(e){console.error("Catalogue homepage:",e)}}
$("#year").textContent=new Date().getFullYear();save();render();loadLiveProducts();
/* V12 — apparitions douces au défilement, sans modifier les interactions existantes. */
(()=>{
 const targets=document.querySelectorAll('.hero>div,.custom-feature-copy,.custom-feature-mark,.trust,.collection-rail,.shop,.editorial>div,.journal,.newsletter');
 if(!('IntersectionObserver' in window))return;
 document.body.classList.add('reveal-ready');
 targets.forEach((el,i)=>{el.classList.add('reveal-item');el.style.transitionDelay=(i%3)*70+'ms'});
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}
 }),{threshold:.12,rootMargin:'0px 0px -35px 0px'});
 targets.forEach(el=>observer.observe(el));
})();


/* PWA v13: mise à jour automatique du cache et installation */
(()=>{
 const installButton=document.createElement('button');
 installButton.id='pwa-install';
 installButton.type='button';
 installButton.textContent='Installer Peace Creation';
 installButton.hidden=true;
 document.body.appendChild(installButton);
 let installPrompt=null;
 window.addEventListener('beforeinstallprompt',event=>{
  event.preventDefault();
  installPrompt=event;
  installButton.hidden=false;
 });
 installButton.addEventListener('click',async()=>{
  if(!installPrompt)return;
  installPrompt.prompt();
  await installPrompt.userChoice;
  installPrompt=null;
  installButton.hidden=true;
 });
 window.addEventListener('appinstalled',()=>{
  installButton.hidden=true;
  toast('Peace Creation est installée sur votre appareil.');
 });
 if('serviceWorker' in navigator){
  window.addEventListener('load',async()=>{
   try{
    const hadController=!!navigator.serviceWorker.controller;
    const registration=await navigator.serviceWorker.register('./service-worker.js?v=18',{scope:'./',updateViaCache:'none'});
    registration.update().catch(()=>{});
    if(hadController){
     let refreshed=false;
     navigator.serviceWorker.addEventListener('controllerchange',()=>{
      if(refreshed)return;
      refreshed=true;
      window.location.reload();
     });
    }
   }catch(error){console.warn('PWA indisponible :',error)}
  });
 }
})();

/* V20 — carrousel d’accueil : commandes, gestes tactiles et lecture accessible. */
(()=>{
 const root=document.getElementById('peace-hero');
 if(!root)return;
 const slides=[...root.querySelectorAll('.hero-slide')],dots=[...root.querySelectorAll('[data-hero-dot]')],bar=document.getElementById('hero-progress');
 const prev=document.getElementById('hero-prev'),next=document.getElementById('hero-next');
 if(slides.length<2)return;
 let index=0,timer=null,started=0,remaining=6500,paused=false,touchX=0;
 const reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 function show(n){
  index=(n+slides.length)%slides.length;
  slides.forEach((slide,i)=>{const active=i===index;slide.classList.toggle('is-active',active);slide.setAttribute('aria-hidden',active?'false':'true');});
  dots.forEach((dot,i)=>{const active=i===index;dot.classList.toggle('is-active',active);if(active)dot.setAttribute('aria-current','true');else dot.removeAttribute('aria-current');});
  if(bar){bar.style.transition='none';bar.style.width='0%';requestAnimationFrame(()=>{bar.style.transition='width 6500ms linear';bar.style.width='100%'})}
  remaining=6500;started=Date.now();restart();
 }
 function stop(){if(timer){clearTimeout(timer);timer=null}if(!paused&&started)remaining=Math.max(0,remaining-(Date.now()-started));if(bar){bar.style.transition='none';bar.style.width=(100*(1-remaining/6500))+'%'}}
 function restart(){if(timer)clearTimeout(timer);if(reduced||paused)return;started=Date.now();timer=setTimeout(()=>show(index+1),remaining)}
 function pause(){if(paused)return;paused=true;stop()}
 function resume(){if(!paused)return;paused=false;restart()}
 prev?.addEventListener('click',()=>show(index-1));next?.addEventListener('click',()=>show(index+1));
 dots.forEach(dot=>dot.addEventListener('click',()=>show(Number(dot.dataset.heroDot))));
 root.addEventListener('mouseenter',pause);root.addEventListener('mouseleave',resume);
 root.addEventListener('focusin',pause);root.addEventListener('focusout',e=>{if(!root.contains(e.relatedTarget))resume()});
 root.addEventListener('touchstart',e=>{touchX=e.changedTouches[0].clientX},{passive:true});
 root.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-touchX;if(Math.abs(dx)>45)show(index+(dx<0?1:-1))},{passive:true});
 document.addEventListener('visibilitychange',()=>document.hidden?pause():resume());
 show(0);
})();
