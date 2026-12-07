from gbo_doc import *


def chap6(d, F):
    d.h(2, '6. GBÔ ACADEMY', label='Chapitre 06 · Pôle public', page_break=True)
    d.chapeau("Le pôle de la formation et de la professionnalisation. Sa raison d'être : « élever le niveau de professionnalisme du secteur "
              "en formant mieux celles et ceux qui l'animent » [ACA Introduction].")
    d.kv([
        ['Statut', 'Pôle public [CHA] ; dossier de structuration présenté comme une proposition [ACA]'],
        ['Domaines', 'Formation initiale, perfectionnement, compétences spécialisées, équipes de salles, organisations, parcours, formations co-construites [ACA §III]'],
        ['Publics', 'Futurs professionnels, coachs en activité, salles de sport, entreprises, organisations sportives [ACA §I]'],
        ['Maturité', 'Offre de lancement proposée, non arrêtée ; aucune formation, aucun agrément, aucun partenariat présenté comme acquis'],
        ['Responsable', 'Coordination générale et pédagogie à désigner [ACA §IV] [[V]]'],
        ['Points ouverts', 'Offre de lancement, prix, agrément METFPA, éligibilité FDFP, données de marché [[C]]'],
    ], caption="Fiche d'identité de GBÔ Academy.")
    d.h(3, '6.1 Présentation, raison d\'être et mission')
    d.p("GBÔ Academy conçoit, organise et délivre des programmes de formation pour les coachs, les professionnels du fitness et les organisations "
        "qui ont besoin de compétences sportives structurées [ACA §I]. Elle ne se définit pas par un catalogue mais par une intention : "
        "transformer l'énergie et la passion de professionnels souvent formés sur le tas « en compétences vérifiables, utiles sur le terrain et "
        "valorisables sur le marché du travail ». Sa mission reprend celle du groupe ; sa vision est de devenir un acteur de référence de la "
        "formation aux métiers du sport, d'abord en Côte d'Ivoire puis à l'échelle régionale.")
    d.h(3, '6.2 Positionnement, environnement et objectifs')
    d.p("Le positionnement est celui d'« un pôle de compétences intégré à un écosystème sportif, capable de former des professionnels "
        "directement opérationnels » [ACA Synthèse]. Le dossier identifie un environnement favorable, avec des sources externes qu'il référence.")
    d.table(['Facteur', 'Constat du dossier Academy', 'Statut'], [
        ['Cadre public', "La formation professionnelle relève du METFPA, qui encadre les établissements privés par un régime d'agrément et a engagé en 2025 une évaluation et un classement des établissements privés [ACA §II, réf. 1]", 'Source externe citée'],
        ['Financement', "Le FDFP finance la formation initiale et continue grâce à la taxe d'apprentissage et à la taxe additionnelle à la formation professionnelle continue [ACA §II, réf. 3]", 'Taux et modalités [[C]]'],
        ['Marché', "La pratique sportive progresse plus vite que l'offre de formation structurée aux métiers du coaching", 'Ampleur chiffrée [[C]]'],
        ['Contraintes', "Capacité de paiement des clients, exigences d'agrément, disponibilité de formateurs fiables, besoin de preuves", 'Documenté [ACA §II]'],
    ], [2.8, 10.6, 3.6], caption="Environnement de GBÔ Academy. Les références [1] à [5] du dossier Academy sont reprises en annexe M.")
    d.callout('Orientations structurantes [ACA Synthèse]', [
        "Trois familles d'offre : formation initiale, perfectionnement continu des coachs, accompagnement des organisations.",
        "Démarrer avec une structure légère et mutualiser les fonctions support avec le groupe.",
        "Faire du financement FDFP un levier commercial central pour l'offre aux entreprises et organisations.",
        "Rechercher la crédibilité institutionnelle par étapes, sans jamais présenter une certification comme acquise avant son obtention.",
        "Piloter dès le départ par des indicateurs simples et une démarche qualité continue."], 'principe')
    d.h(3, '6.3 Activités et offre de services')
    d.table(['Domaine', 'Public visé', 'Finalité'], [
        ['Formation initiale', 'Futurs professionnels', 'Donner des bases solides et reconnues'],
        ['Perfectionnement et formation continue', 'Coachs en activité', 'Actualiser et approfondir les compétences'],
        ['Compétences spécialisées', 'Professionnels confirmés', 'Se différencier sur des expertises précises'],
        ['Formation des équipes de salles', 'Salles de sport', 'Homogénéiser et élever le niveau des équipes'],
        ['Accompagnement des organisations', 'Structures sportives, entreprises', 'Structurer les compétences et les pratiques'],
        ['Parcours de progression', 'Tous publics', 'Construire une trajectoire dans le temps'],
        ['Formations co-construites', 'Avec experts et partenaires', 'Apporter une expertise rare ou labellisée'],
    ], [5.4, 5.0, 6.6], caption="Les sept domaines d'intervention de GBÔ Academy [ACA §III].")
    d.p("Pour le lancement, le dossier propose trois axes resserrés : **un socle pour les coachs** (formation de base et un ou deux modules de "
        "perfectionnement), **une offre pour les salles** (accueil, encadrement, sécurité des pratiques, relation client) et **une offre entreprises "
        "sur mesure** (sport, bien-être et santé au travail, pensée pour être éligible au FDFP). Le détail des contenus, durées et prix sera arrêté "
        "lors de la construction pédagogique [ACA §III]. [[V]]")
    d.callout('Principe directeur de l\'offre', "« Mieux vaut peu de formations réellement excellentes qu'un catalogue large et superficiel. » [ACA §III]", 'dark')
    d.h(3, '6.4 Segments de clientèle')
    d.table(['Segment', 'Canal principal', 'Message clé', 'Priorité'], [
        ['Entreprises', 'Prospection directe, réseau GBÔ', 'Compétences et financement possible (FDFP)', 'Lancement'],
        ['Salles de sport', 'Relation GBÔ Fitness, visites', 'Des équipes mieux formées, des clients fidélisés', 'Lancement'],
        ['Coachs en activité', 'Réseaux sociaux, communauté', 'Se perfectionner, se différencier', 'Lancement'],
        ['Particuliers en reconversion', 'Contenus, événements', 'Un métier, des bases solides', 'Second temps'],
    ], [3.8, 4.4, 5.6, 3.2], caption='Segments, canaux et messages de GBÔ Academy [ACA §VIII].')
    d.h(3, '6.5 Organisation, responsabilités et ressources humaines')
    d.figure(F['fig06_org_academy'], 'Organigramme fonctionnel de GBÔ Academy.', source='[ACA §IV]')
    d.table(['Fonction', 'Responsabilités', 'Au lancement'], [
        ['Coordination générale', 'Pilotage, budget, partenariats, reporting', 'Indispensable'],
        ['Direction pédagogique', 'Programmes, objectifs, qualité des contenus', 'Indispensable'],
        ['Gestion des formateurs', 'Identification, sélection, encadrement', 'Indispensable'],
        ['Administration et apprenants', 'Inscriptions, dossiers, logistique', 'Indispensable (allégée)'],
        ['Développement commercial', 'Clients, organisations, offres', 'Indispensable'],
        ['Communication et marketing', 'Marque, visibilité, contenus', 'Partiellement mutualisée'],
        ['Partenariats et relations institutionnelles', 'Alliances, agréments, international', 'Progressive'],
        ['Suivi qualité et évaluation', 'Mesure, satisfaction, amélioration', 'Intégrée dès le départ'],
    ], [5.2, 7.4, 4.4], caption='Les huit fonctions de GBÔ Academy [ACA §IV]. Elles ne correspondent pas à huit postes.')
    d.p("La ressource déterminante est le **vivier de formateurs** : plutôt que de salarier un corps enseignant dès le départ, l'Academy "
        "constitue un réseau de formateurs vacataires et de partenaires sélectionnés sur leur expertise, leur pédagogie et leur fiabilité, "
        "mobilisés selon les sessions. Espaces et matériel sont d'abord mobilisés auprès de partenaires et des salles accompagnées par Fitness "
        "[ACA §VI].")
    d.h(3, '6.6 Fonctionnement opérationnel et processus pédagogique')
    d.figure(F['fig16_process_academy'], "Le cycle d'une action de formation en douze étapes.", source='[ACA §V]')
    d.p("Trois mécanismes garantissent une qualité constante : la standardisation (programme, fiche d'objectifs, grille d'évaluation, "
        "questionnaire de satisfaction), l'évaluation systématique des acquis et de la satisfaction, et l'amélioration continue. Les documents de "
        "fin de formation sont délivrés « dans le strict respect du cadre applicable » : une attestation interne n'est jamais présentée comme un "
        "diplôme ou une certification reconnue [ACA §V].")
    d.h(3, '6.7 Stratégie commerciale')
    d.p("Deux segments concentrent la demande solvable au lancement : les **organisations** (accessibles par prospection directe et par "
        "l'écosystème GBÔ) et les **coachs en activité** (réseaux sociaux, bouche-à-oreille, communauté sportive). Le parcours d'inscription doit "
        "être simple et rapide ; la fidélisation passe par le suivi des anciens participants, des modules complémentaires et une communauté "
        "d'apprenants [ACA §VIII]. La règle de communication est intangible : on ne communique ni sur une formation qui n'existe pas encore, ni "
        "sur une reconnaissance non obtenue.")
    d.h(3, '6.8 Modèle économique : revenus, charges et besoins')
    d.p("Les revenus proviennent des inscriptions individuelles, des formations pour organisations (souvent les plus solvables et "
        "potentiellement finançables par le FDFP), des prestations sur mesure et, à terme, des programmes co-construits. Les coûts sont "
        "majoritairement variables au lancement : formateurs, espaces, supports, communication, administration, outils, partenariats [ACA §VII].")
    d.callout('Méthode de calcul proposée [ACA §VII]', [
        'Coût complet par session = coûts directs + quote-part de coûts indirects',
        'Coût par participant = coût complet de la session / nombre de participants',
        'Résultat d\'une session = (prix x nombre de participants) - coût complet',
        'Seuil de rentabilité (participants) = coût complet de la session / prix par participant',
        "Aucun coût, prix ou volume réel n'est établi : les trois scénarios (prudent, central, volontariste) seront chiffrés une fois ces paramètres arrêtés. [[C]]"], 'principe')
    d.table(['Catégorie', 'Au lancement', 'À développer ensuite'], [
        ['Humain', 'Noyau coordination et pédagogie, réseau de formateurs vacataires', 'Renfort progressif, experts associés'],
        ['Espaces', 'Salles partenaires, locations ponctuelles', 'Lieu dédié selon le volume'],
        ['Matériel', "Mobilisation de l'existant", 'Investissements ciblés'],
        ['Pédagogie', 'Supports types réutilisables', 'Bibliothèque de programmes'],
        ['Numérique', 'Outils simples de gestion et de communication', 'Plateforme de formation à distance'],
    ], [3.0, 7.0, 7.0], caption='Ressources et moyens de GBÔ Academy [ACA §VI].')
    d.h(3, '6.9 Indicateurs de performance')
    d.table(['Indicateur', 'Utilité', 'Méthode', 'Fréquence'], [
        ['Offre développée', "Richesse de l'offre", 'Nombre de formations prêtes', 'Mensuelle'],
        ['Sessions organisées', "Volume d'activité", 'Décompte des sessions', 'Mensuelle'],
        ['Participants formés', 'Portée', 'Décompte des inscrits formés', 'Mensuelle'],
        ['Taux de remplissage', 'Rentabilité des sessions', 'Inscrits / capacité', 'Par session'],
        ["Taux d'achèvement", 'Qualité du parcours', 'Terminés / inscrits', 'Par session'],
        ["Résultats d'évaluation", 'Efficacité pédagogique', 'Scores aux évaluations', 'Par session'],
        ['Satisfaction', 'Qualité perçue', 'Enquête de fin', 'Par session'],
        ['Formateurs mobilisés', 'Capacité à délivrer', 'Décompte du vivier actif', 'Trimestrielle'],
        ['Clients accompagnés', 'Développement commercial', "Nombre d'organisations", 'Mensuelle'],
        ['Partenariats', 'Ancrage et crédibilité', "Nombre d'accords actifs", 'Trimestrielle'],
        ["Chiffre d'affaires et marge", 'Viabilité économique', 'Revenus et résultats', 'Mensuelle'],
    ], [4.2, 4.4, 5.4, 3.0], caption='Tableau de bord de GBÔ Academy [ACA §XI]. Indicateurs prioritaires : remplissage, satisfaction, résultats d\'évaluation.')
    d.h(3, '6.10 Partenariats, certifications et déploiement')
    d.table(['Niveau de reconnaissance', 'Ce que cela implique', 'Statut'], [
        ['Attestation interne GBÔ Academy', "Preuve de participation et d'acquis", 'Possible dès le lancement, dans le cadre autorisé'],
        ['Agrément national (METFPA)', "Reconnaissance d'organisme de formation", 'À instruire [ACA réf. 1] [[C]]'],
        ['Éligibilité au financement FDFP', 'Formations finançables pour les entreprises', 'À instruire [ACA réf. 3] [[C]]'],
        ['Partenariat ou label international', 'Référentiels et reconnaissance élargie (EREPS, ICREPs)', 'Pistes à explorer [ACA réf. 4, 5] [[C]]'],
    ], [5.0, 5.8, 6.2], caption='Niveaux de reconnaissance [ACA §IX]. Aucun n\'est acquis à ce jour.')
    d.table(['Période', 'Priorités', 'Résultat visé'], [
        ['Jours 1 à 30', "Cadrage, désignation des responsables, choix de l'offre de lancement", 'Cap clair et offre arrêtée'],
        ['Jours 31 à 60', 'Construction pédagogique, vivier de formateurs, premiers contacts partenaires et institutionnels', 'Programmes prêts, formateurs identifiés'],
        ['Jours 61 à 90', 'Mise en place administrative, communication de lancement, ouverture des inscriptions, préparation des sessions pilotes', 'Premières sessions planifiées'],
    ], [3.0, 9.4, 4.6], caption='Feuille de route de 90 jours proposée [ACA §X]. [[V]]')
    d.callout('Jalon de décision', "Le lancement commercial n'intervient qu'une fois réunis une offre validée, des formateurs mobilisables et un "
              "dispositif d'inscription opérationnel [ACA §X]. [[V]]", 'decision')
    d.h(3, '6.11 Perspectives et relations avec les autres pôles')
    d.p("Court terme : structurer et lancer en Côte d'Ivoire. Moyen terme : renforcer la présence nationale et étudier les opportunités UEMOA. "
        "Long terme : construire un réseau de formation à dimension africaine et intégrer le numérique [ACA §XII]. Au sein du groupe, l'Academy "
        "forme les coachs et les équipes des salles accompagnées par Fitness, partage avec Events et Security une logique de "
        "professionnalisation des intervenants et peut, à terme, concevoir des modules dédiés [ACA §I].")
    d.callout('Point de vigilance inter-pôles', "Le dossier Security indique que la création d'un centre de formation aux métiers de la "
              "sécurité privée est elle-même soumise à agrément (ministère de tutelle, DST, avis du ministre chargé de la formation "
              "professionnelle) [SEC §IX, réf. 4]. Tout module Academy destiné aux agents de sécurité doit donc être précédé d'une "
              "vérification de ce régime. [[C]]", 'alerte')


