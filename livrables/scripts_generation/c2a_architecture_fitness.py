from gbo_doc import *


def chap4(d, F):
    d.divider('02', 'Architecture et pôles',
              "Comment le groupe est structuré, ce que fait chaque pôle, comment il fonctionne, comment il gagne sa vie et comment il se relie aux autres.",
              [('04', 'Architecture du groupe et statut des activités'), ('05', 'GBÔ FITNESS'), ('06', 'GBÔ ACADEMY'),
               ('07', 'GBÔ EVENTS'), ('08', 'GBÔ SECURITY'), ('09', 'GBÔ TECHNOLOGY')])
    d.h(2, '4. Architecture du groupe et statut des activités', label='Chapitre 04 · Architecture')
    d.chapeau("L'architecture de marque est simple : une marque mère et quatre pôles publics. La réalité des documents est plus "
              "riche : des offres rattachées, des segments transversaux, une activité technologique et des fonctions communes. Les "
              "distinguer clairement est la condition d'une organisation lisible.")
    d.figure(F['fig01_ecosysteme'], "L'écosystème GBÔ AFRICA GROUP : marque mère, pôles publics, activité technologique à arbitrer et fonctions transversales.")
    d.h(3, "4.1 L'architecture de marque de référence")
    d.p("Le Brand Book définit GBÔ AFRICA GROUP comme la marque mère et reconnaît **quatre pôles publics** : GBÔ FITNESS, GBÔ ACADEMY, "
        "GBÔ EVENTS et GBÔ SECURITY [CHA]. Les dossiers Fitness et Academy reprennent exactement cette architecture [FIT §1.3] [ACA Introduction]. "
        "La règle est stricte : aucun nouveau pôle, aucune sous-marque, aucun logo distinct ni aucune palette propre ne peut être créé sans "
        "décision explicite. Les différences entre pôles proviennent des contenus, des visuels et des messages, pas de chartes indépendantes [CHA].")
    d.h(3, '4.2 Quatre niveaux à ne pas confondre')
    d.p("Pour éviter que chaque nouvelle offre ou chaque segment de clientèle ne soit présenté comme un pôle, le présent document distingue "
        "quatre niveaux d'organisation.", keep=True)
    d.figure(F['fig27_statuts_architecture'], "Les niveaux de l'architecture et les points à arbitrer.")
    d.table(['Niveau', 'Définition', 'Éléments concernés'], [
        ['Pôle public', 'Domaine d\'activité présenté au public sous la marque, avec un responsable, une offre et des objectifs propres', 'Fitness, Academy, Events, Security [CHA]'],
        ['Offre ou service rattaché', 'Prestation commercialisée par un pôle, sans identité propre', 'Mise à disposition de personnel et nutrition (Fitness) [FIT §1.2] ; E-GYM (Technology) [TEC §VI]'],
        ['Segment ou modalité commerciale', 'Type de client ou mode de vente traversant plusieurs pôles', 'Corporate (entreprises), particuliers, salles, organisations [DIR]'],
        ['Fonction transversale', 'Fonction de gestion mutualisée au service de tous les pôles', 'Finance, RH, juridique, marketing, commercial, SI, achats, qualité (chapitre 10)'],
    ], [3.6, 7.0, 6.4], caption="Les niveaux d'organisation retenus dans ce document.")
    d.h(3, '4.3 Le statut de GBÔ Technology')
    d.status('À ARBITRER', "Contradiction entre sources : à trancher par la Direction (arbitrage A1).")
    d.p("GBÔ Technology n'apparaît pas parmi les pôles publics du Brand Book. Pourtant, trois documents le présentent comme un pôle du groupe : "
        "le dossier Events cite « GBÔ Fitness, GBÔ Academy, GBÔ Event, GBÔ Security et GBÔ Technology » [EVE §I] ; le dossier Security parle des "
        "« autres entités » dont Technology [SEC §VI] ; le dossier Technology se décrit à la fois comme « la division technologique de GBÔ Africa "
        "Group » et comme un « pôle » apportant « une dimension transverse » [TEC §I].")
    d.table(['Source', 'Ce qu\'elle dit de Technology'], [
        ['Brand Book [CHA]', 'Absent des quatre pôles publics'],
        ['Fitness [FIT §1.3]', 'Quatre pôles publics ; E-GYM « rattachée au pôle GBÔ Technology »'],
        ['Academy [ACA]', 'Quatre pôles publics ; Technology non cité'],
        ['Events [EVE §I, §IX]', 'Cité parmi les pôles du groupe ; fournit des solutions numériques aux événements'],
        ['Security [SEC §VI]', 'Cité comme entité du groupe ; outils de coordination et de suivi'],
        ['Technology [TEC §I]', '« Division technologique », « dimension transverse », « pôle transverse au service du groupe »'],
    ], [4.4, 12.6], caption='Le statut de GBÔ Technology selon les sources.')
    d.p("Trois options sont envisageables.", keep=True)
    d.table(['Option', 'Avantages', 'Inconvénients'], [
        ['1. Cinquième pôle public', 'Cohérent avec trois dossiers ; donne de la visibilité à l\'offre Sport-Tech', 'Modifie l\'architecture du Brand Book ; l\'activité repose aujourd\'hui sur un seul partenariat ; exige une organisation dédiée'],
        ['2. Division technologique transverse, non publique', 'Conforme au Brand Book ; conforme à l\'auto-définition du dossier [TEC §I] ; porte le contrat E-GYM ; évolutive', 'Visibilité commerciale moindre ; impose une règle de présentation des solutions sous la marque mère'],
        ['3. Intégration dans GBÔ Fitness', 'Conforme à la règle d\'architecture qui rattache les solutions pour salles à Fitness', 'Contraire au dossier Fitness, qui a retiré E-GYM de son périmètre ; réduit Technology aux salles alors que ses axes visent tous les publics'],
    ], [4.0, 6.5, 6.5], caption='Options pour le statut de GBÔ Technology.')
    d.callout('Recommandation (proposition)', [
        "Retenir l'**option 2** à ce stade : GBÔ Technology est une division technologique transverse, rattachée à la Direction générale, qui "
        "porte le partenariat E-GYM et outille les pôles. Les quatre pôles publics du Brand Book restent inchangés.",
        "Fixer des critères de réexamen pour un éventuel passage en pôle public : un portefeuille de solutions au-delà d'E-GYM, des revenus "
        "récurrents démontrés, une équipe dédiée. Ce passage supposerait une mise à jour du Brand Book, sans nouveau logo ni nouvelle palette. [[V]]"], 'decision')
    d.h(3, "4.4 Le rattachement d'E-GYM")
    d.status('À ARBITRER', "Divergence entre l'architecture transmise et les dossiers les plus récents (arbitrage A2).")
    d.p("Selon l'architecture de marque transmise, les solutions destinées aux salles de sport, « notamment E-GYM », relèvent de GBÔ Fitness [CHA]. "
        "Les deux dossiers concernés indiquent au contraire que « la solution de gestion des salles E-GYM ne relève plus de GBÔ Fitness » et "
        "qu'elle est « rattachée au pôle GBÔ Technology » [FIT §1.2] [TEC §VI]. Conformément à la consigne de positionner E-GYM selon les "
        "documents les plus récents [DIR], **ce document rattache E-GYM à GBÔ Technology**, sous réserve de validation.")
    d.p("E-GYM est une **solution partenaire**, « pas un produit GBÔ ». Le partenariat est « formalisé par un contrat signé » ; ses fonctionnalités, "
        "conditions commerciales et modalités contractuelles ne sont pas détaillées dans les sources [TEC §VI] [[C]]. Les salles de sport étant "
        "aussi des clientes de Fitness (mise à disposition de personnel), une règle d'interface est nécessaire : il est proposé que Fitness "
        "puisse détecter et transmettre les opportunités E-GYM, que Technology en assure la vente et le déploiement, et que le compte client "
        "soit partagé selon les règles du chapitre 14. [[V]]")
    d.h(3, "4.5 Précisions d'architecture")
    d.table(['Élément', 'Statut retenu', 'Justification'], [
        ['GBÔ Coach', 'Pas un pôle public. Le coach est un métier et une ressource du groupe', "Consigne de la Direction [DIR]. Les coachs sont recrutés, gérés et affectés par Fitness [FIT §2.3] et peuvent être formés par Academy [ACA §I]."],
        ['GBÔ Corporate', 'Segment commercial transversal, pas un pôle autonome', 'Consigne [DIR]. L\'entreprise est cliente de Fitness (coaching), Academy (formation), Events (team building), Technology (programmes sportifs).'],
        ['GBÔ Nutrition', 'Service complémentaire rattaché à Fitness', '« Elle n\'est pas un domaine autonome, mais un complément » [FIT §1.2] ; [CHA] [DIR].'],
        ['Mise à disposition de personnel', 'Activité de GBÔ Fitness', '« Demeure une activité de GBÔ Fitness » [FIT §1.2] ; [DIR].'],
        ['E-GYM', 'Solution partenaire portée par GBÔ Technology', 'Voir 4.4 ; contrat signé [TEC §VI] [[A]].'],
        ['Commission Communication et Relations extérieures', 'Instance du groupe, mandat et composition à formaliser', 'Citée comme existante par [EVE §VI] et [SEC §IV] ; non décrite ailleurs [[C]].'],
    ], [4.0, 5.2, 7.8], caption="Statut des activités et entités évoquées dans les sources.")
    d.h(3, '4.6 Dénomination du pôle événementiel')
    d.p("Le Brand Book et les dossiers Fitness et Academy écrivent **GBÔ EVENTS** [CHA] [FIT §1.3] [ACA Introduction] ; les dossiers Events, "
        "Security et Technology écrivent **GBÔ Event** [EVE] [SEC] [TEC]. Le présent document applique la dénomination du Brand Book, qui "
        "prévaut en matière d'identité. Il est proposé d'harmoniser tous les supports sur « GBÔ EVENTS ». [[V]]")


