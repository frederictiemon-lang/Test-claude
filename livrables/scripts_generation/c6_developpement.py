from gbo_doc import *


PHASES = [
    ('Phase 1 · Consolidation des activités prioritaires',
     "Faire de GBÔ Fitness une activité rentable et mesurée, et installer le cadre de gestion du groupe.",
     ['Arrêter les paramètres financiers Fitness (rémunération des coachs, coûts, facturation de la mise à disposition) [FIT §5.3]',
      'Valider puis lancer le programme pilote commercial de trente jours [FIT §7.3]',
      'Trancher les arbitrages d\'architecture A1 à A3 (Technology, E-GYM, Events)',
      'Installer la gouvernance : comité mensuel, fiches de reporting, registre des décisions',
      'Mettre en place l\'outil de suivi commercial et les règles de facturation'],
     'DG ; responsable Fitness ; finance', 'Budget du pilote [[C]] ; outil de suivi ; vivier de coachs disponible',
     'Décisions financières Fitness ; responsables désignés', 'Retard des décisions financières ; dispersion sur plusieurs pôles',
     'Clients actifs, conversion, marge par prestation, respect du calendrier de reporting'),
    ('Phase 2 · Structuration et montée en puissance',
     "Lancer les pôles dont la structuration est prête, sur une base resserrée et conforme.",
     ['Lancer GBÔ Academy avec l\'offre resserrée et la feuille de route de 90 jours [ACA §X]',
      'Organiser les premiers événements propres de GBÔ Events, sécurisés par GBÔ Security [EVE §XII] [SEC §VIII]',
      'Instruire les agréments : sécurité privée [SEC §IX], formation professionnelle et FDFP [ACA §IX]',
      'Structurer les viviers (coachs, formateurs, agents) et les procédures RH',
      'Formaliser les procédures des pôles (missions Security, production Events, déploiement Technology)'],
     'DG ; responsables Academy, Events, Security ; RH ; juridique', 'Noyau Academy ; budget des premiers événements [[C]] ; conseil juridique',
     'Phase 1 stabilisée ; agrément Security obtenu avant toute mission facturée', 'Agréments plus longs que prévu ; faible remplissage ; surcharge du noyau',
     'Sessions et remplissage Academy, événements réalisés, incidents, avancement des agréments'),
    ('Phase 3 · Développement commercial et partenarial',
     "Faire jouer les synergies et construire un portefeuille de clients et de partenaires récurrents.",
     ['Développer les comptes entreprises multi-pôles (coaching, formation, événements)',
      'Construire l\'offre intégrée aux salles : personnel, formation, E-GYM (S1, S5)',
      'Développer le sponsoring et les partenariats [EVE §X]',
      'Constituer des références clients documentées, avec leur accord',
      'Passer à l\'organisation intermédiaire (chapitre 10)'],
     'Fonction commerciale ; responsables de pôles ; marketing', 'Équipe commerciale renforcée ; supports multi-pôles ; outil commun',
     'Pôles opérationnels ; règles de facturation interne appliquées', 'Conflits de comptes entre pôles ; promesses non tenues aux partenaires',
     'Clients multi-pôles, taux de vente croisée, renouvellement des partenaires, revenus récurrents'),
    ('Phase 4 · Expansion géographique et régionale',
     "Étendre ce qui fonctionne, au-delà des zones pilotes puis au-delà de la Côte d'Ivoire.",
     ['Étendre la couverture au-delà des zones pilotes d\'Abidjan [FIT §6.1]',
      'Étudier les villes de l\'intérieur du pays',
      'Étudier les marchés UEMOA et d\'Afrique de l\'Ouest [ACA §XII] [SEC §VIII] [TEC §XI]',
      'Nouer des partenariats internationaux (référentiels de formation, solutions technologiques)',
      'Passer à l\'organisation cible'],
     'DG ; comité de direction', 'Financement de l\'expansion [[C]] ; études de marché ; partenaires locaux',
     'Rentabilité démontrée sur Abidjan ; reporting consolidé fiable', 'Dispersion des ressources ; cadres réglementaires différents selon les pays',
     'Résultat par zone, délai de rentabilité des nouvelles zones'),
]


