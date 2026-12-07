import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from diag import *

OUT = sys.argv[1]
os.makedirs(OUT, exist_ok=True)
P = lambda n: os.path.join(OUT, n)


# 1. Ecosysteme du groupe ---------------------------------------------------------------
def ecosysteme():
    W, H = 10, 6.55
    fig, ax = canvas(W, H)
    box(ax, 2.9, 0.1, 4.2, 0.95, fill=NOIR)
    bar(ax, 2.9, 0.18, 0.79)
    txt(ax, 5.0, 0.22, 'GBÔ AFRICA GROUP', 15, 'xb', BLANC, ha='center')
    txt(ax, 5.0, 0.62, 'Marque mère · acteur intégré du sport et du bien-être', 8.4, 'm', VERT, ha='center')
    xs = [0.1 + i * 2.5 for i in range(4)]
    line(ax, [(5.0, 1.05), (5.0, 1.38)])
    line(ax, [(xs[0] + 1.1, 1.38), (xs[3] + 1.1, 1.38)])
    poles = [('GBÔ FITNESS', 'Coaching à domicile et en salle, coaching en entreprise, mise à disposition de personnel auprès des salles'),
             ('GBÔ ACADEMY', 'Formation initiale, perfectionnement des coachs, accompagnement des salles, entreprises et organisations'),
             ('GBÔ EVENTS', 'Événements propres et prestations pour des tiers : sportif, bien-être, corporate, activations, communautaire'),
             ('GBÔ SECURITY', 'Sécurité événementielle : sites, accès, flux, protection des personnes, incidents, coordination')]
    for i, (t, s) in enumerate(poles):
        line(ax, [(xs[i] + 1.1, 1.38), (xs[i] + 1.1, 1.6)])
        card(ax, xs[i], 1.6, 2.2, 1.72, t, s, label='PÔLE PUBLIC', tsize=10.5, ssize=7.6)
    # services rattaches a Fitness
    line(ax, [(1.2, 3.32), (1.2, 3.5)], dashed=True, color=GM)
    box(ax, 0.1, 3.5, 2.2, 0.5, fill=TINT)
    txt(ax, 0.24, 3.58, 'Nutrition', 8.4, 'xb'); txt(ax, 0.24, 3.78, 'service complémentaire de Fitness', 7, 'r', GF)
    # Technology
    box(ax, 2.6, 3.5, 7.3, 0.98, fill=BLANC, edge=GM, dashed=True)
    txt(ax, 2.8, 3.6, 'GBÔ TECHNOLOGY', 10.5, 'xb')
    pill(ax, 4.85, 3.6, 'STATUT À ARBITRER')
    txt(ax, 2.8, 3.88, "Activité technologique transverse (Sport-Tech). Présentée comme pôle ou division dans ses sources, absente "
        "des quatre pôles publics du Brand Book. Porte le partenariat E-GYM (solution partenaire, contrat signé).", 7.5, 'r', GF, w=6.95)
    # fonctions transversales
    y = 4.72
    box(ax, 0.1, y, 9.8, 1.25, fill=NOIR)
    txt(ax, 0.3, y + 0.12, 'FONCTIONS TRANSVERSALES DU GROUPE', 8, 'xb', VERT)
    txt(ax, 0.3, y + 0.34, 'Mutualisées au niveau de GBÔ AFRICA GROUP, au service des pôles (organisation proposée)', 7.4, 'r', GC)
    fx = ['Administration', 'Finance et comptabilité', 'Ressources humaines', 'Juridique et conformité', 'Marketing et communication',
          'Commercial', "Systèmes d'information", 'Achats et logistique', 'Qualité et contrôle interne']
    cx, cy = 0.3, y + 0.62
    for f in fx:
        w = len(f) * 7.2 * 0.6 / 72 + 0.22
        if cx + w > 9.75:
            cx, cy = 0.3, cy + 0.3
        box(ax, cx, cy, w, 0.24, fill=DARK, edge=GF, r=0.1)
        txt(ax, cx + w / 2, cy + 0.12, f, 7.2, 'sb', BLANC, ha='center', va='center')
        cx += w + 0.08
    txt(ax, 0.1, 6.15, "Trait plein : rattachement documenté. Pointillé : statut ou rattachement à confirmer par la Direction. "
        "Sources : Brand Book (architecture transmise), dossiers de structuration Fitness, Academy, Events, Security, Technology.",
        6.8, 'r', GM, w=9.8)
    save(fig, P('fig01_ecosysteme.png'))