def chap7(d, F):
    d.h(2, '7. GBÔ EVENTS', label='Chapitre 07 · Pôle public', page_break=True)
    d.chapeau("Le pôle qui fait vivre le sport. « Là où les autres pôles développent des services, des compétences ou des technologies, "
              "GBÔ Event crée des moments » [EVE §I].")
    d.kv([
        ['Statut', 'Pôle public [CHA] ; dénomination à harmoniser (Events / Event) [[A]]'],
        ['Modèle', 'Mixte : événements propres et prestations pour des tiers [EVE §III]'],
        ['Domaines', 'Sportif, bien-être et fitness, corporate, activations de marques et sponsoring, communautaire [EVE §IV]'],
        ['Maturité', "Structure d'offre à activer : tous les domaines ne sont pas nécessairement déjà commercialisés ou réalisés [EVE §IV]"],
        ['Responsable', 'Responsable du pôle (personne à confirmer) [[C]]'],
        ['Points ouverts', "Coûts d'organisation, niveaux de participation, grilles de sponsoring, conditions de marché [EVE §VIII] [[C]]"],
    ], caption="Fiche d'identité de GBÔ Events.")
    d.h(3, '7.1 Présentation, raison d\'être et mission')
    d.p("GBÔ Events conçoit, organise et anime des événements sportifs et des expériences collectives autour du sport, du fitness et du "
        "bien-être. Sa vocation est double : vers l'extérieur, construire la notoriété du groupe et fédérer une communauté ; vers l'intérieur, "
        "offrir aux autres pôles un terrain d'expression concret. Il est « à la fois une vitrine et un point de convergence pour l'écosystème "
        "GBÔ » [EVE §I]. Sa mission : concevoir, organiser et animer des événements qui font vivre le sport et rassemblent les publics. Sa "
        "vision : devenir un repère de l'événementiel sportif [EVE §II].")
    d.h(3, '7.2 Positionnement : un modèle mixte')
    d.table(['Orientation', 'Objet', 'Rôle dans le modèle'], [
        ['Événements propres', 'Manifestations conçues et organisées par GBÔ', "Notoriété, communauté, opportunités de partenariat ; vitrine du savoir-faire"],
        ['Prestations pour des tiers', 'Services aux entreprises, marques, institutions, organisations', 'Valorise le savoir-faire, apporte une activité complémentaire, finance et professionnalise la capacité d\'organisation'],
    ], [3.8, 5.6, 7.6], caption='Les deux orientations de GBÔ Events [EVE §III]. Elles se nourrissent mutuellement.')
    d.h(3, '7.3 Domaines d\'intervention et offre de services')
    d.table(['Domaine', 'Contenu', 'Valeur ajoutée'], [
        ['Événements sportifs', 'Compétitions, tournois, challenges, rencontres', 'Cœur de l\'activité, premier vecteur de notoriété'],
        ['Bien-être et fitness', 'Séances collectives, journées fitness, activités de découverte', 'Formats accessibles qui élargissent l\'audience'],
        ['Corporate', 'Team building, journées sportives d\'entreprise, challenges interentreprises', 'Cohésion et engagement des équipes par le sport'],
        ['Activations de marques et sponsoring', 'Campagnes événementielles, visibilité des partenaires, opérations promotionnelles', 'Visibilité et expérience de marque mesurables'],
        ['Communautaire', 'Rassemblements, rencontres, animations', 'Fédérer les communautés, ancrer la marque dans la proximité'],
    ], [4.2, 6.6, 6.2], caption="Les cinq domaines et l'offre de GBÔ Events [EVE §IV, §VII].")
    d.h(3, '7.4 Segments de clientèle')
    d.table(['Public cible', 'Besoins auxquels GBÔ Events répond'], [
        ['Grand public et communautés sportives', 'Vivre des expériences sportives, se rassembler, appartenir à une communauté'],
        ['Entreprises', 'Renforcer la cohésion des équipes, animer des programmes sport et bien-être'],
        ['Marques et annonceurs', 'Gagner en visibilité, activer leur image par des expériences sportives'],
        ['Institutions et organisations', 'Organiser des manifestations sportives et des opérations événementielles'],
        ['Partenaires et sponsors', "Associer leur image à des événements fédérateurs et en mesurer les retombées"],
    ], [5.4, 11.6], caption='Publics de GBÔ Events [EVE §V]. Une entreprise peut être à la fois cliente et sponsor.')
    d.h(3, '7.5 Organisation, responsabilités et ressources humaines')
    d.figure(F['fig07_org_events'], 'Organigramme fonctionnel de GBÔ Events.', source='[EVE §VI]')
    d.p("Trois responsabilités couvrent la chaîne : le responsable du pôle (pilotage stratégique, coordination générale, partenariats) ; la "
        "coordination et production (préparation, logistique, réalisation : « la fonction qui transforme un concept en expérience réussie ») ; "
        "la communication et les relations partenaires (visibilité, prospection, sponsoring, suivi), en coordination avec la commission "
        "Communication et Relations extérieures du groupe, sans duplication [EVE §VI]. Les intervenants sportifs sont mobilisés auprès de Fitness, "
        "la sécurité auprès de Security.")
    d.h(3, '7.6 Fonctionnement opérationnel et processus de prestation')
    d.status('PROPOSITION', "Le dossier Events décrit le processus partenarial mais pas le processus de production d'un événement. Le déroulé ci-dessous est proposé.")
    d.table(['Étape', 'Contenu', 'Pôles mobilisés'], [
        ['1. Cadrage', 'Objectif, public, format, date, lieu, budget prévisionnel, propriétaire (événement propre ou client tiers)', 'Events'],
        ['2. Conception', 'Programme, expérience participant, besoins en intervenants, matériel, prestataires', 'Events, Fitness'],
        ['3. Montage économique', 'Budget détaillé, inscriptions, sponsoring, devis client, validation selon les seuils', 'Events, Finance, DG'],
        ['4. Sécurité et autorisations', "Évaluation des risques, dispositif de sécurité, autorisations administratives éventuelles [[C]]", 'Security, Juridique'],
        ['5. Production', 'Logistique, prestataires, planning, outils d\'inscription et de communication', 'Events, Technology'],
        ['6. Communication', 'Avant, pendant, après ; visibilité des partenaires', 'Events, Marketing, commission CRE'],
        ['7. Jour J', 'Coordination unique par Events ; chaque pôle dans son périmètre', 'Tous'],
        ['8. Bilan', 'Bilan financier, satisfaction, incidents, restitution des retombées aux partenaires', 'Events, Finance, Qualité'],
    ], [3.6, 9.8, 3.6], caption="Processus proposé de production d'un événement. [[V]]")
    d.figure(F['fig17_process_partenariat_events'], 'La démarche partenariale, de l\'identification à la valorisation des retombées.', source='[EVE §X]')
    d.h(3, '7.7 Stratégie commerciale, partenariats et sponsoring')
    d.p("Les partenariats et le sponsoring sont « un levier stratégique de développement » : ils financent les événements propres, en renforcent "
        "l'ampleur et la crédibilité et créent des relations durables. Les formes de contribution sont variées (financière, en nature, en visibilité). "
        "La dernière étape, la valorisation des retombées, est celle « qui transforme un sponsor ponctuel en partenaire fidèle » [EVE §X]. Les "
        "prestations pour des tiers se vendent par la démonstration : chaque événement propre réussi est une référence commerciale.")
    d.callout('Principe de la relation partenaire', "« La preuve des retombées, restituée honnêtement, vaut mieux que la promesse. » [EVE §X]", 'dark')
    d.h(3, '7.8 Modèle économique : revenus, charges et besoins')
    d.table(['Source de revenu', 'Logique'], [
        ['Prestations événementielles', 'Rémunère le savoir-faire lorsque le pôle conçoit et réalise des événements, pour le groupe ou pour des tiers'],
        ['Inscriptions et participations', 'Revenu lié à l\'audience et à la communauté des événements propres'],
        ['Sponsoring et partenariats', 'Valorise la visibilité offerte ; levier majeur de financement des événements propres'],
        ['Activations de marques', 'Rémunère les opérations conçues spécifiquement pour une marque'],
        ['Services pour des tiers', 'Diversifie l\'activité au delà des événements propres'],
    ], [5.0, 12.0], caption='Sources de revenus de GBÔ Events [EVE §VIII]. Aucun montant n\'est établi.')
    d.p("Pour passer à un modèle chiffré, il faut collecter les coûts réels d'organisation par type d'événement, les niveaux de participation "
        "attendus, les grilles de sponsoring et les conditions de marché [EVE §VIII] [[C]]. Les principales charges prévisibles sont les lieux, "
        "le matériel, les prestataires, les intervenants (Fitness), le dispositif de sécurité (Security), la communication et les assurances : "
        "elles doivent être budgétées événement par événement.")
    d.h(3, '7.9 Indicateurs de performance')
    d.status('PROPOSITION', 'Le dossier Events ne définit pas d\'indicateurs. Les indicateurs ci-dessous sont proposés ; cibles à fixer. [[V]]')
    d.table(['Indicateur', 'Définition et calcul', 'Fréquence'], [
        ['Événements réalisés', 'Nombre par type (propre, prestation, corporate)', 'Mensuelle'],
        ['Participants', 'Inscrits et présents par événement', 'Par événement'],
        ['Satisfaction participants', 'Note moyenne de l\'enquête post-événement', 'Par événement'],
        ['Résultat par événement', 'Recettes (inscriptions, sponsoring, facturation) - coûts complets', 'Par événement'],
        ['Taux de couverture sponsoring', 'Apports des partenaires / coût de l\'événement propre', 'Par événement'],
        ['Renouvellement des partenaires', 'Partenaires reconduits / partenaires de l\'année précédente', 'Annuelle'],
        ['Incidents', 'Nombre et gravité, en lien avec Security', 'Par événement'],
    ], [4.6, 9.4, 3.0], caption='Indicateurs proposés pour GBÔ Events.')
    d.h(3, '7.10 Perspectives et relations avec les autres pôles')
    d.p("Court terme : structurer les activités, consolider les événements propres, développer les prestations et prospecter des partenaires. "
        "Moyen terme : diversifier les formats, développer le portefeuille de clients et de partenaires, améliorer les capacités opérationnelles. "
        "Long terme : un acteur reconnu de l'événementiel sportif en Côte d'Ivoire, avec une perspective sous-régionale [EVE §XII].")
    d.table(['Pôle', 'Contribution aux événements de GBÔ Events [EVE §IX]'], [
        ['GBÔ FITNESS', 'Mobilisation des coachs, encadrement et animation des activités physiques'],
        ['GBÔ ACADEMY', 'Interventions pédagogiques et expertise en formation lorsque nécessaire'],
        ['GBÔ SECURITY', 'Sécurisation des événements, des participants et des accès'],
        ['GBÔ TECHNOLOGY', "Solutions numériques facilitant l'organisation, la communication et le suivi"],
    ], [3.6, 13.4], caption='GBÔ Events conserve le pilotage de l\'expérience ; chaque pôle intervient dans son périmètre.')