def chap18(d, F):
    d.divider('06', 'Développement, risques et arbitrages',
              "La trajectoire proposée, les risques à maîtriser et les décisions que la Direction doit prendre pour avancer.",
              [('18', 'Feuille de route de développement'), ('19', 'Cartographie des risques'),
               ('20', 'Registre des arbitrages et informations à compléter')])
    d.h(2, '18. Feuille de route de développement', label='Chapitre 18 · Trajectoire')
    d.chapeau("Quatre phases, conditionnées à des résultats plutôt qu'à des dates. C'est la traduction du principe commun à tous les dossiers : "
              "consolider avant d'étendre, démontrer avant d'annoncer.")
    d.status('PROPOSITION', "Feuille de route proposée. La seule priorité de lancement documentée est GBÔ Fitness [FIT §1.3] ; le séquencement des autres "
             "pôles est à arbitrer (A7). Aucune date n'est fixée : le calendrier est à arrêter par la Direction. [[V]]")
    d.figure(F['fig24_feuille_de_route'], 'Les quatre phases de développement.')
    for t, obj, actions, resp, res, prer, risk, ind in PHASES:
        d.h(3, t)
        d.p(f'**Objectif.** {obj}')
        d.bullets(actions)
        d.kv([['Responsables', resp], ['Ressources', res], ['Prérequis', prer], ['Risques', risk], ['Indicateurs de passage', ind]],
             widths=(3.8, 13.2), size=8.3)