# 2. Organigramme general cible -----------------------------------------------------------
def organigramme_general():
    W, H = 10, 6.3
    fig, ax = canvas(W, H)
    box(ax, 3.4, 0.1, 3.2, 0.8, fill=NOIR); bar(ax, 3.4, 0.18, 0.64)
    txt(ax, 5.0, 0.2, 'DIRECTION GÉNÉRALE', 11.5, 'xb', BLANC, ha='center')
    txt(ax, 5.0, 0.52, 'Stratégie, arbitrages, validation', 7.6, 'r', GC, ha='center')
    # comite + commission
    box(ax, 7.0, 0.16, 2.9, 0.68, fill=BLANC, edge=GM, dashed=True)
    txt(ax, 7.15, 0.24, 'Comité de direction', 8.6, 'xb'); txt(ax, 7.15, 0.47, 'DG + responsables de pôles + fonctions clés (proposé)', 6.8, 'r', GF, w=2.6)
    line(ax, [(6.6, 0.5), (7.0, 0.5)], dashed=True, color=GM)
    box(ax, 0.1, 0.08, 2.9, 0.84, fill=BLANC, edge=GM, dashed=True)
    txt(ax, 0.25, 0.15, 'Commission Communication et', 8.2, 'xb'); txt(ax, 0.25, 0.33, 'Relations extérieures', 8.2, 'xb')
    txt(ax, 0.25, 0.55, 'Citée par Events et Security ;\ncomposition à confirmer', 6.6, 'r', GF)
    line(ax, [(3.0, 0.5), (3.4, 0.5)], dashed=True, color=GM)
    # fonctions transversales
    line(ax, [(5.0, 0.9), (5.0, 1.2)]); line(ax, [(5.0, 2.82), (5.0, 3.05)])
    y = 1.2
    box(ax, 0.1, y, 9.8, 1.62, fill=CARD)
    txt(ax, 0.25, y + 0.1, 'FONCTIONS TRANSVERSALES', 8, 'xb', GF)
    fx = [('Administration et finance', 'Budget, trésorerie, comptabilité'),
          ('Ressources humaines', 'Recrutement, contrats, viviers, paie'),
          ('Juridique et conformité', 'Contrats, agréments, données'),
          ('Marketing et communication', 'Marque, contenus, acquisition'),
          ('Développement commercial', 'Prospection B2B, grands comptes'),
          ("Systèmes d'information", 'Outils, CRM, données'),
          ('Achats et logistique', 'Fournisseurs, matériel'),
          ('Qualité et contrôle interne', 'Standards, audits, réclamations')]
    for i, (t, s) in enumerate(fx):
        r, c = divmod(i, 4)
        x = 0.25 + c * 2.42; yy = y + 0.36 + r * 0.62
        box(ax, x, yy, 2.3, 0.56, fill=BLANC)
        bar(ax, x, yy + 0.06, 0.44, w=0.05)
        txt(ax, x + 0.13, yy + 0.06, t, 7.6, 'xb', w=2.1)
        txt(ax, x + 0.13, yy + 0.27, s, 6.5, 'r', GF, w=2.1)
    # poles
    yb = 3.05
    
    n = 5; gap = 0.18; cw = (9.8 - gap * 4) / 5
    xs = [0.1 + i * (cw + gap) for i in range(n)]
    line(ax, [(xs[0] + cw / 2, yb), (xs[-1] + cw / 2, yb)])
    poles = [('GBÔ FITNESS', 'Responsable de pôle', ['Coordination et planification', 'Coachs sportifs', 'Relation clients et qualité', 'Développement et partenariats'], 'light'),
             ('GBÔ ACADEMY', 'Coordination générale', ['Direction pédagogique', 'Développement commercial', 'Administration et apprenants', 'Communication et partenariats'], 'light'),
             ('GBÔ EVENTS', 'Responsable de pôle', ['Coordination et production', 'Communication et relations partenaires'], 'light'),
             ('GBÔ SECURITY', 'Responsable de pôle', ['Équipe opérationnelle (mobilisée à la mission)', 'Appui communication et relations extérieures'], 'light'),
             ('GBÔ TECHNOLOGY', 'Pilotage et coordination', ['Conception et développement', 'Intégration des technologies', 'Partenariats', 'Clients, support'], 'dashed')]
    for i, (t, s, subs, th) in enumerate(poles):
        x = xs[i]
        line(ax, [(x + cw / 2, yb), (x + cw / 2, yb + 0.22)], dashed=th == 'dashed', color=GF if th != 'dashed' else GM)
        box(ax, x, yb + 0.22, cw, 0.72, fill=NOIR if th != 'dashed' else BLANC, edge=GM if th == 'dashed' else None, dashed=th == 'dashed')
        if th != 'dashed':
            bar(ax, x, yb + 0.3, 0.56)
        txt(ax, x + 0.15, yb + 0.31, t, 8.6, 'xb', BLANC if th != 'dashed' else NOIR, w=cw - 0.2)
        txt(ax, x + 0.15, yb + 0.6, s, 7, 'r', GC if th != 'dashed' else GF, w=cw - 0.2)
        yy = yb + 1.04
        for sb in subs:
            hh = 0.36 if len(sb) < 30 else 0.5
            box(ax, x, yy, cw, hh, fill=CARD if th != 'dashed' else BLANC, edge=None if th != 'dashed' else LINE)
            txt(ax, x + 0.12, yy + hh / 2, sb, 7, 'm', GF, va='center', w=cw - 0.2)
            yy += hh + 0.07
    pill(ax, xs[4] + 0.12, yb + 0.02, 'À ARBITRER')
    txt(ax, 0.1, 5.85, "Organigramme fonctionnel cible, décrit par fonctions et non par postes. Les sous-fonctions des pôles reprennent "
        "les organigrammes de leurs dossiers de structuration. Au démarrage, une même personne peut cumuler plusieurs fonctions.",
        6.8, 'r', GM, w=9.8)
    save(fig, P('fig02_organigramme_general.png'))


# 3. Trajectoire organisationnelle ---------------------------------------------------------
def trajectoire():
    W, H = 10, 4.75
    fig, ax = canvas(W, H)
    cols = [('01', 'ORGANISATION DE DÉMARRAGE', 'Noyau resserré, cumul assumé des fonctions',
             ['Direction générale : stratégie, finance, validation', 'Fitness opérationnel : responsable + vivier de coachs',
              'Autres pôles : un responsable désigné par pôle, cumul possible', 'Comptabilité, juridique : appui externe si nécessaire',
              'Rituels : hebdomadaire et mensuel']),
            ('02', 'ORGANISATION INTERMÉDIAIRE', 'Spécialisation des fonctions à mesure de l\'activité',
             ['Fonctions administration-finance et commerciale identifiées', 'Coordination marketing et communication groupe',
              'Responsables de pôles dédiés selon le volume', 'Viviers de coachs, formateurs, agents structurés',
              'Comité de direction trimestriel']),
            ('03', 'ORGANISATION CIBLE', 'Groupe structuré, fonctions transversales mutualisées',
             ['Fonctions transversales complètes au service des pôles', 'Pôles pilotés par objectifs et budgets propres',
              'Contrôle interne et qualité formalisés', 'Reporting consolidé et revue stratégique annuelle',
              'Préparation de l\'expansion régionale'])]
    hs = [3.95, 4.2, 4.45]
    for i, (n, t, s, items) in enumerate(cols):
        x = 0.1 + i * 3.3; h = hs[i]; y = H - 0.15 - h
        dark = i == 2
        box(ax, x, y, 3.1, h, fill=NOIR if dark else CARD)
        bar(ax, x, y + 0.1, h - 0.2)
        txt(ax, x + 0.22, y + 0.12, n, 20, 'xb', VERT if dark else NOIR)
        txt(ax, x + 0.22, y + 0.55, t, 8.8, 'xb', BLANC if dark else NOIR, w=2.8)
        txt(ax, x + 0.22, y + 0.82, s, 7.4, 'm', GC if dark else GF, w=2.75)
        yy = y + 1.25
        for it in items:
            ax.add_patch(Circle((x + 0.29, yy + 0.07), 0.04, color=VERT, zorder=4))
            t2 = txt(ax, x + 0.4, yy, it, 7.3, 'r', BLANC if dark else GF, w=2.55)
            yy += 0.2 * (wrap(it, 2.55, 7.3).count('\n') + 1) + 0.08
        if i < 2:
            tri(ax, x + 3.2, y + h / 2 + 0.2, 'r')
    save(fig, P('fig03_trajectoire_organisation.png'))


# 4. Gouvernance ----------------------------------------------------------------------
def gouvernance():
    W, H = 10, 5.0
    fig, ax = canvas(W, H)
    levels = [('REVUE STRATÉGIQUE ANNUELLE', 'Direction générale, responsables de pôles, fonctions clés', 'Orientations, budget annuel, feuille de route', 4.2),
              ('REVUE TRIMESTRIELLE DE PERFORMANCE', 'Comité de direction', 'Écarts aux objectifs, risques, arbitrages de ressources', 5.4),
              ('RÉUNION MENSUELLE DE PILOTAGE', 'Direction générale et responsables de pôles', 'Tableau de bord consolidé, trésorerie, plan d\'actions', 6.6),
              ('RÉUNIONS OPÉRATIONNELLES HEBDOMADAIRES', 'Responsable de pôle et équipe', 'Planning, pipeline commercial, incidents, qualité', 7.8)]
    for i, (t, p, o, w) in enumerate(levels):
        y = 0.25 + i * 1.02; x = (W - w) / 2
        dark = i == 0
        box(ax, x, y, w, 0.86, fill=NOIR if dark else (CARD if i % 2 else GC))
        bar(ax, x, y + 0.1, 0.66)
        txt(ax, W / 2, y + 0.12, t, 9.6, 'xb', BLANC if dark else NOIR, ha='center')
        txt(ax, W / 2, y + 0.38, p, 7.4, 'sb', VERT if dark else GF, ha='center')
        txt(ax, W / 2, y + 0.58, o, 7.4, 'r', GC if dark else GF, ha='center')
    # fleches laterales
    ax.annotate('', xy=(0.18, 0.3), xytext=(0.18, 4.25), arrowprops=dict(arrowstyle='-|>', color=GF, lw=1.6, mutation_scale=14))
    txt(ax, 0.62, 2.3, 'REMONTÉE\nreporting, indicateurs,\nalertes, demandes\nd\'arbitrage', 7, 'b', GF, ha='center', va='center', rotation=90)
    ax.annotate('', xy=(9.82, 4.25), xytext=(9.82, 0.3), arrowprops=dict(arrowstyle='-|>', color=VERT, lw=2.2, mutation_scale=14))
    txt(ax, 9.38, 2.3, 'DESCENTE\ndécisions, objectifs,\nbudgets, validations', 7, 'b', GF, ha='center', va='center', rotation=270)
    txt(ax, W / 2, 4.47, "Dispositif proposé, à valider par la Direction. Chaque instance produit un compte rendu et alimente le registre des décisions.",
        7, 'r', GM, ha='center')
    save(fig, P('fig04_gouvernance.png'))


