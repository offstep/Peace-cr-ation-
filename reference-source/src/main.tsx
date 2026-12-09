import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ShoppingBag } from 'lucide-react'
import { usePanier } from './cart'
import { Accueil, APropos, Boutique, Detail, PagePanier, SurMesure } from './pages'
import './index.css'

function App() {
  const [hash, setHash] = useState(location.hash)
  const panier = usePanier()
  useEffect(() => {
    const f = () => { setHash(location.hash); scrollTo(0, 0) }
    addEventListener('hashchange', f); return () => removeEventListener('hashchange', f)
  }, [])
  const [, route = '', id = ''] = hash.split('/')
  return <>
    <header className="sticky top-0 z-10 border-b border-beige bg-creme">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-5 gap-y-2 px-5 py-4">
        <a href="#/" className="mr-auto font-titre text-2xl italic text-bordeaux">Peace Creation</a>
        <a href="#/panier" className="flex gap-1 md:order-last" aria-label="Panier"><ShoppingBag />{panier.lignes.reduce((s, l) => s + l.qte, 0)}</a>
        <div className="flex w-full gap-5 md:w-auto"><a href="#/boutique">Boutique</a><a href="#/sur-mesure">Sur mesure</a><a href="#/a-propos">Contact</a></div>
      </nav></header>
    <main>{route === 'boutique' ? <Boutique /> : route === 'produit' ? <Detail key={id} id={id} panier={panier} />
      : route === 'panier' ? <PagePanier panier={panier} /> : route === 'sur-mesure' ? <SurMesure />
      : route === 'a-propos' ? <APropos /> : <Accueil />}</main>
    <footer className="bg-beige"><div className="page text-sm"><p>Peace Creation, Bénin. WhatsApp : +229 01 00 00 00 00 (provisoire)</p>
      <p>Réseaux sociaux : bientôt disponibles.</p></div></footer>
  </>
}
createRoot(document.getElementById('root')!).render(<App />)
