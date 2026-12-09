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

/* Carrousel inspiration — navigation horizontale accessible. */
(()=>{
 const track=document.getElementById('inspire-track');
 if(!track)return;
 const step=()=>Math.min(track.clientWidth*.78,380);
 document.querySelector('[data-inspire-prev]')?.addEventListener('click',()=>track.scrollBy({left:-step(),behavior:'smooth'}));
 document.querySelector('[data-inspire-next]')?.addEventListener('click',()=>track.scrollBy({left:step(),behavior:'smooth'}));
 track.addEventListener('keydown',event=>{
  if(event.key==='ArrowRight'){event.preventDefault();track.scrollBy({left:step(),behavior:'smooth'})}
  if(event.key==='ArrowLeft'){event.preventDefault();track.scrollBy({left:-step(),behavior:'smooth'})}
 });
})();
