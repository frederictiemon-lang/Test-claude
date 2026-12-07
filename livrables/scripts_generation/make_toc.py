"""Associe les titres 1 et 2 du DOCX aux pages du plan PDF. Usage : make_toc.py IN.docx IN.pdf OUT.json"""
import json, sys
from docx import Document
from pypdf import PdfReader
doc = Document(sys.argv[1])
heads = [(int(p.style.name[-1]), p.text.strip()) for p in doc.paragraphs
         if p.style.name in ('Heading 1', 'Heading 2') and p.text.strip()]
r = PdfReader(sys.argv[2]); ol = []
def walk(items):
    for it in items:
        if isinstance(it, list): walk(it)
        else: ol.append((it.title.strip(), r.get_destination_page_number(it) + 1))
walk(r.outline)
out, k = [], 0
for lvl, t in heads:
    while k < len(ol) and ol[k][0] != t:
        k += 1
    assert k < len(ol), ('introuvable', t)
    out.append([lvl, t, ol[k][1]]); k += 1
json.dump(out, open(sys.argv[3], 'w'), ensure_ascii=False)
print(len(out), 'entrees ;', len(r.pages), 'pages')