# 5-9. Organigrammes de poles ----------------------------------------------------------
def orgs():
    orgchart(('RESPONSABLE GBÔ FITNESS', 'Pilotage, coordination et qualité du pôle ; lien avec la Direction du groupe'),
             [('Coordination et planification', 'Agenda, affectations, logistique des séances'),
              ('Coachs sportifs', 'Réalisation, encadrement, suivi de progression'),
              ('Relation clients et qualité', 'Accueil, réclamations, satisfaction, fidélisation'),
              ('Développement et partenariats', 'Prospection, comptes entreprises et salles')],
             P('fig05_org_fitness.png'),
             sub2=[('Nutrition', 'Service complémentaire, appui ponctuel au coaching'), None, None, None],
             note="Source : dossier de structuration GBÔ Fitness, §2.2. Au démarrage, une même personne peut cumuler plusieurs fonctions ; "
                  "les postes se spécialisent avec la montée en charge du pôle.")
    orgchart(('COORDINATION GÉNÉRALE · GBÔ ACADEMY', 'Pilotage, budget, partenariats, reporting ; rattachée à la Direction du groupe'),
             [('Direction pédagogique', 'Programmes, qualité, formateurs'),
              ('Développement commercial', 'Clients, organisations, offres'),
              ('Administration et apprenants', 'Inscriptions, logistique, dossiers'),
              ('Communication et partenariats', 'Marque, relations institutionnelles')],
             P('fig06_org_academy.png'),
             band=('FONCTIONS MUTUALISÉES AVEC GBÔ AFRICA GROUP', 'Finance et comptabilité · Juridique · Systèmes d\'information · Ressources humaines · Suivi qualité groupe'),
             note="Source : dossier de structuration GBÔ Academy, partie IV. Les fonctions décrivent des responsabilités, pas un effectif cible.")
    orgchart(('RESPONSABLE DU PÔLE GBÔ EVENTS', 'Pilotage stratégique, coordination générale, développement des partenariats'),
             [('Coordination et production', 'Préparation, logistique et réalisation des événements'),
              ('Communication et relations partenaires', 'Visibilité, prospection, sponsoring, suivi des partenaires')],
             P('fig07_org_events.png'), child_h=0.95,
             sub2=[None, ('Commission Communication et Relations extérieures', 'Groupe · coordination')],
             note="Source : dossier GBÔ Event, partie VI. Trait plein : lien hiérarchique. Pointillé : coordination avec la commission du groupe.")
    orgchart(('RESPONSABLE DU PÔLE GBÔ SECURITY', 'Pilotage, planification, coordination des missions, supervision, relation avec Events'),
             [('Équipe opérationnelle', 'Agents mobilisés selon les besoins de chaque mission'),
              ('Appui communication et relations extérieures', 'Partenariats, sponsoring, visibilité, en lien avec la commission du groupe')],
             P('fig08_org_security.png'), child_h=0.95,
             note="Source : dossier GBÔ Security, partie IV. Organisation volontairement simple et évolutive : aucun effectif permanent ni poste non validé n'est présumé.")
    orgchart(('PILOTAGE ET COORDINATION · GBÔ TECHNOLOGY', 'Stratégie, priorités, budget, partenariats, reporting'),
             [('Conception et développement', 'Coeur de métier'),
              ('Intégration des technologies', 'Progressive'),
              ('Gestion des partenariats', 'Indispensable (E-GYM)'),
              ('Suivi clients et utilisateurs', 'Progressive'),
              ('Assistance et support technique', 'Dès les premiers déploiements')],
             P('fig09_org_technology.png'), child_h=0.95, top_w=5.0,
             band=('APPUI MUTUALISÉ AVEC LE GROUPE', 'Fonctions support assurées par GBÔ AFRICA GROUP au démarrage ; renforcement par paliers selon les projets engagés'),
             note="Source : dossier GBÔ Technology, partie V. Organisation cible décrite par fonctions, sans postes déjà pourvus. Statut de l'entité à arbitrer.")


# 10. Fonctions transversales ------------------------------------------------------------
def transversales():
    W, H = 10, 5.6
    fig, ax = canvas(W, H)
    box(ax, 3.25, 2.05, 3.5, 1.5, fill=NOIR)
    txt(ax, 5.0, 2.22, 'PÔLES OPÉRATIONNELS', 9.6, 'xb', VERT, ha='center')
    txt(ax, 5.0, 2.55, 'Fitness · Academy · Events\nSecurity · Technology', 8.4, 'sb', BLANC, ha='center', ls=1.45)
    txt(ax, 5.0, 3.12, 'Produire, vendre, servir le client', 7.2, 'r', GC, ha='center')
    fx = [('Administration générale', 'Courrier, archives, moyens généraux'),
          ('Finance et comptabilité', 'Budgets, trésorerie, facturation, marges'),
          ('Ressources humaines', 'Recrutement, contrats, viviers, évaluation'),
          ('Juridique et conformité', 'Contrats, agréments, données personnelles'),
          ('Marketing et communication', 'Marque, contenus, campagnes, leads'),
          ('Commercial', 'Prospection B2B, propositions, CRM'),
          ("Systèmes d'information", 'Outils, formulaires, automatisations'),
          ('Achats et logistique', 'Fournisseurs, matériel, tenues'),
          ('Qualité et contrôle interne', 'Standards, audits, réclamations')]
    pos = [(0.1, 0.15), (3.45, 0.15), (6.8, 0.15), (0.1, 1.4), (6.8, 1.4), (0.1, 2.65), (6.8, 2.65), (0.1, 3.9), (6.8, 3.9)]
    for (t, s), (x, y) in zip(fx, pos):
        box(ax, x, y, 3.1, 0.95, fill=CARD)
        bar(ax, x, y + 0.1, 0.75)
        txt(ax, x + 0.2, y + 0.14, t, 8.8, 'xb', w=2.8)
        txt(ax, x + 0.2, y + 0.45, s, 7.4, 'r', GF, w=2.8)
        cx, cy = x + 1.55, y + 0.475
        tx = min(max(cx, 3.25), 6.75); ty = min(max(cy, 2.05), 3.55)
        if x < 3:
            line(ax, [(x + 3.1, cy), (3.25, ty if 2.05 <= cy <= 3.55 else (2.2 if cy < 2.05 else 3.4))], color=GM, dashed=True)
        elif x > 6:
            line(ax, [(x, cy), (6.75, ty if 2.05 <= cy <= 3.55 else (2.2 if cy < 2.05 else 3.4))], color=GM, dashed=True)
        else:
            line(ax, [(cx, y + 0.95), (cx, 2.05)], color=GM, dashed=True)
    txt(ax, 3.4, 4.1, 'Principe : une fonction transversale n\'est créée que lorsque le volume le justifie. Au démarrage, elle est assurée '
        'par la Direction générale, mutualisée ou externalisée.', 7.4, 'm', GF, w=3.2)
    txt(ax, 0.1, 5.28, "Proposition d'organisation à valider. Le dossier Academy recommande déjà la mutualisation des fonctions finance, juridique, SI, RH et qualité.",
        6.8, 'r', GM, w=9.8)
    save(fig, P('fig10_fonctions_transversales.png'))


