from gbo_doc import *
from c6_developpement import RISQUES

ANNEXES = [('A', 'Organigramme général'), ('B', 'Organigrammes des pôles'), ('C', 'Matrice RACI'), ('D', 'Matrice des délégations'),
           ('E', 'Tableau de bord de direction'), ('F', 'Modèle de reporting mensuel'), ('G', 'Modèle de compte rendu de réunion'),
           ('H', 'Calendrier de gouvernance'), ('I', 'Registre des risques'), ('J', 'Tableau de suivi des objectifs'),
           ('K', 'Cartographie des processus et pilotes'), ('L', 'Glossaire'), ('M', 'Sources et références')]


def annexes(d, F):
    d.divider('A', 'Annexes opérationnelles',
              "Les outils prêts à l'emploi pour mettre en œuvre le modèle : organigrammes, matrices, modèles de documents et références.",
              [(a, t) for a, t in ANNEXES])
    _a(d, F); _b(d, F); _c(d); _d(d); _e(d); _f(d); _g(d); _h(d, F); _i(d); _j(d); _k(d); _l(d); _m(d)


def _a(d, F):
    d.h(2, 'Annexe A. Organigramme général', label='Annexe A')
    d.figure(F['fig02_organigramme_general'], 'Organigramme fonctionnel cible du groupe (reprise du chapitre 10).')
    d.table(['Niveau', 'Composantes', 'Statut'], [
        ['Direction générale', 'Dirigeant(s) du groupe', 'Identité à confirmer [[C]]'],
        ['Instances', 'Comité de direction, commission Communication et RE, comités de pôle', 'Proposition [[V]]'],
        ['Fonctions transversales', 'Administration, finance, RH, juridique, marketing, commercial, SI, achats, qualité', 'Proposition [[V]]'],
        ['Pôles publics', 'GBÔ FITNESS, GBÔ ACADEMY, GBÔ EVENTS, GBÔ SECURITY', 'Établi [CHA]'],
        ['Activité technologique', 'GBÔ TECHNOLOGY', 'Statut à arbitrer [[A]]'],
    ], [3.8, 9.0, 4.2], caption="Lecture de l'organigramme.")


def _b(d, F):
    d.h(2, 'Annexe B. Organigrammes des pôles', label='Annexe B', page_break=True)
    for k, t in [('fig05_org_fitness', 'GBÔ FITNESS [FIT §2.2]'), ('fig06_org_academy', 'GBÔ ACADEMY [ACA §IV]'),
                 ('fig07_org_events', 'GBÔ EVENTS [EVE §VI]'), ('fig08_org_security', 'GBÔ SECURITY [SEC §IV]'),
                 ('fig09_org_technology', 'GBÔ TECHNOLOGY [TEC §V]')]:
        d.figure(F[k], 'Organigramme fonctionnel de ' + t + '.', width=14.5)


def _c(d):
    d.new_section(landscape=True)
    d.h(2, 'Annexe C. Matrice RACI', label='Annexe C')
    d.p("R : réalise. A : approuve et répond du résultat (un seul par ligne). C : consulté. I : informé. Matrice proposée, à valider. [[V]]", size=8.5)
    roles = ['DG', 'Resp. de pôle', 'Commercial', 'Marketing', 'Finance', 'RH', 'Juridique', 'SI', 'Qualité']
    rows = [
        ('Prospection', 'I R A C - - - C -'), ('Traitement des demandes', '- R A C - - - C I'), ('Qualification', '- A R - - - - - -'),
        ('Proposition commerciale', 'C A R - C - C - -'), ('Contractualisation', 'C A R - C - C - I'), ('Réalisation des prestations', 'I A - - - C - - C'),
        ('Contrôle qualité', 'I R - - - - - - A'), ('Facturation et encaissement', 'I C I - A - - C -'), ('Suivi client', '- A R C - - - - C'),
        ('Gestion des réclamations', 'I A C C - - C - R'), ('Reporting', 'A R R R R R - C R'), ('Amélioration continue', 'I R C C C C C C A'),
        ('Budget annuel', 'A R C C R C - - -'), ('Recrutement', 'A R - - C R C - -'), ('Contrat non standard, partenariat', 'A R C - C - R - -'),
        ('Communication externe', 'A C C R - - C - -'), ('Agréments et conformité', 'A R - - - - R - C'), ('Outils et données', 'I C C C C C C A -'),
    ]
    d.table(['Processus ou décision'] + roles, [[p] + v.split() for p, v in rows], [6.1] + [2.15] * 9, size=8,
            caption='Matrice RACI des processus et décisions clés.', align_center_cols=tuple(range(1, 10)))
    d.new_section()


