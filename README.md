# 🇫🇷 Communes de France

Projet final React — **Arthur Chassot**

Application qui permet de rechercher n'importe quelle commune française (par nom ou code postal),
de filtrer par département, de voir le détail d'une commune et de garder ses communes favorites.

- **Version en ligne :** _lien à ajouter après le déploiement_ (ex : https://communes-france.vercel.app)
- **API utilisée :** [Découpage administratif — geo.api.gouv.fr](https://geo.api.gouv.fr/decoupage-administratif) (publique, gratuite, sans clé)

## Lancer le projet

```bash
npm install
npm run dev      # serveur de développement
npm run build    # version de production dans dist/
```

## Fonctionnalités et cahier des charges

| Exigence | Où dans le code |
| --- | --- |
| Au moins 4 pages, Layout commun (en-tête + menu NavLink), page 404 | `src/App.jsx`, `src/components/Layout.jsx`, `src/pages/NotFound.jsx` |
| Page détail avec paramètre d'URL | `/commune/:code` → `src/pages/DetailCommune.jsx` (`useParams`) |
| Données d'une API avec `useFetch` (chargement + erreur) | `src/hooks/useFetch.js`, utilisé dans Recherche et DetailCommune |
| Formulaire contrôlé (recherche + filtre) | `src/pages/Recherche.jsx` (champ texte + menu des départements) |
| État partagé conservé au rechargement | Favoris : `src/context/FavorisContext.jsx` + `src/hooks/useLocalStorage.js` |
| Composants réutilisables | `Card`, `Button`, `SearchBar`, `Loader`, `ErrorMessage`, `CommuneCard`, `FavoriButton` |
| Version en ligne | Vercel (`vercel.json`) ou Netlify (`public/_redirects`) |

## Routes

| URL | Page | Rôle |
| --- | --- | --- |
| `/` | `Accueil` | Présentation de l'application |
| `/recherche` | `Recherche` | Formulaire de recherche + résultats en cartes |
| `/commune/:code` | `DetailCommune` | Détail d'une commune (code INSEE dans l'URL, ex : `/commune/75056`) |
| `/favoris` | `Favoris` | Communes favorites + tableau comparatif |
| `/a-propos` | `APropos` | Informations sur le projet |
| `*` | `NotFound` | Page 404 pour toute adresse inconnue |

## Arbre des composants

```
main.jsx
└── BrowserRouter
    └── FavorisProvider            (Context des favoris, sauvegardés dans le localStorage)
        └── App                    (déclaration des routes)
            └── Layout             (en-tête + menu NavLink + <Outlet /> + pied de page)
                ├── Accueil
                ├── Recherche
                │   ├── SearchBar
                │   ├── Loader / ErrorMessage
                │   └── CommuneCard (×n)
                │       └── Card
                │           └── FavoriButton
                │               └── Button
                ├── DetailCommune
                │   ├── Loader / ErrorMessage
                │   ├── Button (retour)
                │   └── FavoriButton
                ├── Favoris
                │   ├── tableau comparatif
                │   ├── CommuneCard (×n)
                │   └── Button (vider)
                ├── APropos
                └── NotFound
```

## Organisation des fichiers

```
src/
├── api.js                  adresse de l'API + formatage des nombres
├── App.jsx                 routes
├── main.jsx                point d'entrée
├── index.css               styles
├── components/             composants réutilisables
├── context/                FavorisContext (état partagé)
├── hooks/                  useFetch, useLocalStorage
└── pages/                  une page par route
docs/
└── maquette.md             maquette des pages
```

## Exemples d'appels à l'API

- Recherche par nom : `https://geo.api.gouv.fr/communes?nom=lyon&fields=nom,code,codesPostaux,population,departement`
- Recherche par code postal : `https://geo.api.gouv.fr/communes?codePostal=33000&fields=...`
- Détail : `https://geo.api.gouv.fr/communes/75056?fields=nom,code,codesPostaux,population,surface,departement,region,centre`
- Départements : `https://geo.api.gouv.fr/departements?fields=nom,code`

## Déploiement sur Vercel

1. Pousser le projet sur GitHub.
2. Sur [vercel.com](https://vercel.com), se connecter avec GitHub puis **Add New → Project**.
3. Importer le dépôt : Vercel détecte Vite automatiquement (build `npm run build`, dossier `dist`).
4. Cliquer sur **Deploy**, puis copier le lien obtenu en haut de ce README.
