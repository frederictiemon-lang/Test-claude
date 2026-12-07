from gbo_doc import *


def cover(d):
    doc = d.doc
    par = doc.paragraphs[0] if doc.paragraphs else doc.add_paragraph()
    d._anchor_bg(par.add_run(), d.A['bg_cover'])
    par.paragraph_format.space_before = Pt(0)
    par.add_run().add_picture(d.A['logotype_green'], height=Cm(2.6))
    par.paragraph_format.space_after = Pt(120)
    p = doc.add_paragraph(); p.paragraph_format.space_after = Pt(14)
    r = p.add_run('DOCUMENT DE RÉFÉRENCE'); d._fmt(r, BODY, 9, VERT, bold=True, char=60)
    for i, (t, c) in enumerate((('Document', BLANC), ('institutionnel et', BLANC), ('modèle global', BLANC), ("d'organisation", VERT))):
        p = doc.add_paragraph(); p.paragraph_format.space_after = Pt(0); p.paragraph_format.line_spacing = 1.0
        r = p.add_run(t); d._fmt(r, HEAD, 36, c)
    p = doc.add_paragraph(); p.paragraph_format.space_before = Pt(22); p.paragraph_format.space_after = Pt(0)
    d.rich(p, "Identité, architecture des pôles, gouvernance, organisation des fonctions, processus, pilotage de la performance "
              "et trajectoire de développement de GBÔ AFRICA GROUP.", size=12, color=GC)
    p = doc.add_paragraph(); p.paragraph_format.space_before = Pt(150); p.paragraph_format.space_after = Pt(4)
    r = p.add_run('« Nous construisons les solutions qui font avancer le sport en Afrique. »'); d._fmt(r, BODY, 10.5, VERT, bold=True)
    p = doc.add_paragraph(); p.paragraph_format.space_after = Pt(2)
    r = p.add_run('Version 1.0  ·  Décembre 2026  ·  Projet soumis à la validation de la Direction'); d._fmt(r, BODY, 8.5, GC)
    p = doc.add_paragraph(); p.paragraph_format.space_after = Pt(0)
    r = p.add_run('Usage interne  ·  Niveau de diffusion à confirmer par la Direction'); d._fmt(r, BODY, 8.5, GM)
    d.page_break()


