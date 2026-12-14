# ICARE, vision stratégique de la santé numérique : révision 3

Refonte fidèle de `VISION_STRATEGIQUE_ICARE_rv_1.pptx` : même design, schémas d'origine conservés et perfectionnés, contenu éditorial mis à jour selon la consigne et les arbitrages de la réunion du 14 décembre.

## Contenu du dossier

| Fichier | Rôle |
|---|---|
| `VISION_STRATEGIQUE_ICARE_rv_3.pptx` | Deck stratégique, 34 diapositives éditables, avec notes de présentation |
| `VISION_STRATEGIQUE_ICARE_rv_3.pdf` | Export PDF du deck stratégique |
| `ICARE_Modele_Economique_rv_3.pptx` | Document économique distinct, 3 diapositives |
| `ICARE_Modele_Economique_rv_3.pdf` | Export PDF du document économique |
| `AUDIT_ET_PLAN.md` | Audit de la révision 1, plan, arbitrages, points à trancher, contrôle qualité |
| `PREVIEW/` | Images des diapositives et planches de contact |
| `SOURCE_CODE/` | Code de génération (pptxgenjs) |

## Regénérer les fichiers

```bash
cd SOURCE_CODE && npm install
```

```bash
node build.js
```

```bash
./render.sh /chemin/vers/soffice
```

`node build.js s4_plateforme` regénère une seule partie, utile pour contrôler une diapositive.

## Organisation du code

- `lib/ds.js` : palette, polices (Arial pour les titres, Calibri pour le texte), gabarits et composants.
- `lib/assets.js` : logos haute définition et icônes Tabler (une seule famille d'icônes).
- `lib/map.js` : cartes d'Afrique (UEMOA, CEMAC, pays visés).
- `slides/common.js` : schéma de l'écosystème centré sur le patient, partagé par la couverture et la diapositive 13 ; tableaux ; pastille « En projet ».
- `slides/s0_intro.js` à `slides/s5_perspectives.js` : les cinq parties.
- `slides/annexes.js` : annexes A1 à A6.
- `slides/economie.js` : document économique.