def _d(d):
    d.h(2, 'Annexe D. Matrice des délégations', label='Annexe D')
    d.p("Matrice à compléter par la Direction. Les montants sont volontairement laissés vides : aucun seuil n'est documenté dans les sources. [[V]]")
    d.table(['Décision', 'Responsable de pôle', 'Finance', 'Direction générale'], [
        ['Dépense prévue au budget', 'Jusqu\'à ........ F CFA', 'Au-delà, visa', 'Au-delà de ........ F CFA'],
        ['Dépense non budgétée', 'Non', 'Avis', 'Oui'],
        ['Remise ou prix hors grille', 'Non', 'Avis', 'Oui'],
        ['Contrat client sur modèle validé', 'Oui', 'Information', 'Information'],
        ['Contrat non standard ou partenariat', 'Proposition', 'Avis', 'Oui, après avis juridique'],
        ['Engagement d\'un intervenant à l\'acte', 'Oui, dans le budget', 'Information', 'Au-delà du budget'],
        ['Recrutement d\'un permanent', 'Proposition', 'Avis', 'Oui'],
        ['Paiement fournisseur', 'Validation du service fait', 'Paiement ; double signature au-delà de ........ F CFA', 'Seconde signature'],
        ['Communication externe du pôle', 'Proposition', 'Non concernée', 'Sujets institutionnels'],
    ], [5.4, 3.8, 4.0, 3.8], caption='Matrice des délégations à compléter.')


def _e(d):
    d.h(2, 'Annexe E. Tableau de bord de direction', label='Annexe E', page_break=True)
    d.p("Modèle mensuel. Une ligne par indicateur ; les cibles sont reportées depuis le tableau de suivi des objectifs (annexe J).")
    blank = ['', '', '', '', '']
    d.table(['Indicateur', 'Cible', 'Mois', 'Mois précédent', 'Cumul annuel', 'Écart', 'Commentaire'], [
        ['Chiffre d\'affaires consolidé'] + blank + [''], ['dont GBÔ Fitness'] + blank + [''], ['dont GBÔ Academy'] + blank + [''],
        ['dont GBÔ Events'] + blank + [''], ['dont GBÔ Security'] + blank + [''], ['dont GBÔ Technology'] + blank + [''],
        ['Marge sur coûts directs'] + blank + [''], ['Trésorerie disponible'] + blank + [''], ['Créances échues'] + blank + [''],
        ['Clients actifs'] + blank + [''], ['Clients multi-pôles'] + blank + [''], ['Satisfaction moyenne'] + blank + [''],
        ['Réclamations ouvertes'] + blank + [''], ['Incidents'] + blank + [''], ['Jalons de la feuille de route atteints'] + blank + [''],
    ], [4.6, 1.7, 1.7, 2.0, 2.0, 1.5, 3.5], size=8, caption='Tableau de bord de direction (modèle).')
    d.callout('Règles de remplissage', [
        'Données arrêtées au dernier jour du mois, transmises avant le comité de pilotage.',
        'Facturation interne exclue du chiffre d\'affaires consolidé.',
        'Tout écart significatif est commenté et assorti d\'une action.'], 'principe')


