(() => {
  const menu = document.getElementById('menu-toggle');
  const nav = document.getElementById('site-nav');

  if (menu && nav) {
    menu.addEventListener('click', () => {
      const open = menu.getAttribute('aria-expanded') === 'true';
      menu.setAttribute('aria-expanded', String(!open));
      menu.setAttribute('aria-label', open ? 'Ouvrir le menu' : 'Fermer le menu');
      nav.classList.toggle('is-open', !open);
    });
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('is-open');
        menu.setAttribute('aria-expanded', 'false');
        menu.setAttribute('aria-label', 'Ouvrir le menu');
      });
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        nav.classList.remove('is-open');
        menu.setAttribute('aria-expanded', 'false');
        menu.setAttribute('aria-label', 'Ouvrir le menu');
      }
    });
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const form = document.getElementById('newsletter-form');
  const message = document.getElementById('newsletter-message');
  if (form && message) {
    form.addEventListener('submit', event => {
      event.preventDefault();
      message.textContent = 'Merci ! Le formulaire d’inscription sera activé avec la liste Peace Creation.';
      message.classList.add('is-confirmed');
      form.reset();
    });
  }

  const images = document.querySelectorAll('.collection-card img,.journal-card img,.atelier-image img,.edit-visual img');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    images.forEach(image => observer.observe(image));
  }
})();


/* Sélection dynamique : uniquement les produits publiés avec une photo. */
(()=>{
 const root=document.getElementById('featured-grid');
 if(!root||!window.supabase)return;
 const SUPABASE_URL='https://dwipknpnoiwpgpcvdkis.supabase.co';
 const SUPABASE_KEY='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR3aXBrbnBub2l3cGdwY3Zka2lzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY3NzMwNzUsImV4cCI6MjExMjM0OTA3NX0.envoDI3KDZ0NHJrcy3FH0JNPce2bQXbAcLaCDs0x2u0';
 const db=window.supabase.createClient(SUPABASE_URL,SUPABASE_KEY);
 const status=document.getElementById('featured-status');
 const read=(key)=>{try{return JSON.parse(localStorage.getItem(key)||'[]')}catch{return[]}};
 const write=(key,value)=>localStorage.setItem(key,JSON.stringify(value));
 const money=value=>new Intl.NumberFormat('fr-FR').format(Number(value)||0)+' FCFA';
 const safe=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const toggle=(key,id,max)=>{
   const list=read(key),exists=list.some(x=>String(x)===String(id));
   if(exists){write(key,list.filter(x=>String(x)!==String(id)));return false}
   if(max&&list.length>=max){if(status)status.textContent='Vous pouvez comparer 3 pièces maximum.';return false}
   list.push(id);write(key,list);return true;
 };
 const render=products=>{
   if(!products.length){root.innerHTML='<p class="featured-empty">La sélection de l’atelier sera bientôt disponible. <a href="catalogue.html">Voir le catalogue ↗</a></p>';return}
   root.innerHTML=products.map(p=>{
     const id=safe(p.id),name=safe(p.name),image=safe(p.image_url),fav=read('peace-favs').some(x=>String(x)===String(p.id)),cmp=read('peace-compare').some(x=>String(x)===String(p.id));
     return '<article class="featured-card">'+
       '<button class="featured-fav" type="button" data-fav="'+id+'" aria-label="'+(fav?'Retirer des favoris':'Ajouter aux favoris')+'" aria-pressed="'+fav+'">'+(fav?'♥':'♡')+'</button>'+
       '<button class="featured-compare" type="button" data-compare="'+id+'" aria-label="'+(cmp?'Retirer de la comparaison':'Comparer')+'" aria-pressed="'+cmp+'" title="Comparer (3 pièces maximum)">⇄</button>'+
       '<a class="featured-card-link" href="product.html?id='+encodeURIComponent(p.id)+'">'+
       '<div class="featured-tile"><img src="'+image+'" alt="'+name+'" loading="lazy" onerror="this.remove();this.parentElement.insertAdjacentHTML(\'beforeend\',\'<span class=&quot;featured-tile-placeholder&quot;>P.</span>\')"><span class="featured-pill">Peace edit</span></div>'+
       '<h3 class="featured-name">'+name+'</h3><p class="featured-price"><b>'+money(p.price_xof)+'</b></p></a></article>';
   }).join('');
   root.querySelectorAll('[data-fav]').forEach(btn=>btn.addEventListener('click',()=>{
     const active=toggle('peace-favs',btn.dataset.fav);
     const saved=read('peace-favs').some(x=>String(x)===btn.dataset.fav);
     btn.setAttribute('aria-pressed',String(saved));btn.textContent=saved?'♥':'♡';btn.setAttribute('aria-label',saved?'Retirer des favoris':'Ajouter aux favoris');
     if(status)status.textContent=saved?'Pièce ajoutée à vos favoris.':'Pièce retirée de vos favoris.';
   }));
   root.querySelectorAll('[data-compare]').forEach(btn=>btn.addEventListener('click',()=>{
     toggle('peace-compare',btn.dataset.compare,3);
     const saved=read('peace-compare').some(x=>String(x)===btn.dataset.compare);
     btn.setAttribute('aria-pressed',String(saved));
     if(status&&saved)status.textContent='Pièce ajoutée à votre sélection de comparaison ('+read('peace-compare').length+'/3).';
     if(status&&!saved)status.textContent='Pièce retirée de la comparaison.';
   }));
 };
 db.from('products').select('id,name,category,price_xof,image_url,stock,is_active,created_at').eq('is_active',true).not('image_url','is',null).order('created_at',{ascending:false}).limit(4)
   .then(({data,error})=>{
     if(error)throw error;
     render((data||[]).filter(p=>p.image_url));
   }).catch(error=>{
     console.error('Peace Creation featured products:',error);
     root.innerHTML='<p class="featured-empty">La sélection est momentanément indisponible. <a href="catalogue.html">Voir le catalogue ↗</a></p>';
   });
})();
