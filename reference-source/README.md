# Peace Creation — application active

Le site public est construit depuis ce dossier avec React, Vite et Tailwind CSS.

## Développement
```bash
npm install
npm run dev
```

## Production
```bash
npm run build
```

Le catalogue est chargé depuis la table Supabase `products` (produits actifs uniquement). Les commandes passent par le parcours de commande conservé dans le dépôt. Les identifiants et le paramétrage Supabase existants ne sont pas modifiés.
