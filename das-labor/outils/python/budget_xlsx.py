import sys
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter
OUT = sys.argv[1]
B = '465F95'; LB = '9EC9E3'; G = 'F2F5F8'
wb = Workbook()
FT = 'Arial'
def hdr(ws, r, labels, widths=None):
    for i, t in enumerate(labels):
        c = ws.cell(r, i + 1, t); c.font = Font(name=FT, bold=True, color='FFFFFF'); c.fill = PatternFill('solid', fgColor=B)
        c.alignment = Alignment(vertical='center', wrap_text=True)
def title(ws, t, sub):
    ws['A1'] = t; ws['A1'].font = Font(name=FT, size=14, bold=True, color=B)
    ws['A2'] = sub; ws['A2'].font = Font(name=FT, size=9, italic=True, color='5B6474')
def sec(ws, r, t, ncol=5):
    c = ws.cell(r, 1, t); c.font = Font(name=FT, bold=True, color=B)
    for i in range(1, ncol + 1): ws.cell(r, i).fill = PatternFill('solid', fgColor=G)
INP = Font(name=FT, color='0000FF'); YEL = PatternFill('solid', fgColor='FFFF00')
FCFA = '#,##0 "FCFA";(#,##0 "FCFA");"-"'; NUM = '#,##0;(#,##0);"-"'; PCT = '0.0%;(0.0%);"-"'; DEC = '0.0'
# ---------------- Lisez-moi ----------------
ws = wb.active; ws.title = 'Lisez-moi'
title(ws, 'Das Labor. · Projet de conquête commerciale territoriale · Modèle budgétaire', 'KCS Advisory · Novembre 2026 · Document de travail')
lines = ['Objet : simuler le coût de 4 scénarios (4 ou 6 personnes, 1 ou 2 mois), le coût des campagnes trimestrielles et la rentabilité (3 scénarios).',
 'Cellules en bleu sur fond jaune : paramètres modifiables. Toutes les autres cellules sont calculées par formule.',
 'IMPORTANT : sauf mention « SOURCÉ », chaque montant est une VALEUR DE DÉMONSTRATION. Ce ne sont ni des devis, ni des grilles salariales, ni des prix de prestataires.',
 'Avant toute décision : remplacer chaque valeur DÉMO par une donnée réelle (grille RH KCS, devis imprimeurs, tarifs Das Labor., données de fréquentation).',
 'Seule valeur sourcée : SMIG mensuel 75 000 FCFA (revalorisation au 1er janvier 2023, communiqué du Conseil des ministres du 21/12/2022, gouv.ci ; OIT). À revérifier à la date de la mission.',
 'Les graphiques de la présentation PowerPoint reprennent les valeurs de ce fichier tel que livré.',
 'Données personnelles : le modèle ne contient aucune donnée nominative.']
