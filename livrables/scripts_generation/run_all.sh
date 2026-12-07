set -e
cd "$(dirname "$0")"
python3 build.py ../build/pass1.docx
python3 lo_convert.py ../build/pass1.docx ../build/pass1.pdf
python3 make_toc.py ../build/pass1.docx ../build/pass1.pdf ../build/toc1.json
python3 build.py ../build/pass2.docx ../build/toc1.json
python3 lo_convert.py ../build/pass2.docx ../build/pass2.pdf
python3 make_toc.py ../build/pass2.docx ../build/pass2.pdf ../build/toc2.json
cmp ../build/toc1.json ../build/toc2.json && echo TOC_STABLE
cd ..
rm -rf view/p2 && mkdir -p view/p2 && pdftoppm -r 60 -png build/pass2.pdf view/p2/p
python3 - <<'PY'
from PIL import Image
import glob, numpy as np
for f in sorted(glob.glob('view/p2/p-*.png')):
    a = np.asarray(Image.open(f).convert('L')); h = a.shape[0]
    body = a[int(h*0.09):int(h*0.93)]
    rows = np.where((body < 200).sum(axis=1) > 2)[0]
    fill = (rows.max() - rows.min()) / body.shape[0] if len(rows) else 0
    if fill < 0.3 and a.mean() > 128:
        print('peu rempli', f.split('-')[-1][:-4], round(fill, 2))
PY