def apropos(d):
    d.h(2, 'À propos de ce document', label='Avant-propos')
    d.chapeau("Ce document décrit ce qu'est GBÔ AFRICA GROUP, comment il est organisé et comment il doit être conduit. "
              "Il réunit en un seul référentiel ce que les dossiers de structuration des pôles décrivent séparément, "
              "et il propose le cadre de gestion commun qui manquait pour les faire fonctionner ensemble.")
    d.p("Il s'adresse à la Direction, aux responsables de pôles, aux collaborateurs, aux partenaires et, après validation, aux "
        "investisseurs. Il sert de base à la structuration, à la gestion quotidienne et à la prise de décision. Il ne remplace ni "
        "les statuts, ni les contrats, ni les documents comptables, et ne vaut pas validation des propositions qu'il contient.")
    d.h(3, 'Méthode')
    d.p("Le travail a commencé par un audit intégral des documents transmis : leur texte, leurs tableaux, leurs schémas et leurs "
        "annexes. Les informations ont ensuite été croisées pour faire apparaître ce qui est établi, ce qui est seulement proposé, "
        "ce qui manque et ce qui se contredit. Les contradictions ne sont pas corrigées en silence : elles sont signalées et "
        "renvoyées à l'arbitrage de la Direction (chapitre 20).")
    d.h(3, 'Sources et références')
    d.p("Chaque information issue d'un document source est suivie d'un renvoi entre crochets, par exemple [FIT §4.1]. Les codes "
        "utilisés sont les suivants.", keep=True)
    d.table(['Code', 'Document source', 'Nature et portée'], [
        ['CHA', "Charte et identité verbale de GBÔ AFRICA GROUP (référentiel du Brand Book v1.0), transmises dans les consignes de la Direction",
         "Palette, typographies, logo, promesse, signature, slogan, mission, vision, valeurs, architecture des quatre pôles publics. Le fichier PDF du Brand Book lui-même n'était pas présent dans le répertoire de travail."],
        ['FIT', 'Dossier de structuration GBÔ Fitness (23 pages)', 'Pôle le plus avancé : offres, grilles tarifaires officielles, processus, organigramme, pilotage, programme pilote.'],
        ['ACA', 'Dossier de structuration GBÔ Academy (proposition)', "Positionnement, offre de lancement, organisation, processus pédagogique, modèle économique, cadre ivoirien de la formation, sources externes numérotées."],
        ['EVE', 'Document de structuration GBÔ Event (15 pages)', 'Modèle mixte, cinq domaines, organisation, sources de revenus, partenariats et sponsoring.'],
        ['SEC', 'Dossier de structuration GBÔ Security (14 pages)', 'Six prestations, organisation, critères de tarification, cadre réglementaire de la sécurité privée avec sources officielles.'],
        ['TEC', 'Document de structuration GBÔ Technology (19 pages)', 'Trois axes, organisation cible, offre, statut du partenariat E-GYM (contrat signé), pistes de revenus.'],
        ['DIR', 'Consignes de la Direction pour le présent document', 'Précisions d\'architecture : GBÔ Coach, GBÔ Corporate, Nutrition, E-GYM, mise à disposition de personnel.'],
        ['EXT', 'Textes officiels consultés pour ce document (liste en annexe M)', "Code du travail, protection des données personnelles, droit comptable OHADA. Repères à faire confirmer par un juriste ou un expert-comptable avant application."],
    ], [1.4, 6.0, 9.6], caption='Documents sources exploités et codes de renvoi.')
    d.h(3, 'Repères de lecture')
    d.p("Le document distingue en permanence cinq statuts d'information. Les repères graphiques ci-dessous sont utilisés dans le texte et dans les tableaux.", keep=True)
    d.table(['Repère', 'Signification'], [
        ['Renvoi [CODE]', "Fait établi dans un document source. L'information est reprise fidèlement, sans modification."],
        ['PROPOSITION', "Analyse, organisation ou dispositif proposé par le présent document. Elle n'engage le groupe qu'après validation."],
        ['[[V]]', 'Élément proposé qui doit être arrêté par la Direction (organisation, seuil, objectif, choix).'],
        ['[[C]]', "Donnée absente des sources disponibles. Elle doit être documentée avant toute communication externe."],
        ['[[A]]', "Contradiction entre sources ou choix d'architecture à trancher. Voir le registre du chapitre 20."],
    ], [3.6, 13.4], caption='Statuts des informations et repères graphiques.')
    d.callout('Règle de non-fabrication', [
        "Aucun chiffre d'affaires, tarif, effectif, client, partenariat, résultat ou date n'a été inventé. Les seuls montants cités sont "
        "ceux des grilles officielles de GBÔ Fitness [FIT §4]. Les seuls partenariats présentés comme existants sont ceux que les "
        "sources déclarent formalisés (E-GYM, contrat signé [TEC §VI]).",
        "Lorsqu'une information manque, le document l'indique et propose une méthode ou un modèle à compléter, plutôt qu'un chiffre."], 'dark')
    d.h(3, 'Limites de cette version')
    d.bullets([
        "Plusieurs documents cités dans la commande n'étaient pas disponibles dans le répertoire de travail : le Brand Book (PDF), la stratégie "
        "marketing et communication (chantier 13.1), la présentation institutionnelle, les plans d'acquisition et de prospection, le kit du commercial, "
        "le système commercial opérationnel, les documents sur les formulaires et automatisations, et le document RH sur l'organisation des talents. "
        "Les chapitres concernés s'appuient sur ce qu'en reprennent les dossiers de pôles et le signalent (annexe M).",
        "L'historique du groupe, sa forme juridique, ses dirigeants, ses effectifs et ses données financières ne figurent dans aucune source "
        "disponible. Ils sont signalés [[C]].",
        "Aucune photographie officielle n'a été fournie. Le document privilégie donc des schémas informatifs ; les visuels photographiques "
        "pourront être intégrés à partir de la banque d'images du groupe."])


