export const WHATSAPP = '2290100000000' // provisoire
export const wa = (t: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t)}`
export const fcfa = (n: number) => n.toLocaleString('fr-FR') + ' FCFA'
export type Produit = { id: string; nom: string; cat: string; prix: number; images: string[] }
// Photos : fichiers dans public/images, ex. images: ['images/robe.jpg']
export const HERO = ''
const p = (id: string, nom: string, cat: string, prix: number): Produit => ({ id, nom, cat, prix, images: [] })
export const PRODUITS = [
  p('amina', 'Robe Amina', 'Robes', 28000), p('sena', 'Ensemble Séna', 'Ensembles', 35000),
  p('afi', 'Jupe Afi', 'Jupes', 15000), p('nadia', 'Robe Nadia', 'Robes', 32000),
  p('ife', 'Blouse Ifè', 'Hauts', 12000), p('mia', 'Ensemble Mia', 'Ensembles', 40000),
]
