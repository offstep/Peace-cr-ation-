const $=s=>document.querySelector(s);
const money=n=>new Intl.NumberFormat('fr-FR').format(Number(n)||0)+' FCFA';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let order=null;
try{order=JSON.parse(sessionStorage.getItem('peace-last-order')||'null')}catch{}
const params=new URLSearchParams(location.search);
$('#thank-ref').textContent=order?.reference||params.get('ref')||'Peace Creation';
if(order){
 $('#thank-summary').innerHTML='<h2>Récapitulatif</h2>'+order.items.map(x=>'<p><span>'+esc(x.name)+' · '+Number(x.quantity)+' × '+money(x.unit_price_xof)+'</span><strong>'+money(Number(x.quantity)*Number(x.unit_price_xof))+'</strong></p>').join('')+'<p><span>Livraison</span><strong>'+esc(order.city)+' · '+esc(order.district)+'</strong></p><p><span>Mode de paiement</span><strong>'+esc(order.payment)+'</strong></p><p><span>Total</span><strong>'+money(order.total)+'</strong></p>';
}else{
 $('#thank-summary').innerHTML='<p>Votre demande a été transmise. Conservez cette référence pour tout échange avec l’atelier.</p>';
}
const nav=$('#nav'),menu=$('#menu');
menu.addEventListener('click',()=>{nav.classList.toggle('open');menu.setAttribute('aria-expanded',nav.classList.contains('open')?'true':'false')});
