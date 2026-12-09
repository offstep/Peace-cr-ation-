import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ShoppingBag, Menu, X } from 'lucide-react'
import { usePanier } from './cart'
import { Accueil, APropos, Boutique, Detail, PagePanier, SurMesure } from './pages'
import { loadProduits, type Produit } from './data'
import './index.css'

function App() {
  const [hash, setHash] = useState(location.hash)
  const [produits, setProduits] = useState<Produit[]>([])
  const [loading, setLoading] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)
  const panier = usePanier()

  useEffect(() => {
    const f = () => { setHash(location.hash); setMenuOpen(false); window.scrollTo(0, 0) }
    addEventListener('hashchange', f)
    return () => removeEventListener('hashchange', f)
  }, [])
  useEffect(() => {
    loadProduits().then(setProduits).catch(error => console.error('Catalogue Peace Creation:', error)).finally(() => setLoading(false))
  }, [])

  const [, route = '', id = ''] = hash.split('/')
  const count = panier.lignes.reduce((s, l) => s + l.qte, 0)
  const links = <><a href="#/boutique">Boutique</a><a href="#/sur-mesure">Sur mesure</a><a href="#/a-propos">La maison</a></>

  return <>
    <div className="announcement">PEACE CREATION · MODE & ATELIER AU BÉNIN</div>
    <header className="site-header">
      <a href="#/" className="brand">peace<span>creation</span><small>VOTRE ALLURE. VOTRE SIGNATURE.</small></a>
      <nav className="desktop-nav">{links}</nav>
      <div className="header-actions">
        <a href="#/panier" className="bag-link" aria-label="Ouvrir le panier"><ShoppingBag size={19}/><span>{count}</span></a>
        <a href="login.html" className="account-link">Mon compte</a>
        <button className="mobile-menu" onClick={() => setMenuOpen(v => !v)} aria-label="Menu">{menuOpen ? <X/> : <Menu/>}</button>
      </div>
      {menuOpen && <nav className="mobile-nav">{links}<a href="login.html">Mon compte</a></nav>}
    </header>
    <main>
      {route === 'boutique' ? <Boutique produits={produits} loading={loading}/> :
       route === 'produit' ? <Detail key={id} produit={produits.find(p => p.id === id)} loading={loading} panier={panier}/> :
       route === 'panier' ? <PagePanier panier={panier} produits={produits}/> :
       route === 'sur-mesure' ? <SurMesure/> :
       route === 'a-propos' ? <APropos/> : <Accueil produits={produits} loading={loading}/>}
    </main>
    <footer className="site-footer">
      <a href="#/" className="brand">peace<span>creation</span></a>
      <p>Mode féminine · Couture · Créations sur mesure</p>
      <div>{links}</div><small>© {new Date().getFullYear()} Peace Creation · Bénin</small>
    </footer>
  </>
}
createRoot(document.getElementById('root')!).render(<App />)
