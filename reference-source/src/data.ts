import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = 'https://dwipknpnoiwpgpcvdkis.supabase.co'
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR3aXBrbnBub2l3cGdwY3Zka2lzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY3NzMwNzUsImV4cCI6MjExMjM0OTA3NX0.envoDI3KDZ0NHJrcy3FH0JNPce2bQXbAcLaCDs0x2u0'
// Réutilise le projet Supabase existant de Peace Creation.
export const db = createClient(SUPABASE_URL, SUPABASE_KEY)

export const wa = (message: string) => `https://wa.me/2290161747560?text=${encodeURIComponent(message)}`
export const fcfa = (n: number) => new Intl.NumberFormat('fr-FR').format(Number(n) || 0) + ' FCFA'

export type Produit = {
  id: string
  nom: string
  cat: string
  prix: number
  images: string[]
  description: string
  stock: number
}

export async function loadProduits(): Promise<Produit[]> {
  const { data, error } = await db.from('products')
    .select('id,name,category,description,price_xof,image_url,stock,is_active,created_at')
    .eq('is_active', true)
    .order('created_at', { ascending: false })
  if (error) throw error
  return (data || []).map((p: any) => ({
    id: String(p.id),
    nom: p.name,
    cat: p.category || 'Autres',
    prix: Number(p.price_xof) || 0,
    images: p.image_url ? [p.image_url] : [],
    description: p.description || '',
    stock: Number(p.stock) || 0
  }))
}