for i, l in enumerate(lines): ws.cell(4 + i, 1, l).font = Font(name=FT, size=10, bold=(i == 2), color=('C00000' if i == 2 else '2B3445'))
ws.column_dimensions['A'].width = 150
# ---------------- Paramètres ----------------
P = wb.create_sheet('Paramètres'); title(P, 'Paramètres du modèle', 'Bleu sur jaune = saisie. Colonne E : SOURCÉ ou DÉMO (valeur de démonstration à remplacer).')
hdr(P, 3, ['Paramètre', 'Valeur', 'Unité', 'Nature du coût', 'Statut'])
rows = [
 ('s', 'Composition des équipes'),
 ('superv4', 'Superviseurs, format 4 personnes', 1, 'pers.', '', 'Brief'), ('b2c4', 'Agents B2C, format 4 personnes', 2, 'pers.', '', 'Brief'), ('b2b4', 'Agents B2B, format 4 personnes', 1, 'pers.', '', 'Brief'),
 ('superv6', 'Superviseurs, format 6 personnes', 1, 'pers.', '', 'Brief'), ('b2c6', 'Agents B2C, format 6 personnes', 3, 'pers.', '', 'Brief'), ('b2b6', 'Agents B2B, format 6 personnes', 2, 'pers.', '', 'Brief'),
 ('s', 'Rémunérations mensuelles (coût complet employeur)'),
 ('r_sup', 'Superviseur', 450000, 'FCFA / mois', 'Fixe par mois', 'DÉMO'), ('r_b2c', 'Agent B2C', 200000, 'FCFA / mois', 'Variable', 'DÉMO'), ('r_b2b', 'Agent B2B', 275000, 'FCFA / mois', 'Variable', 'DÉMO'),
 ('smig', 'Référence : SMIG mensuel (plancher légal)', 75000, 'FCFA / mois', 'Référence', 'SOURCÉ'),
 ('s', 'Coûts par personne (une fois par campagne)'),
 ('recrut', 'Recrutement par personne', 30000, 'FCFA / pers.', 'Variable', 'DÉMO'), ('form_pp', 'Formation : supports par personne', 15000, 'FCFA / pers.', 'Variable', 'DÉMO'),
 ('ts_qte', 'T-shirts par personne', 2, 'unités', 'Variable', 'DÉMO'), ('ts_pu', 'Prix unitaire T-shirt', 7500, 'FCFA / unité', 'Variable', 'DÉMO'), ('badge', 'Badge par personne', 5000, 'FCFA / pers.', 'Variable', 'DÉMO'),
 ('s', 'Coûts par personne et par mois'),
 ('depl', 'Déplacements', 50000, 'FCFA / pers. / mois', 'Variable', 'DÉMO'), ('tel', 'Téléphonie et data', 15000, 'FCFA / pers. / mois', 'Variable', 'DÉMO'),
 ('s', 'Supports imprimés (agents B2C et B2B)'),
 ('imp_q', 'Flyers et cartes remis par agent et par mois', 2000, 'unités', 'Variable', 'DÉMO'), ('imp_pu', "Coût unitaire d'impression", 60, 'FCFA / unité', 'Variable', 'DÉMO'),
 ('s', 'Coûts de lancement (actifs réutilisables)'),
 ('form_f', 'Formation : forfait formateur et kit', 250000, 'FCFA / campagne', 'Réutilisable', 'DÉMO'), ('concep', 'Conception graphique des supports', 400000, 'FCFA / campagne', 'Réutilisable', 'DÉMO'),
 ('kakemono', 'Kakemonos, affiches, chevalets QR', 300000, 'FCFA / campagne', 'Réutilisable', 'DÉMO'), ('crm_setup', 'Mise en place outils digitaux et CRM', 150000, 'FCFA / campagne', 'Réutilisable', 'DÉMO'),
 ('s', 'Coûts mensuels'),
 ('goodies', "Goodies (objets d'information, valeur modeste)", 100000, 'FCFA / mois', 'Fixe par mois', 'DÉMO'), ('anim', 'Animations locales', 400000, 'FCFA / mois', 'Fixe par mois', 'DÉMO'),
 ('logis', 'Logistique', 75000, 'FCFA / mois', 'Fixe par mois', 'DÉMO'), ('abo', 'Abonnements outils digitaux', 25000, 'FCFA / mois', 'Fixe par mois', 'DÉMO'),
 ('pilot', 'Pilotage et reporting (encadrement)', 1000000, 'FCFA / mois', 'Fixe par mois', 'DÉMO'), ('impr', 'Imprévus', 0.10, '% du sous-total', 'Variable', 'DÉMO'),
 ('s', 'Campagnes récurrentes (trimestre)'),
 ('renouv', "Taux de renouvellement de l'équipe", 0.5, '%', '', 'DÉMO'), ('form_part', 'Part du forfait formation à refaire', 0.4, '%', '', 'DÉMO'),
 ('concep_part', 'Part de la conception à rafraîchir', 0.25, '%', '', 'DÉMO'), ('crm_maint', 'Maintenance CRM (mois 2 et 3)', 50000, 'FCFA / mois', 'Fixe par mois', 'DÉMO'),
 ('commu', 'Animation de la communauté WhatsApp', 75000, 'FCFA / mois', 'Fixe par mois', 'DÉMO'), ('pilot_l', 'Pilotage allégé (mois 2 et 3)', 300000, 'FCFA / mois', 'Fixe par mois', 'DÉMO'),
 ('anim_n', 'Événements organisés en mois 2 et 3', 1, 'événements', '', 'DÉMO'),
]
REF = {}; r = 4
for row in rows:
    if row[0] == 's':
        sec(P, r, row[1]); r += 1; continue
    key, lab, val, unit, nat, st = row
    P.cell(r, 1, lab).font = Font(name=FT)
    c = P.cell(r, 2, val); c.font = INP; c.fill = YEL
    c.number_format = PCT if isinstance(val, float) and val < 1 else (NUM if unit in ('pers.', 'unités', 'événements') else FCFA)
    P.cell(r, 3, unit).font = Font(name=FT, color='5B6474'); P.cell(r, 4, nat).font = Font(name=FT)
    s = P.cell(r, 5, st); s.font = Font(name=FT, bold=True, color=('008000' if st == 'SOURCÉ' else ('C00000' if st == 'DÉMO' else '5B6474')))
    REF[key] = f"Paramètres!$B${r}"; r += 1
