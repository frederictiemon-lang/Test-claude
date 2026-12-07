from gbo_doc import *


SYN = [
    ('S1', 'Fitness et Academy', 'Former les coachs du vivier Fitness et les équipes des salles accompagnées',
     'Fitness (besoin de compétences) ou une salle cliente', 'Academy (conception, formateurs), RH (parcours)',
     "Fitness exprime le besoin ; Academy conçoit le module et le délivre ; la qualité mesure l'effet sur la satisfaction client",
     'Pilote : Academy pour la formation ; Fitness pour l\'expression du besoin et le suivi terrain',
     'Formation des coachs internes : coût direct sans marge (projet groupe). Formation des équipes d\'une salle : vente Academy au client',
     'Qualité homogène des coachs, offre complète aux salles (personnel + formation)', '[ACA §I] [FIT §4.3]'),
    ('S2', 'Fitness et Events', 'Mobiliser des coachs pour animer les activités physiques des événements',
     'Events (événement propre ou client tiers)', 'Fitness (coachs, encadrement)',
     'Events transmet le besoin (date, format, nombre de coachs) ; Fitness affecte et briefe ; Events coordonne le jour J',
     'Pilote : Events ; Fitness responsable de la qualité de l\'encadrement',
     'Refacturation interne au coût direct des coachs majoré d\'un taux de coordination',
     'Événements crédibles, visibilité des coachs et du pôle Fitness, recrutement de clients', '[EVE §IX]'),
    ('S3', 'Events et Security', 'Sécuriser les événements, les participants et les accès',
     'Events, dès le cadrage de l\'événement', 'Security (évaluation des risques, dispositif)',
     'Security analyse le risque, dimensionne le dispositif et l\'exécute ; Events garde le pilotage global',
     'Pilote : Events ; Security responsable du dispositif de sécurité',
     'Prix interne : tarif Security diminué d\'une remise interne fixe',
     'Sécurité maîtrisée, premières références pour Security', '[EVE §IX] [SEC §VI]'),
    ('S4', 'Academy et Security', 'Professionnaliser les agents mobilisés par Security',
     'Security (besoin de qualification)', 'Academy (ingénierie pédagogique), juridique (agrément)',
     'Vérification préalable du régime d\'agrément des formations en sécurité privée, puis conception du module',
     'Pilote : Security pour le besoin ; Academy pour la formation ; juridique pour la conformité',
     'Coût direct sans marge pour les agents internes',
     'Agents mieux formés, conformité ; à terme, offre externe si l\'agrément le permet', '[SEC §IX, réf. 4] [[C]]'),
    ('S5', 'Technology et Fitness', 'Proposer aux salles des outils de gestion (E-GYM) en complément de la mise à disposition',
     'Fitness (relation avec la salle) ou Technology', 'Technology (déploiement, support), commercial',
     'Fitness détecte le besoin ; Technology qualifie, propose et déploie la solution selon le contrat partenaire',
     'Pilote : Technology pour la solution ; Fitness reste interlocuteur de la salle pour le personnel',
     'Apport d\'affaires : commission interne à Fitness, taux à fixer',
     'Offre intégrée aux salles (personnel, formation, outils), revenus récurrents', '[TEC §VI, §VIII] [FIT §4.3]'),
    ('S6', 'Marketing et commercial avec tous les pôles', 'Mutualiser la marque, l\'acquisition et la vente aux comptes multi-pôles',
     'Fonction marketing et commerciale du groupe', 'Tous les pôles',
     'Calendrier éditorial commun, outil de suivi commercial unique, propositions multi-pôles coordonnées',
     'Pilote : fonction commerciale pour les comptes multi-pôles ; pôles pour leurs clients propres',
     'Coûts marketing répartis au prorata des prospects attribués (chapitre 12)',
     'Cohérence de marque, vente croisée, coût d\'acquisition réduit', '[EVE §VI] [SEC §IV]'),
]


