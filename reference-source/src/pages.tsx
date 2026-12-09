import { FormEvent, useState } from 'react'
import { Trash2 } from 'lucide-react'
import { HERO, PRODUITS, fcfa, wa } from './data'
import { usePanier } from './cart'
import { Grille, Photo, Quantite } from './ui'
type Panier = ReturnType<typeof usePanier>

export const Accueil = () => <>
  <section className="page grid items-center gap-10 md:grid-cols-2">
    <div><h1 className="text-5xl md:text-7xl">Cousue pour vous, portée avec grâce</h1>
      <p className="my-6">Prêt-à-porter féminin et couture sur mesure au Bénin.</p>
      <div className="flex flex-wrap gap-3"><a className="btn" href="#/boutique">Découvrir la collection</a><a className="btn2" href="#/sur-mesure">Couture sur mesure</a></div></div>
    <Photo src={HERO} alt="mode féminine" /></section>
  <section className="page"><h2 className="mb-6 text-3xl">Nouveautés</h2><Grille items={PRODUITS.slice(0, 3)} /></section>
  <section className="page"><h2 className="mb-6 text-3xl">Créations populaires</h2><Grille items={PRODUITS.slice(3)} /></section>
  <section className="bg-bordeaux text-creme"><div className="page text-center"><h2 className="text-3xl">Votre idée, à vos mesures</h2>
    <p className="my-5">Cérémonie, pagne ou quotidien : décrivez-nous votre projet.</p>
    <a href="#/sur-mesure" className="underline">Demander une création</a></div></section>
</>

export function Boutique() {
  const [q, setQ] = useState(''), [cat, setCat] = useState('Tout')
  const liste = PRODUITS.filter(p => (cat === 'Tout' || p.cat === cat) && p.nom.toLowerCase().includes(q.trim().toLowerCase()))
  return <div className="page"><h1 className="text-4xl">La boutique</h1>
    <input className="champ my-4" placeholder="Rechercher un vêtement" value={q} onChange={e => setQ(e.target.value)} />
    <div className="mb-8 flex flex-wrap gap-2">{['Tout', 'Robes', 'Ensembles', 'Jupes', 'Hauts'].map(c =>
      <button key={c} onClick={() => setCat(c)} className={c === cat ? 'btn' : 'btn2'}>{c}</button>)}</div>
    {liste.length ? <Grille items={liste} /> : <p>Aucun article trouvé. Essayez « Tout » ou un autre nom.</p>}</div>
}

export function Detail({ id, panier }: { id: string; panier: Panier }) {
  const p = PRODUITS.find(x => x.id === id)
  const [taille, setTaille] = useState(''), [qte, setQte] = useState(1), [img, setImg] = useState(0), [msg, setMsg] = useState('')
  if (!p) return <div className="page"><a className="underline" href="#/boutique">Produit introuvable, retour à la boutique</a></div>
  return <div className="page grid gap-10 md:grid-cols-2">
    <div><Photo src={p.images[img]} alt={p.nom} />
      <div className="mt-3 flex gap-2">{p.images.map((s, i) => <button key={s} onClick={() => setImg(i)}><img src={s} alt={`Vue ${i + 1}`} className="h-20 w-16 object-cover" /></button>)}</div></div>
    <div className="space-y-6"><h1 className="text-4xl">{p.nom}</h1><p className="text-2xl text-bordeaux">{fcfa(p.prix)}</p>
      <p>Modèle de démonstration, à remplacer par la description réelle.</p>
      <div className="flex gap-2">{['S', 'M', 'L', 'XL'].map(t => <button key={t} onClick={() => setTaille(t)} className={t === taille ? 'btn' : 'btn2'}>{t}</button>)}</div>
      <div><Quantite v={qte} set={setQte} /></div>
      <button className="btn" onClick={() => { if (!taille) return setMsg('Choisissez une taille.'); panier.ajouter({ id, taille, qte }); setMsg('Ajouté au panier.') }}>Ajouter au panier</button>
      <p role="status">{msg}</p></div></div>
}

export function PagePanier({ panier }: { panier: Panier }) {
  const items = panier.lignes.flatMap(l => { const p = PRODUITS.find(x => x.id === l.id); return p ? [{ l, p }] : [] })
  const total = items.reduce((s, { l, p }) => s + l.qte * p.prix, 0)
  const texte = `Bonjour, je souhaite commander :\n${items.map(({ l, p }) => `- ${l.qte} x ${p.nom} (taille ${l.taille})`).join('\n')}\nTotal : ${fcfa(total)}`
  return <div className="page"><h1 className="mb-8 text-4xl">Votre panier</h1>
    {!items.length ? <><p className="mb-6">Votre panier est vide.</p><a className="btn" href="#/boutique">Découvrir la collection</a></> : <>
      {items.map(({ l, p }) => <div key={l.id + l.taille} className="flex flex-wrap items-center gap-4 border-b border-beige py-4">
        <div className="flex-1"><h3>{p.nom}</h3><p className="text-sm">Taille {l.taille}, {fcfa(p.prix)}</p></div>
        <Quantite v={l.qte} set={n => panier.changer(l, n)} />
        <button aria-label="Supprimer" onClick={() => panier.retirer(l)}><Trash2 size={18} /></button></div>)}
      <p className="my-6 text-right text-2xl">Total : {fcfa(total)}</p>
      <a className="btn w-full" href={wa(texte)} target="_blank" rel="noreferrer">Commander sur WhatsApp</a></>}</div>
}

export function SurMesure() {
  const [apercu, setApercu] = useState('')
  const envoyer = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    const texte = ['nom', 'whatsapp', 'tenue', 'projet', 'mensurations'].map(k => `${k} : ${d.get(k) || '-'}`).join('\n')
    window.open(wa('Demande sur mesure\n' + texte), '_blank')
  }
  return <div className="page grid gap-10 md:grid-cols-2">
    <div><h1 className="text-4xl">Couture sur mesure</h1><p className="my-5">Partagez votre idée, nous en discutons sur WhatsApp.</p>
      <div className="grid grid-cols-2 gap-3"><Photo alt="cérémonie" /><Photo alt="pagne" /></div></div>
    <form onSubmit={envoyer} className="space-y-4">
      <input required name="nom" className="champ" placeholder="Nom" />
      <input required name="whatsapp" type="tel" className="champ" placeholder="Numéro WhatsApp" />
      <input required name="tenue" className="champ" placeholder="Type de tenue" />
      <textarea required name="projet" rows={4} className="champ" placeholder="Description du projet" />
      <textarea name="mensurations" className="champ" placeholder="Mensurations (facultatif)" />
      <label className="block">Image d’inspiration<input type="file" accept="image/*" className="mt-2 block w-full" onChange={e => { const f = e.target.files?.[0]; setApercu(f ? URL.createObjectURL(f) : '') }} /></label>
      {apercu && <><img src={apercu} alt="Votre inspiration" className="h-40" /><p className="text-sm">Joignez cette image dans WhatsApp : elle n’est pas envoyée automatiquement.</p></>}
      <button className="btn">Envoyer sur WhatsApp</button></form></div>
}

export const APropos = () => <div className="page space-y-6"><h1 className="text-4xl">À propos et contact</h1>
  <p>Peace Creation est une boutique béninoise de mode féminine et de couture, attachée aux tenues élégantes et bien coupées.</p>
  <a className="btn" href={wa('Bonjour Peace Creation')} target="_blank" rel="noreferrer">Nous écrire sur WhatsApp</a></div>
