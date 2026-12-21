"""Insère la diapositive générée par regie.js dans le PowerPoint existant, juste après une diapositive donnée.

Usage : python3 insert_slide.py <deck.pptx> <nouvelle_diapo.pptx> <sortie.pptx> ["Titre de la diapositive précédente"]

Le fichier d'origine n'est modifié que là où l'insertion l'exige : ajout de la diapositive, de ses notes et de
ses images, enregistrement dans la liste des diapositives et dans la section, compteurs de docProps/app.xml,
plages de numéros du sommaire. Toutes les autres parties sont recopiées octet pour octet.
"""
import re
import sys
import zipfile

SRC, NEW, OUT = sys.argv[1:4]
AFTER = sys.argv[4] if len(sys.argv) > 4 else "Marketplace Add-on"
# Plages du sommaire décalées d'une diapositive à partir de la partie IV
SOMMAIRE = {
    "Diapositives 19 à 25": "Diapositives 19 à 26",
    "Diapositives 26 et 27": "Diapositives 27 et 28",
    "Diapositives 28 à 34": "Diapositives 29 à 35",
}

zin = zipfile.ZipFile(SRC)
znew = zipfile.ZipFile(NEW)
files = {i.filename: zin.read(i.filename) for i in zin.infolist()}
order = [i.filename for i in zin.infolist()]
txt = lambda n: files[n].decode("utf-8")
put = lambda n, s: files.__setitem__(n, s.encode("utf-8") if isinstance(s, str) else s)


def rels_of(xml):
    return {m.group(1): m.group(0) for m in re.finditer(r'<Relationship [^>]*Id="(rId\d+)"[^>]*/>', xml)}


def target(rel):
    return re.search(r'Target="([^"]+)"', rel).group(1)


# 1. Diapositive de référence, dans l'ordre de présentation
pres = txt("ppt/presentation.xml")
prels = txt("ppt/_rels/presentation.xml.rels")
prel_map = rels_of(prels)
sld_ids = re.findall(r'<p:sldId id="(\d+)" r:id="(rId\d+)"/>', pres)
ref = None
for sid, rid in sld_ids:
    path = "ppt/" + target(prel_map[rid])
    title = re.search(r'type="title".*?</p:sp>', txt(path), re.S)
    if title and "".join(re.findall(r"<a:t>([^<]*)</a:t>", title.group(0))).strip() == AFTER:
        ref = (sid, rid, path)
        break
if not ref:
    sys.exit(f"Diapositive « {AFTER} » introuvable")
pos = [s for s, _ in sld_ids].index(ref[0]) + 1
print(f"Diapositive de référence : n° {pos} ({ref[2]})")

# 2. Noms libres
num = lambda pat: max(int(m) for n in files for m in re.findall(pat, n))
n_slide = num(r"^ppt/slides/slide(\d+)\.xml$") + 1
n_notes = num(r"^ppt/notesSlides/notesSlide(\d+)\.xml$") + 1
slide_p, notes_p = f"ppt/slides/slide{n_slide}.xml", f"ppt/notesSlides/notesSlide{n_notes}.xml"

# 3. Gabarit « ICARE Contenu clair » du fichier d'origine
layout = next(n for n in files if re.match(r"ppt/slideLayouts/slideLayout\d+\.xml$", n) and 'name="ICARE Contenu clair"' in txt(n))

# 4. Diapositive, images et relations
s_xml = znew.read("ppt/slides/slide1.xml").decode("utf-8")
s_rels = znew.read("ppt/slides/_rels/slide1.xml.rels").decode("utf-8")
copied = {}
out_rels = []
for rid, rel in rels_of(s_rels).items():
    t = target(rel)
    if rel.find("/image\"") > 0:
        if t not in copied:
            name = f"ppt/media/regie_{len(copied) + 1}{t[t.rfind('.'):]}"
            assert name not in files
            put(name, znew.read("ppt/" + t[3:]))
            order.append(name)
            copied[t] = "../media/" + name.split("/")[-1]
        rel = rel.replace(f'Target="{t}"', f'Target="{copied[t]}"')
    elif "/slideLayout\"" in rel:
        rel = rel.replace(f'Target="{t}"', f'Target="../slideLayouts/{layout.split("/")[-1]}"')
    elif "/notesSlide\"" in rel:
        rel = rel.replace(f'Target="{t}"', f'Target="../notesSlides/notesSlide{n_notes}.xml"')
    out_rels.append(rel)