def chap15(d, F):
    d.divider('05', 'Synergies, processus et performance',
              "Comment les pôles travaillent ensemble, selon quels processus communs, et comment on mesure que cela fonctionne.",
              [('15', 'Interactions et synergies entre les pôles'), ('16', 'Processus de fonctionnement du groupe'),
               ('17', 'Indicateurs de performance')])
    d.h(2, '15. Interactions et synergies entre les pôles', label='Chapitre 15 · Synergies')
    d.chapeau("Chaque dossier de pôle cite les autres pôles comme partenaires naturels. Ces collaborations sont la vraie valeur d'un groupe intégré, "
              "à condition d'être organisées : un pilote, des contributeurs, une règle de facturation interne.")
    d.figure(F['fig11_interactions_poles'], 'Carte des interactions entre les pôles.')
    d.h(3, '15.1 Règles communes de collaboration')
    d.status('PROPOSITION', 'Règles proposées, à valider. [[V]]')
    d.numbered([
        "**Un pôle pilote par projet.** Il porte la relation client, le budget, le planning et la responsabilité du résultat.",
        "**Des contributeurs engagés.** Chaque pôle contributeur reste responsable de la qualité de sa prestation dans son périmètre.",
        "**Une demande écrite.** Toute contribution d'un pôle à un autre fait l'objet d'une demande simple (besoin, date, volume, budget), validée par les deux responsables.",
        "**Une facturation interne.** La contribution est valorisée selon les règles du chapitre 12, pour mesurer la rentabilité réelle de chaque pôle.",
        "**Un bilan commun.** Les projets multi-pôles font l'objet d'un bilan partagé (qualité, coûts, satisfaction) présenté au comité de pilotage."])
    d.h(3, '15.2 Les synergies prioritaires')
    for s in SYN:
        code, titre, besoin, init, contrib, proc, resp, fact, bene, src = s
        d.h(4, f'{code} · {titre}')
        d.kv([['Besoin', besoin + ' ' + src], ['Initiateur', init], ['Contributeurs', contrib], ['Processus', proc],
              ['Responsabilités', resp], ['Facturation interne', fact + ' [[V]]'], ['Bénéfices attendus', bene]],
             widths=(3.6, 13.4), size=8.3)
    d.h(3, '15.3 Les synergies possibles, à activer au cas par cas')
    d.table(['Code', 'Pôles', 'Collaboration citée par les sources', 'Source'], [
        ['S7', 'Academy et Events', 'Interventions pédagogiques et expertise en formation lors des événements', '[EVE §IX]'],
        ['S8', 'Technology et Events', 'Gestion des inscriptions, des participants, des plannings et des communications', '[TEC §VIII] [EVE §IX]'],
        ['S9', 'Security et Fitness', 'Mobilisation éventuelle de ressources ou de compétences selon les besoins', '[SEC §VI]'],
        ['S10', 'Technology et Academy', "Outils numériques pour la formation et l'accompagnement pédagogique", '[TEC §VIII]'],
        ['S11', 'Technology et Security', 'Solutions de gestion, de coordination et de suivi des activités', '[TEC §VIII]'],
    ], [1.3, 3.6, 9.2, 2.9], caption='Synergies secondaires. Aucune n\'est encore déployée.', align_center_cols=(0,))
    d.callout("L'offre intégrée aux salles de sport", "La combinaison S1 + S5 + mise à disposition permet de proposer à une salle un "
              "accompagnement complet : du personnel qualifié (Fitness), la formation de ses équipes (Academy) et un outil de gestion (E-GYM par "
              "Technology). C'est l'exemple le plus concret de la valeur d'un groupe intégré. Prix, conditions et faisabilité contractuelle restent à établir. [[V]]", 'dark')