def chap8(d, F):
    d.h(2, '8. GBÔ SECURITY', label='Chapitre 08 · Pôle public', page_break=True)
    d.chapeau("Le pôle de la sécurité événementielle. Son métier : concevoir et mettre en œuvre des dispositifs adaptés à chaque "
              "rassemblement pour protéger les personnes, les installations et les accès [SEC §I].")
    d.kv([
        ['Statut', 'Pôle public [CHA] ; activité réglementée [SEC §IX]'],
        ['Prestations', 'Six prestations validées : sites, accès, flux, protection des personnes, incidents, coordination [SEC §III]'],
        ['Champ', "Tout type de rassemblement, au delà du sport : concerts, conférences, salons, cérémonies, grands événements publics [SEC §I]"],
        ['Maturité', 'En structuration ; aucune autorisation présentée comme obtenue [SEC À propos]'],
        ['Responsable', 'Responsable du pôle (personne à confirmer) [[C]]'],
        ['Points ouverts', "Agrément d'exercice, qualification des agents, grille tarifaire, prestations complémentaires [SEC §V, §IX] [[C]]"],
    ], caption="Fiche d'identité de GBÔ Security.")
    d.h(3, '8.1 Présentation, raison d\'être et mission')
    d.p("GBÔ Security est un pôle à part entière, dont la raison d'être est de garantir que les événements, portés par le groupe ou par des "
        "tiers, se déroulent dans des conditions de sécurité maîtrisées. Sa mission principale est de contribuer à la sécurité des personnes, "
        "des installations et des accès ; sa vision est de devenir un acteur reconnu de la sécurité événementielle en Côte d'Ivoire, puis "
        "d'étendre ses capacités au delà [SEC §II].")
    d.h(3, '8.2 Positionnement et objectifs')
    d.p("Le positionnement repose sur la capacité à **calibrer le dispositif** selon la nature, la taille et le niveau de risque de chaque "
        "événement, plutôt que d'appliquer un modèle unique. La proposition de valeur tient en trois points : des dispositifs adaptés, des "
        "équipes formées et professionnelles, une coordination étroite avec les organisateurs et, si nécessaire, avec les services de secours "
        "et les autorités [SEC §II]. Les objectifs stratégiques : structurer une organisation fiable, constituer un réseau de ressources "
        "qualifiées, professionnaliser les procédures, bâtir une réputation de sérieux.")
    d.callout('Point d\'attention de positionnement (proposition)', "Le champ de Security dépasse le sport (concerts, salons, cérémonies). "
              "Il est conforme au dossier validé [SEC §I] ; la communication devra toutefois rattacher clairement ce savoir-faire à la promesse du "
              "groupe, pour éviter de brouiller l'identité sportive de la marque. [[V]]", 'decision')
    d.h(3, '8.3 Activités et services')
    d.table(['Prestation', 'Contenu'], [
        ['Sécurisation des sites et installations', 'Surveillance des espaces de l\'événement, protection des zones sensibles'],
        ['Gestion des accès', 'Filtrage des entrées, contrôle des accréditations, orientation des participants'],
        ['Gestion des flux et du public', 'Organisation des mouvements, prévention des congestions'],
        ['Protection des personnes', 'Accompagnement sécuritaire des participants, organisateurs, intervenants, artistes, personnalités'],
        ['Prévention et gestion des incidents', 'Anticipation des risques, application de procédures adaptées'],
        ['Coordination sécuritaire', 'Collaboration avec les organisateurs, les secours et les autorités compétentes'],
    ], [5.6, 11.4], caption="Les six prestations de GBÔ Security, présentées telles qu'elles ont été validées [SEC §III].")
    d.h(3, '8.4 Segments de clientèle')
    d.p("Deux catégories de clients sont visées : **GBÔ Events**, pour les événements du groupe (relation de coordination opérationnelle "
        "directe), et les **organisateurs tiers**, pour six familles d'événements : sport ; concerts et festivals ; conférences et séminaires ; "
        "salons et expositions ; événements d'entreprise et cérémonies ; grands rassemblements communautaires et publics [SEC §I]. Le dossier "
        "prévoit d'accompagner d'abord les premiers événements de GBÔ Events avant de développer la clientèle tierce [SEC §VIII].")
    d.h(3, '8.5 Organisation, responsabilités et ressources humaines')
    d.figure(F['fig08_org_security'], 'Organigramme fonctionnel de GBÔ Security.', source='[SEC §IV]')
    d.p("Le responsable du pôle assure le pilotage, la planification, la coordination des missions, la supervision des équipes et la relation "
        "avec Events. L'équipe opérationnelle regroupe les agents, **mobilisés à la mission**, ce qui ajuste les moyens à l'ampleur de l'événement "
        "sans masse salariale fixe disproportionnée. L'appui communication et relations extérieures est un relais de la commission du groupe, "
        "pas une fonction autonome [SEC §IV].")
    d.h(3, '8.6 Fonctionnement opérationnel : le déroulé d\'une mission')
    d.status('PROPOSITION', 'Le dossier Security ne détaille pas le processus de mission. Le déroulé suivant est proposé et devra être formalisé en procédure. [[V]]')
    d.table(['Étape', 'Contenu', 'Livrable'], [
        ['1. Demande et qualification', "Nature, taille, durée, lieu, public, niveau de risque de l'événement", 'Fiche de demande'],
        ['2. Évaluation des risques', 'Visite du site, analyse des flux, zones sensibles, contraintes', "Note d'analyse des risques"],
        ['3. Dimensionnement', "Nombre d'agents, postes, moyens opérationnels, coordination avec les secours", 'Plan de dispositif'],
        ['4. Proposition et contrat', 'Devis selon les critères de tarification, conditions générales', 'Devis, contrat signé'],
        ['5. Mobilisation et briefing', 'Affectation des agents vérifiés, consignes, tenues, accréditations', 'Planning et fiche de briefing'],
        ['6. Exécution', 'Dispositif en place, main courante, gestion des incidents', 'Main courante'],
        ['7. Débriefing', 'Retour d\'expérience avec l\'organisateur, incidents, améliorations', 'Rapport de mission'],
    ], [4.6, 8.4, 4.0], caption="Processus de mission proposé pour GBÔ Security.")
    d.h(3, '8.7 Cadre réglementaire et professionnalisation')
    d.p("La sécurité privée est une activité réglementée. En Côte d'Ivoire, elle est encadrée par le **décret n° 2005-73 du 3 février 2005** "
        "portant réglementation des activités privées de sécurité et de transport de fonds [SEC §IX, réf. 1]. L'exercice est subordonné à un "
        "agrément délivré par le ministère chargé de la sécurité, après une instruction qui passe notamment par la Direction de la Surveillance du "
        "Territoire (DST), laquelle délivre un agrément de personnel [SEC réf. 2]. Le dossier comprend notamment des statuts notariés, une "
        "immatriculation au registre du commerce et à la caisse de prévoyance sociale, les conditions générales du contrat proposé aux clients et "
        "l'agrément de personnel de la DST ; l'agrément est délivré après avis d'une commission consultative [SEC réf. 2, 3].")
    d.callout('Points à vérifier avant le démarrage [SEC §IX]', [
        "Conditions exactes, pièces, délais et coût de l'agrément, auprès du ministère compétent et de la DST. [[C]]",
        "Exigences de qualification et obligations applicables aux agents (formation, aptitude, moralité). [[C]]",
        'Évolutions réglementaires récentes du secteur. [[C]]',
        "Tant que l'agrément n'est pas obtenu, GBÔ Security n'est présenté comme titulaire d'aucune autorisation."], 'alerte')
    d.h(3, '8.8 Stratégie commerciale')
    d.status('PROPOSITION', 'Orientation déduite des perspectives du dossier [SEC §VIII].')
    d.p("La démarche commerciale suit la logique de preuve du dossier : démontrer la fiabilité sur les événements de GBÔ Events, puis prospecter "
        "les organisateurs tiers (agences événementielles, entreprises, institutions, salles de spectacle, organisateurs de salons). L'argument "
        "central est l'adéquation du dispositif au risque réel, qui justifie le prix. Les références ne seront utilisées qu'avec l'accord des clients.")
    d.h(3, '8.9 Modèle économique : revenus, charges et besoins')
    d.p("Le modèle repose principalement sur la facturation de prestations de sécurité événementielle, dont le prix reflète les moyens mobilisés "
        "et la complexité du dispositif. Aucun tarif n'est établi [SEC §V]. Sept critères de tarification sont retenus :", keep=True)
    d.table(['Critère', 'Effet sur le prix'], [
        ["Nature de l'événement", 'Type de public et d\'exposition'],
        ['Nombre de participants attendus', 'Volume de flux à gérer'],
        ['Durée de la mission', 'Heures mobilisées'],
        ["Nombre d'agents nécessaires", 'Principal coût direct'],
        ['Niveau de risque', 'Qualification et encadrement requis'],
        ['Complexité du dispositif', 'Coordination, postes, procédures'],
        ['Moyens opérationnels mobilisés', 'Matériel, transport, communication'],
    ], [6.0, 11.0], caption='Critères de tarification de GBÔ Security [SEC §V]. Grille et prestations complémentaires à arrêter. [[V]]')
    d.p("Les principales charges sont la rémunération des agents mobilisés, leur formation et leur vérification, les tenues et le matériel, "
        "les assurances et les coûts de conformité (agréments). Le principal besoin initial est réglementaire : obtenir l'agrément avant toute "
        "mission facturée. [[C]]")
    d.h(3, '8.10 Indicateurs de performance')
    d.status('PROPOSITION', 'Indicateurs proposés, cibles à fixer. [[V]]')
    d.table(['Indicateur', 'Définition et calcul', 'Fréquence'], [
        ['Missions réalisées', 'Nombre par type d\'événement et par client (Events, tiers)', 'Mensuelle'],
        ['Incidents', 'Nombre, gravité, délai de traitement', 'Par mission'],
        ['Taux de couverture du dispositif', 'Postes tenus / postes prévus au plan', 'Par mission'],
        ['Satisfaction organisateurs', "Note de l'organisateur au débriefing", 'Par mission'],
        ['Agents qualifiés disponibles', 'Agents vérifiés et formés mobilisables', 'Trimestrielle'],
        ['Marge par mission', 'Facturation - coûts directs de la mission', 'Par mission'],
        ['Conformité', 'Agréments à jour, dossiers agents complets', 'Trimestrielle'],
    ], [5.0, 9.0, 3.0], caption='Indicateurs proposés pour GBÔ Security.')
    d.h(3, '8.11 Perspectives et relations avec les autres pôles')
    d.p("Court terme : structurer, définir les procédures, constituer un réseau de ressources qualifiées, accompagner les premiers événements de "
        "GBÔ Events. Moyen terme : consolider l'expérience, développer la clientèle tierce et la réputation. Long terme : un acteur reconnu en "
        "Côte d'Ivoire, avec une étude des marchés d'Afrique de l'Ouest [SEC §VIII].")
    d.table(['Pôle ou instance', 'Relation [SEC §VI]'], [
        ['GBÔ EVENTS', 'Coordination opérationnelle directe : Events conçoit et organise, Security prend en charge le dispositif'],
        ['GBÔ FITNESS', 'Mobilisation éventuelle de ressources ou de compétences selon les besoins'],
        ['GBÔ TECHNOLOGY', "Outils numériques d'organisation, de coordination et de suivi des opérations"],
        ['Commission CRE', 'Partenariats, sponsoring, visibilité des partenaires'],
        ['GBÔ ACADEMY', 'Professionnalisation des agents, sous réserve du régime d\'agrément spécifique (voir 6.11) [[C]]'],
    ], [3.8, 13.2], caption='Relations de GBÔ Security avec le groupe.')