rel_head = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
# Les textes de remplacement ne doivent pas exposer de chemins de fichiers locaux
s_xml = re.sub(r'descr="[^"]*"', 'descr=""', s_xml)
put(slide_p, s_xml)
put(f"ppt/slides/_rels/slide{n_slide}.xml.rels", rel_head + "".join(out_rels) + "</Relationships>")
put(notes_p, znew.read("ppt/notesSlides/notesSlide1.xml"))
master = next(n for n in files if re.match(r"ppt/notesMasters/notesMaster\d+\.xml$", n)).split("/")[-1]
put(f"ppt/notesSlides/_rels/notesSlide{n_notes}.xml.rels", rel_head
    + f'<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/notesMaster" Target="../notesMasters/{master}"/>'
    + f'<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="../slides/slide{n_slide}.xml"/>'
    + "</Relationships>")
order += [slide_p, f"ppt/slides/_rels/slide{n_slide}.xml.rels", notes_p, f"ppt/notesSlides/_rels/notesSlide{n_notes}.xml.rels"]

# 5. Types de contenu
ct = txt("[Content_Types].xml")
if 'Extension="png"' not in ct:
    ct = ct.replace("<Default ", '<Default Extension="png" ContentType="image/png"/><Default ', 1)
ct = ct.replace("</Types>",
    f'<Override PartName="/{slide_p}" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>'
    f'<Override PartName="/{notes_p}" ContentType="application/vnd.openxmlformats-officedocument.presentationml.notesSlide+xml"/></Types>')
put("[Content_Types].xml", ct)

# 6. Présentation : relation, ordre des diapositives, section
new_rid = f"rId{max(int(r[3:]) for r in prel_map) + 1}"
prels = prels.replace("</Relationships>",
    f'<Relationship Id="{new_rid}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="slides/slide{n_slide}.xml"/></Relationships>')
put("ppt/_rels/presentation.xml.rels", prels)
new_id = str(max(int(s) for s, _ in sld_ids) + 1)
anchor = f'<p:sldId id="{ref[0]}" r:id="{ref[1]}"/>'
assert pres.count(anchor) == 1
pres = pres.replace(anchor, anchor + f'<p:sldId id="{new_id}" r:id="{new_rid}"/>')
sec_anchor = f'<p14:sldId id="{ref[0]}"/>'
if sec_anchor in pres:
    pres = pres.replace(sec_anchor, sec_anchor + f'<p14:sldId id="{new_id}"/>')
put("ppt/presentation.xml", pres)

# 7. Compteurs
app = txt("docProps/app.xml")
for tag in ("Slides", "Notes"):
    app = re.sub(fr"<{tag}>(\d+)</{tag}>", lambda m: f"<{tag}>{int(m.group(1)) + 1}</{tag}>", app)
put("docProps/app.xml", app)

# 8. Sommaire
for n in order:
    if re.match(r"ppt/slides/slide\d+\.xml$", n) and n != slide_p:
        x = txt(n)
        y = x
        for a, b in SOMMAIRE.items():
            y = y.replace(a, b)
        if y != x:
            put(n, y)
            print(f"Sommaire mis à jour : {n}")

# 9. Écriture (le [Content_Types].xml en premier)
order.remove("[Content_Types].xml")
with zipfile.ZipFile(OUT, "w", zipfile.ZIP_DEFLATED) as z:
    for n in ["[Content_Types].xml"] + order:
        z.writestr(n, files[n])
print(f"OK : diapositive insérée en position {pos + 1} -> {OUT}")