def _f(d):
    d.h(2, 'Annexe F. Modèle de reporting mensuel d\'un pôle', label='Annexe F', page_break=True)
    d.kv([['Pôle', ''], ['Période', ''], ['Établi par', ''], ['Date de transmission', '']], widths=(4.2, 12.8), caption=None)
    d.table(['Rubrique', 'Contenu attendu', 'Données et commentaires'], [
        ['1. Faits marquants', 'Trois à cinq événements du mois (succès, difficultés)', ''],
        ['2. Activité', 'Prestations réalisées, clients actifs, ressources mobilisées (indicateurs du pôle)', ''],
        ['3. Commercial', 'Pipeline, propositions, contrats signés, prospects par canal', ''],
        ['4. Finances', "Chiffre d'affaires, coûts directs, marge, écart au budget", ''],
        ['5. Qualité', 'Satisfaction, réclamations, incidents et suites données', ''],
        ['6. Équipes', 'Intervenants actifs, besoins, départs', ''],
        ['7. Synergies', 'Contributions reçues et fournies aux autres pôles', ''],
        ['8. Risques', 'Risques nouveaux ou en hausse', ''],
        ['9. Demandes d\'arbitrage', 'Décisions attendues de la Direction', ''],
        ['10. Priorités du mois suivant', 'Trois priorités maximum', ''],
    ], [3.8, 7.0, 6.2], caption='Fiche de reporting mensuel (modèle).')


def _g(d):
    d.h(2, 'Annexe G. Modèle de compte rendu de réunion', label='Annexe G', page_break=True)
    d.kv([['Instance', 'Réunion hebdomadaire / comité de pilotage / revue trimestrielle / revue annuelle'], ['Date et lieu', ''],
          ['Participants', ''], ['Excusés', ''], ['Rédacteur', ''], ['Diffusion', '']], widths=(4.2, 12.8))
    d.h(4, 'Ordre du jour')
    d.table(['N°', 'Point', 'Porteur', 'Durée'], [['1', 'Suivi des décisions précédentes', '', ''], ['2', '', '', ''], ['3', '', '', ''], ['4', 'Questions diverses', '', '']],
            [1.2, 9.8, 3.6, 2.4], caption=None, align_center_cols=(0,))
    d.h(4, 'Décisions et actions')
    d.table(['N°', 'Décision ou action', 'Responsable', 'Échéance', 'Statut'], [['', '', '', '', ''] for _ in range(5)],
            [1.2, 8.2, 3.0, 2.3, 2.3], caption=None)
    d.h(4, 'Points d\'attention et prochaine réunion')
    d.table(['Points d\'attention', 'Prochaine réunion'], [['', '']], [11.0, 6.0], caption='Compte rendu de réunion (modèle). Les décisions sont reportées au registre des décisions.')


def _h(d, F):
    d.h(2, 'Annexe H. Calendrier de gouvernance', label='Annexe H', page_break=True)
    d.figure(F['fig26_calendrier_pilotage'], 'Calendrier type des instances (reprise du chapitre 11).')
    d.table(['Moment', 'Activité', 'Livrable'], [
        ['Chaque semaine', 'Réunions opérationnelles de pôle ; point trésorerie', 'Liste d\'actions ; plan de trésorerie à 13 semaines'],
        ['Jours 1 à 5 du mois', 'Arrêté des données, fiches de reporting des pôles', 'Fiches mensuelles (annexe F)'],
        ['Jours 6 à 10 du mois', 'Consolidation, comité de pilotage', 'Tableau de bord (annexe E), compte rendu'],
        ['Fin de trimestre', 'Revue de performance, revue des risques', 'Objectifs ajustés, registre des risques'],
        ['M10 et M11', 'Préparation du budget et de la feuille de route N+1', 'Projets de budgets de pôles'],
        ['M12', 'Revue stratégique annuelle', 'Budget, feuille de route et objectifs validés'],
    ], [4.0, 7.0, 6.0], caption='Cycle annuel proposé. Dates d\'exercice à arrêter. [[V]]')