# 11. Interactions entre poles ---------------------------------------------------------
def interactions():
    import math
    W, H = 10, 6.1
    fig, ax = canvas(W, H)
    cx, cy, R = 5.0, 2.95, 2.35
    names = ['GBÔ FITNESS', 'GBÔ ACADEMY', 'GBÔ SECURITY', 'GBÔ EVENTS', 'GBÔ TECHNOLOGY']
    ang = [-90, -18, 54, 126, 198]
    pos = {n: (cx + R * 1.55 * math.cos(math.radians(a)), cy + R * math.sin(math.radians(a))) for n, a in zip(names, ang)}
    edges = [('GBÔ FITNESS', 'GBÔ ACADEMY', 'S1'), ('GBÔ FITNESS', 'GBÔ EVENTS', 'S2'), ('GBÔ EVENTS', 'GBÔ SECURITY', 'S3'),
             ('GBÔ ACADEMY', 'GBÔ SECURITY', 'S4'), ('GBÔ TECHNOLOGY', 'GBÔ FITNESS', 'S5'), ('GBÔ ACADEMY', 'GBÔ EVENTS', 'S7'),
             ('GBÔ TECHNOLOGY', 'GBÔ EVENTS', 'S8'), ('GBÔ SECURITY', 'GBÔ FITNESS', 'S9'), ('GBÔ TECHNOLOGY', 'GBÔ ACADEMY', 'S10'),
             ('GBÔ TECHNOLOGY', 'GBÔ SECURITY', 'S11')]
    for a, b, lab in edges:
        (x1, y1), (x2, y2) = pos[a], pos[b]
        main = lab in ('S1', 'S2', 'S3', 'S4', 'S5')
        line(ax, [(x1, y1), (x2, y2)], color=NOIR if main else GM, lw=1.6 if main else 1.0, dashed=not main)
        mx, my = (x1 + x2) / 2, (y1 + y2) / 2
        if lab in ('S7', 'S9', 'S2'):
            mx, my = x1 + (x2 - x1) * 0.3, y1 + (y2 - y1) * 0.3
        if lab in ('S10', 'S11'):
            mx, my = x1 + (x2 - x1) * 0.7, y1 + (y2 - y1) * 0.7
        ax.add_patch(Circle((mx, my), 0.2, color=VERT if main else BLANC, ec=NOIR if main else GM, lw=1, zorder=6))
        txt(ax, mx, my, lab, 7, 'xb', NOIR, ha='center', va='center', zorder=7)
    for n, (x, y) in pos.items():
        dash = n == 'GBÔ TECHNOLOGY'
        box(ax, x - 1.0, y - 0.32, 2.0, 0.64, fill=BLANC if dash else NOIR, edge=GM if dash else None, dashed=dash, z=8)
        txt(ax, x, y, n, 9, 'xb', NOIR if dash else BLANC, ha='center', va='center', zorder=9)
    box(ax, cx - 1.05, cy - 0.33, 2.1, 0.66, fill=TINT, z=8)
    txt(ax, cx, cy - 0.12, 'Marketing et commercial', 7.8, 'xb', NOIR, ha='center', va='center', zorder=9)
    txt(ax, cx, cy + 0.13, 'S6 · fonction groupe', 7, 'r', GF, ha='center', va='center', zorder=9)
    txt(ax, 0.1, 5.75, "S1 à S5 (pastilles vertes) : synergies prioritaires décrites au chapitre 15. Pointillés : synergies possibles citées dans "
        "les dossiers de pôles, à activer au cas par cas. S6 relie l'ensemble des pôles.", 6.8, 'r', GM, w=9.8)
    save(fig, P('fig11_interactions_poles.png'))


# 12+. Processus ----------------------------------------------------------------------
def processus():
    process([('Prospect', 'Demande reçue, prise de contact'), ('Échange et qualification', 'Besoin, objectif, niveau'),
             ('Choix de la formule', 'Domicile, salle, pack'), ('Paiement', 'Selon conditions du pack'),
             ('Affectation du coach', 'Profil et disponibilités'), ('Première séance', 'Bilan et démarrage'),
             ('Suivi de progression', 'Rapports, ajustements'), ('Renouvellement', 'Fidélisation')], 4, P('fig12_process_fitness_b2c.png'), ch=1.0, last_dark=True)
    process(['Séance planifiée', 'Confirmation et rappel', 'Préparation du coach', 'Déplacement', 'Réalisation de la séance',
             'Rapport de séance', 'Validation et mise à jour du forfait', 'Suivi et satisfaction'], 4, P('fig13_process_seance.png'), ch=0.98)
    process(['Prise de contact', 'Qualification', 'Identification du besoin', 'Proposition et validation', 'Contractualisation',
             'Paiement', 'Préparation et affectation', 'Séances collectives', 'Suivi et bilan', 'Renouvellement'], 5,
            P('fig14_process_fitness_b2b.png'), ch=0.98, last_dark=True)
    process(['Besoin de la salle', 'Qualification et profil', 'Recherche et sélection', 'Vérification', 'Présentation et validation',
             'Proposition et contrat', 'Mise à disposition', 'Suivi et évaluation', 'Renouvellement ou remplacement'], 5,
            P('fig15_process_mad.png'), ch=0.98, last_dark=True)
    process([('Analyse du besoin', 'Identifier, qualifier'), ('Conception', 'Objectifs, contenus'), ('Objectifs et compétences', 'Résultats, critères'),
             ('Sélection des formateurs', 'Expertise, pédagogie'), ('Admission et prérequis', "Conditions d'accès"), ('Inscriptions', 'Ouverture, dossiers'),
             ('Logistique et préparation', 'Lieux, supports'), ('Déroulement', 'Animation, suivi'), ('Évaluation des acquis', 'Mesure des compétences'),
             ('Satisfaction', 'Retours participants'), ('Documents de fin', 'Selon le cadre autorisé'), ('Suivi et amélioration', 'Capitalisation')], 4,
            P('fig16_process_academy.png'), ch=1.0, last_dark=True)
    process([('Identification', 'Partenaires potentiels'), ('Prospection', 'Commerciale, institutionnelle'), ('Dossier de partenariat', 'Proposition claire'),
             ('Offre de sponsoring', 'Niveaux, contreparties'), ('Formes de contribution', 'Financière, nature, visibilité'), ('Négociation et accord', 'Engagements formalisés'),
             ('Suivi des contreparties', 'Respect des engagements'), ('Valorisation des retombées', 'Mesure et restitution')], 4,
            P('fig17_process_partenariat_events.png'), ch=1.08, last_dark=True)
    process([('Prospection', 'Cibles, listes, premiers contacts'), ('Traitement des demandes', 'Canal unique, accusé de réception'),
             ('Qualification', 'Besoin, budget, décideur, pôle'), ('Proposition commerciale', 'Offre, prix, conditions'),
             ('Contractualisation', 'Contrat, bon de commande'), ('Réalisation', 'Exécution par le pôle'),
             ('Contrôle qualité', 'Standards, rapports'), ('Facturation', 'Facture, encaissement'),
             ('Suivi client', 'Bilan, satisfaction'), ('Réclamations', 'Traitement, réponse'),
             ('Reporting', 'Indicateurs, tableaux de bord'), ('Amélioration continue', 'Actions correctives')], 4,
            P('fig18_processus_groupe.png'), ch=1.08, last_dark=True)