PROC = [
    ('16.1 Prospection', 'Identifier et contacter les clients potentiels de manière organisée et mesurable.',
     'Plan de prospection, campagne, demande d\'un pôle', 'Ciblage, constitution des listes, qualification des comptes, premier contact, relances',
     'Commercial ; pôles pour leurs marchés', 'Listes de comptes, pipeline à jour', 'Comptes qualifiés, contacts réalisés', '[FIT §6.2]'),
    ('16.2 Traitement des demandes entrantes', 'Ne perdre aucune demande et répondre vite.',
     'Appel, message WhatsApp, email, formulaire, réseaux sociaux', 'Enregistrement unique dans l\'outil de suivi, accusé de réception, orientation vers le pôle, première réponse',
     'Point d\'entrée unique (à désigner) [[V]]', 'Fiche prospect', 'Délai de première réponse', 'Proposition'),
    ('16.3 Qualification', 'Comprendre le besoin et orienter vers la bonne offre.',
     'Prospect enregistré', 'Échange, objectif, niveau, contraintes, budget, décideur, pôle concerné',
     'Pôle concerné ou commercial', 'Fiche de qualification', 'Prospects qualifiés', '[FIT §3.1, §6.2]'),
    ('16.4 Proposition commerciale', 'Formuler une offre claire, conforme aux grilles et aux règles de validation.',
     'Prospect qualifié', 'Choix de la formule, chiffrage, validation si hors grille, envoi, relance',
     'Pôle ou commercial ; DG si hors grille', 'Proposition, devis', 'Propositions envoyées, délai d\'envoi', '[FIT §3.3]'),
    ('16.5 Contractualisation', 'Sécuriser l\'engagement des deux parties.',
     'Accord du client', 'Contrat ou bon de commande type, conditions de paiement, signature, archivage',
     'Pôle ; juridique pour les contrats non standard', 'Contrat signé', 'Contrats signés', '[FIT §3.3, §3.4]'),
    ('16.6 Réalisation des prestations', 'Délivrer la prestation selon les standards du pôle.',
     'Contrat signé, paiement selon conditions', 'Affectation de la ressource, planification, exécution, rapport',
     'Responsable de pôle', 'Rapports de séance, de session ou de mission', 'Prestations réalisées / planifiées', '[FIT §3.2] [ACA §V]'),
    ('16.7 Contrôle qualité', 'Garantir un niveau constant et détecter les écarts.',
     'Prestation réalisée', 'Vérification des rapports, enquêtes de satisfaction, contrôles inopinés, audits',
     'Qualité ; responsables de pôles', 'Registre des écarts, actions correctives', 'Satisfaction, incidents', '[ACA §V]'),
    ('16.8 Facturation et encaissement', 'Facturer juste et encaisser à temps.',
     'Prestation validée, échéance contractuelle', 'Émission de la facture, envoi, suivi du paiement, relance, lettrage',
     'Finance', 'Facture, état des encaissements', 'Délai moyen d\'encaissement', 'Proposition'),
    ('16.9 Suivi client', 'Transformer une première prestation en relation durable.',
     'Prestation en cours ou terminée', 'Bilan, suivi de progression, proposition de renouvellement, vente croisée',
     'Pôle ; commercial pour les comptes multi-pôles', 'Bilan client', 'Taux de renouvellement', '[FIT §3.1, §6.3]'),
    ('16.10 Gestion des réclamations', 'Traiter chaque insatisfaction rapidement et en tirer une leçon.',
     'Réclamation d\'un client', 'Enregistrement, accusé de réception, analyse, réponse, action corrective, clôture',
     'Responsable de pôle ; qualité', 'Registre des réclamations', 'Réclamations traitées dans les délais', 'Proposition'),
    ('16.11 Reporting', 'Donner à chaque niveau l\'information utile pour décider.',
     'Calendrier de gouvernance', 'Saisie des données, fiches de pôles, consolidation, présentation',
     'Responsables de pôles ; finance ; DG', 'Fiches mensuelles, tableau de bord consolidé', 'Respect des délais de reporting', '[ACA §XI] [FIT §7]'),
    ('16.12 Amélioration continue', 'Corriger durablement ce qui ne fonctionne pas.',
     'Écart, réclamation, incident, retour d\'expérience', 'Analyse des causes, plan d\'actions, mise en œuvre, vérification de l\'efficacité',
     'Qualité ; pilote du processus concerné', 'Plan d\'amélioration', 'Actions clôturées dans les délais', '[ACA §V]'),
]


