"""Assemble le DOCX. Usage : python3 build.py OUT.docx [toc.json]"""
import glob, json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from gbo_doc import GBODoc
import c0_front, c1_identite, c2a_architecture_fitness as c2a, c2b_poles as c2b
import c3_direction_gouvernance as c3, c4_fonctions as c4, c5_synergies_processus as c5, c6_developpement as c6, c7_annexes as c7

B = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'build')
A = {os.path.splitext(os.path.basename(p))[0]: p for p in glob.glob(B + '/assets/*.png')}
F = {os.path.splitext(os.path.basename(p))[0]: p for p in glob.glob(B + '/fig/*.png')}

out = sys.argv[1]
cached = json.load(open(sys.argv[2])) if len(sys.argv) > 2 else None
d = GBODoc(A)
c0_front.cover(d)
d.toc(cached)
d.page_break()
c0_front.apropos(d)
c0_front.synthese(d)
c1_identite.partie1(d, F)
c2a.chap4(d, F); c2a.chap5(d, F)
c2b.chap6(d, F); c2b.chap7(d, F); c2b.chap8(d, F); c2b.chap9(d, F)
c3.chap10(d, F); c3.chap11(d, F)
c4.chap12(d, F); c4.chap13(d, F); c4.chap14(d, F)
c5.chap15(d, F); c5.chap16(d, F); c5.chap17(d, F)
c6.chap18(d, F); c6.chap19(d, F); c6.chap20(d, F); c6.conclusion(d)
c7.annexes(d, F)
d.save(out)
print('saved', out, 'figures', d.fig_n, 'tableaux', d.tab_n)
