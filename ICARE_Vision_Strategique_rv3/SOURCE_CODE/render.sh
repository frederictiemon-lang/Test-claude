#!/usr/bin/env bash
# Exporte les PDF, les images des diapositives et les planches de contact des deux decks.
# Usage : ./render.sh [chemin vers soffice ou soffice.py] [résolution]
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(dirname "$HERE")"
SOFFICE="${1:-soffice}"
DPI="${2:-110}"
cd "$ROOT"
rm -rf PREVIEW && mkdir -p PREVIEW
for DECK in VISION_STRATEGIQUE_ICARE_rv_3 ICARE_Modele_Economique_rv_3; do
  if [[ "$SOFFICE" == *.py ]]; then python3 "$SOFFICE" --headless --convert-to pdf "$DECK.pptx" >/dev/null
  else "$SOFFICE" --headless --convert-to pdf "$DECK.pptx" >/dev/null; fi
  mkdir -p "PREVIEW/$DECK"
  pdftoppm -jpeg -r "$DPI" "$DECK.pdf" "PREVIEW/$DECK/diapo"
  python3 "$HERE/contact_sheet.py" "PREVIEW/$DECK" "PREVIEW/planche_$DECK.jpg"
done
ls PREVIEW
