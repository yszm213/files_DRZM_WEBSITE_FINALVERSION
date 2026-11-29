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
| Infos à compléter (mentions légales, jeudi) | `src/data/site.ts`, en haut du fichier (voir `A_COMPLETER.md`) |

## Avant la mise en ligne

- `A_COMPLETER.md` : infos à obtenir du médecin (photos, mentions légales, jeudi), avec le fichier et la ligne à modifier.
- `DEPLOIEMENT.md` : bascule de GitHub Pages en mode Actions et retour arrière.

## Hébergement

GitHub Pages, sous `/files_DRZM_WEBSITE_FINALVERSION/` (voir `site` et `base` dans `astro.config.mjs`).
Déploiement par GitHub Actions (`.github/workflows/deploy.yml`), actif seulement après la bascule décrite dans `DEPLOIEMENT.md`.
