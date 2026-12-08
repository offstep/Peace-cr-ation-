const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('nav');toggle?.addEventListener('click',()=>{nav?.classList.toggle('open');toggle.textContent=nav?.classList.contains('open')?'×':'☰'});nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
const products=[{name:'Robe Amina',price:28000,cat:'Robes'},{name:'Ensemble Séna',price:35000,cat:'Ensembles'},{name:'Robe Nadia',price:32000,cat:'Robes'},{name:'Ensemble Mia',price:40000,cat:'Ensembles'}];let cart=JSON.parse(localStorage.getItem('pc-cart')||'[]');
const money=n=>n.toLocaleString('fr-FR')+' FCFA';const save=()=>{localStorage.setItem('pc-cart',JSON.stringify(cart));const b=document.querySelector('.bag');if(b)b.textContent='♡ '+cart.reduce((s,x)=>s+x.qty,0)};
const controls=document.createElement('div');controls.className='shop-controls';controls.innerHTML='<input type="search" id="pc-search" placeholder="Rechercher une pièce…" aria-label="Rechercher une pièce"><div class="filters"><button class="filter active" data-cat="Tout">Tout</button><button class="filter" data-cat="Robes">Robes</button><button class="filter" data-cat="Ensembles">Ensembles</button></div>';document.querySelector('.section-head')?.after(controls);
const cards=[...document.querySelectorAll('.product')];cards.forEach((card,i)=>{const p=products[i];if(!p)return;card.dataset.cat=p.cat;const button=document.createElement('button');button.className='add-cart';button.textContent='Ajouter au panier';button.addEventListener('click',()=>{const found=cart.find(x=>x.name===p.name);found?found.qty++:cart.push({...p,qty:1});save();button.textContent='Ajouté ✓';setTimeout(()=>button.textContent='Ajouter au panier',1300)});card.append(button);const detail=document.createElement('a');detail.className='product-detail-link';detail.href='product.html?produit='+['amina','sena','nadia','mia'][i];detail.textContent='Voir la pièce ↗';card.append(detail)});
controls.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{controls.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));btn.classList.add('active');filter()}));document.querySelector('#pc-search')?.addEventListener('input',filter);
function filter(){const cat=controls.querySelector('.filter.active')?.dataset.cat||'Tout';const q=document.querySelector('#pc-search')?.value.toLowerCase()||'';cards.forEach(c=>c.hidden=!(cat==='Tout'||c.dataset.cat===cat)||!c.innerText.toLowerCase().includes(q))}
const drawer=document.createElement('aside');drawer.className='cart-drawer';drawer.innerHTML='<div class="cart-head"><h2>Votre panier</h2><button class="cart-close" aria-label="Fermer">×</button></div><div class="cart-lines"></div><div class="cart-bottom"><p class="cart-total"></p><a class="button checkout" target="_blank" rel="noreferrer">Commander sur WhatsApp ↗</a><p class="cart-hint">La commande sera confirmée avec la styliste. Aucun paiement en ligne n’est effectué.</p></div>';document.body.append(drawer);const shade=document.createElement('div');shade.className='cart-shade';document.body.append(shade);
function renderCart(){drawer.querySelector('.cart-lines').innerHTML=cart.length?cart.map((p,i)=>'<div class="cart-line"><div><b>'+p.name+'</b><small>'+money(p.price)+' · Qté '+p.qty+'</small></div><button data-remove="'+i+'">Retirer</button></div>').join(''):'<p class="empty-cart">Votre panier est vide.</p>';drawer.querySelector('.cart-total').textContent='Total : '+money(cart.reduce((s,p)=>s+p.price*p.qty,0));const message='Bonjour Peace Creation, je souhaite commander :\n'+cart.map(p=>'- '+p.qty+' × '+p.name).join('\n')+'\nTotal : '+money(cart.reduce((s,p)=>s+p.price*p.qty,0))+'\nMerci de me confirmer la disponibilité.';drawer.querySelector('.checkout').href='https://wa.me/2290161747560?text='+encodeURIComponent(message);drawer.querySelector('.checkout').style.display=cart.length?'inline-block':'none';drawer.querySelectorAll('[data-remove]').forEach(b=>b.addEventListener('click',()=>{cart.splice(Number(b.dataset.remove),1);save();renderCart()}))}
function openCart(){renderCart();drawer.classList.add('visible');shade.classList.add('visible')}function closeCart(){drawer.classList.remove('visible');shade.classList.remove('visible')}document.querySelector('.bag')?.addEventListener('click',e=>{e.preventDefault();openCart()});drawer.querySelector('.cart-close').addEventListener('click',closeCart);shade.addEventListener('click',closeCart);save();
/* Subtle interactive 3D motion and scroll reveals */
(()=>{const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const targets=document.querySelectorAll('.hero-copy,.hero-image,.promises>div,.section-head,.product,.custom>div,.about,footer>div,.editorial-card,.steps-grid article,.craft-copy,.faq-intro');
 targets.forEach(el=>el.classList.add('reveal'));
 if('IntersectionObserver'in window){const io=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');io.unobserve(entry.target)}}),{threshold:.12});targets.forEach(el=>io.observe(el));}else targets.forEach(el=>el.classList.add('is-visible'));
 if(reduce||!window.matchMedia('(hover:hover) and (pointer:fine)').matches)return;
 const tilt=(el,rx,ry)=>{el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform='rotateX('+(-y*rx)+'deg) rotateY('+(x*ry)+'deg) translateY(-3px)'});el.addEventListener('pointerleave',()=>el.style.transform='')};
 const hero=document.querySelector('.hero-image');if(hero)tilt(hero,7,9);
 document.querySelectorAll('.product').forEach(el=>tilt(el,5,6));
 const art=document.querySelector('.custom-art');if(art)tilt(art,3,5);
})();

/* Newsletter front-end: prepare an opt-in request via WhatsApp (no mailing backend). */
const newsletterForm=document.querySelector('#newsletter-form');
newsletterForm?.addEventListener('submit',event=>{
 event.preventDefault();
 const email=document.querySelector('#newsletter-email')?.value.trim();
 const feedback=document.querySelector('#newsletter-feedback');
 if(!email)return;
 const message='Bonjour Peace Creation, je souhaite m’inscrire à votre newsletter pour recevoir vos nouveautés. Mon adresse e-mail : '+email;
 if(feedback)feedback.textContent='Ouverture de WhatsApp pour confirmer votre inscription…';
 window.open('https://wa.me/2290161747560?text='+encodeURIComponent(message),'_blank','noopener,noreferrer');
});
