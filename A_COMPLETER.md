# Infos à obtenir du Dr Zmouli avant la mise en ligne

Tant qu'une info manque, le site affiche un marqueur jaune **À COMPLÉTER** / **À CONFIRMER** à l'endroit concerné.
Chaque info se renseigne **à un seul endroit** : le reste du site (pages, horaires, données Google) se met à jour tout seul.

Après modification : `npm run build` pour vérifier, puis commit. Une fois le déploiement activé (voir `DEPLOIEMENT.md`), un push sur `main` met le site à jour.

---

## 1. Horaires du jeudi (1 info)

Le site d'origine indique seulement « Jeudi 08h00 – 19h00 (Nantes l'après-midi) » et « Nantes de 14h00 à 19h00 ».
**Question à poser : à quelle heure se terminent les consultations du jeudi matin à Pornic ?**

| Info | Fichier | Ligne | Exemple |
|---|---|---|---|
| Heure de fin du jeudi matin à Pornic | `src/data/site.ts` | 11 | remplacer `null` par `'13h00'` |

Effet : le marqueur disparaît (page Cabinets et cartes Pornic), le texte devient « Jeudi : Pornic de 08h00 à 13h00, puis Nantes de 14h00 à 19h00. » et le jeudi est ajouté aux horaires lus par Google.

## 2. Mentions légales (7 infos)

Toutes dans `src/data/site.ts` : remplacer `null` par le texte entre apostrophes, par ex. `siret: '123 456 789 00012',`.
Si le texte contient une apostrophe, utiliser l'apostrophe typographique `’` (ex. `'Exercice libéral d’un médecin'`).

| Info | Ligne | Exemple / remarque |
|---|---|---|
| Forme d'exercice | 18 | `'Exercice libéral'` ou nom de la société (`'SELARL …'`) |
| Adresse de l'éditeur | 19 | souvent celle du cabinet principal : `'23 Boulevard de Linz, 44210 Pornic'` |
| SIRET | 20 | 14 chiffres (sur l'avis de situation Insee ou les feuilles de soins) |
| Ordre des médecins | 21 | conseil départemental + n° d'inscription : `'Loire-Atlantique, n° …'` |
| E-mail de contact | 22 | adresse affichée dans les mentions légales |
| Directeur de la publication | 23 | en général le médecin lui-même : `'Dr Safi Med Zmouli'` |
| Contact pour les données personnelles (RGPD) | 24 | e-mail ou adresse postale pour les demandes d'accès / suppression |

Effet : les marqueurs jaunes de `/mentions-legales/` disparaissent un par un ; le bandeau d'alerte en haut de la page disparaît quand les 7 sont remplis.

## 3. Photos (remplacement de fichier, aucun code à toucher)

Déposer le nouveau fichier **au même emplacement et sous le même nom**, en JPG. Le site génère lui-même les versions optimisées (WebP, plusieurs tailles).

| Photo | Fichier à remplacer | Format idéal | Taille idéale | Où elle apparaît |
|---|---|---|---|---|
| **Portrait du médecin** (prioritaire) | `src/assets/dr-zmouli.jpg` | **carré (1:1)**, visage et épaules centrés, fond neutre, lumière naturelle, droit (pas incliné) | **1600 × 1600 px** (minimum 1200 × 1200), moins de 10 Mo | Accueil (section médecin) et page « Le médecin » |
| **Façade du cabinet de Pornic** | `src/assets/cabinet-pornic.jpg` | **vertical 4:5**, porte et n° 23 visibles, **sans les plaques des autres médecins** | **1600 × 2000 px** (minimum 1200 × 1500) | Accueil (grande photo du haut), page Cabinets, cartes Pornic |
| Cabinet de Nantes (facultatif) | `src/assets/illustrations/nantes.jpg` | horizontal 3:2, entrée ou façade | 2000 × 1333 px | Cartes Nantes, page Cabinets |

Si une **vraie** photo de Nantes remplace l'illustration, retirer aussi la mention « Photo d'illustration » :
- `src/components/CarteCabinet.astro`, ligne 15 : `illustration: true` → `illustration: false`, et adapter `alt` (ex. `'Entrée du cabinet, 4 Rue Eric Tabarly à Nantes'`)
- `src/pages/cabinets.astro`, ligne 13 : même modification

Puis mettre à jour `src/assets/illustrations/CREDITS.md` (la ligne `nantes.jpg` ne concerne plus une photo Unsplash).

## 4. À vérifier soi-même (pas une info du médecin)

- **Lien Maiia** : cliquer sur « Prendre rendez-vous » et vérifier qu'il ouvre bien la fiche du Dr Zmouli (non vérifiable automatiquement : Maiia bloque les robots).
- **Search Console** : après la mise en ligne, déclarer `https://yszm213.github.io/files_DRZM_WEBSITE_FINALVERSION/sitemap-index.xml`.
