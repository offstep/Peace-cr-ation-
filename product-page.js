const SUPABASE_URL='https://dwipknpnoiwpgpcvdkis.supabase.co';
const SUPABASE_KEY='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR3aXBrbnBub2l3cGdwY3Zka2lzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY3NzMwNzUsImV4cCI6MjExMjM0OTA3NX0.envoDI3KDZ0NHJrcy3FH0JNPce2bQXbAcLaCDs0x2u0';
const db=window.supabase.createClient(SUPABASE_URL,SUPABASE_KEY);
const $=s=>document.querySelector(s);
const money=n=>new Intl.NumberFormat('fr-FR').format(Number(n)||0)+' FCFA';
const slugNames={amina:'Robe Amina',sena:'Ensemble Séna',nadia:'Robe Nadia',mia:'Ensemble Mia',elise:'Robe Élise',sira:'Ensemble Sira',foulard:'Foulard Nuance',pochette:'Pochette Élégance'};
const modal=$('#order-modal');
let product=null,selectedSize='',lastOrderMessage='';
function setText(selector,value){const el=$(selector);if(el)el.textContent=value}
function showUnavailable(message){setText('#detail-category','PEACE CREATION · BOUTIQUE');setText('#detail-name','Pièce indisponible');setText('#detail-price','');setText('#detail-description',message);setText('#detail-stock','');setText('#crumb-name','Indisponible');$('#order-button').disabled=true;$('#order-button').textContent='Indisponible';$('.size-options').innerHTML='<p class="size-help">Retournez au catalogue pour découvrir les pièces disponibles.</p>';$('.placeholder-note').textContent='Les pièces publiées par l’atelier apparaîtront ici.'}
function safeImageUrl(value){try{const u=new URL(value);return ['https:','http:'].includes(u.protocol)?u.href:''}catch{return ''}}
function updateGallery(item){
 const visual=$('#detail-visual'),monogram=visual.querySelector('.detail-monogram'),photoUrl=safeImageUrl(item.image_url);
 visual.style.background=photoUrl?'#eee8e0':'linear-gradient(145deg,#eaded4,#d9c4bd 55%,#c4aeb0)';
 if(photoUrl){const img=document.createElement('img');img.className='product-photo';img.src=photoUrl;img.alt=item.name;img.loading='eager';img.onerror=()=>{img.remove();monogram.hidden=false;};visual.insertBefore(img,monogram);monogram.hidden=true;$('.placeholder-note').textContent='Photographie fournie par l’atelier Peace Creation.'}
 else{$('.placeholder-note').textContent='Visuel de présentation provisoire. La photographie réelle sera ajoutée par la styliste.'}
 let view=0;
 const changeView=n=>{view=n;document.querySelectorAll('.thumb').forEach((b,i)=>b.classList.toggle('active',i===n));const img=visual.querySelector('.product-photo');if(img){img.style.transform=n===0?'scale(1)':n===1?'scale(1.18)':'scale(1.08)';img.style.objectPosition=n===2?'center 35%':'center'}else{visual.style.background=n===0?'linear-gradient(145deg,#eaded4,#d9c4bd 55%,#c4aeb0)':n===1?'linear-gradient(145deg,#d8c2bb,#b99398 55%,#8e6871)':'linear-gradient(145deg,#eee5dc,#c5a9a5 55%,#a17b82)';monogram.textContent=n===0?'PC':n===1?'DÉTAIL':'MATIÈRE'}};
 document.querySelectorAll('.thumb').forEach(b=>b.addEventListener('click',()=>changeView(Number(b.dataset.view))));
 $('.gallery-next').addEventListener('click',()=>changeView((view+1)%3));
}
function renderProduct(item){
 product=item;document.title=item.name+' — Peace Creation';
 setText('#crumb-name',item.name);setText('#detail-name',item.name);setText('#detail-category',(item.category||'Collection Peace Creation').toUpperCase());
 setText('#detail-price',money(item.price_xof));setText('#detail-description',item.description||'Une pièce sélectionnée avec soin par Peace Creation.');
 setText('#detail-stock',item.stock>0?(item.stock+' pièce(s) disponible(s)'):'Actuellement indisponible');
 updateGallery(item);
 const sizes=['XS','S','M','L','XL','XXL','Sur mesure'];
 $('.size-options').innerHTML='';
 sizes.forEach(size=>{const b=document.createElement('button');b.type='button';b.textContent=size;if(size==='Sur mesure')b.className='custom-size';b.addEventListener('click',()=>{selectedSize=size;document.querySelectorAll('.size-options button').forEach(x=>x.classList.toggle('selected',x===b))});$('.size-options').append(b)});
 const qty=$('#quantity');qty.min='1';qty.max=String(Math.max(1,Math.min(10,Number(item.stock)||1)));qty.value='1';
 $('#minus').onclick=()=>qty.value=String(Math.max(1,Number(qty.value)-1));
 $('#plus').onclick=()=>qty.value=String(Math.min(Number(qty.max),Number(qty.value)+1));
 $('#order-button').disabled=Number(item.stock)<1;
 $('#order-button').textContent=Number(item.stock)>0?'Commander cette pièce':'Indisponible pour le moment';
 $('#order-button').onclick=()=>{if(Number(item.stock)<1)return;if(!selectedSize){setText('#detail-stock','Choisissez une taille pour continuer.');$('.size-options').scrollIntoView({behavior:'smooth',block:'center'});return}openOrder()};
}
function openOrder(){
 const qty=Math.max(1,Math.min(Number($('#quantity').value)||1,Number(product.stock)));
 setText('#order-product',product.name+' · '+selectedSize+' · '+qty+' × '+money(product.price_xof)+' = '+money(qty*product.price_xof));
 $('#order-form').hidden=false;$('#order-success').hidden=true;setText('#order-status','');$('#order-submit').disabled=false;$('#order-submit').textContent='Envoyer ma demande';modal.hidden=false;document.body.classList.add('order-lock');$('#order-name').focus();
}
function closeOrder(){modal.hidden=true;document.body.classList.remove('order-lock')}
document.querySelectorAll('[data-order-close]').forEach(b=>b.addEventListener('click',closeOrder));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.hidden)closeOrder()});
$('#order-form').addEventListener('submit',async e=>{
 e.preventDefault();if(!product)return;
 const qty=Math.max(1,Math.min(Number($('#quantity').value)||1,Number(product.stock)));
 const name=$('#order-name').value.trim(),phone=$('#order-phone').value.trim(),city=$('#order-city').value.trim(),address=$('#order-address').value.trim(),payment=$('#order-payment').value,notes=$('#order-notes').value.trim();
 if(!name||!phone||!city||!address||!selectedSize)return;
 const button=$('#order-submit');button.disabled=true;button.textContent='Enregistrement…';setText('#order-status','Vérification de la disponibilité…');
 try{
  const {data:latest,error:loadError}=await db.from('products').select('id,name,price_xof,stock,is_active').eq('id',product.id).eq('is_active',true).maybeSingle();
  if(loadError)throw loadError;if(!latest)throw new Error('Cette pièce n’est plus disponible.');
  if(Number(latest.stock)<qty)throw new Error('Le stock vient de changer. Veuillez ajuster la quantité.');
  const {data:{session}}=await db.auth.getSession();
  const total=Number(latest.price_xof)*qty;
  const orderNotes=['Taille : '+selectedSize,'Ville : '+city,'Adresse : '+address,notes?'Précisions : '+notes:''].filter(Boolean).join('\n');
  const payload={customer_id:session?.user?.id||null,customer_name:name,customer_phone:phone,items:[{product_id:latest.id,name:latest.name,quantity:qty,unit_price_xof:Number(latest.price_xof),size:selectedSize}],total_xof:total,payment_method:payment,payment_status:'pending',status:'new',notes:orderNotes};
  const {error}=await db.from('orders').insert(payload);if(error)throw error;
  lastOrderMessage='Bonjour Peace Creation, ma demande de commande vient d’être enregistrée :\n'+latest.name+'\nTaille : '+selectedSize+'\nQuantité : '+qty+'\nTotal : '+money(total)+'\nNom : '+name+'\nTéléphone : '+phone+'\nVille : '+city+'\nAdresse : '+address+'\nMode de règlement souhaité : '+payment+'\nMerci de me confirmer les modalités.';
  $('#order-form').hidden=true;$('#order-success').hidden=false;
 }catch(error){setText('#order-status',error.message||'Une erreur est survenue. Réessayez.');button.disabled=false;button.textContent='Réessayer'}
});
$('#order-whatsapp').addEventListener('click',()=>window.open('https://wa.me/2290161747560?text='+encodeURIComponent(lastOrderMessage),'_blank','noopener,noreferrer'));
async function loadProduct(){
 const params=new URLSearchParams(location.search),id=params.get('id'),slug=params.get('produit');
 let query=db.from('products').select('id,name,category,description,price_xof,image_url,stock,is_active').eq('is_active',true);
 if(id&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id))query=query.eq('id',id);
 else if(slug)query=query.eq('name',slugNames[slug]||slug);
 else{showUnavailable('Aucune pièce n’a été sélectionnée. Revenez au catalogue pour choisir un article.');return}
 const {data,error}=await query.limit(1).maybeSingle();
 if(error){showUnavailable('Impossible de charger cette pièce depuis la boutique. Actualisez la page ou contactez l’atelier.');console.error('Peace Creation product load:',error);return}
 if(!data){showUnavailable('Cette pièce n’est pas encore publiée ou n’est plus disponible. Consultez le catalogue ou contactez la styliste.');return}
 renderProduct(data);
}
const toggle=$('.menu-toggle'),nav=$('nav');
toggle?.addEventListener('click',()=>{nav?.classList.toggle('open');toggle.textContent=nav?.classList.contains('open')?'×':'☰'});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
loadProduct();