# 19. Cartographie des processus -----------------------------------------------------
def cartographie():
    W, H = 10, 5.3
    fig, ax = canvas(W, H)
    # entree / sortie
    for x, t in ((0.1, 'BESOINS\nDES CLIENTS'), (8.95, 'CLIENTS\nSATISFAITS')):
        box(ax, x, 1.55, 0.95, 1.9, fill=NOIR)
        txt(ax, x + 0.475, 2.5, t, 7.4, 'xb', VERT, ha='center', va='center', ls=1.4)
    bands = [(0.15, 'PROCESSUS DE MANAGEMENT', ['Stratégie et gouvernance', 'Pilotage de la performance', 'Gestion des risques', 'Amélioration continue'], GC),
             (1.55, 'PROCESSUS DE RÉALISATION', ['Prospection et traitement des demandes', 'Qualification et proposition', 'Contractualisation',
                                                'Réalisation des prestations', 'Contrôle qualité', 'Facturation, suivi client, réclamations'], TINT),
             (3.55, 'PROCESSUS SUPPORT', ['Finance et comptabilité', 'Ressources humaines', 'Juridique et conformité', "Systèmes d'information",
                                         'Marketing et communication', 'Achats et logistique'], CARD)]
    for y, t, items, fill in bands:
        h = 1.9 if 'RÉAL' in t else 1.2
        box(ax, 1.2, y, 7.6, h, fill=fill)
        txt(ax, 1.38, y + 0.12, t, 8, 'xb', GF)
        n = len(items)
        if 'RÉAL' in t:
            cw = (7.6 - 0.36 - 0.12 * (n - 1)) / n
            for i, it in enumerate(items):
                x = 1.38 + i * (cw + 0.12)
                box(ax, x, y + 0.48, cw, 1.2, fill=BLANC)
                bar(ax, x, y + 0.56, 1.04, w=0.05)
                txt(ax, x + 0.13, y + 0.6, f'{i + 1:02d}', 12, 'xb')
                txt(ax, x + 0.13, y + 0.92, it, 7.2, 'b', w=cw - 0.18)
                if i < n - 1:
                    tri(ax, x + cw + 0.06, y + 1.08, 'r', s=0.045)
        else:
            cols = 3 if n > 4 else 4
            cw = (7.6 - 0.36 - 0.1 * (cols - 1)) / cols
            for i, it in enumerate(items):
                r, c = divmod(i, cols)
                x = 1.38 + c * (cw + 0.1); yy = y + 0.42 + r * 0.38
                box(ax, x, yy, cw, 0.32, fill=BLANC)
                txt(ax, x + 0.12, yy + 0.16, it, 7.2, 'sb', GF, va='center')
    tri(ax, 1.12, 2.5, 'r'); tri(ax, 8.88, 2.5, 'r')
    txt(ax, 0.1, 4.95, "Cartographie proposée. Les processus de réalisation sont communs aux pôles ; chaque pôle les décline selon ses procédures "
        "propres (voir chapitres 5 à 9 et 16).", 6.8, 'r', GM, w=9.8)
    save(fig, P('fig19_cartographie_processus.png'))


# 20. Parcours clients ----------------------------------------------------------------
def parcours():
    W, H = 10, 6.25
    fig, ax = canvas(W, H)
    phases = ['Découverte', 'Qualification', 'Offre et contrat', 'Réalisation', 'Suivi et fidélisation']
    rows = [('Particulier', 'Fitness', ['Flyers, QR codes par quartier, réseaux, bouche à oreille', 'Objectif, niveau, lieu, budget',
                                        'Pack 4 à 24 séances, paiement selon le pack', 'Séances à domicile ou en salle', 'Suivi de progression, renouvellement du pack']),
            ('Entreprise', 'Fitness, Academy, Events', ['Prospection directe, enveloppe commerciale, réseau', 'Décideur RH, QVT, DG, moyens généraux',
                                                        'Formule mensuelle, formation, événement corporate', 'Séances collectives, sessions, team building', 'Bilan périodique, vente croisée']),
            ('Salle de sport', 'Fitness, Academy, Technology', ['Visite, relation gérant, réseau', 'Besoin de personnel, de formation, d\'outils',
                                                                'Mise à disposition, formation d\'équipe, E-GYM', 'Profil placé, équipe formée, outil déployé', 'Suivi, évaluation, remplacement']),
            ('Organisateur, marque, institution', 'Events, Security', ['Prospection, réseau, partenaires', 'Nature, taille et risque de l\'événement',
                                                                      'Proposition de prestation ou de sponsoring', 'Production et dispositif de sécurité', 'Restitution des retombées, renouvellement']),
            ('Coach, apprenant, organisation', 'Academy', ['Réseaux sociaux, communauté, écosystème GBÔ', 'Profil, prérequis, financement (FDFP)',
                                                           'Inscription ou convention de formation', 'Session, évaluation des acquis', 'Modules complémentaires, communauté'])]
    lw = 1.75; cw = (W - 0.1 - lw - 0.1 - 0.06 * 4) / 5
    for j, ph in enumerate(phases):
        x = 0.1 + lw + 0.1 + j * (cw + 0.06)
        box(ax, x, 0.1, cw, 0.42, fill=NOIR)
        txt(ax, x + 0.12, 0.31, f'{j + 1:02d}', 9, 'xb', VERT, va='center')
        txt(ax, x + 0.45, 0.31, ph, 7.8, 'b', BLANC, va='center', w=cw - 0.5)
    rh = 0.98
    for i, (seg, poles, cells) in enumerate(rows):
        y = 0.62 + i * (rh + 0.06)
        box(ax, 0.1, y, lw, rh, fill=GC)
        bar(ax, 0.1, y + 0.1, rh - 0.2)
        txt(ax, 0.25, y + 0.12, seg, 8.4, 'xb', w=lw - 0.25)
        nl = wrap(seg, lw - 0.25, 8.4).count('\n') + 1
        txt(ax, 0.25, y + 0.14 + nl * 0.2, poles, 6.9, 'sb', GF, w=lw - 0.25)
        for j, c in enumerate(cells):
            x = 0.1 + lw + 0.1 + j * (cw + 0.06)
            box(ax, x, y, cw, rh, fill=CARD if i % 2 == 0 else BLANC, edge=None if i % 2 == 0 else LINE)
            txt(ax, x + 0.1, y + 0.1, c, 7, 'r', GF, w=cw - 0.18)
    txt(ax, 0.1, 5.88, "Synthèse établie à partir des processus et canaux décrits dans les dossiers de pôles. Les contenus d'offre et de prix "
        "restent ceux des sources ; les parcours Events, Security et Academy sont à formaliser en procédures.", 6.8, 'r', GM, w=9.8)
    save(fig, P('fig20_parcours_clients.png'))


