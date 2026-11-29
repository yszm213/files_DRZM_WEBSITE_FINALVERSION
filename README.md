# Cabinet de cardiologie – Dr. Safi Med ZMOULI (Pornic & Nantes)

Site du cabinet, construit avec [Astro](https://astro.build) (site statique).

## Commandes

```sh
npm install        # dépendances
npm run dev        # serveur local : http://localhost:4321/files_DRZM_WEBSITE_FINALVERSION/
npm run build      # génère le site dans dist/
npm run preview    # sert dist/ en local
npm run check      # vérification des types
npm test           # tests du calculateur d'IMC
```

## Où modifier quoi

| Quoi | Fichier |
|---|---|
| Textes, horaires, adresses, FAQ, glossaire | `src/data/site.ts` (source unique du contenu) |
| Pages | `src/pages/*.astro` |
| Couleurs, typographie, espacements | `src/styles/global.css` |
| Menu | `src/lib/url.ts` |
| Photos d'illustration provisoires | `src/assets/illustrations/` (voir `CREDITS.md` pour les remplacer) |
| Mentions légales (champs « À COMPLÉTER ») | `src/pages/mentions-legales.astro` |

## Hébergement

GitHub Pages, sous `/files_DRZM_WEBSITE_FINALVERSION/` (voir `site` et `base` dans `astro.config.mjs`).