for col, w in zip('ABCDE', (52, 16, 20, 18, 10)): P.column_dimensions[col].width = w
P.freeze_panes = 'A4'
# ---------------- Scénarios ----------------
SC = wb.create_sheet('Scénarios'); title(SC, 'Quatre simulations budgétaires', 'Montants en FCFA calculés à partir de l’onglet Paramètres (valeurs DÉMO à remplacer).')
hdr(SC, 3, ['Ligne', 'A · 4 pers. · 1 mois', 'B · 6 pers. · 1 mois', 'C · 4 pers. · 2 mois', 'D · 6 pers. · 2 mois', 'Nature'])
fmt_team = {'B': (4, 1), 'C': (6, 1), 'D': (4, 2), 'E': (6, 2)}
L = {}
def line(r, label, f, fmt=FCFA, nature='', bold=False):
    SC.cell(r, 1, label).font = Font(name=FT, bold=bold)
    for col in 'BCDE':
        c = SC.cell(r, ' BCDE'.index(col) + 1, '=' + f(col)); c.number_format = fmt; c.font = Font(name=FT, bold=bold)
    SC.cell(r, 6, nature).font = Font(name=FT, color='5B6474'); L[label] = r
r = 4
SC.cell(r, 1, 'Format équipe (personnes)').font = Font(name=FT)
SC.cell(r + 1, 1, 'Durée (mois)').font = Font(name=FT)
for col, (n, m) in fmt_team.items():
    i = ' BCDE'.index(col) + 1
    a = SC.cell(r, i, n); a.font = INP; a.fill = YEL
    b = SC.cell(r + 1, i, m); b.font = INP; b.fill = YEL