def synthese(d):
    d.h(2, 'Synthèse exécutive', label='Synthèse', page_break=True)
    d.chapeau("GBÔ AFRICA GROUP est un groupe multiservices du sport et du bien-être, organisé autour de quatre pôles publics et d'une "
              "activité technologique dont le statut reste à arbitrer. Son pôle Fitness est opérationnel ; les autres sont structurés sur le "
              "papier et doivent maintenant être mis en mouvement dans un cadre de gestion commun.")
    d.keyfigs([('4', 'pôles publics : Fitness, Academy, Events, Security [CHA]'), ('3', 'domaines d\'activité Fitness, plus la nutrition en appui [FIT §1.2]'),
               ('1', "partenariat formalisé par contrat : E-GYM [TEC §VI]"), ('12', 'processus de groupe proposés, du prospect à l\'amélioration continue')])
    d.h(3, 'Ce qu\'il faut retenir')
    d.numbered([
        "**Une identité claire et stable.** Promesse « Nous faisons avancer le sport. », mission, vision et valeurs (accessibilité, excellence, "
        "communauté, écoute) sont fixées par la charte [CHA] et reprises par tous les dossiers de pôles. Elles constituent le socle de ce document.",
        "**Un pôle moteur, des pôles en construction.** GBÔ Fitness dispose d'offres, de grilles tarifaires et de processus définis [FIT]. "
        "Academy, Events et Security disposent d'un dossier de structuration mais pas encore d'offre chiffrée ni d'activité documentée. Technology "
        "repose sur un partenariat signé (E-GYM) et des pistes de développement [TEC].",
        "**Une architecture à clarifier.** Le Brand Book reconnaît quatre pôles publics ; trois dossiers en citent cinq en intégrant GBÔ Technology. "
        "Le rattachement d'E-GYM diffère également selon les sources. Ces points sont présentés avec options et recommandation au chapitre 4 "
        "et inscrits au registre des arbitrages (chapitre 20).",
        "**Un cadre de gestion commun à installer.** Les dossiers décrivent chaque pôle, mais aucun ne définit la Direction générale, les "
        "fonctions transversales, les circuits de validation, le budget ou le reporting consolidé. Ce document les propose (parties 3 à 5), "
        "en distinguant une organisation de démarrage, une organisation intermédiaire et une organisation cible.",
        "**Des synergies réelles, à organiser.** Fitness alimente Academy et Events ; Events s'appuie sur Security ; Technology outille les pôles. "
        "Ces collaborations exigent des règles simples : un pôle pilote, des contributeurs, un client unique et une facturation interne arbitrée.",
        "**Une croissance par la preuve.** Tous les dossiers convergent : consolider avant d'étendre, ne communiquer que sur l'acquis, ne présenter "
        "aucun agrément ni partenariat avant son obtention. La feuille de route en quatre phases (chapitre 18) applique ce principe."])
    d.h(3, 'Décisions prioritaires attendues de la Direction', page_break=False)
    d.table(['N°', 'Décision', 'Pourquoi maintenant', 'Statut'], [
        ['1', 'Statut de GBÔ Technology dans l\'architecture et rattachement d\'E-GYM', 'Conditionne l\'organigramme, la communication et la vente aux salles', '[[A]]'],
        ['2', 'Paramètres financiers de Fitness : rémunération des coachs, coûts, facturation de la mise à disposition', 'Préalable à toute marge et à tout budget [FIT §5.3]', '[[V]]'],
        ['3', 'Désignation des responsables de pôles et du noyau Academy (coordination, pédagogie)', 'Débloque le lancement des pôles [ACA §IV]', '[[V]]'],
        ['4', 'Dispositif de gouvernance : instances, délégations, seuils d\'engagement', 'Sécurise les décisions et la trésorerie', '[[V]]'],
        ['5', 'Programme pilote commercial Fitness : objectifs et budget', 'Hypothèses posées, non validées [FIT §7.3]', '[[V]]'],
        ['6', 'Lancement des démarches d\'agrément (sécurité privée, formation)', 'Condition légale d\'exercice de Security [SEC §IX]', '[[C]]'],
    ], [0.9, 6.6, 6.8, 2.7], caption='Six décisions qui conditionnent la mise en œuvre. Registre complet au chapitre 20.', align_center_cols=(0, 3))
