from gbo_doc import *


def chap10(d, F):
    d.divider('03', 'Direction, fonctions et gouvernance',
              "Qui décide, qui fait quoi, comment les décisions circulent et comment l'organisation grandit sans se compliquer.",
              [('10', 'Direction générale, responsables de pôles et fonctions transversales'), ('11', 'Gouvernance et mode de pilotage')])
    d.h(2, '10. Direction générale, responsables de pôles et fonctions transversales', label='Chapitre 10 · Organisation')
    d.chapeau("Les dossiers décrivent l'intérieur de chaque pôle. Aucun ne décrit le sommet du groupe ni les fonctions communes. Ce chapitre "
              "propose ce cadre, en distinguant ce qu'il faut dès le démarrage de ce qui viendra avec le volume.")
    d.status('PROPOSITION', "L'ensemble du chapitre est une proposition d'organisation. Seuls les organigrammes des pôles et le principe de mutualisation "
             "des fonctions support proviennent des sources [FIT §2.2] [ACA §IV] [EVE §VI] [SEC §IV] [TEC §V].")
    d.figure(F['fig02_organigramme_general'], 'Organigramme fonctionnel cible de GBÔ AFRICA GROUP.', width=16.6)
    d.h(3, '10.1 Principes d\'organisation')
    d.numbered([
        "**Organiser par fonctions, pas par postes.** Une fonction est une responsabilité. Au démarrage, une même personne peut en cumuler "
        "plusieurs, ce que prévoient déjà les dossiers Fitness et Academy [FIT §2.2] [ACA §IV].",
        "**Mutualiser avant de créer.** Finance, juridique, systèmes d'information, ressources humaines et qualité sont portés par le groupe et "
        "servent tous les pôles, comme le recommande le dossier Academy [ACA §IV].",
        "**Un responsable unique par pôle.** Il répond de l'activité, de la qualité, du budget et des indicateurs de son pôle devant la Direction générale.",
        "**Un pilote unique par client et par projet.** Lorsqu'un projet mobilise plusieurs pôles, un seul pôle pilote et parle au client (chapitre 15).",
        "**Grandir par paliers.** Une fonction ou un poste n'est créé que lorsque le volume d'activité le justifie, au rythme des projets réellement "
        "engagés [TEC §V]."])
    d.h(3, '10.2 La Direction générale')
    d.p("La Direction générale porte la stratégie du groupe et garantit la cohérence entre les pôles. Son identité, sa composition et ses "
        "pouvoirs statutaires ne figurent dans aucune source disponible. [[C]]")
    d.table(['Domaine', 'Responsabilités proposées'], [
        ['Stratégie', 'Définir les orientations, arbitrer les priorités entre pôles, valider la feuille de route et le budget annuel'],
        ['Architecture', 'Trancher les questions d\'architecture (statut de Technology, rattachements, créations d\'offres) et protéger la marque'],
        ['Ressources', 'Allouer les budgets, valider les recrutements et les engagements au delà des seuils délégués'],
        ['Pilotage', 'Présider les instances de gouvernance, suivre le tableau de bord consolidé, décider des actions correctives'],
        ['Représentation', 'Relations institutionnelles, grands partenaires, investisseurs, autorités (agréments)'],
        ['Contrôle', 'Veiller au respect des règles de validation, des engagements contractuels et de la conformité réglementaire'],
    ], [3.6, 13.4], caption='Responsabilités proposées pour la Direction générale. [[V]]')
    d.h(3, '10.3 Les responsables de pôles')
    d.p("Chaque pôle est confié à un responsable. Les intitulés diffèrent selon les dossiers (« Responsable de pôle » pour Fitness, Events et Security, "
        "« Coordination générale » pour Academy, « Pilotage et coordination » pour Technology) ; leur harmonisation est inscrite au registre des "
        "arbitrages. [[A]] Les personnes ne sont désignées dans aucune source. [[C]]")
    d.table(['Responsabilité commune', 'Contenu', 'Livrable'], [
        ['Activité', "Produire les prestations du pôle selon les standards définis", 'Planning, rapports d\'activité'],
        ['Qualité', 'Faire respecter les procédures, traiter les incidents et réclamations du pôle', 'Registre des incidents'],
        ['Équipes', 'Animer le vivier (coachs, formateurs, agents) avec l\'appui des RH', 'Liste des ressources actives'],
        ['Budget', 'Proposer et suivre le budget du pôle, engager dans la limite de sa délégation', 'Suivi budgétaire mensuel'],
        ['Commercial', "Développer l'activité du pôle en coordination avec la fonction commerciale du groupe", 'Pipeline du pôle'],
        ['Reporting', 'Renseigner les indicateurs du pôle et préparer les instances', 'Fiche de reporting mensuelle (annexe F)'],
    ], [3.4, 8.6, 5.0], caption='Socle de responsabilités commun aux responsables de pôles. [[V]]')
    d.h(3, '10.4 Les fonctions transversales')
    d.figure(F['fig10_fonctions_transversales'], 'Les neuf fonctions transversales au service des pôles.')
    d.p("Le tableau suivant précise, pour chaque fonction, sa mission, ses principales responsabilités, ses interactions, ses livrables et "
        "un indicateur de suivi. Il sert de base aux futures fiches de poste.", keep=True)
    d.table(['Fonction', 'Mission et responsabilités', 'Interactions', 'Livrables', 'Indicateur'], [
        ['Administration générale', 'Organiser le fonctionnement courant : courrier, archives, moyens généraux, gestion documentaire', 'Tous les pôles', 'Registre documentaire, procédures', 'Délai de traitement des demandes'],
        ['Finance et comptabilité', 'Budget, trésorerie, facturation, recouvrement, comptabilité, analyse des marges', 'DG, pôles, expert-comptable', 'Tableau de trésorerie, états mensuels', 'Délai moyen d\'encaissement'],
        ['Ressources humaines', 'Recrutement, contrats, viviers, intégration, évaluation, paie et obligations sociales', 'Pôles, juridique, finance', 'Dossiers du personnel, plan de recrutement', 'Postes pourvus dans les délais'],
        ['Juridique et conformité', 'Contrats types, agréments, protection des données, assurances, veille réglementaire', 'Security, Academy, Technology', 'Bibliothèque de contrats, registre des agréments', 'Agréments et assurances à jour'],
        ['Marketing et communication', 'Marque, contenus, réseaux sociaux, site, campagnes, génération de prospects', 'Pôles, commercial, commission CRE', 'Plan de communication, calendrier éditorial', 'Prospects générés par canal'],
        ['Commercial', 'Prospection B2B, grands comptes, propositions multi-pôles, outil de suivi commercial', 'Pôles, marketing, finance', 'Pipeline consolidé, propositions', 'Taux de conversion'],
        ["Systèmes d'information", 'Outils de gestion, formulaires, automatisations, sécurité des données', 'Technology, tous les pôles', 'Inventaire des outils, accès', 'Disponibilité des outils'],
        ['Achats et logistique', 'Fournisseurs, matériel, tenues, stocks, prestataires', 'Fitness, Events, Security', 'Référentiel fournisseurs', 'Commandes livrées à temps'],
        ['Qualité et contrôle interne', 'Standards, audits, réclamations, amélioration continue, respect des circuits de validation', 'Tous les pôles, DG', 'Rapport qualité trimestriel', 'Réclamations traitées dans les délais'],
    ], [2.9, 5.0, 2.9, 3.3, 2.9], size=7.8, caption='Fiches synthétiques des fonctions transversales. Indicateurs proposés, cibles à fixer. [[V]]')
    d.callout('La commission Communication et Relations extérieures', [
        "Les dossiers Events et Security citent une « commission Communication et Relations extérieures » du groupe, chargée de mutualiser les "
        "relations avec l'extérieur (partenariats, sponsoring, visibilité) [EVE §VI] [SEC §IV]. Sa composition, son mandat et son articulation avec "
        "la fonction marketing ne sont pas formalisés. [[A]]",
        "Proposition : la rattacher à la fonction marketing et communication, avec un mandat écrit, un responsable désigné et une réunion mensuelle "
        "avec les pôles concernés."], 'decision')
    d.h(3, '10.5 Trois stades d\'organisation')
    d.figure(F['fig03_trajectoire_organisation'], "De l'organisation de démarrage à l'organisation cible.")
    d.table(['Fonction', 'Démarrage', 'Intermédiaire', 'Cible'], [
        ['Direction générale', 'Assure aussi finance et arbitrages commerciaux', 'Se recentre sur stratégie et partenariats', 'Pilotage stratégique, comité de direction'],
        ['Responsables de pôles', 'Fitness dédié ; autres pôles avec cumul possible', 'Un responsable par pôle actif', 'Responsables pilotant objectifs et budgets'],
        ['Finance et comptabilité', 'DG et expert-comptable externe', 'Fonction identifiée (temps partiel ou plein)', 'Fonction complète, contrôle de gestion'],
        ['Ressources humaines', 'DG avec appui externe ponctuel', 'Référent RH', 'Fonction RH structurée'],
        ['Juridique et conformité', 'Conseil externe à la demande', 'Référent conformité (agréments, données)', 'Fonction juridique et conformité'],
        ['Marketing et communication', 'Mutualisé, porté par la commission CRE', 'Coordination marketing groupe', 'Équipe marketing et contenus'],
        ['Commercial', 'Porté par Fitness et la DG', 'Fonction commerciale groupe (B2B)', 'Équipe commerciale, grands comptes'],
        ["Systèmes d'information", 'Outils simples, appui de Technology', 'Outil de suivi commercial et de gestion partagé', 'Système intégré, données consolidées'],
        ['Qualité et contrôle interne', 'Responsables de pôles', 'Référent qualité', 'Fonction qualité et contrôle interne'],
    ], [3.4, 4.5, 4.5, 4.6], size=7.8, caption="Trajectoire proposée par fonction. Le passage d'un stade à l'autre dépend du volume d'activité, pas d'une date. [[V]]")
    d.callout('Critères de passage proposés', [
        "Vers l'organisation intermédiaire : plusieurs pôles en activité commerciale régulière, volume de facturation qui dépasse la capacité de suivi de la DG, "
        "premiers comptes entreprises multi-pôles.",
        "Vers l'organisation cible : budgets par pôle tenus sur plusieurs trimestres, reporting consolidé fiable, projet d'expansion géographique engagé.",
        "Les seuils chiffrés correspondants (effectifs, chiffre d'affaires) sont à fixer par la Direction. [[V]]"], 'principe')