def chap16(d, F):
    d.h(2, '16. Processus de fonctionnement du groupe', label='Chapitre 16 · Processus', page_break=True)
    d.chapeau("Douze processus communs à tous les pôles, du premier contact à l'amélioration continue. Chaque pôle les décline selon ses procédures "
              "propres ; les processus détaillés de Fitness et d'Academy figurent aux chapitres 5 et 6.")
    d.status('PROPOSITION', "Les processus de groupe sont proposés à partir des processus documentés de Fitness et d'Academy [FIT §3] [ACA §V].")
    d.figure(F['fig19_cartographie_processus'], 'Cartographie des processus : management, réalisation, support.')
    d.figure(F['fig18_processus_groupe'], 'Les douze processus de réalisation et de pilotage, enchaînés.')
    d.p("Chaque processus est décrit ci-dessous par son objectif, son déclencheur, ses étapes, son pilote, son livrable et son indicateur.", keep=True)
    for t, obj, decl, et, pil, liv, ind, src in PROC:
        d.h(4, t)
        d.kv([['Objectif', obj], ['Déclencheur', decl], ['Étapes', et], ['Pilote', pil], ['Livrable', liv],
              ['Indicateur', ind], ['Fondement', src if src != 'Proposition' else 'Proposition du présent document']],
             widths=(3.0, 14.0), size=8.2)


