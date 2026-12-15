#!/bin/bash
# Régénère les visuels et les trois documents Word (+ PDF) du dossier de partenariat.
# Prérequis : node + paquet npm "docx" (v9), python3 + matplotlib + Pillow, LibreOffice (soffice), poppler (pdfinfo, pdftotext).
set -e
cd "$(dirname "$0")"
mkdir -p img out
python3 graphics.py img      # frise chronologique (commune au dossier institutionnel)
python3 graphics_sp.py img   # couverture, intercalaires, stand, schémas
build() { node "$1" img "$2" "$3" >/dev/null; python3 post.py "$2" >/dev/null; soffice --headless --convert-to pdf --outdir out "$2" >/dev/null 2>&1; }
build sponsoring.js out/sponsoring.docx
python3 pages_sp.py out/sponsoring.pdf out/pages.json   # numéros de page du sommaire
build sponsoring.js out/sponsoring.docx out/pages.json
build grille.js out/grille.docx
build fiche_prospect.js out/fiche_prospect.docx
echo "Documents générés dans $(pwd)/out"
