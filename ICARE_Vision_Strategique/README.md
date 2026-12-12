# Projet ICARE : vision stratégique de la santé numérique

Présentation PowerPoint au format 16:9 : 35 diapositives principales, un séparateur et 8 annexes (A1 à A8), soit 44 diapositives.

## Livrables

| Élément | Contenu |
|---|---|
| `ICARE_Vision_Strategique.pptx` | Présentation modifiable (textes, formes, tableaux et graphiques natifs) |
| `ICARE_Vision_Strategique.pdf` | Export PDF de la présentation |
| `PREVIEW/` | Une image par diapositive (`diapo-NN.jpg`) et la planche de contact (`planche_contact.jpg`) |
| `SOURCE_CODE/` | Code de génération (PptxGenJS) |

## Régénérer la présentation

Prérequis : Node.js 18 ou plus, Python 3 avec Pillow, LibreOffice et `pdftoppm` (Poppler) pour les aperçus.

```bash
cd SOURCE_CODE
npm install
node build.js
./render.sh soffice 110
```

- `node build.js` produit `../ICARE_Vision_Strategique.pptx`. Un argument facultatif limite la génération à certaines parties, par exemple `node build.js part3`.
- `./render.sh <soffice> <résolution>` produit le PDF, les images de `PREVIEW/` et la planche de contact. Le premier argument est la commande LibreOffice (`soffice`) ou le chemin d'un script Python qui l'enveloppe.

## Organisation du code

| Chemin | Rôle |
|---|---|
| `build.js` | Point d'entrée : thème, gabarits, sections, assemblage des parties |
| `lib/ds.js` | Système de design : couleurs, polices, gabarits, composants (cartes, pastilles, icônes, statistiques) |
| `lib/assets.js` | Préparation des logos, de la capture du tableau de bord et des icônes |
| `lib/map.js` | Cartes de l'Afrique (frontières Natural Earth via `world-atlas`, projection d3-geo) |
| `lib/apply_theme.js` | Écriture des couleurs du thème dans le fichier après génération |
| `slides/part0.js` à `part6.js` | Partie 0 (ouverture) et parties I à VI |
| `slides/annexes.js` | Séparateur et annexes A1 à A8 |
| `assets/sources/` | Logos et capture d'écran fournis |
| `assets/generated/` | Images dérivées (recadrage, PNG), régénérées par le build |
| `render.sh`, `contact_sheet.py` | Export PDF, images et planche de contact |

## Charte

- Couleurs : cyan `24AAE1`, bleu `0F75BB`, bleu nuit `0A2B47`, orange `EE7D37`.
- Polices : Arial pour les titres, Calibri pour le texte.
- Logos : ICARE en premier, puis LukeHealthTech, puis KCS. Les logos sont utilisés tels quels, sans recoloration ni fusion.
- Icônes : jeu Tabler (`react-icons/tb`).