def chap17(d, F):
    d.h(2, '17. Indicateurs de performance', label='Chapitre 17 · Pilotage', page_break=True)
    d.chapeau("Peu d'indicateurs, bien définis, suivis au bon rythme. Les cibles chiffrées ne sont fixées que lorsqu'une décision ou une donnée "
              "permet de les justifier, comme le pose le dossier Fitness [FIT §7].")
    d.figure(F['fig23_matrice_pilotage'], 'Matrice de pilotage : qui regarde quoi, à quel rythme.')
    d.h(3, '17.1 Indicateurs de la Direction générale')
    d.table(['Indicateur', 'Définition et calcul', 'Fréquence', 'Responsable', 'Utilité'], [
        ['Chiffre d\'affaires consolidé', 'Somme du chiffre d\'affaires facturé par les pôles, hors facturation interne', 'Mensuelle', 'Finance', 'Mesurer la croissance'],
        ['Écart au budget', '(Réalisé - budget) / budget, par pôle', 'Mensuelle', 'Finance', 'Détecter les dérives'],
        ['Trésorerie disponible', 'Solde bancaire et caisse ; prévision à 13 semaines', 'Hebdomadaire', 'Finance', 'Prévenir les tensions'],
        ['Marge par pôle', 'Chiffre d\'affaires - coûts directs, en valeur et en %', 'Mensuelle', 'Finance', 'Orienter les priorités'],
        ['Créances échues', 'Montant des factures non payées à échéance', 'Mensuelle', 'Finance', 'Protéger la trésorerie'],
        ['Clients multi-pôles', 'Clients ayant acheté à au moins deux pôles', 'Trimestrielle', 'Commercial', 'Mesurer l\'intégration'],
        ['Satisfaction globale', 'Moyenne pondérée des notes de satisfaction des pôles', 'Trimestrielle', 'Qualité', 'Suivre la promesse de marque'],
        ['Avancement de la feuille de route', 'Jalons atteints / jalons prévus', 'Trimestrielle', 'DG', 'Tenir le cap'],
    ], [3.4, 5.4, 2.2, 2.3, 3.7], size=7.8, caption='Indicateurs de la Direction générale (proposition). Cibles à fixer. [[V]]')
    d.h(3, '17.2 Indicateurs des pôles')
    d.table(['Pôle', 'Indicateurs', 'Source'], [
        ['Fitness', 'Clients actifs, séances réalisées, coachs actifs, taux de fidélisation, satisfaction, qualité et régularité, taux de conversion, '
                    'chiffre d\'affaires par activité, pipeline entreprises, performance par quartier', '[FIT §7.1, §7.2]'],
        ['Academy', "Offre développée, sessions, participants, remplissage, achèvement, résultats d'évaluation, satisfaction, formateurs mobilisés, "
                    "clients accompagnés, partenariats, chiffre d'affaires et marge", '[ACA §XI]'],
        ['Events', 'Événements réalisés, participants, satisfaction, résultat par événement, couverture sponsoring, renouvellement des partenaires, incidents', 'Proposition (7.9)'],
        ['Security', 'Missions, incidents, couverture du dispositif, satisfaction des organisateurs, agents qualifiés, marge par mission, conformité', 'Proposition (8.10)'],
        ['Technology', "Clients équipés, taux d'adoption, revenus récurrents, tickets de support, incidents de sécurité des données, usage interne", 'Proposition (9.9)'],
    ], [2.4, 11.4, 3.2], caption='Synthèse des indicateurs par pôle (détails aux chapitres 5 à 9).')
    d.h(3, '17.3 Indicateurs des fonctions transversales')
    d.table(['Domaine', 'Indicateur', 'Calcul', 'Fréquence', 'Responsable'], [
        ['Commercial', 'Taux de conversion', 'Clients signés / prospects qualifiés', 'Mensuelle', 'Commercial'],
        ['Commercial', 'Pipeline', 'Comptes par étape et valeur estimée', 'Hebdomadaire', 'Commercial'],
        ['Marketing', 'Prospects par canal', 'Nombre de prospects selon leur origine', 'Mensuelle', 'Marketing'],
        ['Marketing', 'Coût d\'acquisition client', 'Dépenses d\'acquisition / nouveaux clients', 'Mensuelle', 'Marketing, finance'],
        ['Finance', 'Délai moyen d\'encaissement', 'Moyenne des jours entre facture et paiement', 'Mensuelle', 'Finance'],
        ['Finance', 'Respect du budget', 'Dépenses réalisées / budget', 'Mensuelle', 'Finance'],
        ['Ressources humaines', 'Taux de couverture des besoins', 'Missions pourvues / demandées', 'Mensuelle', 'RH'],
        ['Ressources humaines', 'Rotation des intervenants', 'Départs / effectif moyen', 'Trimestrielle', 'RH'],
        ['Qualité', 'Réclamations traitées dans les délais', 'Réclamations clôturées à temps / reçues', 'Mensuelle', 'Qualité'],
        ['Qualité', 'Satisfaction client', 'Note moyenne des enquêtes', 'Mensuelle', 'Qualité, pôles'],
    ], [2.9, 3.7, 5.0, 2.4, 3.0], size=7.8, caption='Indicateurs des fonctions transversales (proposition). Cibles à fixer. [[V]]')
    d.callout('Comment fixer les cibles', [
        "Mesurer d'abord : trois mois de données réelles avant toute cible, sauf décision explicite de la Direction.",
        "Fixer ensuite des cibles par pôle, validées en revue trimestrielle, et les reporter dans le tableau de suivi des objectifs (annexe J).",
        "Exception documentée : les repères du programme pilote Fitness de trente jours (100 entreprises recensées, 30 enveloppes déposées, "
        "10 rendez-vous B2B, 2 000 flyers distribués, 50 prospects B2C qualifiés) sont des hypothèses proposées, à valider avant lancement [FIT §7.3]. [[V]]"], 'principe')