line(6, 'Superviseurs', lambda c: f"IF({c}$4=4,{REF['superv4']},{REF['superv6']})", NUM)
line(7, 'Agents B2C', lambda c: f"IF({c}$4=4,{REF['b2c4']},{REF['b2c6']})", NUM)
line(8, 'Agents B2B', lambda c: f"IF({c}$4=4,{REF['b2b4']},{REF['b2b6']})", NUM)
line(9, 'Effectif total', lambda c: f"{c}6+{c}7+{c}8", NUM, bold=True)
line(10, 'Homme-mois', lambda c: f"{c}9*{c}5", NUM, bold=True)
line(11, 'Agents terrain (B2C + B2B)', lambda c: f"{c}7+{c}8", NUM)
sec(SC, 12, 'Postes de coût', 6)
line(13, 'Recrutement', lambda c: f"{c}9*{REF['recrut']}", nature='Variable')
line(14, 'Formation', lambda c: f"{REF['form_f']}+{c}9*{REF['form_pp']}", nature='Réutilisable + variable')
line(15, 'Rémunération des agents', lambda c: f"({c}7*{REF['r_b2c']}+{c}8*{REF['r_b2b']})*{c}5", nature='Variable')
line(16, 'Supervision', lambda c: f"{c}6*{REF['r_sup']}*{c}5", nature='Fixe par mois')
line(17, 'Déplacements et téléphonie', lambda c: f"{c}9*({REF['depl']}+{REF['tel']})*{c}5", nature='Variable')
line(18, 'Supports de communication', lambda c: f"{REF['concep']}+{REF['kakemono']}+{c}11*{REF['imp_q']}*{REF['imp_pu']}*{c}5", nature='Réutilisable + variable')
line(19, 'T-shirts et badges', lambda c: f"{c}9*({REF['ts_qte']}*{REF['ts_pu']}+{REF['badge']})", nature='Variable')
line(20, 'Goodies', lambda c: f"{REF['goodies']}*{c}5", nature='Fixe par mois')
line(21, 'Outils digitaux et CRM', lambda c: f"{REF['crm_setup']}+{REF['abo']}*{c}5", nature='Réutilisable + fixe')
line(22, 'Animations', lambda c: f"{REF['anim']}*{c}5", nature='Fixe par mois')
line(23, 'Logistique', lambda c: f"{REF['logis']}*{c}5", nature='Fixe par mois')
line(24, 'Pilotage', lambda c: f"{REF['pilot']}*{c}5", nature='Fixe par mois')
line(25, 'Sous-total', lambda c: f"SUM({c}13:{c}24)", bold=True)
line(26, 'Imprévus', lambda c: f"{c}25*{REF['impr']}", nature='Variable')
line(27, 'TOTAL', lambda c: f"{c}25+{c}26", bold=True)
line(28, 'Coût par homme-mois', lambda c: f"IF({c}10>0,{c}27/{c}10,0)", bold=True)
sec(SC, 30, 'Ventilation par nature', 6)
line(31, 'Actifs réutilisables', lambda c: f"{REF['form_f']}+{REF['concep']}+{REF['kakemono']}+{REF['crm_setup']}")
line(32, "Coûts fixes par mois (indépendants de l'effectif)", lambda c: f"{c}16+{c}20+{c}22+{c}23+{c}24+{REF['abo']}*{c}5")
line(33, "Coûts variables (proportionnels à l'effectif)", lambda c: f"{c}13+{c}9*{REF['form_pp']}+{c}15+{c}17+{c}11*{REF['imp_q']}*{REF['imp_pu']}*{c}5+{c}19")
line(34, 'Imprévus', lambda c: f"{c}26")
line(35, 'Contrôle (doit être nul)', lambda c: f"{c}27-SUM({c}31:{c}34)")
sec(SC, 37, 'Regroupement pour les graphiques', 6)
line(38, 'Équipe (rémunération + supervision)', lambda c: f"{c}15+{c}16")
line(39, 'Recrutement et formation', lambda c: f"{c}13+{c}14")
line(40, 'Terrain et supports', lambda c: f"{c}17+{c}18+{c}19+{c}20")
line(41, 'Animations et logistique', lambda c: f"{c}22+{c}23")
line(42, 'Digital et pilotage', lambda c: f"{c}21+{c}24")
line(43, 'Imprévus ', lambda c: f"{c}26")
for col, w in zip('ABCDEF', (46, 20, 20, 20, 20, 24)): SC.column_dimensions[col].width = w
SC.freeze_panes = 'B4'
# ---------------- Campagnes ----------------
CA = wb.create_sheet('Campagnes'); title(CA, 'Campagnes trimestrielles : lancement et renouvellement', 'Un trimestre = mois 1 terrain + mois 2 conversion + mois 3 fidélisation. Valeurs DÉMO.')
hdr(CA, 3, ['Ligne', 'Lancement · 4 pers.', 'Récurrent · 4 pers.', 'Lancement · 6 pers.', 'Récurrent · 6 pers.'])
src = {'B': 'B', 'C': 'B', 'D': 'C', 'E': 'C'}  # scenario column A (4p1m) or B (6p1m)
rec = {'B': False, 'C': True, 'D': False, 'E': True}
CL = {}
def cline(r, label, f, bold=False, fmt=FCFA):
    CA.cell(r, 1, label).font = Font(name=FT, bold=bold)
    for col in 'BCDE':
        c = CA.cell(r, ' BCDE'.index(col) + 1, '=' + f(col, f"Scénarios!{src[col]}", rec[col])); c.number_format = fmt; c.font = Font(name=FT, bold=bold)
    CL[label] = r
sec(CA, 4, 'Mois 1 : opération terrain', 5)
cline(5, 'Équipe et terrain (rémunération, supervision, déplacements, imprimés, goodies, animations, logistique)',
      lambda c, s, rc: f"{s}15+{s}16+{s}17+{s}11*{REF['imp_q']}*{REF['imp_pu']}+{s}20+{s}22+{s}23")
