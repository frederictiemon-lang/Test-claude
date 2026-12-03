# Risklogics Consulting · Charte graphique v1.0

Charte graphique officielle formalisant l'identité visuelle existante de Risklogics Consulting. Le logo n'est pas modifié : toutes les déclinaisons reprennent les tracés du fichier de référence `logo/Risklogics_Consulting_logo.svg` (à la racine du dépôt).

## Contenu

| Élément | Emplacement |
|---|---|
| Charte graphique, PDF A4, 40 pages | `Risklogics_Consulting_Charte_Graphique_v1.0.pdf` |
| Déclinaisons du logo, vectorielles | `logos/svg/` (16 fichiers) |
| Déclinaisons du logo, PNG transparents | `logos/png/` (30 fichiers : 800 et 4000 px ; symboles 512 et 2048 px ; avatars 1024 px) |
| Déclinaisons du logo, PDF d'impression | `logos/pdf/` (16 RVB, 4 CMJN) |
| Modèle PowerPoint 16:9 | `modeles/Risklogics_modele_presentation.pptx` |
| Modèle Word A4 : page de garde et page intérieure vierge, styles de la charte, polices intégrées | `modeles/Risklogics_modele_document.dotx` (modèle) et `.docx` |
| Modèle de signature électronique | `modeles/signature_email.html` |
| Polices EB Garamond et Poppins, avec licences OFL 1.1 | `sources/fonts/` |
| Sources de la charte et des déclinaisons | `sources/` |

Les fichiers dont le nom contient `PROPOSITION` (version verticale) restent soumis à validation : voir le chapitre 05 de la charte.

## Régénérer les fichiers

Depuis le dossier `sources/` :

- Charte PDF : `python3 build_charte.py` (Python 3, Node.js et Playwright avec Chromium). Le HTML intermédiaire est écrit dans `charte.html`.
- Déclinaisons du logo : `python3 tools/build_variants.py logo_paths.json ../logos` (cairosvg, reportlab).
- Modèle PowerPoint : `node tools/build_pptx.js <dossier sources> <fichier .pptx> <apply_theme.js>` (pptxgenjs).
- Modèle Word : `python3 tools/build_docx_assets.py`, puis `node tools/build_docx.js . <base.docx>` (docx), puis `python3 tools/finish_docx.py <base.docx> ../modeles/Risklogics_modele_presentation.pptx ../modeles/Risklogics_modele_document` (écrit le .docx et le .dotx).

## Points à valider

La liste des décisions attendues (police d'origine du logo, valeurs CMJN et Pantone, version verticale, mentions légales, coordonnées) figure au chapitre 10 de la charte, page 39.
