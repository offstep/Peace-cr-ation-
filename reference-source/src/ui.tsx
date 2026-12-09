import { Produit, fcfa } from './data'
export const Photo = ({ src, alt }: { src?: string; alt: string }) =>
  <div className="aspect-[3/4] overflow-hidden rounded-t-full bg-gradient-to-b from-rose to-beige">
    {src ? <img src={src} alt={alt} className="h-full w-full object-cover" />
      : <div className="flex h-full items-end justify-center p-3 text-center text-sm text-bordeaux">Photo à venir : {alt}</div>}
  </div>
export const Grille = ({ items }: { items: Produit[] }) =>
  <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3">{items.map(p =>
    <a key={p.id} href={`#/produit/${p.id}`} className="text-center">
      <Photo src={p.images[0]} alt={p.nom} /><h3 className="mt-3 text-lg">{p.nom}</h3><p>{fcfa(p.prix)}</p>
      <span className="text-sm text-bordeaux underline">Voir le produit</span></a>)}</div>
export const Quantite = ({ v, set }: { v: number; set: (n: number) => void }) =>
  <div className="inline-flex gap-4 rounded-full border border-encre/20 px-4 py-1">
    <button aria-label="Diminuer" onClick={() => set(Math.max(1, v - 1))}>−</button><span>{v}</span>
    <button aria-label="Augmenter" onClick={() => set(v + 1)}>+</button></div>