def _i(d):
    d.new_section(landscape=True)
    d.h(2, 'Annexe I. Registre des risques', label='Annexe I')
    d.p("Registre à tenir par la fonction qualité et contrôle interne, revu chaque trimestre. Cotation selon la grille du chapitre 19.", size=8.5)
    d.table(['N°', 'Risque', 'Catégorie', 'Probabilité (1 à 4)', 'Impact (1 à 4)', 'Criticité', 'Actions en cours', 'Responsable', 'Échéance', 'Statut'],
            [[r[0], r[2], r[1], '', '', '', '', r[7], '', ''] for r in RISQUES],
            [1.0, 5.6, 2.4, 2.1, 1.9, 1.7, 4.6, 2.8, 1.8, 1.8], size=7.6, caption='Registre des risques (modèle pré-rempli).',
            align_center_cols=(0, 3, 4, 5))
    d.new_section()


def _j(d):
    d.h(2, 'Annexe J. Tableau de suivi des objectifs', label='Annexe J')
    d.p("Modèle de suivi. Les objectifs listés reprennent les actions de la phase 1 ; valeurs de départ et cibles à renseigner après validation. [[V]]")
    d.table(['Objectif', 'Indicateur', 'Départ', 'Cible', 'Échéance', 'Responsable', 'Avancement'], [
        ['Arrêter les paramètres financiers Fitness', 'Décision formalisée', '', '', '', 'DG', ''],
        ['Lancer le programme pilote Fitness', 'Repères du pilote [FIT §7.3]', '', '', '', 'Resp. Fitness', ''],
        ['Rendre les arbitrages A1 à A3', 'Arbitrages rendus', '', '', '', 'DG', ''],
        ['Installer le comité de pilotage mensuel', 'Comités tenus', '', '', '', 'DG', ''],
        ['Déployer l\'outil de suivi commercial', 'Comptes saisis', '', '', '', 'Commercial, SI', ''],
        ['Désigner les responsables de pôles', 'Responsables désignés', '', '', '', 'DG', ''],
        ['', '', '', '', '', '', ''], ['', '', '', '', '', '', ''],
    ], [4.6, 3.4, 1.4, 1.4, 1.7, 2.3, 2.2], size=8, caption='Tableau de suivi des objectifs (modèle).')


def _k(d):
    d.h(2, 'Annexe K. Cartographie des processus et pilotes', label='Annexe K', page_break=True)
    d.table(['Processus', 'Type', 'Pilote proposé', 'Contributeurs', 'Documents associés'], [
        ['Stratégie et gouvernance', 'Management', 'DG', 'Comité de direction', 'Feuille de route, registre des décisions'],
        ['Pilotage de la performance', 'Management', 'DG, finance', 'Pôles', 'Tableaux de bord, fiches de reporting'],
        ['Gestion des risques', 'Management', 'Qualité', 'Tous', 'Registre des risques'],
        ['Amélioration continue', 'Management', 'Qualité', 'Tous', 'Plan d\'amélioration'],
        ['Prospection et demandes', 'Réalisation', 'Commercial', 'Pôles, marketing', 'Pipeline, fiches prospects'],
        ['Qualification et proposition', 'Réalisation', 'Pôle ou commercial', 'Finance, juridique', 'Grilles, modèles de proposition'],
        ['Contractualisation', 'Réalisation', 'Pôle', 'Juridique', 'Contrats types'],
        ['Réalisation des prestations', 'Réalisation', 'Responsable de pôle', 'RH, achats', 'Procédures de pôle, rapports'],
        ['Contrôle qualité', 'Réalisation', 'Qualité', 'Pôles', 'Grilles de contrôle, enquêtes'],
        ['Facturation, suivi client, réclamations', 'Réalisation', 'Finance ; pôles', 'Commercial, qualité', 'Factures, bilans, registre des réclamations'],
        ['Finance et comptabilité', 'Support', 'Finance', 'Expert-comptable', 'Budgets, trésorerie, états'],
        ['Ressources humaines', 'Support', 'RH', 'Pôles, juridique', 'Dossiers, contrats, plan de recrutement'],
        ['Juridique et conformité', 'Support', 'Juridique', 'Pôles', 'Contrats, registre des agréments'],
        ["Systèmes d'information", 'Support', 'SI', 'Technology', 'Inventaire des outils, accès'],
        ['Marketing et communication', 'Support', 'Marketing', 'Pôles, commission CRE', 'Plan et calendrier éditorial'],
        ['Achats et logistique', 'Support', 'Achats', 'Pôles', 'Référentiel fournisseurs'],
    ], [4.2, 2.2, 3.2, 3.2, 4.2], size=8, caption='Processus, pilotes et documents associés (proposition).')