cline(6, 'Recrutement, T-shirts et badges', lambda c, s, rc: f"({s}13+{s}19)" + (f"*{REF['renouv']}" if rc else ''))
cline(7, 'Formation', lambda c, s, rc: (f"{REF['form_f']}*{REF['form_part']}" if rc else f"{REF['form_f']}") + f"+{s}9*{REF['form_pp']}" + (f"*{REF['renouv']}" if rc else ''))
cline(8, 'Conception, kakemonos, mise en place CRM', lambda c, s, rc: f"{REF['concep']}*{REF['concep_part']}" if rc else f"{REF['concep']}+{REF['kakemono']}+{REF['crm_setup']}")
cline(9, 'Abonnements digitaux et pilotage', lambda c, s, rc: f"{REF['abo']}+{REF['pilot']}")
sec(CA, 10, 'Mois 2 et 3 : conversion, consolidation, fidélisation', 5)
cline(11, 'Maintenance CRM et abonnements', lambda c, s, rc: f"2*({REF['crm_maint']}+{REF['abo']})")
cline(12, 'Animation de la communauté', lambda c, s, rc: f"2*{REF['commu']}")
cline(13, 'Événements', lambda c, s, rc: f"{REF['anim_n']}*{REF['anim']}")
cline(14, 'Pilotage allégé', lambda c, s, rc: f"2*{REF['pilot_l']}")
cline(15, 'Sous-total', lambda c, s, rc: f"SUM({c}5:{c}9)+SUM({c}11:{c}14)", bold=True)
cline(16, 'Imprévus', lambda c, s, rc: f"{c}15*{REF['impr']}")
cline(17, 'TOTAL TRIMESTRE', lambda c, s, rc: f"{c}15+{c}16", bold=True)
cline(18, 'Écart récurrent vs lancement', lambda c, s, rc: (f"{c}17/{chr(ord(c)-1)}17-1" if rc else '0'), fmt=PCT)
sec(CA, 20, 'Regroupement pour les graphiques', 5)
cline(21, 'Mois 1 : équipe et terrain', lambda c, s, rc: f"{c}5")
cline(22, 'Mois 1 : coûts de lancement et de renouvellement', lambda c, s, rc: f"{c}6+{c}7+{c}8")
cline(23, 'Mois 1 : digital et pilotage', lambda c, s, rc: f"{c}9")
cline(24, 'Mois 2 et 3 : relation et communauté', lambda c, s, rc: f"SUM({c}11:{c}14)")
cline(25, 'Imprévus', lambda c, s, rc: f"{c}16")
for col, w in zip('ABCDE', (70, 20, 20, 20, 20)): CA.column_dimensions[col].width = w
# ---------------- ROI ----------------
R = wb.create_sheet('ROI'); title(R, 'Rentabilité : trois scénarios de performance', 'Hypothèses DÉMO paramétrables. Le scénario budgétaire évalué se choisit en B4 (A, B, C ou D).')
R['A4'] = 'Scénario budgétaire évalué (A, B, C, D)'; R['B4'] = 'A'; R['B4'].font = INP; R['B4'].fill = YEL
R['A5'] = 'Coût de la campagne'; R['B5'] = '=INDEX(Scénarios!$B$27:$E$27,MATCH($B$4,{"A","B","C","D"},0))'; R['B5'].number_format = FCFA
R['A6'] = 'Agents B2C'; R['B6'] = '=INDEX(Scénarios!$B$7:$E$7,MATCH($B$4,{"A","B","C","D"},0))'
R['A7'] = 'Durée (mois)'; R['B7'] = '=INDEX(Scénarios!$B$5:$E$5,MATCH($B$4,{"A","B","C","D"},0))'
for a in ('A4', 'A5', 'A6', 'A7'): R[a].font = Font(name=FT, bold=True)
hdr(R, 9, ['Hypothèse ou indicateur', 'Pessimiste', 'Réaliste', 'Optimiste', 'Statut'])
hyp = [('Jours de terrain par mois', (22, 22, 22), NUM), ('Personnes rencontrées par agent B2C et par jour', (25, 35, 45), NUM),
       ('Taux de contacts qualifiés', (0.30, 0.40, 0.50), PCT), ('Taux de consentement (parmi les qualifiés)', (0.40, 0.55, 0.70), PCT),
       ('Taux de conversion en première visite (parmi les consentants)', (0.05, 0.10, 0.15), PCT), ('Panier moyen par visite', (20000, 25000, 30000), FCFA),
       ('Visites par client sur 12 mois', (1.2, 1.5, 2.0), DEC), ('Conventions B2B signées', (1, 2, 4), NUM), ('Salariés couverts par convention', (20, 30, 40), NUM),
       ('Chiffre d’affaires annuel par salarié couvert', (30000, 40000, 50000), FCFA), ('Taux de marge sur coûts variables', (0.50, 0.55, 0.60), PCT)]
RR = {}
r = 10
for lab, vals, fmt in hyp:
    R.cell(r, 1, lab).font = Font(name=FT)
    for j, v in enumerate(vals):
        c = R.cell(r, 2 + j, v); c.font = INP; c.fill = YEL; c.number_format = fmt
    R.cell(r, 5, 'DÉMO').font = Font(name=FT, bold=True, color='C00000'); RR[lab] = r; r += 1