def chap9(d, F):
    d.h(2, '9. GBÔ TECHNOLOGY', label='Chapitre 09 · Activité transverse', page_break=True)
    d.chapeau("La dimension technologique du groupe : l'outil, la donnée et l'innovation au service du sport. Son statut dans "
              "l'architecture publique reste à arbitrer (chapitre 4).")
    d.kv([
        ['Statut', "Division technologique transverse selon son dossier ; présentée comme pôle par trois sources ; absente des pôles publics du Brand Book [[A]]"],
        ['Axes', '1. Solutions numériques ; 2. Solutions connectées ; 3. Intégration et distribution de solutions existantes [TEC §III]'],
        ['Publics', 'Pratiquants, athlètes, coachs, salles, clubs et fédérations, organisateurs, entreprises [TEC §IV]'],
        ['Acquis', 'Partenariat E-GYM formalisé par contrat signé [TEC §VI] [[E]]'],
        ['Responsable', 'Pilotage et coordination (personne à confirmer) [[C]]'],
        ['Points ouverts', 'Statut, fonctionnalités et conditions E-GYM, priorités de développement, part des sources de revenus [[C]]'],
    ], caption="Fiche d'identité de GBÔ Technology.")
    d.h(3, '9.1 Présentation, raison d\'être et mission')
    d.p("GBÔ Technology est « exclusivement spécialisée dans les technologies et l'innovation appliquées au secteur sportif ». Sa vocation est de "
        "concevoir, développer, intégrer et commercialiser des solutions technologiques, numériques et connectées pour les pratiquants, les "
        "professionnels et les organisations sportives. Elle « n'est pas une entreprise informatique généraliste ». Sa mission : mettre la "
        "technologie au service du sport ; sa vision : un écosystème sportif africain mieux outillé, plus professionnel et plus connecté [TEC §I].")
    d.h(3, '9.2 Positionnement et proposition de valeur')
    d.p("Le marché local présente des besoins mal couverts : pratiquants qui veulent suivre leur activité, coachs sans outils simples, salles et "
        "clubs qui gèrent encore manuellement membres et abonnements, organisateurs qui cherchent à fluidifier inscriptions et logistique [TEC §II]. "
        "La proposition de valeur combine une spécialisation sportive exclusive, une intervention sur toute la chaîne de valeur (conception, "
        "développement, intégration, équipement, commercialisation) et un ancrage local. L'appartenance au groupe donne un accès direct à un "
        "écosystème d'usages et à un terrain d'expérimentation.")
    d.h(3, '9.3 Activités et services')
    d.table(['Axe', 'Contenu', 'Statut'], [
        ['1. Conception et développement de solutions numériques', "Familles envisageables : grand public, outils pour coachs, gestion des salles et clubs, analyse de la performance, compétitions et événements, IA et automatisation, marketplaces, formation, paiement, intégration avec les objets connectés", 'Possibilités à prioriser, pas un catalogue arrêté'],
        ['2. Solutions connectées et équipements intelligents', 'Objets connectés, capteurs, dispositifs de mesure, analyse des mouvements ; développés, co-développés ou intégrés', 'Perspective'],
        ['3. Intégration et distribution de solutions existantes', 'Sélection, partenariat, intégration, adaptation locale, commercialisation, accompagnement', 'E-GYM : partenariat existant [[E]]'],
    ], [4.6, 8.8, 3.6], caption='Les trois axes de GBÔ Technology [TEC §III].')
    d.p("L'offre se structure autour de cinq composantes : solutions propres, solutions partenaires intégrées, équipements connectés, services "
        "d'intégration et de déploiement, accompagnement et support [TEC §VI]. La distinction entre solution propre et solution partenaire est "
        "toujours précisée dans les supports.")
    d.callout('Statut d\'E-GYM dans l\'offre [TEC §VI]', [
        "E-GYM est une solution partenaire destinée notamment à la gestion des salles de sport. **Ce n'est pas un produit GBÔ.** [[E]]",
        "Le partenariat est formalisé par un contrat signé. Fonctionnalités, conditions commerciales et modalités contractuelles : non communiquées. [[C]]"], 'decision')
    d.h(3, '9.4 Segments de clientèle')
    d.table(['Public cible', 'Besoins auxquels la technologie peut répondre'], [
        ['Grand public et pratiquants', 'Suivre son activité, se motiver, accéder à des contenus et services sportifs simples'],
        ['Athlètes et sportifs confirmés', 'Mesurer la performance, suivre la progression, prévenir les blessures'],
        ['Coachs et professionnels', 'Encadrer, planifier, suivre les pratiquants, analyser les données'],
        ['Salles de sport et centres de fitness', 'Gérer membres, abonnements, accès et activité'],
        ['Clubs, associations, fédérations', 'Gérer adhérents, compétitions, plannings, communication'],
        ["Organisateurs d'événements sportifs", 'Gérer inscriptions, participants, plannings, accréditations'],
        ['Entreprises avec programmes sportifs', 'Animer et suivre des programmes sport et bien-être'],
    ], [5.6, 11.4], caption='Les sept publics de GBÔ Technology [TEC §IV].')
    d.h(3, '9.5 Organisation, responsabilités et ressources humaines')
    d.figure(F['fig09_org_technology'], 'Organisation cible de GBÔ Technology, décrite par fonctions.', source='[TEC §V]')
    d.p("Les compétences requises sont le développement logiciel et la conception de produits, l'intégration technique, la connaissance du "
        "secteur sportif, la relation client et le support. Le principe : « commencer léger et spécialisé, puis structurer au fur et à mesure » ; "
        "recrutements et investissements se font par paliers, au rythme des projets réellement engagés [TEC §V].")
    d.h(3, '9.6 Fonctionnement opérationnel : déployer une solution chez un client')
    d.status('PROPOSITION', 'Processus proposé pour l\'axe 3 (solutions partenaires), à adapter aux conditions du contrat E-GYM. [[V]]')
    d.table(['Étape', 'Contenu'], [
        ['1. Qualification', 'Besoin du client (salle, club, organisateur), parc existant, nombre d\'utilisateurs'],
        ['2. Démonstration', 'Présentation de la solution en précisant son origine (propre ou partenaire)'],
        ['3. Proposition', "Offre selon les conditions du partenaire et les services GBÔ (intégration, formation, support)"],
        ['4. Contractualisation', 'Contrat client, conformité aux engagements du contrat partenaire'],
        ['5. Paramétrage et intégration', 'Configuration, reprise des données, tests'],
        ['6. Formation des utilisateurs', 'Prise en main, supports, référent client'],
        ['7. Mise en service et support', 'Suivi d\'adoption, assistance, remontée des besoins au partenaire'],
    ], [4.8, 12.2], caption='Processus proposé de déploiement d\'une solution.')
    d.h(3, '9.7 Modèle économique : revenus, charges et besoins')
    d.p("Les sources présentées sont des **pistes de monétisation**, distinctes de revenus réalisés [TEC §VII] : vente de solutions numériques, "
        "abonnements et licences, intégration et déploiement de solutions partenaires, équipements connectés, accompagnement et support, "
        "commissions issues des partenariats. Deux orientations guident le modèle : développer des revenus récurrents (abonnements, licences, "
        "support) et diversifier les sources. La part de chaque source et son calendrier sont à définir par la Direction. [[V]] Les charges "
        "principales seront les compétences techniques, l'hébergement et les environnements de développement, et le support.")
    d.h(3, '9.8 Partenariats et critères de sélection')
    d.table(['Critère', 'Ce qu\'il garantit'], [
        ['Fiabilité', 'Solidité du partenaire et continuité de service'],
        ['Pertinence sportive', 'Adéquation réelle avec les usages du sport'],
        ['Sécurité', 'Protection des données et des utilisateurs'],
        ['Adaptation au marché local', 'Pertinence dans le contexte ivoirien et régional'],
        ['Qualité du support', 'Accompagnement et réactivité dans la durée'],
        ['Interopérabilité', "Capacité à s'intégrer aux autres solutions"],
        ['Viabilité économique', 'Modèle soutenable pour les deux parties'],
    ], [5.0, 12.0], caption='Critères de sélection des partenaires technologiques [TEC §IX]. Un partenariat n\'est présenté comme acquis que lorsqu\'il est contractualisé.')
    d.h(3, '9.9 Indicateurs de performance')
    d.status('PROPOSITION', 'Indicateurs proposés, cibles à fixer. [[V]]')
    d.table(['Indicateur', 'Définition et calcul', 'Fréquence'], [
        ['Clients équipés', 'Organisations utilisant une solution déployée par GBÔ', 'Mensuelle'],
        ["Taux d'adoption", 'Utilisateurs actifs / utilisateurs ouverts', 'Mensuelle'],
        ['Revenus récurrents', 'Abonnements, licences et support facturés sur la période', 'Mensuelle'],
        ['Tickets de support', 'Nombre, délai de résolution', 'Hebdomadaire'],
        ['Incidents de sécurité des données', 'Nombre et gravité', 'Mensuelle'],
        ['Usage interne', 'Pôles du groupe utilisant les outils proposés', 'Trimestrielle'],
    ], [5.0, 9.0, 3.0], caption='Indicateurs proposés pour GBÔ Technology.')
    d.h(3, '9.10 Enjeux, perspectives et relations avec les autres pôles')
    d.p("Les enjeux identifiés sont l'adoption par des publics parfois peu familiers du numérique, la confiance, la **sécurité des données "
        "personnelles et sportives**, la fiabilité, l'adaptation au marché local et la pérennité économique [TEC §X]. Court terme : consolider "
        "l'offre autour des solutions numériques et du partenariat E-GYM, identifier de nouveaux partenaires. Moyen terme : développer des "
        "solutions propriétaires. Long terme : un écosystème Sport-Tech reconnu en Côte d'Ivoire et en Afrique de l'Ouest [TEC §XI].")
    d.table(['Pôle', 'Apport technologique possible [TEC §VIII]'], [
        ['GBÔ FITNESS', 'Outils de gestion des salles, suivi des membres et des abonnements'],
        ['GBÔ ACADEMY', "Outils numériques pour la formation, l'apprentissage et l'accompagnement pédagogique"],
        ['GBÔ EVENTS', 'Gestion des inscriptions, des participants, des plannings et des communications'],
        ['GBÔ SECURITY', 'Solutions de gestion, de coordination et de suivi des activités'],
    ], [3.6, 13.4], caption='Collaborations possibles, non encore déployées, à mettre en œuvre au cas par cas.')