def _l(d):
    d.h(2, 'Annexe L. Glossaire', label='Annexe L', page_break=True)
    d.table(['Terme', 'Définition dans ce document'], [
        ['Pôle public', 'Unité d\'activité présentée sous la marque du groupe et reconnue par le Brand Book (Fitness, Academy, Events, Security).'],
        ['Division transverse', 'Activité au service de plusieurs pôles, sans statut de pôle public (option proposée pour Technology).'],
        ['Offre rattachée', 'Prestation commercialisée par un pôle, sans identité propre (mise à disposition, nutrition).'],
        ['Segment', 'Type de client traversant plusieurs pôles (entreprises, particuliers, salles, organisations).'],
        ['Fonction transversale', 'Fonction de gestion mutualisée au service de tous les pôles.'],
        ['Pôle pilote', 'Pôle qui porte la relation client, le budget et la responsabilité d\'un projet multi-pôles.'],
        ['Facturation interne', 'Valorisation d\'une prestation fournie par un pôle à un autre, sans flux de trésorerie.'],
        ['Clé de répartition', 'Règle de partage des charges communes entre les pôles.'],
        ['Mise à disposition de personnel', 'Placement de coachs ou de personnel qualifié auprès des salles de sport, géré et suivi par Fitness.'],
        ['Vivier', 'Ensemble d\'intervenants qualifiés mobilisables (coachs, formateurs, agents).'],
        ['Pipeline', 'Ensemble des comptes en cours de prospection, classés par étape.'],
        ['Vente croisée', 'Vente à un client existant d\'une prestation d\'un autre pôle.'],
        ['RACI', 'Matrice des rôles : réalise, approuve, consulté, informé.'],
        ['Indicateur (KPI)', 'Mesure suivie à fréquence fixe pour éclairer une décision.'],
        ['B2B, B2C', 'Vente aux entreprises et organisations ; vente aux particuliers.'],
        ['TTC, HT', 'Toutes taxes comprises ; hors taxes.'],
        ['QVT', 'Qualité de vie au travail.'],
        ['E-GYM', 'Solution partenaire de gestion des salles de sport, distribuée par GBÔ Technology dans le cadre d\'un contrat signé [TEC §VI].'],
        ['METFPA', 'Ministère chargé de l\'enseignement technique, de la formation professionnelle et de l\'apprentissage [ACA réf. 1].'],
        ['FDFP', 'Fonds de développement de la formation professionnelle [ACA réf. 3].'],
        ['DST', 'Direction de la Surveillance du Territoire, qui instruit l\'agrément des entreprises de sécurité privée [SEC réf. 2].'],
        ['MSPC', 'Ministère de la Sécurité et de la Protection civile [SEC réf. 4].'],
        ['ARTCI', 'Autorité de régulation des télécommunications et TIC de Côte d\'Ivoire, autorité de protection des données personnelles [EXT 2].'],
        ['SYSCOHADA', 'Système comptable de l\'espace OHADA, révisé en 2017 [EXT 3].'],
        ['EREPS, ICREPs', 'Registre européen des professionnels de l\'exercice ; confédération internationale des registres [ACA réf. 4, 5].'],
        ['UEMOA', 'Union économique et monétaire ouest-africaine.'],
        ['Commission CRE', 'Commission Communication et Relations extérieures du groupe [EVE §VI].'],
    ], [3.8, 13.2], size=7.9, caption='Glossaire.')