# 21. Modele economique -------------------------------------------------------------
def modele():
    W, H = 10, 5.2
    fig, ax = canvas(W, H)
    cols = [('GBÔ FITNESS', [('Coaching particuliers à domicile', 'O'), ('Coaching particuliers en salle', 'O'), ('Coaching en entreprise', 'O'),
                            ('Mise à disposition de personnel', 'C'), ('Nutrition (complémentaire)', 'C')]),
            ('GBÔ ACADEMY', [('Inscriptions individuelles', 'L'), ('Formations pour organisations (FDFP possible)', 'L'), ('Prestations sur mesure', 'L'),
                            ('Programmes co-construits', 'P')]),
            ('GBÔ EVENTS', [('Prestations événementielles', 'L'), ('Inscriptions et participations', 'L'), ('Sponsoring et partenariats', 'L'),
                           ('Activations de marques', 'L'), ('Services pour des tiers', 'L')]),
            ('GBÔ SECURITY', [('Prestations de sécurité événementielle', 'L'), ('Prestations complémentaires', 'C')]),
            ('GBÔ TECHNOLOGY', [('Vente de solutions', 'P'), ('Abonnements et licences', 'P'), ('Intégration et déploiement (E-GYM)', 'P'),
                               ('Équipements connectés', 'P'), ('Accompagnement et support', 'P'), ('Commissions partenaires', 'P')])]
    gap = 0.15; cw = (W - 0.2 - gap * 4) / 5
    for i, (t, items) in enumerate(cols):
        x = 0.1 + i * (cw + gap)
        box(ax, x, 0.1, cw, 0.5, fill=NOIR if i < 4 else BLANC, edge=GM if i == 4 else None, dashed=i == 4)
        txt(ax, x + cw / 2, 0.35, t, 8.4, 'xb', BLANC if i < 4 else NOIR, ha='center', va='center')
        y = 0.72
        for it, st in items:
            fill = {'O': NOIR, 'L': GC, 'C': BLANC, 'P': BLANC}[st]
            h = 0.56
            box(ax, x, y, cw, h, fill=fill, edge={'O': None, 'L': None, 'C': GF, 'P': GM}[st], dashed=st == 'P', lw=1)
            if st == 'O':
                bar(ax, x, y + 0.08, h - 0.16)
            txt(ax, x + 0.14, y + h / 2, it, 7.2, 'b' if st == 'O' else 'sb', BLANC if st == 'O' else NOIR, va='center', w=cw - 0.24)
            y += h + 0.08
    # legende
    ly = 4.45
    for k, (lab, st) in enumerate([('Grille tarifaire officielle', 'O'), ('Logique définie, montants à établir', 'L'),
                                    ('Modèle de facturation à confirmer', 'C'), ('Piste de monétisation à instruire', 'P')]):
        x = 0.1 + k * 2.45
        fill = {'O': NOIR, 'L': GC, 'C': BLANC, 'P': BLANC}[st]
        box(ax, x, ly, 0.36, 0.24, fill=fill, edge={'O': None, 'L': None, 'C': GF, 'P': GM}[st], dashed=st == 'P', r=0.04)
        txt(ax, x + 0.46, ly + 0.12, lab, 7.2, 'm', GF, va='center')
    txt(ax, 0.1, 4.88, "Aucun montant n'est représenté : seules les grilles Fitness sont officielles. Statuts établis d'après les dossiers de structuration des pôles.",
        6.8, 'r', GM, w=9.8)
    save(fig, P('fig21_modele_economique.png'))


# 22. Donnees reelles : grilles Fitness ------------------------------------------------
def grilles():
    import numpy as np
    fig = plt.figure(figsize=(10, 4.1), dpi=DPI)
    axs = [fig.add_axes([0.065, 0.2, 0.41, 0.62]), fig.add_axes([0.575, 0.2, 0.41, 0.62])]
    packs = ['Découverte\n4 séances', 'Régularité\n8 séances', 'Transformation\n12 séances', 'Excellence\n24 séances']
    dom = [180, 360, 540, 1080]; sal = [140, 280, 420, 840]
    x = np.arange(4); w = 0.36
    a = axs[0]
    b1 = a.bar(x - w / 2, dom, w, color=NOIR, label='À domicile'); b2 = a.bar(x + w / 2, sal, w, color=GM, label='En salle')
    for bars in (b1, b2):
        for r in bars:
            a.text(r.get_x() + r.get_width() / 2, r.get_height() + 18, f'{int(r.get_height()):,}'.replace(',', ' '), ha='center',
                   fontproperties=FP['b'], fontsize=7, color=NOIR)
    a.set_xticks(x, packs, fontproperties=FP['m'], fontsize=7.4)
    a.set_title('Packs particuliers, prix par personne (milliers de F CFA)', fontproperties=FP['xb'], fontsize=9.4, loc='left', pad=12)
    eff = ['1 à 10', '11 à 20', '21 à 30']
    ess = [120, 200, 280]; perf = [228, 380, 532]; exc = [324, 540, 756]
    x2 = np.arange(3); w2 = 0.26
    b = axs[1]
    bs = [b.bar(x2 - w2, ess, w2, color=GC, label='Essentiel (4/mois)'), b.bar(x2, perf, w2, color=GM, label='Performance (8/mois)'),
          b.bar(x2 + w2, exc, w2, color=NOIR, label='Excellence (12/mois)')]
    for bars in bs:
        for r in bars:
            b.text(r.get_x() + r.get_width() / 2, r.get_height() + 12, f'{int(r.get_height())}', ha='center', fontproperties=FP['b'],
                   fontsize=7, color=NOIR)
    b.set_xticks(x2, [e + ' participants' for e in eff], fontproperties=FP['m'], fontsize=7.4)
    b.set_title('Formules entreprises, forfait mensuel TTC (milliers de F CFA)', fontproperties=FP['xb'], fontsize=9.4, loc='left', pad=12)
    for a_ in axs:
        for s in ('top', 'right', 'left'):
            a_.spines[s].set_visible(False)
        a_.spines['bottom'].set_color(GM)
        a_.tick_params(axis='y', length=0, labelsize=7, labelcolor=GF)
        for lab in a_.get_yticklabels():
            lab.set_fontproperties(FP['r'])
        a_.grid(axis='y', color=LINE, lw=0.6); a_.set_axisbelow(True)
        a_.legend(prop=FP['m'], fontsize=7, frameon=False, loc='upper left')
        for lab in a_.get_legend().get_texts():
            lab.set_fontsize(7)
    axs[0].set_ylim(0, 1250); axs[1].set_ylim(0, 880)
    fig.text(0.065, 0.04, "Source : dossier de structuration GBÔ Fitness, §4.1 et §4.2 (grilles officielles). Au delà de 30 participants : sur devis. "
             "Remises incluses : 5 % (Performance), 10 % (Excellence).", fontproperties=FP['r'], fontsize=7, color=GM)
    save(fig, P('fig22_grilles_fitness.png'))


