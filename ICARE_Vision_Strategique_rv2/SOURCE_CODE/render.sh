#!/usr/bin/env bash
# Exporte les PDF, les images des diapositives et les planches de contact.
# Usage : ./render.sh [commande soffice ou chemin vers soffice.py] [résolution]
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(dirname "$HERE")"
SOFFICE="${1:-soffice}"
DPI="${2:-110}"
cd "$ROOT"
rm -rf PREVIEW && mkdir -p PREVIEW
for deck in ICARE_Vision_Strategique ICARE_Annexes_Economiques; do
  [ -f "$deck.pptx" ] || continue
  if [[ "$SOFFICE" == *.py ]]; then python3 "$SOFFICE" --headless --convert-to pdf "$deck.pptx" >/dev/null
  else "$SOFFICE" --headless --convert-to pdf "$deck.pptx" >/dev/null; fi
  mkdir -p "PREVIEW/$deck"
  pdftoppm -jpeg -r "$DPI" "$deck.pdf" "PREVIEW/$deck/diapo"
  python3 "$HERE/contact_sheet.py" "PREVIEW/$deck" "PREVIEW/${deck}_planche_contact.jpg"
done