def _m(d):
    d.h(2, 'Annexe M. Sources et références', label='Annexe M', page_break=True)
    d.h(3, 'Documents internes exploités')
    d.table(['Code', 'Document', 'Statut déclaré par le document'], [
        ['CHA', 'Charte et identité verbale GBÔ AFRICA GROUP (référentiel Brand Book v1.0), via les consignes de la Direction', 'Référence de marque'],
        ['FIT', 'GBO_Fitness_Dossier_de_Structuration (23 pages)', 'Dossier de structuration'],
        ['ACA', 'GBO_Dossier_Structuration_GBO_Academy (document Word)', 'Proposition de structuration'],
        ['EVE', 'GBO_Event_Document_Structuration (15 pages)', 'Document de structuration'],
        ['SEC', 'GBO_Security_Dossier_Structuration (14 pages)', 'Document de structuration'],
        ['TEC', 'GBO_Technology_Document_Structuration (19 pages)', 'Document de structuration'],
        ['DIR', 'Consignes de la Direction pour le présent document', 'Instruction'],
    ], [1.6, 10.4, 5.0], caption='Documents internes.')
    d.h(3, 'Références externes citées par les dossiers de pôles')
    d.table(['Réf.', 'Source', 'Élément étayé'], [
        ['ACA [1]', 'AIP / allafrica (2025) ; METFPA', "Régime d'agrément et évaluation des établissements privés de formation"],
        ['ACA [2]', 'AIP (2025)', "Part majoritaire du privé dans l'enseignement technique et professionnel"],
        ['ACA [3]', 'economie-ivoirienne.ci ; FDFP', 'Financement de la formation (taux à confirmer auprès du FDFP)'],
        ['ACA [4]', 'EuropeActive / EREPS', "Registre européen des professionnels de l'exercice"],
        ['ACA [5]', 'ICREPs', 'Confédération internationale des registres'],
        ['SEC [1]', "Décret n° 2005-73 du 3 février 2005 (Côte d'Ivoire)", 'Réglementation des activités privées de sécurité et de transport de fonds'],
        ['SEC [2]', 'servicepublic.gouv.ci, « Créer une entreprise privée de sécurité »', 'Agrément, instruction par la DST, pièces du dossier'],
        ['SEC [3]', "Commission consultative d'agrément des entreprises privées de sécurité et de transport de fonds", "Avis préalable à l'agrément"],
        ['SEC [4]', 'servicepublic.gouv.ci, « Créer un centre de formation au métier de la sécurité privée »', 'Agrément de formation : MSPC, DST, avis du ministre de la formation professionnelle'],
    ], [2.0, 7.6, 7.4], size=8, caption='Références reprises telles que citées par les dossiers Academy et Security, non revérifiées pour ce document.')
    d.h(3, 'Textes officiels consultés pour ce document')
    d.table(['Réf.', 'Texte', 'Où le consulter', 'Usage'], [
        ['EXT 1', 'Loi n° 2015-532 du 20 juillet 2015 portant Code du travail, modifiée notamment par l\'ordonnance n° 2021-902',
         'faolex.fao.org/docs/pdf/ivc207091.pdf ; leap.unep.org', 'Chapitre 13'],
        ['EXT 2', 'Loi n° 2013-450 du 19 juin 2013 relative à la protection des données à caractère personnel (ARTCI, autorité de protection)',
         'cms21.anac.ci/uploads/748534/LOI_2013-450.pdf ; dlapiperdataprotection.com', 'Chapitre 14'],
        ['EXT 3', "Acte uniforme OHADA relatif au droit comptable et à l'information financière, adopté le 26 janvier 2017 ; SYSCOHADA révisé applicable aux comptes personnels depuis le 1er janvier 2018",
         'ohada.com (actualité n° 3896) ; ohada.org', 'Chapitre 12'],
    ], [1.5, 7.3, 5.4, 2.8], size=8, caption='Références consultées en décembre 2026. Leur application au groupe doit être confirmée par un juriste ou un expert-comptable.')
    d.h(3, 'Documents de référence non transmis')
    d.p("Brand Book (PDF), stratégie marketing 13.1, présentation institutionnelle, plan d'acquisition, plan de prospection, kit du commercial, système "
        "commercial opérationnel, documents sur les formulaires et automatisations, document RH sur l'organisation des talents (voir 20.4).")
