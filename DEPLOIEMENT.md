# Mise en ligne du nouveau site (GitHub Pages en mode Actions)

**Situation actuelle (29/11/2026)** : GitHub Pages publie l'ancien site depuis la branche `main`, dossier racine
(mode « Deploy from a branch »), à l'adresse https://yszm213.github.io/files_DRZM_WEBSITE_FINALVERSION/.
Le nouveau site est sur la branche `refonte-astro`. Le workflow `.github/workflows/deploy.yml` est prêt mais
**inactif** : il ne se déclenche que sur `main` et seulement si Pages est en mode « GitHub Actions ».

> Rien ne change en ligne tant que les étapes ci-dessous ne sont pas faites.

## Avant de commencer

- Remplir les infos de `A_COMPLETER.md` (au minimum les mentions légales et le jeudi), sur `refonte-astro`.
- Vérifier en local : `npm run build` puis `npm run preview` → http://localhost:4321/files_DRZM_WEBSITE_FINALVERSION/

## Basculer (dans cet ordre, ~10 minutes)

Cet ordre limite la coupure : GitHub conserve normalement le dernier site publié jusqu'au premier déploiement réussi
du nouveau. Ce point n'a pas pu être testé sans toucher au réglage : vérifier l'adresse du site juste après l'étape 2.

1. **Garder une copie de l'ancien site** (filet de sécurité pour le retour arrière), en terminal :
   ```sh
   git push origin 8a4c717:refs/heads/ancien-site
   ```
   Cela crée sur GitHub une branche `ancien-site` figée sur la dernière version de l'ancien site.

2. **Passer Pages en mode Actions** : sur GitHub, dépôt `files_DRZM_WEBSITE_FINALVERSION` →
   **Settings** → **Pages** → section **Build and deployment** → **Source** : choisir **GitHub Actions**.
   (Le choix est appliqué tout de suite.) Ouvrir l'adresse du site : l'ancien site doit toujours s'afficher.
   S'il affiche une erreur, enchaîner directement l'étape 3 (le nouveau site sera en ligne 2 à 3 minutes après).

3. **Fusionner `refonte-astro` dans `main`** : ouvrir une pull request `refonte-astro` → `main`, la relire, puis « Merge ».
   En terminal, c'est l'équivalent de :
   ```sh
   gh pr create --base main --head refonte-astro --title "Refonte du site avec Astro"
   gh pr merge --merge
   ```

4. **Suivre le déploiement** : onglet **Actions** → workflow « Déployer sur GitHub Pages ».
   Les jobs `build` puis `deploy` doivent passer au vert (2 à 3 minutes). En terminal : `gh run watch`.

5. **Vérifier en ligne** : https://yszm213.github.io/files_DRZM_WEBSITE_FINALVERSION/
   (vider le cache ou tester en navigation privée), puis une ancienne adresse, par ex. `/profil.html` → doit renvoyer vers `/medecin/`.

6. **Search Console** : déclarer le sitemap `https://yszm213.github.io/files_DRZM_WEBSITE_FINALVERSION/sitemap-index.xml`.

Ensuite, chaque push sur `main` redéploie automatiquement le site.
Relancer à la main : onglet Actions → « Déployer sur GitHub Pages » → **Run workflow** (ou `gh workflow run deploy.yml`).

## Revenir en arrière

### Cas 1 : le nouveau site est en ligne mais une page pose problème
Corriger sur `main` et pousser : le site est redéployé en 2 à 3 minutes.
Pour annuler la dernière modification : `git revert <commit>` puis `git push`.

### Cas 2 : remettre l'ancien site en ligne (retour complet)
1. Si l'étape 1 n'a pas été faite : `git push origin 8a4c717:refs/heads/ancien-site`
2. **Settings** → **Pages** → **Source** : **Deploy from a branch** → Branch : **`ancien-site`**, dossier **`/ (root)`** → **Save**.
3. Attendre 1 à 2 minutes : l'ancien site est de nouveau servi à la même adresse.

`main` garde le nouveau code ; pour repartir en avant plus tard, il suffit de remettre **Source : GitHub Actions**
et de relancer le workflow (onglet Actions → Run workflow).

> Ne pas remettre « Deploy from a branch » sur **`main`** : après la fusion, `main` contient le code source Astro
> (pas de page HTML à la racine) et le site afficherait une erreur 404.

### Cas 3 : le workflow échoue (croix rouge dans Actions)
L'ancien déploiement reste en ligne tant qu'aucun déploiement n'a réussi. Ouvrir le run en échec pour lire l'erreur
(souvent `npm ci` ou `astro build`), corriger sur `main`, pousser.
