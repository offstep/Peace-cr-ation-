import { useEffect, useState } from 'react'
export type Ligne = { id: string; taille: string; qte: number }
const KEY = 'peace-cart'
function read(): Ligne[] {
  try {
    const rows = JSON.parse(localStorage.getItem(KEY) || '[]')
    if (!Array.isArray(rows)) return []
    return rows.map((x: any) => ({ id: String(x.product_id || x.id || ''), taille: String(x.size || x.taille || 'À définir'), qte: Math.max(1, Number(x.qty || x.qte) || 1) })).filter((x: Ligne) => x.id)
  } catch { return [] }
}
export function usePanier() {
  const [lignes, set] = useState<Ligne[]>(read)
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(lignes.map(l => ({id:l.id,product_id:l.id,size:l.taille,qty:l.qte})))) } catch {} }, [lignes])
  const same = (a: Ligne, b: Ligne) => a.id === b.id && a.taille === b.taille
  return {
    lignes,
    ajouter: (n: Ligne) => set(old => old.some(x => same(x,n)) ? old.map(x => same(x,n) ? {...x,qte:x.qte+n.qte} : x) : [...old,n]),
    changer: (n: Ligne, qte: number) => set(old => old.map(x => same(x,n) ? {...x,qte:Math.max(1,qte)} : x)),
    retirer: (n: Ligne) => set(old => old.filter(x => !same(x,n)))
  }
}