# 23. Matrice de pilotage --------------------------------------------------------------
def matrice_pilotage():
    W, H = 10, 5.75
    fig, ax = canvas(W, H)
    cols = ['Hebdomadaire', 'Mensuel', 'Trimestriel', 'Annuel']
    rows = [('Direction générale', ['Alertes, trésorerie à court terme', 'Tableau de bord consolidé, CA, marges, trésorerie', 'Écarts aux objectifs, risques majeurs', 'Stratégie, budget, feuille de route']),
            ('Responsables de pôles', ['Planning, activité, incidents', 'Activité, qualité, CA du pôle', 'Revue des objectifs du pôle', "Plan d'actions annuel du pôle"]),
            ('Commercial', ['Pipeline, relances, rendez-vous', 'Conversion, nouveaux clients', 'Portefeuille, vente croisée', 'Plan commercial']),
            ('Marketing', ['Publications, leads entrants', 'Coût et origine des prospects', 'Notoriété, campagnes', 'Plan de communication']),
            ('Finance', ['Encaissements, décaissements', 'Créances, marges, budget', 'Rentabilité par activité', 'Clôture, budget N+1']),
            ('Ressources humaines', ['Disponibilités, affectations', 'Effectifs actifs, absences', 'Évaluations, formation', 'Plan RH, rémunérations']),
            ('Qualité', ['Incidents, réclamations', 'Satisfaction, conformité', 'Audit des standards', 'Revue qualité'])]
    lw = 1.9; cw = (W - 0.2 - lw - 0.08 * 4) / 4
    for j, c in enumerate(cols):
        x = 0.1 + lw + 0.08 + j * (cw + 0.08)
        box(ax, x, 0.1, cw, 0.42, fill=NOIR)
        txt(ax, x + cw / 2, 0.31, c, 8.4, 'xb', VERT if j == 0 else BLANC, ha='center', va='center')
    rh = 0.62
    for i, (r, cells) in enumerate(rows):
        y = 0.6 + i * (rh + 0.06)
        box(ax, 0.1, y, lw, rh, fill=GC); bar(ax, 0.1, y + 0.08, rh - 0.16)
        txt(ax, 0.26, y + rh / 2, r, 8, 'xb', va='center', w=lw - 0.25)
        for j, c in enumerate(cells):
            x = 0.1 + lw + 0.08 + j * (cw + 0.08)
            box(ax, x, y, cw, rh, fill=CARD if i % 2 == 0 else BLANC, edge=None if i % 2 == 0 else LINE)
            txt(ax, x + 0.12, y + rh / 2, c, 7.2, 'r', GF, va='center', w=cw - 0.2)
    txt(ax, 0.1, 5.45, "Matrice proposée : qui regarde quoi, à quel rythme. Les indicateurs détaillés figurent au chapitre 17 ; les cibles chiffrées sont à valider par la Direction.",
        6.8, 'r', GM, w=9.8)
    save(fig, P('fig23_matrice_pilotage.png'))


# 24. Feuille de route --------------------------------------------------------------
def roadmap():
    W, H = 10, 4.9
    fig, ax = canvas(W, H)
    ph = [('PHASE 1', 'Consolidation des activités prioritaires', ['Arrêter les paramètres financiers Fitness', 'Lancer le programme pilote commercial', 'Installer gouvernance et reporting', 'Trancher l\'architecture (Technology, Events)']),
          ('PHASE 2', 'Structuration et montée en puissance', ['Lancer Academy (offre resserrée)', 'Premiers événements propres Events', 'Instruire les agréments (Security, Academy)', 'Structurer les viviers']),
          ('PHASE 3', 'Développement commercial et partenarial', ['Comptes entreprises multi-pôles', 'Sponsoring et partenariats', 'Offres Technology (E-GYM)', 'Références et preuves clients']),
          ('PHASE 4', 'Expansion géographique et régionale', ['Couverture au delà des zones pilotes', 'Intérieur du pays', 'Études UEMOA, Afrique de l\'Ouest', 'Partenariats internationaux'])]
    cw = 2.38
    for i, (n, t, items) in enumerate(ph):
        x = 0.1 + i * (cw + 0.1)
        dark = i == 0
        pts = [(x, 0.1), (x + cw - 0.18, 0.1), (x + cw + 0.02, 0.45), (x + cw - 0.18, 0.8), (x, 0.8)] if i < 3 else \
              [(x, 0.1), (x + cw, 0.1), (x + cw, 0.8), (x, 0.8)]
        ax.add_patch(Polygon(pts, closed=True, facecolor=NOIR if dark else GC, edgecolor='none'))
        txt(ax, x + 0.15, 0.2, n, 10, 'xb', VERT if dark else NOIR)
        txt(ax, x + 0.15, 0.48, 'Calendrier à arrêter', 6.8, 'm', GC if dark else GF)
        box(ax, x, 0.92, cw, 3.3, fill=CARD)
        bar(ax, x, 1.0, 3.14)
        txt(ax, x + 0.18, 1.02, t, 8.8, 'xb', w=cw - 0.3)
        yy = 1.65
        for it in items:
            ax.add_patch(Circle((x + 0.24, yy + 0.07), 0.04, color=NOIR, zorder=4))
            txt(ax, x + 0.36, yy, it, 7.3, 'r', GF, w=cw - 0.45)
            yy += 0.2 * (wrap(it, cw - 0.45, 7.3).count('\n') + 1) + 0.16
    txt(ax, 0.1, 4.38, "Les phases se chevauchent partiellement. Le passage d'une phase à la suivante est conditionné à des critères de réussite (chapitre 18), "
        "pas à une date. Priorité de lancement documentée : GBÔ Fitness.", 6.8, 'r', GM, w=9.8)
    save(fig, P('fig24_feuille_de_route.png'))