def chap11(d, F):
    d.h(2, '11. Gouvernance et mode de pilotage', label='Chapitre 11 · Gouvernance', page_break=True)
    d.chapeau("Une gouvernance simple : quatre rendez-vous réguliers, des délégations écrites, un registre des décisions. L'objectif est que "
              "chacun sache qui décide, sur quoi, et où trouver la trace de la décision.")
    d.status('PROPOSITION', "Aucune source ne décrit la gouvernance du groupe. Les dossiers prévoient seulement un suivi hebdomadaire de l'activité "
             "commerciale Fitness et un reporting par pôle [FIT §6.3, §7] [ACA §IV] [TEC §V]. Le dispositif ci-dessous est proposé.")
    d.figure(F['fig04_gouvernance'], 'Les quatre niveaux de gouvernance proposés.')
    d.h(3, '11.1 Les instances')
    d.table(['Instance', 'Composition proposée', 'Rôle'], [
        ['Direction générale', 'Dirigeant(s) du groupe [[C]]', 'Décide, arbitre, valide au delà des délégations'],
        ['Comité de direction', 'DG, responsables de pôles, responsables des fonctions clés (finance, commercial)', 'Coordonne, suit la performance, prépare les arbitrages'],
        ['Commission Communication et RE', 'À définir [[A]]', 'Mutualise partenariats, sponsoring et visibilité [EVE §VI]'],
        ['Comités de pôle', 'Responsable de pôle et son équipe', 'Organise l\'activité, suit le planning et la qualité'],
    ], [4.0, 7.0, 6.0], caption='Instances de gouvernance proposées.')
    d.h(3, '11.2 Les quatre réunions de gouvernance')
    d.table(['', 'Hebdomadaire', 'Mensuelle', 'Trimestrielle', 'Annuelle'], [
        ['Nom', 'Réunion opérationnelle de pôle', 'Comité de pilotage', 'Revue de performance', 'Revue stratégique'],
        ['Participants', 'Responsable de pôle, équipe ; DG si besoin', 'DG, responsables de pôles, finance', 'Comité de direction', 'DG, comité de direction, conseils externes si besoin'],
        ['Objectifs', 'Planning, activité, pipeline, incidents, qualité', 'Tableau de bord consolidé, trésorerie, plan d\'actions', 'Écarts aux objectifs, risques, arbitrages de ressources', 'Orientations, budget, feuille de route, organisation'],
        ['Durée indicative', '45 à 60 minutes', '2 heures', 'Une demi-journée', 'Une journée'],
        ['Documents préparatoires', 'Planning, pipeline, liste des incidents', 'Fiches de reporting des pôles, état de trésorerie', 'Tableau de bord trimestriel, registre des risques', 'Bilan de l\'exercice, projets de budget et de feuille de route'],
        ['Livrables', 'Liste d\'actions de la semaine', 'Compte rendu, décisions, plan d\'actions', 'Compte rendu, objectifs ajustés, registre des risques mis à jour', 'Budget et feuille de route validés, objectifs annuels'],
    ], [2.9, 3.5, 3.5, 3.5, 3.6], size=7.8, caption='Calendrier de gouvernance proposé. [[V]]')
    d.figure(F['fig26_calendrier_pilotage'], "Calendrier type sur un exercice (M1 à M12).", width=16.6)
    d.h(3, '11.3 Circuit de validation et délégations')
    d.p("Le principe proposé : toute décision qui engage le groupe (dépense, contrat, prix, recrutement, partenariat, communication externe) suit un "
        "circuit écrit, avec un niveau de validation fixé à l'avance. Les seuils sont à définir par la Direction ; l'annexe D fournit la matrice à compléter.")
    d.table(['Type de décision', 'Proposé par', 'Validé par', 'Seuil'], [
        ['Dépense courante dans le budget', 'Responsable de pôle', 'Responsable de pôle', 'Jusqu\'à [montant à fixer] [[V]]'],
        ['Dépense hors budget ou au delà du seuil', 'Responsable de pôle', 'Direction générale', 'Au delà du seuil [[V]]'],
        ['Prix hors grille, remise exceptionnelle', 'Commercial ou pôle', 'Direction générale', 'Toute remise hors règles publiées'],
        ['Contrat client standard', 'Pôle', 'Responsable de pôle', 'Modèle validé par le juridique'],
        ['Contrat non standard, partenariat', 'Pôle ou commercial', 'Direction générale après avis juridique', 'Systématique'],
        ['Recrutement, engagement de vacataires', 'Responsable de pôle', 'DG (recrutement) ; pôle (vacation dans le budget)', '[[V]]'],
        ['Communication externe, usage de la marque', 'Pôle ou marketing', 'Marketing, DG pour les sujets institutionnels', 'Systématique'],
        ['Annonce d\'un agrément ou d\'un partenariat', 'Pôle', 'Direction générale', 'Uniquement après obtention ou signature'],
    ], [5.2, 3.4, 4.6, 3.8], caption='Circuit de validation proposé.')
    d.h(3, '11.4 Prévention et résolution des conflits')
    d.numbered([
        "**Conflit de périmètre entre pôles** (qui pilote un projet, qui porte un client) : application des règles du chapitre 15 ; à défaut, arbitrage du comité de pilotage mensuel.",
        "**Conflit de ressources** (un coach demandé par deux pôles, un budget partagé) : priorité au contrat client déjà signé, puis arbitrage du responsable concerné, puis de la DG.",
        "**Désaccord sur un prix interne** : application des clés de facturation interne du chapitre 12 ; à défaut, arbitrage de la finance, puis de la DG.",
        "**Conflit avec un client ou un partenaire** : traitement par le pôle pilote, escalade vers la DG au delà d'un délai ou d'un enjeu fixés. [[V]]"])
    d.h(3, '11.5 Reporting, risques et contrôle interne')
    d.p("Le reporting suit un principe : une donnée est saisie une fois, au plus près de l'activité, et remonte sans ressaisie. Chaque pôle "
        "transmet une fiche mensuelle (annexe F) avant le comité de pilotage ; la finance y ajoute la trésorerie et les marges ; le tableau de bord "
        "consolidé (annexe E) est présenté à la DG.")
    d.table(['Dispositif', 'Contenu proposé', 'Responsable'], [
        ['Registre des décisions', 'Date, instance, décision, responsable, échéance, suivi (annexe G)', 'Secrétariat des instances'],
        ['Registre des risques', 'Risques du chapitre 19, cotation, actions, revue trimestrielle (annexe I)', 'Qualité et contrôle interne'],
        ['Contrôles clés', 'Double validation des paiements au delà d\'un seuil, rapprochement bancaire mensuel, contrôle des séances avant facturation', 'Finance'],
        ['Séparation des tâches', 'La personne qui engage une dépense n\'est pas celle qui la paie', 'Finance, DG'],
        ['Gestion documentaire', 'Arborescence commune, nommage des fichiers, versions, archivage des contrats et agréments', 'Administration générale'],
    ], [4.0, 9.4, 3.6], caption='Dispositifs de maîtrise proposés.')
    d.callout('Règle de nommage proposée pour les documents', [
        'GBO_[PÔLE]_[TYPE]_[OBJET]_[AAAA-MM-JJ]_v[n]  (exemple : GBO_FIT_CR_ComitePilotage_2027-01-15_v1)',
        "Codes de pôles : GRP (groupe), FIT, ACA, EVE, SEC, TEC. Types : CR (compte rendu), CTR (contrat), DEV (devis), FAC (facture), RPT (reporting), PRC (procédure)."], 'principe')
