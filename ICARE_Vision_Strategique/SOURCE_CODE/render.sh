#!/usr/bin/env bash
# Exporte le PDF, les images des diapositives et la planche de contact.
# Usage : ./render.sh [chemin vers soffice.py] [résolution]
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(dirname "$HERE")"
SOFFICE="${1:-soffice}"
DPI="${2:-110}"
cd "$ROOT"
if [[ "$SOFFICE" == *.py ]]; then python3 "$SOFFICE" --headless --convert-to pdf ICARE_Vision_Strategique.pptx >/dev/null
else "$SOFFICE" --headless --convert-to pdf ICARE_Vision_Strategique.pptx >/dev/null; fi
rm -rf PREVIEW && mkdir -p PREVIEW
pdftoppm -jpeg -r "$DPI" ICARE_Vision_Strategique.pdf PREVIEW/diapo
python3 "$HERE/contact_sheet.py" PREVIEW PREVIEW/planche_contact.jpg
ls PREVIEW | wc -l
