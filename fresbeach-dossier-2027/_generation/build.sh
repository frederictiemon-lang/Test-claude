#!/bin/bash
# Régénère les visuels et les trois documents Word (+ PDF) depuis ce dossier.
# Prérequis : node + paquet npm "docx" (v9), python3 + matplotlib + Pillow, LibreOffice (soffice), poppler (pdfinfo, pdftotext).
set -e
cd "$(dirname "$0")"
mkdir -p img out
python3 graphics.py img
build() { node "$1" img "$2" "$3" >/dev/null; python3 post.py "$2" >/dev/null; soffice --headless --convert-to pdf --outdir out "$2" >/dev/null 2>&1; }
build dossier.js out/dossier.docx
python3 pages.py out/dossier.pdf out/pages.json   # numéros de page du sommaire
build dossier.js out/dossier.docx out/pages.json
build synthese.js out/synthese.docx
build fiche.js out/fiche.docx
echo "Documents générés dans $(pwd)/out"
