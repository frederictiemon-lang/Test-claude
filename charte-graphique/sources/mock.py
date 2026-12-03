"""Gabarits de maquettes à l'échelle réelle (en mm), réduits avec la propriété CSS zoom."""
from base import *

ADR = '25 BP 2305 Abidjan 25 · Riviera Faya · Abidjan, Côte d’Ivoire'
TEL = '+225 01 03 95 95 52 · +225 01 02 51 14 73'
TEL_FIXE = '+225 27 22 53 46 36'
MAIL = 'contact@risklogicsconsult.com'
WEB = 'www.risklogicsconsult.com'
LEGAL = 'Risklogics Consulting · [Forme juridique et capital] · RCCM [à compléter] · NCC [à compléter]'

def sheet(w, h, inner, zoom, bg='#fff', extra=''):
    """Feuille de w × h mm dessinée à l'échelle 1, affichée à l'échelle zoom."""
    return (f'<div class="shadow" style="zoom:{zoom};width:{w}mm;height:{h}mm;background:{bg};position:relative;overflow:hidden;{extra}">'
            f'{inner}</div>')

def card_recto():
    return (f'<div style="position:absolute;inset:0;background:{BLUE}"></div>'
            f'<div style="position:absolute;inset:0">{svg_wrap(85, 55, network(85, 55, n=22, seed=7, color=GOLD, op=.22, r=.35, sw=.12))}</div>'
            f'<div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:58mm">{img("07b_logo_couleur-fond-fonce", "width:100%;display:block")}</div>')

def card_verso():
    return (f'<div style="position:absolute;left:7mm;top:7mm;width:50mm">{img("01_logo_principal", "width:100%;display:block")}</div>'
            f'<div style="position:absolute;left:7mm;top:23mm">'
            f'<div class="serif" style="font-size:12pt;color:{BLUE};line-height:1.1">Prénom NOM</div>'
            f'<div style="font-size:5.2pt;letter-spacing:.2em;text-transform:uppercase;color:{GOLD};font-weight:600;margin-top:.8mm">Fonction</div>'
            f'<div style="width:8mm;height:.5pt;background:{GOLD};margin:2.4mm 0"></div>'
            f'<div style="font-size:5.4pt;line-height:1.55;color:{INK}">+225 00 00 00 00 00<br>prenom.nom@risklogicsconsult.com<br>{WEB}</div></div>'
            f'<div style="position:absolute;right:5mm;bottom:5mm;height:21mm;opacity:.18">{img("08_symbole_phare", "height:100%")}</div>'
            f'<div style="position:absolute;left:0;right:0;bottom:0;height:1.4mm;background:{BLUE}"></div>')

def letterhead(body=True):
    text = ''
    if body:
        text = f'''
<div style="position:absolute;left:25mm;right:20mm;top:62mm;font-size:9pt;line-height:1.5;color:{INK};font-weight:300">
 <div style="text-align:right;margin-bottom:10mm">Abidjan, le [date]</div>
 <div style="margin-left:95mm;margin-bottom:12mm">[Nom du destinataire]<br>[Fonction]<br>[Organisation]<br>[Adresse]</div>
 <div style="margin-bottom:6mm"><b>Objet :</b> [objet du courrier]</div>
 <p>Madame, Monsieur,</p>
 <p>[Premier paragraphe : rappel du contexte de la demande. Corps de texte en Poppins Light 9,5 pt, interligne 1,5, aligné à gauche.]</p>
 <p>[Deuxième paragraphe : réponse ou proposition de Risklogics Consulting, en une idée principale par paragraphe.]</p>
 <p>[Troisième paragraphe : prochaines étapes et interlocuteur.]</p>
 <p style="margin-top:6mm">Nous vous prions d’agréer, Madame, Monsieur, l’expression de nos salutations distinguées.</p>
 <div style="margin-top:12mm;margin-left:95mm"><div class="serif" style="font-size:12pt;color:{BLUE}">Prénom NOM</div><div style="font-size:7pt;color:{GREY}">Fonction</div></div>
</div>'''
    return f'''
<div style="position:absolute;left:20mm;top:16mm;width:56mm">{img("01_logo_principal", "width:100%;display:block")}</div>
<div style="position:absolute;right:20mm;top:18mm;text-align:right;font-size:6.6pt;line-height:1.6;color:{GREY}">{ADR.replace(' · ', '<br>', 1)}<br>{TEL}<br>{MAIL} · {WEB}</div>
<div style="position:absolute;left:20mm;top:40mm;width:14mm;height:1pt;background:{GOLD}"></div>
{text}
<div style="position:absolute;left:20mm;right:20mm;bottom:12mm;border-top:.5pt solid {LINE};padding-top:2.4mm;font-size:5.8pt;color:{GREY};display:flex;justify-content:space-between"><span>{LEGAL}</span><span>{WEB}</span></div>
<div style="position:absolute;left:0;right:0;bottom:0;height:2.4mm;background:{BLUE}"></div>
<div style="position:absolute;left:0;bottom:2.4mm;width:60mm;height:.8mm;background:{GOLD}"></div>'''

def doc_header(title, ref):
    return (f'<div style="position:absolute;left:18mm;top:14mm;width:48mm">{img("01_logo_principal", "width:100%;display:block")}</div>'
            f'<div style="position:absolute;right:18mm;top:15mm;text-align:right"><div class="serif" style="font-size:20pt;color:{BLUE};line-height:1">{title}</div>'
            f'<div style="font-size:7pt;color:{GREY};margin-top:1.5mm">{ref}</div></div>'
            f'<div style="position:absolute;left:18mm;right:18mm;top:34mm;height:.6pt;background:{BLUE}"></div>'
            f'<div style="position:absolute;left:18mm;top:34mm;width:14mm;height:1.6pt;background:{GOLD}"></div>')

def doc_footer():
    return (f'<div style="position:absolute;left:18mm;right:18mm;bottom:10mm;border-top:.5pt solid {LINE};padding-top:2mm;font-size:5.6pt;color:{GREY};display:flex;justify-content:space-between">'
            f'<span>{LEGAL}</span><span>{ADR.split(" · ")[0]} · {MAIL}</span></div>')