def chap5(d, F):
    d.h(2, '5. GBÔ FITNESS', label='Chapitre 05 · Pôle public', page_break=True)
    d.chapeau("Le pôle de la pratique encadrée. C'est le plus avancé du groupe, celui par lequel GBÔ rencontre ses premiers clients, "
              "construit son savoir-faire et nourrit la crédibilité de l'ensemble [FIT Introduction].")
    d.kv([
        ['Statut', 'Pôle public [CHA] ; priorité de lancement et pôle le plus mature [FIT §1.3]'],
        ['Domaines', 'Coaching à domicile ; coaching en salle ; mise à disposition de personnel auprès des salles ; nutrition en appui [FIT §1.2]'],
        ['Publics', 'Particuliers, entreprises, salles de sport [FIT §1.1]'],
        ['Maturité', 'Offres définies, grilles tarifaires officielles, processus outillés [FIT §1.3]'],
        ['Responsable', 'Responsable GBÔ Fitness (personne à confirmer) [[C]]'],
        ['Points ouverts', 'Rémunération des coachs, coûts, marges, facturation de la mise à disposition, budget du programme pilote [FIT §5] [[V]]'],
    ], caption='Fiche d\'identité de GBÔ Fitness.')
    d.h(3, '5.1 Présentation, raison d\'être et mission')
    d.p("GBÔ Fitness est le pôle dédié au coaching sportif et à l'accompagnement physique des personnes et des organisations [FIT Introduction]. "
        "Il répond à un besoin fondamental : « pratiquer une activité physique de manière encadrée, régulière et adaptée » [FIT §1.1]. Sa mission, "
        "dans le prolongement de celle du groupe, est de rendre cette pratique accessible et efficace pour les particuliers, les équipes "
        "d'entreprise et les salles de sport.")
    d.p("Sa position dans le groupe est particulière : il est la priorité de lancement, il produit l'expérience et la preuve qui nourrissent la "
        "crédibilité de toute la marque et, en générant les premiers revenus, il contribue à financer le développement des autres pôles. "
        "« La qualité d'exécution de GBÔ Fitness engage l'image du groupe tout entier » [FIT §1.3].")
    d.h(3, '5.2 Positionnement et objectifs')
    d.p("Le pôle « vend un accompagnement et des résultats » plutôt que des séances : un coach dédié, un programme construit autour d'un "
        "objectif, un cadre qui installe la régularité et un suivi qui mesure la progression [FIT §1.1]. Cette logique de bénéfice oriente la "
        "relation client vers la durée et fait du renouvellement le véritable indicateur de réussite [FIT §3.1].")
    d.table(['Horizon', 'Objectifs documentés [FIT §8]'], [
        ['Immédiat', 'Arrêter les paramètres financiers ouverts ; valider objectifs et budget du programme pilote ; lancer la prospection organisée ; consolider le vivier de coachs ; installer le suivi hebdomadaire des indicateurs'],
        ['Moyen terme', 'Renforcer la fidélisation et le renouvellement ; structurer les partenariats locaux ; professionnaliser la gestion des coachs ; faire monter en puissance la mise à disposition ; transformer les premiers contrats entreprises en références'],
        ['Long terme', "Élargir la couverture géographique au delà des zones pilotes ; approfondir l'offre dans le respect de l'architecture de marque ; contribuer au financement des autres pôles"],
    ], [3.0, 14.0], caption='Objectifs de GBÔ Fitness par horizon.')
    d.h(3, '5.3 Activités et services')
    d.table(['Activité', 'Description', 'Conditions clés'], [
        ['Coaching sportif à domicile', 'Accompagnement au domicile du particulier par des coachs certifiés ; proximité, discrétion, souplesse', 'Déplacement du coach inclus dans le tarif [FIT §1.2]'],
        ['Coaching sportif en salle', 'Séances en individuel, en duo ou en groupe de trois à cinq personnes, adaptées au niveau', "Abonnement et frais d'accès à la salle à la charge du client [FIT §1.2]"],
        ['Coaching en entreprise', 'Séances collectives adaptées aux équipes, à leurs objectifs et à leurs contraintes', 'Trois formules mensuelles selon la fréquence et l\'effectif [FIT §4.2]'],
        ['Mise à disposition de personnel', 'Coachs et personnel qualifié placés auprès des salles ; GBÔ recherche, sélectionne, présente, gère et suit', 'Modèle de facturation à arrêter [FIT §4.3] [[C]]'],
        ['Nutrition (complémentaire)', 'Appui aux prestations de coaching lorsque le besoin du client le justifie', "Service non autonome ; conditions à confirmer [FIT §1.2, §5.1] [[C]]"],
    ], [4.0, 7.6, 5.4], caption='Activités et services de GBÔ Fitness.')
    d.h(3, '5.4 Segments de clientèle et offre commerciale')
    d.h(4, 'Particuliers (B2C)')
    d.p("Les cibles prioritaires sont les dirigeants et cadres supérieurs, entrepreneurs, professions libérales, expatriés, couples et familles "
        "aisés, femmes actives et sportifs amateurs. Le pouvoir d'achat « demeure un critère à qualifier sur le terrain, et non une donnée "
        "affirmée a priori » [FIT §4.1]. Le tarif de référence est de 45 000 F CFA par personne et par séance à domicile et de 35 000 F CFA en salle.")
    d.table(['Pack', 'Séances', 'Validité', 'Domicile / pers.', 'Salle / pers.', 'Paiement'], [
        ['Découverte', '4', '1 mois', '180 000 F CFA', '140 000 F CFA', 'Intégral avant démarrage'],
        ['Régularité', '8', '2 mois', '360 000 F CFA', '280 000 F CFA', 'Intégral avant démarrage'],
        ['Transformation', '12', '3 mois', '540 000 F CFA', '420 000 F CFA', '3 mensualités égales, à l\'avance'],
        ['Excellence', '24', '6 mois', '1 080 000 F CFA', '840 000 F CFA', '6 mensualités égales, à l\'avance'],
    ], [2.8, 1.6, 1.7, 3.1, 3.0, 4.8], caption="Grille officielle des packs particuliers [FIT §4.1]. Duo et groupe : tarif par personne multiplié par le nombre de participants (2 à 5).",
        align_center_cols=(1, 2, 3, 4))
    d.h(4, 'Entreprises (B2B, segment Corporate)')
    d.p("Les segments prioritaires sont les banques et institutions financières, les télécommunications, les assurances, les mines, l'énergie et "
        "le pétrole, l'industrie et l'agroalimentaire, les cabinets de conseil et d'audit, la grande distribution, l'hôtellerie et les "
        "organisations internationales. L'interlocuteur peut relever des ressources humaines, de la qualité de vie au travail, de la direction "
        "générale ou des moyens généraux [FIT §4.2].")
    d.table(['Effectif', 'Essentiel (4 séances / mois)', 'Performance (8 séances / mois)', 'Excellence (12 séances / mois)'], [
        ['1 à 10', '120 000', '228 000', '324 000'],
        ['11 à 20', '200 000', '380 000', '540 000'],
        ['21 à 30', '280 000', '532 000', '756 000'],
        ['Plus de 30', 'Sur devis', 'Sur devis', 'Sur devis'],
    ], [3.2, 4.6, 4.6, 4.6], caption="Grille officielle entreprises, en F CFA TTC sur une base de quatre semaines [FIT §4.2]. Remise incluse : 5 % (Performance), 10 % (Excellence).",
        align_center_cols=(1, 2, 3))
    d.p("Chaque prestation comprend un bilan initial de chaque collaborateur, un encadrement professionnel, plusieurs activités intégrées, une "
        "organisation planifiée, un suivi des séances et un bilan périodique. Le paiement est mensuel et réglé à l'avance, les formules sont "
        "renouvelables chaque mois, le matériel est fourni par l'entreprise et le déplacement du coach est inclus [FIT §4.2].")
    d.figure(F['fig22_grilles_fitness'], 'Grilles tarifaires officielles de GBÔ Fitness, seules données financières réelles disponibles.')
    d.h(4, 'Salles de sport')
    d.p("L'offre de mise à disposition s'adresse aux salles en recrutement ou en remplacement, à celles qui développent une nouvelle activité, "
        "qui recherchent un coach ou un responsable, ou qui veulent alléger leur charge de recrutement et de gestion [FIT §4.3].")
    d.callout('À confirmer par la Direction', "Les conditions tarifaires de la mise à disposition ne figurent pas dans les documents commerciaux. "
              "Le modèle de facturation (abonnement, commission ou marge sur la rémunération) reste à arrêter avant toute diffusion commerciale [FIT §4.3]. [[C]]", 'decision')
    d.h(3, '5.5 Organisation, responsabilités et ressources humaines')
    d.figure(F['fig05_org_fitness'], 'Organigramme fonctionnel de GBÔ Fitness.', source='[FIT §2.2]')
    d.table(['Fonction', 'Responsabilités principales'], [
        ['Responsable du pôle', "Pilote l'organisation, coordonne les coachs, veille à la qualité et au respect des programmes, assure le lien avec la Direction ; garant de la cohérence entre promesse commerciale et exécution"],
        ['Coordination et planification', 'Agenda, affectations, logistique des séances'],
        ['Coachs sportifs', 'Réalisent les séances, adaptent les exercices, veillent à la sécurité, assurent le suivi de progression selon les programmes validés'],
        ['Relation clients et qualité', 'Accueil, réclamations, satisfaction, fidélisation'],
        ['Développement et partenariats', 'Prospection, comptes entreprises et salles'],
        ['Nutrition', 'Appui ponctuel aux prestations de coaching'],
    ], [4.6, 12.4], caption='Responsabilités au sein de GBÔ Fitness [FIT §2.1, §2.2].')
    d.p("La ressource centrale est le **coach sportif**. GBÔ attend une compétence technique avérée, une capacité à encadrer en sécurité, un "
        "sens de la relation client, de la rigueur, de la ponctualité et la capacité à entretenir la motivation [FIT §2.3]. Le coach est géré sur "
        "tout son cycle : recrutement (définition du besoin, recherche, entretien, vérification des références), intégration, affectation, "
        "évaluation, formation continue et évolution. Ce vivier sert aussi la mise à disposition auprès des salles.")
    d.callout('Principe directeur', "« Un coach se gère sur tout son cycle, du recrutement à l'évolution de carrière, et non au seul moment de son "
              "arrivée. » [FIT §2.3]", 'principe')
    d.h(3, '5.6 Fonctionnement opérationnel et processus de prestation')
    d.p("Le fonctionnement suit un parcours pensé pour transformer une première demande en relation durable. La fidélisation y est traitée "
        "comme une étape à part entière [FIT §3.1].", keep=True)
    d.figure(F['fig12_process_fitness_b2c'], 'Parcours client particulier, de la demande au renouvellement.', source='[FIT §3.1]')
    d.figure(F['fig13_process_seance'], "Déroulement d'une séance.", source='[FIT §3.2]')
    d.table(['Situation', 'Traitement de la séance', 'Action de GBÔ'], [
        ['Annulation plus de 24 h avant', 'Séance non décomptée', 'Report gratuit selon les disponibilités'],
        ['Annulation moins de 24 h avant', 'Séance décomptée (sauf cas exceptionnel)', 'Report possible sur décision de GBÔ'],
        ['Absence du client', 'Séance décomptée', 'Information du client et mise à jour du forfait'],
        ['Indisponibilité du coach', 'Séance préservée', "Recherche d'un coach remplaçant et information du client"],
    ], [5.0, 5.4, 6.6], caption='Règles de gestion des cas particuliers [FIT §3.2]. Retards, séances partielles et incidents : informer sans délai, appliquer une règle connue, consigner.')
    d.figure(F['fig14_process_fitness_b2b'], 'Parcours de la prestation en entreprise.', source='[FIT §3.3]')
    d.figure(F['fig15_process_mad'], 'Processus de mise à disposition de personnel auprès des salles.', source='[FIT §3.4]')
    d.h(3, '5.7 Stratégie commerciale')
    d.p("La stratégie vise à passer « d'une prospection ponctuelle à une démarche organisée, mesurable et récurrente », avec une méthode commune "
        "et une exécution adaptée à chaque marché [FIT §6].")
    d.table(['Marché', 'Approche documentée [FIT §6]'], [
        ['Particuliers', "Proximité sur zones pilotes (Cocody, Marcory, Bingerville, Plateau) ; distribution de supports ; QR codes distincts par quartier pour mesurer l'origine des prospects ; bouche à oreille ; collecte des contacts avec consentement ; autorisations préalables pour l'accès aux résidences"],
        ['Entreprises', "Identification de l'entreprise, recherche du décideur, qualification du compte (effectif, capacité budgétaire, accessibilité, décideur identifié), enveloppe commerciale, relance, rendez-vous, proposition, négociation, signature ; argumentaire adapté à l'interlocuteur"],
        ['Salles de sport', 'Partir du besoin exprimé par le gérant ; mettre en avant la fiabilité, la rapidité du placement et le suivi assuré par GBÔ'],
        ['Canaux', 'Téléphone, email professionnel, WhatsApp Business, flyers, enveloppes commerciales, QR codes, réseaux sociaux ; fichier de suivi commercial structuré'],
        ['Fidélisation', 'Qualité du suivi, adaptation des programmes, régularité, renouvellement des packs ; partenariats locaux (syndics, clubs, instituts)'],
    ], [3.2, 13.8], caption='Approche commerciale de GBÔ Fitness.')
    d.h(3, '5.8 Modèle économique : revenus, charges et besoins')
    d.table(['Source de revenu', 'Base de facturation', 'Statut'], [
        ['Coaching particuliers à domicile', '45 000 F CFA par séance, packs de 4 à 24 séances', 'Grille officielle'],
        ['Coaching particuliers en salle', '35 000 F CFA par séance, packs de 4 à 24 séances', 'Grille officielle'],
        ['Coaching en entreprise', "Forfait mensuel selon l'effectif (3 formules)", 'Grille officielle'],
        ['Mise à disposition de personnel', 'Modèle de facturation à définir', '[[C]]'],
        ['Nutrition (complémentaire)', 'Appui aux prestations de coaching', '[[C]]'],
    ], [5.4, 7.8, 3.8], caption='Sources de revenus de GBÔ Fitness [FIT §5.1].')
    d.table(['Nature de coût', 'Type', 'Illustration', 'Montant'], [
        ['Rémunération des coachs', 'Direct', 'Par séance ou par mission réalisée', '[[C]]'],
        ['Déplacements (domicile)', 'Direct', 'Inclus dans le tarif domicile', 'Inclus (grille)'],
        ['Matériel et tenue', 'Direct / indirect', 'Tenue GBÔ, petit matériel', '[[C]]'],
        ['Coordination et encadrement', 'Indirect', 'Pilotage, planification, qualité', '[[C]]'],
        ['Commercial et marketing', 'Indirect', 'Supports, outils, prospection', 'À compléter (budget pilote)'],
        ['Administratif', 'Indirect', 'Facturation, suivi, reporting', '[[C]]'],
    ], [4.6, 2.8, 5.4, 4.2], caption='Structure de coûts de GBÔ Fitness [FIT §5.2].')
    d.p("Le principe de rentabilité est posé : le tarif facturé doit couvrir la rémunération du coach, les coûts directs associés et une "
        "contribution aux coûts indirects, tout en dégageant une marge. La rentabilité se pilote activité par activité, car domicile, salle, "
        "entreprise et mise à disposition n'ont ni la même structure de prix ni la même intensité d'encadrement [FIT §5.3]. Les besoins de "
        "financement portent sur l'effort commercial et marketing du démarrage, l'outillage de gestion et la constitution d'un vivier de coachs.")
    d.h(3, '5.9 Indicateurs de performance')
    d.table(['Indicateur', 'Méthode de calcul', 'Fréquence'], [
        ['Clients actifs', 'Clients disposant d\'un forfait en cours', 'Mensuelle'],
        ['Séances réalisées', "Séances validées dans l'outil de suivi", 'Hebdomadaire'],
        ['Coachs actifs', 'Coachs ayant réalisé au moins une séance sur la période', 'Mensuelle'],
        ['Taux de fidélisation', 'Clients renouvelant / clients arrivés à échéance', 'Mensuelle'],
        ['Satisfaction client', 'Note moyenne issue du suivi post-séance', 'Mensuelle'],
        ['Qualité et régularité', 'Séances réalisées / planifiées, retards, incidents', 'Mensuelle'],
        ['Taux de conversion', 'Clients signés / prospects qualifiés', 'Mensuelle'],
        ["Chiffre d'affaires par activité", 'Montant facturé par type de prestation', 'Mensuelle'],
        ['Pipeline entreprises', 'Comptes par étape (qualifié, RDV, proposition, signé)', 'Hebdomadaire'],
        ['Performance par quartier', 'Prospects et clients par zone (via QR codes)', 'Hebdomadaire'],
    ], [4.6, 9.4, 3.0], caption='Tableau de bord de GBÔ Fitness [FIT §7.1, §7.2].')
    d.p("Un programme pilote de trente jours a été défini pour amorcer la démarche. Ses repères sont des **hypothèses de pilotage proposées, "
        "et non des prévisions** ; ils doivent être validés avant le lancement [FIT §7.3]. [[V]]", keep=True)
    d.keyfigs([('100', 'entreprises recensées'), ('30', 'enveloppes déposées'), ('10', 'rendez-vous B2B'), ('2 000', 'flyers distribués'),
               ('50', 'prospects B2C qualifiés')], note='Hypothèses du programme pilote de 30 jours, à valider [FIT §7.3].')
    d.h(3, '5.10 Perspectives de développement')
    d.p("La logique est celle de la « consolidation avant expansion » [FIT §8] : stabiliser les fondations (paramètres financiers, pilote, "
        "vivier), installer la récurrence et la qualité, puis élargir la couverture géographique et approfondir l'offre. La croissance reste "
        "subordonnée à la qualité d'exécution et à la disponibilité des coachs.")
    d.h(3, '5.11 Relations avec les autres pôles')
    d.table(['Pôle', 'Nature de la relation', 'Source'], [
        ['GBÔ ACADEMY', 'Formation des coachs et des équipes des salles accompagnées ; le terrain nourrit le contenu des formations', '[ACA §I]'],
        ['GBÔ EVENTS', 'Mobilisation des coachs, encadrement et animation des activités physiques des événements', '[EVE §IX]'],
        ['GBÔ SECURITY', 'Mobilisation éventuelle de ressources ou de compétences lorsque les besoins d\'un événement le justifient', '[SEC §VI]'],
        ['GBÔ TECHNOLOGY', 'Outils de gestion des salles, suivi des membres et des abonnements ; E-GYM pour les salles clientes', '[TEC §VIII]'],
    ], [3.4, 11.0, 2.6], caption='Relations de GBÔ Fitness avec les autres pôles.')