RISQUES = [
    ('R1', 'Stratégique', 'Dispersion des efforts sur plusieurs pôles à la fois', 'Ambition multi-pôles, ressources limitées', 'Pôle Fitness insuffisamment consolidé, résultats faibles partout', 'Séquencement par phases ; critères de passage', 'Recentrage décidé en revue trimestrielle', 'DG'),
    ('R2', 'Stratégique', 'Architecture de marque confuse', 'Contradictions entre sources (Technology, E-GYM, Events)', 'Messages incohérents, perte de lisibilité', 'Arbitrages A1 à A3 ; charte appliquée à tous les supports', 'Correction des supports diffusés', 'DG, marketing'),
    ('R3', 'Financier', 'Prestations vendues à perte', 'Paramètres de coûts et de rémunération non arrêtés [FIT §5.3]', 'Marges négatives, trésorerie dégradée', 'Arrêter les paramètres avant tout développement ; marge par prestation suivie', 'Révision des grilles ou des rémunérations', 'DG, finance'),
    ('R4', 'Financier', 'Tension de trésorerie', 'Décalage entre paiements des intervenants et encaissements ; créances', 'Retards de paiement, défaillance', 'Paiement à l\'avance, acomptes, plan de trésorerie à 13 semaines', 'Relances, étalement, arbitrage des dépenses', 'Finance'),
    ('R5', 'Financier', 'Fragilité financière au démarrage des nouveaux pôles', 'Investissements avant revenus', 'Pertes durables', 'Coûts majoritairement variables, investissements par paliers [ACA §XIII] [TEC §V]', 'Gel des investissements non engagés', 'DG'),
    ('R6', 'Réglementaire', 'Exercice de la sécurité privée sans agrément', 'Démarrage commercial avant obtention', 'Sanctions, interdiction d\'exercer, réputation', 'Aucune mission facturée avant agrément [SEC §IX]', 'Suspension immédiate, mise en conformité', 'Responsable Security, juridique'),
    ('R7', 'Réglementaire', 'Formations non conformes ou présentées comme certifiantes', 'Communication anticipée, agrément non obtenu', 'Perte de crédibilité, litiges', 'Communiquer sur les démarches, jamais sur l\'acquis [ACA §XIII]', 'Correction publique, information des participants', 'Responsable Academy'),
    ('R8', 'Juridique', 'Requalification de la relation avec les intervenants', 'Statut des coachs, formateurs ou agents mal défini', 'Rappels de cotisations, litiges', 'Validation des contrats par un juriste [EXT 1]', 'Régularisation', 'RH, juridique'),
    ('R9', 'Données', 'Atteinte aux données personnelles', 'Fichiers prospects et clients, données de santé ou de performance', 'Sanctions, perte de confiance', 'Consentement [FIT §6.1], formalités ARTCI [EXT 2], accès restreints', 'Notification, mesures correctives', 'SI, juridique'),
    ('R10', 'Sécurité des personnes', 'Accident lors d\'une séance ou d\'un événement', 'Exercice inadapté, encadrement insuffisant, dispositif sous-dimensionné', 'Atteinte aux personnes, responsabilité civile', 'Bilan initial, standards de séance [FIT §3.2], évaluation des risques événementiels', 'Procédure d\'urgence, assurance, déclaration', 'Responsables de pôles'),
    ('R11', 'Assurance', 'Couverture d\'assurance insuffisante', 'Contrats non adaptés aux activités (domicile, événements, sécurité)', 'Sinistre non couvert', 'Revue des polices par activité [[C]]', 'Négociation avec l\'assureur', 'Finance, juridique'),
    ('R12', 'Humain', 'Pénurie ou instabilité des intervenants', 'Vivier étroit, concurrence, rémunération peu attractive', 'Prestations non assurées, qualité dégradée', 'Viviers larges, fidélisation, formation Academy [ACA §XIII]', 'Remplacement depuis le vivier', 'RH, responsables de pôles'),
    ('R13', 'Humain', 'Surcharge du noyau de direction', 'Cumul des fonctions au démarrage', 'Décisions retardées, erreurs', 'Mutualisation, montée en charge progressive [ACA §XIII]', 'Renfort ciblé, externalisation', 'DG'),
    ('R14', 'Qualité', 'Qualité inégale des prestations', 'Absence de standards, intervenants hétérogènes', 'Insatisfaction, non-renouvellement', 'Standardisation, rapports, contrôles qualité', 'Remplacement de l\'intervenant, geste commercial', 'Qualité'),
    ('R15', 'Commercial', 'Faible conversion ou faible remplissage', 'Offre mal ciblée, effort commercial irrégulier', 'Chiffre d\'affaires insuffisant', 'Pilote mesuré, suivi hebdomadaire [FIT §6.3], ciblage B2B', 'Ajustement de l\'offre et du ciblage', 'Commercial'),
    ('R16', 'Commercial', 'Dépendance à un client, un segment ou un partenaire', 'Concentration du chiffre d\'affaires ; partenariat E-GYM unique', 'Choc en cas de perte', 'Diversification des segments [ACA §XIII] et des partenaires [TEC §IX]', 'Plan de remplacement', 'DG, commercial'),
    ('R17', 'Gouvernance', 'Conflits entre pôles', 'Propriété des comptes, ressources partagées, prix internes', 'Tensions, clients mal servis', 'Règles des chapitres 12, 14 et 15', 'Arbitrage en comité mensuel', 'DG'),
    ('R18', 'Image', 'Atteinte à la réputation', 'Incident, promesse non tenue, comportement d\'un intervenant', 'Perte de clients et de partenaires', 'Charte de l\'intervenant, communication sur l\'acquis', 'Gestion de crise, réponse rapide', 'DG, marketing'),
]


def chap19(d, F):
    d.new_section(landscape=True)
    d.h(2, '19. Cartographie des risques', label='Chapitre 19 · Risques')
    d.chapeau("Dix-huit risques identifiés à partir des sources et de l'analyse de l'organisation. Leur criticité n'est pas cotée : elle doit l'être "
              "par la Direction lors de la première revue des risques, selon la grille proposée.")
    d.table(['N°', 'Catégorie', 'Risque', 'Cause', 'Conséquence', 'Criticité', 'Prévention', 'Réponse', 'Responsable'],
            [[r[0], r[1], r[2], r[3], r[4], 'À évaluer', r[5], r[6], r[7]] for r in RISQUES],
            [1.0, 2.2, 3.6, 3.6, 3.2, 1.7, 4.2, 3.4, 2.8], size=7.4,
            caption='Registre des risques du groupe. Criticité à évaluer selon la grille ci-après.', align_center_cols=(0, 5))
    d.figure(F['fig25_matrice_risques'], 'Grille de cotation proposée.', width=17.0)
    d.new_section()


