import { useEffect, useState } from 'react'
export type Ligne = { id: string; taille: string; qte: number }
export function usePanier() {
  const [lignes, set] = useState<Ligne[]>(() => {
    try { const v = JSON.parse(localStorage.getItem('peace-panier') || '[]'); return Array.isArray(v) ? v : [] } catch { return [] }
  })
  useEffect(() => { try { localStorage.setItem('peace-panier', JSON.stringify(lignes)) } catch {} }, [lignes])
  const meme = (a: Ligne, b: Ligne) => a.id === b.id && a.taille === b.taille
  return {
    lignes,
    ajouter: (n: Ligne) => set(l => l.some(x => meme(x, n)) ? l.map(x => meme(x, n) ? { ...x, qte: x.qte + n.qte } : x) : [...l, n]),
    changer: (n: Ligne, qte: number) => set(l => l.map(x => meme(x, n) ? { ...x, qte: Math.max(1, qte) } : x)),
    retirer: (n: Ligne) => set(l => l.filter(x => !meme(x, n))),
  }
}
