"""Ouvre un DOCX dans LibreOffice (UNO), met a jour index et champs, exporte en PDF avec signets.
Usage : python3 lo_convert.py IN.docx OUT.pdf"""
import os, subprocess, sys, time
import uno
from com.sun.star.beans import PropertyValue

def pv(n, v):
    p = PropertyValue(); p.Name = n; p.Value = v; return p

src, dst = map(os.path.abspath, sys.argv[1:3])
pipe = 'gbo_lo_%d' % os.getpid()
proc = subprocess.Popen(['soffice', '--headless', '--invisible', '--nologo', '--norestore', '--nodefault',
                         f'--accept=pipe,name={pipe};urp;StarOffice.ComponentContext'],
                        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
try:
    local = uno.getComponentContext()
    resolver = local.ServiceManager.createInstanceWithContext('com.sun.star.bridge.UnoUrlResolver', local)
    for _ in range(120):
        try:
            ctx = resolver.resolve(f'uno:pipe,name={pipe};urp;StarOffice.ComponentContext'); break
        except Exception:
            time.sleep(0.5)
    desktop = ctx.ServiceManager.createInstanceWithContext('com.sun.star.frame.Desktop', ctx)
    doc = desktop.loadComponentFromURL(uno.systemPathToFileUrl(src), '_blank', 0, (pv('Hidden', True),))
    for _ in range(2):
        idx = doc.getDocumentIndexes()
        for i in range(idx.getCount()):
            idx.getByIndex(i).update()
        doc.getTextFields().refresh()
        doc.refresh()
    fd = uno.Any('[]com.sun.star.beans.PropertyValue', tuple([pv('ExportBookmarks', True), pv('UseTaggedPDF', True),
                                                               pv('Quality', 92), pv('ReduceImageResolution', False)]))
    doc.storeToURL(uno.systemPathToFileUrl(dst), (pv('FilterName', 'writer_pdf_Export'), pv('FilterData', fd)))
    doc.close(True)
    print('pdf', dst)
finally:
    try:
        desktop.terminate()
    except Exception:
        pass
    time.sleep(1); proc.kill()