# 25. Matrice des risques -----------------------------------------------------------
def matrice_risques():
    W, H = 10, 5.1
    fig, ax = canvas(W, H)
    x0, y0, c = 1.2, 0.3, 0.92
    shade = lambda s: NOIR if s >= 12 else (GF if s >= 8 else (GM if s >= 4 else GC))
    for i in range(4):          # impact (colonnes)
        for j in range(4):      # probabilite (lignes, 4 en haut)
            p = 4 - j; im = i + 1; s = p * im
            box(ax, x0 + i * (c + 0.04), y0 + j * (c + 0.04), c, c, fill=shade(s), r=0.04)
            txt(ax, x0 + i * (c + 0.04) + c / 2, y0 + j * (c + 0.04) + c / 2, str(s), 11, 'xb',
                VERT if s >= 12 else (BLANC if s >= 4 else GF), ha='center', va='center')
    for k in range(4):
        txt(ax, x0 + k * (c + 0.04) + c / 2, y0 + 4 * (c + 0.04) + 0.05, str(k + 1), 8, 'b', GF, ha='center')
        txt(ax, x0 - 0.12, y0 + k * (c + 0.04) + c / 2, str(4 - k), 8, 'b', GF, ha='right', va='center')
    txt(ax, x0 + 2 * (c + 0.04), y0 + 4 * (c + 0.04) + 0.3, 'IMPACT', 8, 'xb', NOIR, ha='center')
    txt(ax, 0.4, y0 + 2 * (c + 0.04), 'PROBABILITÉ', 8, 'xb', NOIR, ha='center', va='center', rotation=90)
    lx = 5.4
    txt(ax, lx, 0.3, 'Grille de cotation proposée', 10, 'xb')
    items = [('Probabilité', '1 rare · 2 possible · 3 probable · 4 quasi certain'),
             ('Impact', '1 mineur · 2 significatif · 3 majeur · 4 critique (sécurité des personnes, survie financière, réputation)'),
             ('Criticité', 'probabilité x impact, de 1 à 16')]
    yy = 0.7
    for t, s in items:
        txt(ax, lx, yy, t, 8.2, 'b'); txt(ax, lx, yy + 0.22, s, 7.4, 'r', GF, w=4.4)
        yy += 0.22 + 0.2 * (wrap(s, 4.4, 7.4).count('\n') + 1) + 0.18
    for lab, s in [('12 à 16 · critique : traitement immédiat, suivi DG', 12), ('8 à 9 · élevé : plan de réponse, suivi mensuel', 8),
                   ('4 à 6 · modéré : mesures préventives, suivi trimestriel', 4), ('1 à 3 · faible : surveillance', 1)]:
        box(ax, lx, yy, 0.3, 0.22, fill=shade(s), r=0.03)
        txt(ax, lx + 0.42, yy + 0.11, lab, 7.4, 'm', GF, va='center')
        yy += 0.34
    txt(ax, 0.1, 4.78, "Les risques du chapitre 19 ne sont pas positionnés : leur criticité est à évaluer par la Direction lors de la première revue des risques.",
        6.8, 'r', GM, w=9.8)
    save(fig, P('fig25_matrice_risques.png'))


# 26. Calendrier de pilotage ----------------------------------------------------------
def calendrier():
    W, H = 10, 3.3
    fig, ax = canvas(W, H)
    lw = 2.4; cw = (W - 0.2 - lw) / 12
    for m in range(12):
        x = 0.1 + lw + m * cw
        box(ax, x + 0.02, 0.1, cw - 0.04, 0.36, fill=NOIR, r=0.04)
        txt(ax, x + cw / 2, 0.28, f'M{m + 1}', 7.6, 'xb', BLANC, ha='center', va='center')
    rows = [('Réunions opérationnelles', 'chaque semaine, par pôle', 'all'), ('Comité de pilotage mensuel', 'clôture du mois', 'month'),
            ('Revue trimestrielle', 'fin de trimestre', [2, 5, 8, 11]), ('Revue stratégique annuelle', 'avant le nouvel exercice', [11]),
            ('Budget et feuille de route', 'préparation N+1', [9, 10])]
    for i, (t, s, when) in enumerate(rows):
        y = 0.56 + i * 0.5
        box(ax, 0.1, y, lw - 0.06, 0.44, fill=GC, r=0.04)
        txt(ax, 0.2, y + 0.07, t, 7.6, 'xb'); txt(ax, 0.2, y + 0.26, s, 6.6, 'r', GF)
        for m in range(12):
            x = 0.1 + lw + m * cw
            on = when == 'all' or when == 'month' or (isinstance(when, list) and m in when)
            if when == 'all':
                for k in range(4):
                    ax.add_patch(Rectangle((x + 0.05 + k * (cw - 0.1) / 4, y + 0.14), (cw - 0.1) / 4 - 0.03, 0.16, color=GM))
            elif on:
                box(ax, x + 0.08, y + 0.08, cw - 0.16, 0.28, fill=NOIR if when != 'month' else GF, r=0.05)
                if when != 'month':
                    bar(ax, x + 0.08, y + 0.12, 0.2, w=0.04)
    txt(ax, 0.1, 3.08, "Calendrier type proposé, exprimé en mois de l'exercice (M1 à M12) : les dates d'exercice et le mois de la revue annuelle sont à arrêter.",
        6.8, 'r', GM, w=9.8)
    save(fig, P('fig26_calendrier_pilotage.png'))


# 27. Architecture des statuts --------------------------------------------------------
def statuts():
    W, H = 10, 3.0
    fig, ax = canvas(W, H)
    cols = [('PÔLES PUBLICS', 'Brand Book', ['GBÔ FITNESS', 'GBÔ ACADEMY', 'GBÔ EVENTS', 'GBÔ SECURITY'], 'dark'),
            ('OFFRES ET SERVICES RATTACHÉS', 'Dossiers de pôles', ['Mise à disposition de personnel (Fitness)', 'Nutrition, service complémentaire (Fitness)', 'E-GYM, solution partenaire (Technology)'], 'light'),
            ('SEGMENTS ET MODALITÉS', 'Transversaux aux pôles', ['Corporate (entreprises) : segment multi-pôles', 'Coach : métier et ressource, pas un pôle', 'Particuliers, salles, organisations'], 'light'),
            ('À ARBITRER', 'Décision de la Direction', ['GBÔ Technology : pôle public, division ou fonction', 'Dénomination Events ou Event', 'Commission Communication et RE'], 'dashed')]
    cw = (W - 0.2 - 0.15 * 3) / 4
    for i, (t, s, items, th) in enumerate(cols):
        x = 0.1 + i * (cw + 0.15)
        box(ax, x, 0.1, cw, 2.75, fill={'dark': NOIR, 'light': CARD, 'dashed': BLANC}[th], edge=GM if th == 'dashed' else None, dashed=th == 'dashed')
        if th != 'dashed':
            bar(ax, x, 0.2, 2.55)
        txt(ax, x + 0.2, 0.22, t, 8.6, 'xb', BLANC if th == 'dark' else NOIR, w=cw - 0.3)
        txt(ax, x + 0.2, 0.62, s, 7, 'm', VERT if th == 'dark' else GF)
        yy = 0.95
        for it in items:
            box(ax, x + 0.2, yy, cw - 0.35, 0.4, fill=DARK if th == 'dark' else BLANC, edge=None if th == 'dark' else LINE)
            txt(ax, x + 0.3, yy + 0.2, it, 7.1, 'sb', BLANC if th == 'dark' else GF, va='center', w=cw - 0.5)
            yy += 0.46
    save(fig, P('fig27_statuts_architecture.png'))


if __name__ == '__main__':
    for f in (ecosysteme, organigramme_general, trajectoire, gouvernance, orgs, transversales, interactions, processus,
              cartographie, parcours, modele, grilles, matrice_pilotage, roadmap, matrice_risques, calendrier, statuts):
        f(); print('ok', f.__name__)