sec(R, r, 'Résultats', 5); r += 1
def rline(lab, f, fmt=NUM, bold=False):
    global r
    R.cell(r, 1, lab).font = Font(name=FT, bold=bold)
    for j, col in enumerate('BCD'):
        c = R.cell(r, 2 + j, '=' + f(col)); c.number_format = fmt; c.font = Font(name=FT, bold=bold)
    RR[lab] = r; r += 1
h = lambda lab, col: f"{col}{RR[lab]}"
rline('Personnes rencontrées', lambda c: f"$B$6*$B$7*{h('Jours de terrain par mois', c)}*{h('Personnes rencontrées par agent B2C et par jour', c)}")
rline('Contacts qualifiés', lambda c: f"{h('Personnes rencontrées', c)}*{h('Taux de contacts qualifiés', c)}")
rline('Consentements obtenus', lambda c: f"{h('Contacts qualifiés', c)}*{h('Taux de consentement (parmi les qualifiés)', c)}")
rline('Nouveaux clients B2C', lambda c: f"{h('Consentements obtenus', c)}*{h('Taux de conversion en première visite (parmi les consentants)', c)}", bold=True)
rline('Salariés couverts (B2B)', lambda c: f"{h('Conventions B2B signées', c)}*{h('Salariés couverts par convention', c)}")
rline('CA incrémental B2C sur 12 mois', lambda c: f"{h('Nouveaux clients B2C', c)}*{h('Panier moyen par visite', c)}*{h('Visites par client sur 12 mois', c)}", FCFA)
rline('CA incrémental B2B sur 12 mois', lambda c: f"{h('Salariés couverts (B2B)', c)}*{h('Chiffre d’affaires annuel par salarié couvert', c)}", FCFA)
rline('CA incrémental total', lambda c: f"{h('CA incrémental B2C sur 12 mois', c)}+{h('CA incrémental B2B sur 12 mois', c)}", FCFA, True)
rline('Marge incrémentale', lambda c: f"{h('CA incrémental total', c)}*{h('Taux de marge sur coûts variables', c)}", FCFA, True)
rline('Coût de la campagne ', lambda c: "$B$5", FCFA)
rline('ROI sur 12 mois', lambda c: f"IF($B$5>0,({h('Marge incrémentale', c)}-$B$5)/$B$5,0)", PCT, True)
rline("Coût d'acquisition par nouveau client (B2C + salariés couverts)", lambda c: f"IF(({h('Nouveaux clients B2C', c)}+{h('Salariés couverts (B2B)', c)})>0,$B$5/({h('Nouveaux clients B2C', c)}+{h('Salariés couverts (B2B)', c)}),0)", FCFA)
rline('Délai de récupération (mois)', lambda c: f"IF({h('Marge incrémentale', c)}>0,$B$5/({h('Marge incrémentale', c)}/12),0)", DEC)
rline('Seuil : nouveaux clients B2C nécessaires sans B2B', lambda c: f"IF({h('Panier moyen par visite', c)}*{h('Visites par client sur 12 mois', c)}*{h('Taux de marge sur coûts variables', c)}>0,$B$5/({h('Panier moyen par visite', c)}*{h('Visites par client sur 12 mois', c)}*{h('Taux de marge sur coûts variables', c)}),0)", NUM, True)
for col, w in zip('ABCDE', (62, 18, 18, 18, 10)): R.column_dimensions[col].width = w
# ---------------- Sources ----------------
SO = wb.create_sheet('Sources'); title(SO, 'Sources et statut des données', 'Consultées le 30/11/2026')
hdr(SO, 3, ['Donnée', 'Source'])
src_rows = [('SMIG 75 000 FCFA (en vigueur au 1er janvier 2023)', 'Communiqué du Conseil des ministres du 21/12/2022 (gouv.ci) ; OIT, projet SAW Côte d’Ivoire'),
 ('Composition des équipes (4 et 6 personnes)', 'Cahier des charges de la mission (brief KCS)'),
 ('Toutes les autres valeurs', 'Valeurs de démonstration KCS, à remplacer par des données réelles')]
for i, (a, b) in enumerate(src_rows):
    SO.cell(4 + i, 1, a).font = Font(name=FT); SO.cell(4 + i, 2, b).font = Font(name=FT)
SO.column_dimensions['A'].width = 60; SO.column_dimensions['B'].width = 90
wb.save(OUT)
print('saved', OUT)