ARB = [
    ('A1', 'Statut de GBÔ Technology', 'Quatre pôles publics [CHA] [FIT] [ACA] ; cinq pôles [EVE] ; « entités » [SEC] ; « division » et « pôle transverse » [TEC]', 'Division transverse non publique, critères de réexamen (4.3)'),
    ('A2', 'Rattachement d\'E-GYM', 'Fitness selon l\'architecture transmise [CHA] ; Technology selon [FIT §1.2] et [TEC §VI]', 'Technology, avec règle d\'interface Fitness (4.4)'),
    ('A3', 'Dénomination du pôle événementiel', 'GBÔ EVENTS [CHA] [FIT] [ACA] ; GBÔ Event [EVE] [SEC] [TEC]', 'GBÔ EVENTS sur tous les supports (4.6)'),
    ('A4', 'Signatures propres aux pôles', 'Le dossier Events emploie sa propre promesse, « Vivez le sport, rejoignez la communauté » [EVE §II], absente des éléments officiels [CHA]', 'Validation par la Direction avant tout usage public (2.4)'),
    ('A5', 'Commission Communication et RE', 'Citée [EVE §VI] [SEC §IV], sans mandat ni composition', 'Rattacher à la fonction marketing, mandat écrit (10.4)'),
    ('A6', 'Formation des agents de sécurité', 'La formation en sécurité privée relève d\'un agrément spécifique [SEC §IX, réf. 4]', 'Vérifier le régime avant tout module Academy'),
    ('A7', 'Séquencement des pôles', 'Seule la priorité de lancement de Fitness est documentée [FIT §1.3]', 'Feuille de route en quatre phases (chapitre 18)'),
    ('A8', 'Périmètre de Security', 'Tous types de rassemblements, au-delà du sport [SEC §I]', 'Conserver, en rattachant la communication à la promesse du groupe (8.2)'),
    ('A9', 'Fonction commerciale', 'Fitness prévoit sa fonction développement [FIT §2.2] ; besoin d\'une fonction groupe', 'Propriété des comptes et comptes multi-pôles au groupe (14.1)'),
    ('A10', 'Statut TTC ou HT des tarifs particuliers', 'Grilles entreprises TTC [FIT §4.2] ; non précisé pour les particuliers [FIT §4.1]', 'Préciser sur tous les supports'),
    ('A11', 'Intitulés des responsables', 'Responsable de pôle, Coordination générale, Pilotage et coordination', 'Intitulé commun « Responsable de pôle »'),
    ('A12', 'GBÔ Coach et GBÔ Corporate', 'Évoqués comme activités ; ni l\'un ni l\'autre n\'est un pôle [DIR]', 'Coach : métier ; Corporate : segment (4.5)'),
]


