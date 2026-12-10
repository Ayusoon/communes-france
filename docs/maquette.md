# Maquette des pages

Maquette simple (fil de fer) réalisée avant le développement.
Toutes les pages partagent le même **Layout** : en-tête avec logo + menu, contenu, pied de page.

## Layout commun

```
+--------------------------------------------------------------+
| 🇫🇷 Communes de France     [Accueil] Recherche Favoris (2) À propos |
+--------------------------------------------------------------+
|                                                              |
|                 ( contenu de la page = <Outlet /> )          |
|                                                              |
+--------------------------------------------------------------+
|        Données : API Découpage administratif                 |
+--------------------------------------------------------------+
```

## Accueil `/`

```
        Bienvenue sur Communes de France
   Retrouve n'importe quelle commune française...

            [ Rechercher une commune ]
```

## Recherche `/recherche`

```
 Rechercher une commune
 +-----------------------------------+  +----------------------+
 | Nom de commune ou code postal     |  | Tous les départements v |
 +-----------------------------------+  +----------------------+

 12 commune(s) trouvée(s)
 +-------------+  +-------------+  +-------------+
 | Lyon        |  | Villeurbanne|  | Vénissieux  |
 | 👥 522 000  |  | 👥 150 000  |  | 👥 66 000   |
 | 📍 Rhône    |  | 📍 Rhône    |  | 📍 Rhône    |
 | [☆ Favori]  |  | [☆ Favori]  |  | [☆ Favori]  |
 +-------------+  +-------------+  +-------------+
```

## Détail `/commune/:code`

```
 [← Retour]
 Lyon
 [★ Retirer des favoris]

 Code INSEE      69123
 Codes postaux   69001, 69002, ...
 Population      522 000 habitants
 Superficie      47,87 km²
 Densité         10 900 hab./km²
 Département     Rhône (69)
 Région          Auvergne-Rhône-Alpes

 [ 🗺️ Voir sur la carte ]
```

## Favoris `/favoris`

```
 Mes favoris (3)
 Comparatif des populations
 +---+-----------+-------------+------------+
 | # | Commune   | Département | Population |
 +---+-----------+-------------+------------+
 | 1 | Paris     | Paris       | 2 100 000  |
 | 2 | Lyon      | Rhône       |   522 000  |
 +---+-----------+-------------+------------+
 (cartes des communes favorites)
 [ Vider les favoris ]
```

## À propos `/a-propos` et 404 `*`

```
 À propos : auteur, API utilisée, technologies.

 404 : "Oups, cette page n'existe pas."  [ Retour à l'accueil ]
```
