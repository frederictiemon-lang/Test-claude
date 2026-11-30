# Das Labor. · Projet de conquête commerciale territoriale

Dossier de conseil préparé par KCS Advisory pour la direction de KCS (novembre 2026).

## Livrables (`livrables/`)

| Fichier | Contenu |
| --- | --- |
| `DasLabor_Conquete_Territoriale.pptx` | Présentation 16:9 modifiable, 27 slides (25 slides du cahier des charges et 2 annexes), notes orateur sur chaque slide |
| `DasLabor_Conquete_Territoriale.pdf` | Export PDF de la présentation, pour relecture rapide |
| `DasLabor_Modele_budgetaire.xlsx` | Modèle paramétrable : 4 scénarios budgétaires, campagnes trimestrielles, rentabilité en 3 scénarios |

## Ce qu'il faut savoir avant diffusion

* Les informations sur Das Labor. proviennent uniquement du site daslabor.com, consulté le 30/11/2026. La date de mise à jour des pages n'y figure pas : l'offre doit être confirmée avec le laboratoire.
* Les montants en FCFA sont des valeurs de démonstration. Ce ne sont ni des devis ni des grilles salariales. Il faut remplacer les cellules jaunes de l'onglet Paramètres du fichier Excel. Seule valeur sourcée : le SMIG à 75 000 FCFA.
* Le tableau de bord (slide 22) affiche des données fictives, signalées comme telles.
* La carte utilise les données OpenStreetMap (licence ODbL, attribution obligatoire). Le point du laboratoire vient de la carte intégrée à la page Contact du site officiel.
* Les photos (façade du LBIA, scène au microscope) sont celles publiées sur daslabor.com : leurs droits d'usage restent à confirmer avec Das Labor. avant toute diffusion externe.
* Le titre et les gros chiffres utilisent la police Cabin, recommandée par le manuel de marque (gratuite, Google Fonts). Sans elle, PowerPoint la remplace par une police par défaut.

## Outils réutilisables (`outils/`)

Scripts qui ont produit les livrables. Ils constituent la base de l'offre réplicable décrite en annexe A.

* `python/osm_fetch.py`, `python/basemap.py`, `python/maps.py` : collecte OpenStreetMap (tuiles et points d'intérêt via Nominatim) et cartes aux couleurs de la marque.
* `python/budget_xlsx.py` : génération du modèle budgétaire avec formules.
* `node/assets.js`, `node/illus.js` : maquettes de supports, icônes, illustration terrain.
* `node/deck_part1.js` à `node/deck_part5.js` : génération de la présentation (pptxgenjs).

Chaque script prend en argument le dossier de travail qui contient les données téléchargées (`web/`) et les images (`build/img/`).