def chap20(d, F):
    d.h(2, '20. Registre des arbitrages et informations à compléter', label='Chapitre 20 · Décisions')
    d.chapeau("Ce que les sources ne tranchent pas, ou tranchent différemment, est rassemblé ici. Chaque point est accompagné d'une "
              "recommandation ; aucun n'a été corrigé en silence dans le reste du document.")
    d.h(3, '20.1 Arbitrages à rendre par la Direction')
    d.table(['N°', 'Sujet', 'Constat dans les sources', 'Recommandation', 'Décision'],
            [[a, s, c, r, ''] for a, s, c, r in ARB], [1.1, 3.2, 6.0, 4.5, 2.2], size=7.8,
            caption='Registre des arbitrages. La colonne « Décision » est à renseigner par la Direction.', align_center_cols=(0,))
    d.h(3, '20.2 Décisions de gestion à prendre')
    d.table(['Décision', 'Chapitre', 'Statut'], [
        ['Rémunération des coachs, coûts directs et indirects, marges cibles de Fitness', '5, 12', '[[V]]'],
        ['Modèle de facturation de la mise à disposition de personnel', '5', '[[V]]'],
        ['Objectifs et budget du programme pilote Fitness', '5, 17', '[[V]]'],
        ['Désignation des responsables de pôles et du noyau Academy', '6, 10', '[[V]]'],
        ['Offre de lancement et prix d\'Academy', '6', '[[V]]'],
        ['Grille tarifaire et prestations complémentaires de Security', '8', '[[V]]'],
        ['Priorités de développement et part des revenus de Technology', '9', '[[V]]'],
        ['Composition des instances, seuils de délégation, calendrier de gouvernance', '11', '[[V]]'],
        ['Clés de répartition et règles de facturation interne', '12, 15', '[[V]]'],
        ['Cibles des indicateurs', '17', '[[V]]'],
        ['Calendrier de la feuille de route', '18', '[[V]]'],
        ['Cotation des risques', '19', '[[V]]'],
    ], [11.4, 2.6, 3.0], caption='Décisions de gestion en attente.', align_center_cols=(1, 2))
    d.h(3, '20.3 Informations manquantes')
    d.table(['Domaine', 'Information à fournir', 'Utilité'], [
        ['Groupe', 'Historique, date de création, fondateurs', 'Présentation générale (chapitre 1)'],
        ['Juridique', 'Forme juridique, siège, immatriculation, organes de direction, éventuelles filiales', 'Organisation, contrats, conformité'],
        ['Direction', 'Identité et rôle des dirigeants et des responsables de pôles', 'Organigramme nominatif'],
        ['Effectifs', 'Personnes en poste, statuts, intervenants actifs', 'Organisation de démarrage réelle'],
        ['Finances', "Chiffre d'affaires, coûts, trésorerie, exercice comptable, régime fiscal", 'Budget, indicateurs, rentabilité'],
        ['Clients', 'Clients et partenaires existants, références utilisables', 'Crédibilité, preuves'],
        ['Outils', 'Outils de gestion, de suivi commercial, site web, comptes de réseaux sociaux', 'Systèmes d\'information, marketing'],
        ['E-GYM', 'Fonctionnalités, conditions commerciales et modalités du contrat', 'Offre Technology et S5'],
        ['Agréments', 'État des démarches (sécurité privée, METFPA, FDFP)', 'Lancement Security et Academy'],
        ['Assurances', 'Polices souscrites et garanties', 'Maîtrise du risque R11'],
    ], [2.8, 8.4, 5.8], caption='Informations à documenter.')
    d.h(3, '20.4 Documents de référence non transmis')
    d.bullets([
        'Brand Book GBÔ AFRICA GROUP v1.0 (fichier PDF). Les règles de charte ont été appliquées à partir des consignes transmises.',
        'Stratégie marketing et communication (chantier 13.1).',
        'Présentation institutionnelle du groupe.',
        "Plan d'acquisition, plan de prospection, kit du commercial, système commercial opérationnel.",
        'Documents relatifs aux formulaires et automatisations.',
        "Document RH relatif à l'organisation des talents.",
        'Fichiers officiels du logotype noir et blanc en haute définition (le fichier transmis est entièrement noir et a dû être dérivé du logotype vert).'])


def conclusion(d):
    d.h(2, 'Conclusion', label='Conclusion', page_break=True)
    d.chapeau("GBÔ AFRICA GROUP dispose de ce qui manque à beaucoup de projets : une identité claire, un pôle déjà structuré jusqu'au prix, "
              "et des dossiers qui décrivent avec honnêteté ce qui est acquis et ce qui ne l'est pas.")
    d.p("Ce qui manquait, c'était le cadre commun. Ce document le propose : une architecture qui distingue pôles, offres, segments et fonctions ; "
        "une Direction générale et des fonctions transversales définies ; une gouvernance à quatre rythmes ; des règles de facturation, de "
        "propriété des comptes et de collaboration entre pôles ; douze processus communs ; des indicateurs sans cibles inventées ; une feuille de "
        "route conditionnée aux résultats ; un registre des risques et des arbitrages.")
    d.p("Rien de tout cela n'engage le groupe tant que la Direction ne l'a pas validé. La prochaine étape est donc simple : rendre les arbitrages "
        "du chapitre 20, arrêter les paramètres financiers de GBÔ Fitness et désigner les responsables. Le reste du dispositif pourra alors être "
        "mis en place progressivement, au rythme de l'activité réelle.")
    d.callout('Prochaines étapes proposées', [
        '1. Séance de validation de ce document par la Direction et rendu des arbitrages A1 à A12.',
        '2. Décisions financières Fitness et lancement du programme pilote.',
        '3. Installation du comité de pilotage mensuel et des fiches de reporting.',
        '4. Mise à jour de ce document en version 1.1, intégrant les décisions et les informations complétées.'], 'dark')
