# ICARE : vision stratégique de la santé numérique (révision 2)

## Livrables
- `ICARE_Vision_Strategique.pptx` et `.pdf` : présentation principale (47 diapositives, 16:9, éditable).
- `ICARE_Annexes_Economiques.pptx` et `.pdf` : annexes économiques, diffusion restreinte.
- `AUDIT_ET_PLAN.md` : audit de rv1, plan des diapositives, arbitrages et points à trancher.
- `PREVIEW/` : image de chaque diapositive et planches de contact.
- `POLICES/` : police Manrope (licence OFL).

## Police
Installer les fichiers de `POLICES/` avant d'ouvrir les présentations (double clic puis « Installer » sous Windows ou macOS). Sans Manrope, PowerPoint remplace la police et la mise en page peut bouger.

## Régénérer les fichiers
```bash
cd SOURCE_CODE
npm install
node build.js                 # les deux présentations
node build.js principale      # la présentation principale seule
./render.sh soffice 110       # PDF, images et planches de contact (LibreOffice requis)
```
Le contenu de chaque partie est dans `SOURCE_CODE/slides/`, la charte (couleurs, polices, gabarits) dans `SOURCE_CODE/lib/ds.js`.
