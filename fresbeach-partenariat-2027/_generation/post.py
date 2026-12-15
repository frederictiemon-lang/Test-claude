"""Post-process a docx: make every line spacing explicitly 'auto' and drop folder entries."""
import re, sys, zipfile, shutil, os
src = sys.argv[1]
tmp = src + ".tmp"
zin = zipfile.ZipFile(src)
zout = zipfile.ZipFile(tmp, "w", zipfile.ZIP_DEFLATED)
for item in zin.infolist():
    if item.filename.endswith("/"):
        continue
    data = zin.read(item.filename)
    if item.filename.endswith(".xml") and item.filename.startswith("word/"):
        s = data.decode("utf-8")
        s = re.sub(r'<w:spacing((?:(?!w:lineRule)[^>])*?w:line="\d+"(?:(?!w:lineRule)[^>])*?)/>', r'<w:spacing\1 w:lineRule="auto"/>', s)
        data = s.encode("utf-8")
    zout.writestr(item, data)
zout.close(); zin.close()
shutil.move(tmp, src)
print("post-processed", src)
