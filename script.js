const WHATSAPP='2290161747560';
const catalog=[
  {name:'Robe Amina',price:28000,category:'Robes'},
  {name:'Ensemble Séna',price:35000,category:'Ensembles'},
  {name:'Robe Nadia',price:32000,category:'Robes'},
  {name:'Ensemble Mia',price:40000,category:'Ensembles'}
];
const money=value=>new Intl.NumberFormat('fr-FR').format(value)+' FCFA';
const safeCart=()=>{try{return JSON.parse(localStorage.getItem('pc-cart')||'[]')}catch{return []}};
let cart=safeCart();
const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.main-nav');
menuButton?.addEventListener('click',()=>{
  const open=nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded',String(open));
  menuButton.textContent=open?'×':'☰';
});
nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
  nav.classList.remove('open');menuButton?.setAttribute('aria-expanded','false');if(menuButton)menuButton.textContent='☰';
}));

const toast=document.createElement('div');
toast.className='toast';toast.setAttribute('role','status');document.body.append(toast);
let toastTimer;
function notify(message){toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2200)}
function saveCart(){localStorage.setItem('pc-cart',JSON.stringify(cart));const count=cart.reduce((sum,item)=>sum+item.qty,0);const badge=document.querySelector('.bag-count');if(badge)badge.textContent=count}
function addProduct(name){const product=catalog.find(item=>item.name===name);if(!product)return;const existing=cart.find(item=>item.name===name);if(existing)existing.qty+=1;else cart.push({...product,qty:1});saveCart();notify(name+' ajouté au panier')}
document.querySelectorAll('.quick-add').forEach(button=>button.addEventListener('click',()=>addProduct(button.dataset.product)));

let activeFilter='Tout';
const cards=[...document.querySelectorAll('.product-card')];
const search=document.querySelector('#product-search');
function applyFilters(){const query=(search?.value||'').trim().toLocaleLowerCase('fr');cards.forEach(card=>{const matchesCategory=activeFilter==='Tout'||card.dataset.category===activeFilter;const matchesText=(card.dataset.name||'').toLocaleLowerCase('fr').includes(query);card.hidden=!(matchesCategory&&matchesText)})}
document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{activeFilter=button.dataset.filter;document.querySelectorAll('.filter').forEach(item=>item.classList.toggle('active',item===button));applyFilters()}));
search?.addEventListener('input',applyFilters);

const drawer=document.createElement('aside');
drawer.className='cart-drawer';
drawer.setAttribute('aria-label','Votre panier');
drawer.setAttribute('aria-hidden','true');
drawer.innerHTML='<div class="cart-head"><h2>Votre panier</h2><button class="cart-close" type="button" aria-label="Fermer le panier">×</button></div><div class="cart-lines"></div><div class="cart-bottom"><p class="cart-total"></p><a class="btn btn-dark checkout" target="_blank" rel="noopener noreferrer" href="#">Commander sur WhatsApp <span>↗</span></a><p class="cart-hint">La commande sera envoyée à l’atelier pour confirmation. Aucun paiement en ligne n’est traité sur ce site.</p></div>';
document.body.append(drawer);
const shade=document.createElement('div');shade.className='cart-shade';document.body.append(shade);
function renderCart(){
  const lines=drawer.querySelector('.cart-lines');
  if(!cart.length){lines.innerHTML='<p class="empty-cart">Votre panier est encore vide. Trouvons votre prochaine pièce préférée.</p>'}
  else{
    lines.innerHTML=cart.map((item,index)=>'<div class="cart-line"><div><b>'+item.name+'</b><small>'+money(item.price)+' · Quantité : '+item.qty+'</small></div><button type="button" data-remove="'+index+'">Retirer</button></div>').join('');
  }
  const total=cart.reduce((sum,item)=>sum+item.price*item.qty,0);
  drawer.querySelector('.cart-total').textContent='Total indicatif : '+money(total);
  const message='Bonjour Peace Creation, je souhaite commander :\n'+cart.map(item=>'- '+item.qty+' × '+item.name+' — '+money(item.price*item.qty)).join('\n')+'\nTotal indicatif : '+money(total)+'\nMerci de me confirmer la disponibilité.';
  const checkout=drawer.querySelector('.checkout');
  checkout.href='https://wa.me/'+WHATSAPP+'?text='+encodeURIComponent(message);
  checkout.style.display=cart.length?'inline-flex':'none';
  lines.querySelectorAll('[data-remove]').forEach(button=>button.addEventListener('click',()=>{cart.splice(Number(button.dataset.remove),1);saveCart();renderCart()}));
}
function openCart(){renderCart();drawer.classList.add('visible');shade.classList.add('visible');document.body.classList.add('cart-open');drawer.setAttribute('aria-hidden','false');drawer.querySelector('.cart-close').focus()}
function closeCart(){drawer.classList.remove('visible');shade.classList.remove('visible');document.body.classList.remove('cart-open');drawer.setAttribute('aria-hidden','true')}
document.querySelector('.bag')?.addEventListener('click',openCart);
drawer.querySelector('.cart-close').addEventListener('click',closeCart);
shade.addEventListener('click',closeCart);
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeCart()});
saveCart();