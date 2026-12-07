from gbo_doc import *


def chap12(d, F):
    d.divider('04', 'Fonctions support et commerciales',
              "Les règles communes qui permettent aux pôles de fonctionner ensemble : l'argent, les équipes, les clients et la marque.",
              [('12', 'Organisation administrative et financière'), ('13', 'Ressources humaines'),
               ('14', 'Organisation commerciale et marketing')])
    d.h(2, '12. Organisation administrative et financière', label='Chapitre 12 · Finance')
    d.chapeau("Un seul groupe, plusieurs pôles, une seule trésorerie : la finance doit permettre de voir la rentabilité de chaque activité "
              "sans fragmenter la gestion. Aucune donnée financière réelle n'étant disponible, ce chapitre fixe des règles et des modèles, pas des montants.")
    d.status('PROPOSITION', "Dispositif proposé. Les sources établissent seulement les grilles tarifaires Fitness [FIT §4], la liste des coûts à arrêter "
             "[FIT §5.2, §5.3] et les méthodes de calcul Academy [ACA §VII].")
    d.figure(F['fig21_modele_economique'], 'Les sources de revenus du groupe et leur niveau de définition.')
    d.h(3, '12.1 Budget du groupe et budgets par pôle')
    d.p("Le budget annuel est construit pôle par pôle puis consolidé. Chaque pôle dispose d'un budget propre, présenté selon une structure commune, "
        "et la Direction générale porte les charges communes du groupe. Le calendrier de préparation est aligné sur la revue stratégique annuelle (chapitre 11).")
    d.table(['Rubrique', 'Contenu', 'Responsable'], [
        ['Chiffre d\'affaires prévisionnel', 'Par activité et par segment (particuliers, entreprises, salles, organisateurs)', 'Responsable de pôle'],
        ['Coûts directs', 'Coachs, formateurs, agents, lieux, matériel, prestataires, déplacements', 'Responsable de pôle'],
        ['Marge sur coûts directs', 'Chiffre d\'affaires - coûts directs', 'Finance'],
        ['Coûts propres du pôle', 'Encadrement, outils, communication spécifique', 'Responsable de pôle'],
        ['Contribution du pôle', 'Marge sur coûts directs - coûts propres', 'Finance'],
        ['Quote-part des charges communes', 'Selon les clés de répartition (12.4)', 'Finance'],
        ['Résultat analytique du pôle', 'Contribution - quote-part des charges communes', 'Finance, DG'],
        ['Investissements', 'Matériel, outils numériques, aménagements', 'DG'],
    ], [4.6, 8.6, 3.8], caption='Structure commune proposée des budgets de pôles.')
    d.h(3, '12.2 Trésorerie, recettes et dépenses')
    d.p("La trésorerie est gérée au niveau du groupe. Le plan de trésorerie est tenu chaque semaine sur treize semaines glissantes et revu au comité "
        "de pilotage mensuel. Les modes de paiement acceptés, les comptes bancaires et les moyens de paiement mobile utilisés ne figurent pas dans les sources. [[C]]")
    d.table(['Flux', 'Règle proposée'], [
        ['Encaissements particuliers', 'Packs Découverte et Régularité payés intégralement à la souscription ; Transformation et Excellence en 3 ou 6 mensualités [FIT §4.1]'],
        ['Encaissements entreprises', 'Forfait mensuel payé à l\'avance [FIT §4.2] ; autres pôles selon contrat'],
        ['Acomptes', 'Acompte à la commande pour les événements, les missions de sécurité et les formations sur mesure (taux à fixer) [[V]]'],
        ['Décaissements', 'Paiement sur facture ou état validé ; double validation au delà d\'un seuil (chapitre 11)'],
        ['Rémunération des intervenants', 'Sur la base des séances, sessions ou missions validées dans l\'outil de suivi'],
        ['Caisse', 'Plafond fixé, pièces justificatives systématiques, arrêté mensuel'],
    ], [4.4, 12.6], caption='Règles de gestion des flux proposées.')
    d.h(3, '12.3 Facturation, paiements, engagements, fournisseurs et créances')
    d.numbered([
        "**Facturation.** Une facture par prestation ou par période, numérotée en continu à l'échelle du groupe, avec mention du pôle. Les mentions "
        "légales et le régime de TVA applicables sont à confirmer avec l'expert-comptable. Les grilles entreprises sont exprimées TTC [FIT §4.2] ; le "
        "statut TTC ou HT des tarifs particuliers n'est pas précisé. [[C]]",
        "**Engagements.** Aucun engagement (bon de commande, contrat, devis accepté) sans validation au niveau prévu par la matrice des délégations.",
        "**Fournisseurs.** Référentiel des fournisseurs agréés, au moins deux devis au delà d'un seuil, contrats écrits pour les prestations récurrentes. [[V]]",
        "**Créances.** Balance âgée mensuelle, relance à échéance, puis relances graduées ; aucune nouvelle prestation pour un client en retard au delà d'un délai fixé. [[V]]",
        "**Séances, sessions et missions.** Elles ne sont facturées ou rémunérées qu'une fois validées dans l'outil de suivi, ce qui relie l'opérationnel "
        "et la finance [FIT §3.2]."])
    d.h(3, '12.4 Marges, rentabilité, consolidation et clés de répartition')
    d.p("Le principe posé par le dossier Fitness s'applique à tout le groupe : le tarif facturé doit couvrir la rémunération de l'intervenant, les coûts "
        "directs associés et une contribution aux coûts indirects, tout en dégageant une marge ; la rentabilité se pilote activité par activité [FIT §5.3]. "
        "Les paramètres de rémunération et de coûts ne sont fixés dans aucune source. [[C]]")
    d.table(['Charge commune', 'Clé de répartition proposée', 'Justification'], [
        ['Direction générale', 'Au prorata du chiffre d\'affaires des pôles', 'Mesure simple de l\'activité'],
        ['Finance, administration', 'Au prorata du nombre de factures émises', 'Reflète la charge de traitement'],
        ['Ressources humaines', 'Au prorata des personnes et intervenants actifs', 'Reflète la charge de gestion'],
        ['Marketing groupe', 'Au prorata des prospects attribués à chaque pôle', 'Reflète le bénéfice reçu'],
        ["Systèmes d'information", 'Au prorata des utilisateurs des outils', 'Reflète l\'usage'],
        ['Locaux communs', 'Au prorata des surfaces ou du temps d\'occupation', 'Reflète l\'occupation'],
    ], [4.2, 6.6, 6.2], caption="Clés de répartition proposées. À simplifier au démarrage (une clé unique sur le chiffre d'affaires est acceptable). [[V]]")
    d.h(3, '12.5 Facturation interne entre pôles')
    d.p("Lorsqu'un pôle travaille pour un autre (des coachs Fitness pour un événement Events, un dispositif Security pour Events, un outil Technology "
        "pour Fitness), la prestation est enregistrée en facturation interne. L'objectif n'est pas de créer des flux de trésorerie mais de mesurer "
        "honnêtement la contribution de chaque pôle.")
    d.table(['Situation', 'Règle proposée'], [
        ['Ressource rémunérée à l\'acte (coach, agent, formateur)', 'Refacturation au coût direct réel, majoré d\'un taux de coordination fixe [[V]]'],
        ['Prestation complète d\'un pôle pour un autre', 'Prix interne égal au tarif externe diminué d\'une remise interne fixe [[V]]'],
        ['Client commun', 'Le chiffre d\'affaires est enregistré dans le pôle pilote ; les contributeurs reçoivent leur facturation interne'],
        ['Projet stratégique décidé par la DG', 'Coûts directs seulement, sans marge, sur décision écrite'],
        ['Désaccord', 'Arbitrage de la finance, puis de la DG (chapitre 11)'],
    ], [6.2, 10.8], caption='Règles de facturation interne proposées.')
    d.h(3, '12.6 Cadre comptable et tableaux de bord financiers')
    d.p("Les entreprises établies en Côte d'Ivoire relèvent du droit comptable OHADA : l'Acte uniforme relatif au droit comptable et à l'information "
        "financière, adopté le 26 janvier 2017, et le SYSCOHADA révisé s'appliquent aux comptes personnels des entités depuis le 1er janvier 2018 "
        "[EXT 3]. La forme juridique du groupe, son régime fiscal et le système comptable applicable (normal ou minimal) sont à confirmer avec "
        "l'expert-comptable. [[C]] La comptabilité analytique par pôle proposée ici s'ajoute à la comptabilité générale, elle ne la remplace pas.")
    d.table(['Tableau de bord', 'Contenu', 'Fréquence'], [
        ['Trésorerie', 'Solde, encaissements et décaissements prévus sur 13 semaines', 'Hebdomadaire'],
        ['Activité et chiffre d\'affaires', 'Par pôle, par activité, par segment ; écart au budget', 'Mensuelle'],
        ['Marges', 'Marge sur coûts directs par activité et par prestation', 'Mensuelle'],
        ['Créances', 'Balance âgée, clients en retard, actions de relance', 'Mensuelle'],
        ['Résultat analytique', 'Contribution et résultat par pôle', 'Trimestrielle'],
    ], [4.2, 9.8, 3.0], caption='Tableaux de bord financiers proposés. Modèle détaillé en annexe E.')


def chap13(d, F):
    d.h(2, '13. Ressources humaines', label='Chapitre 13 · Ressources humaines', page_break=True)
    d.chapeau("La qualité perçue par le client dépend presque entièrement des personnes qui interviennent : coachs, formateurs, agents. "
              "Leur sélection, leur encadrement et leur fidélisation sont le premier enjeu de gestion du groupe.")
    d.status('PROPOSITION', "Le document RH sur l'organisation des talents n'était pas disponible. Ce chapitre s'appuie sur ce qu'en disent les dossiers "
             "de pôles et propose un cadre commun.")
    d.h(3, '13.1 Trois populations, trois modes de gestion')
    d.table(['Population', 'Pôle', 'Mode prévu par les sources', 'Enjeu principal'], [
        ['Coachs sportifs', 'Fitness (et Events)', 'Vivier de coachs ; rémunération par séance ou par mission, montant à confirmer [FIT §5.2, §5.3]', 'Qualité constante, disponibilité, fidélisation'],
        ['Formateurs', 'Academy', 'Réseau de formateurs vacataires et de partenaires, mobilisés selon les sessions [ACA §VI]', 'Expertise, pédagogie, fiabilité'],
        ['Agents de sécurité', 'Security', 'Agents mobilisés selon les besoins de chaque mission [SEC §IV]', 'Qualification, agrément, moralité [SEC §IX]'],
        ['Permanents', 'Groupe et pôles', 'Non documenté [[C]]', 'Pilotage, coordination, fonctions support'],
    ], [3.2, 2.6, 6.6, 4.6], caption='Les populations à gérer.')
    d.callout('Cadre légal à vérifier', [
        "Le Code du travail ivoirien résulte de la loi n° 2015-532 du 20 juillet 2015, modifiée notamment par l'ordonnance n° 2021-902 [EXT 1]. "
        "La forme de la relation avec les coachs, formateurs et agents mobilisés à l'acte (contrat de travail, contrat de prestation, travail temporaire) "
        "et les obligations sociales correspondantes, dont l'immatriculation à la caisse de prévoyance sociale [SEC réf. 2], doivent être validées par un "
        "juriste en droit social avant tout recrutement. [[C]]",
        "Pour la sécurité privée, le personnel fait l'objet d'un agrément délivré à l'issue d'une instruction par la DST [SEC §IX, réf. 2]."], 'alerte')
    d.h(3, '13.2 Le cycle de gestion des talents')
    d.table(['Étape', 'Contenu proposé', 'Responsable'], [
        ['Besoin', 'Expression du besoin par le pôle, validation selon la matrice des délégations', 'Responsable de pôle, DG'],
        ['Recrutement', 'Fiche de poste ou de profil, sourcing, entretiens, mise en situation pratique', 'RH, responsable de pôle'],
        ['Vérification', 'Diplômes, références, casier judiciaire pour les profils sensibles (sécurité, intervention à domicile)', 'RH'],
        ['Contractualisation', 'Contrat adapté au statut, charte de l\'intervenant, règles d\'usage de la marque', 'RH, juridique'],
        ['Intégration', 'Présentation du groupe, standards de prestation, outils, tenue', 'Responsable de pôle'],
        ['Suivi et évaluation', 'Satisfaction clients, régularité, rapports, entretien périodique', 'Responsable de pôle, RH'],
        ['Développement', 'Parcours de formation avec GBÔ Academy', 'RH, Academy'],
        ['Fidélisation et sortie', 'Reconnaissance, évolution, gestion des départs et des remplacements', 'RH, responsable de pôle'],
    ], [3.4, 9.6, 4.0], caption='Cycle de gestion des talents proposé.')
    d.h(3, '13.3 Règles communes')
    d.bullets([
        "Chaque intervenant dispose d'un dossier complet avant sa première mission (identité, statut, contrat, vérifications, coordonnées d'urgence).",
        "Les standards de prestation sont écrits et partagés : ponctualité, tenue, comportement, confidentialité, rapport après chaque intervention [FIT §3].",
        "Les intervenants à domicile et les agents de sécurité font l'objet de vérifications renforcées.",
        "La mise à disposition de personnel auprès des salles suit le processus de vérification du dossier Fitness [FIT §3.4] et un contrat qui précise "
        "la répartition des responsabilités entre GBÔ et la salle. [[C]]",
        "Les rémunérations, grilles et avantages sont arrêtés par la Direction et ne sont communiqués qu'après validation. [[V]]"])
    d.h(3, '13.4 Indicateurs RH')
    d.table(['Indicateur', 'Calcul', 'Fréquence'], [
        ['Intervenants actifs', 'Intervenants ayant réalisé au moins une mission sur la période (par pôle)', 'Mensuelle'],
        ['Taux de couverture des besoins', 'Missions pourvues / missions demandées', 'Mensuelle'],
        ['Délai de pourvoi', 'Jours entre l\'expression du besoin et l\'affectation', 'Mensuelle'],
        ['Rotation', 'Départs / effectif moyen', 'Trimestrielle'],
        ['Dossiers complets', 'Dossiers conformes / intervenants actifs', 'Trimestrielle'],
        ['Satisfaction des intervenants', 'Enquête annuelle', 'Annuelle'],
    ], [4.4, 9.6, 3.0], caption='Indicateurs RH proposés.')


def chap14(d, F):
    d.h(2, '14. Organisation commerciale et marketing', label='Chapitre 14 · Commercial et marketing', page_break=True)
    d.chapeau("Le client ne voit qu'une marque. Derrière, plusieurs pôles peuvent lui vendre quelque chose. L'organisation commerciale doit "
              "permettre la vente croisée sans que le client soit sollicité trois fois ni que deux pôles se disputent le même compte.")
    d.status('PROPOSITION', "La stratégie marketing 13.1, le plan d'acquisition, le plan de prospection, le kit du commercial et le système commercial "
             "opérationnel n'étaient pas disponibles. Ce chapitre s'appuie sur les dossiers de pôles, en particulier la stratégie commerciale Fitness [FIT §6].")
    d.figure(F['fig20_parcours_clients'], 'Les parcours clients par segment.')
    d.h(3, '14.1 Organisation commerciale')
    d.table(['Règle', 'Contenu proposé'], [
        ['Propriété des comptes', "Un compte (entreprise, salle, organisateur) a un seul propriétaire commercial, désigné dans l'outil de suivi. "
                                  "Les particuliers relèvent du pôle qui les sert."],
        ['Comptes multi-pôles', 'Les entreprises et organisations qui achètent à plusieurs pôles relèvent de la fonction commerciale du groupe, qui coordonne les pôles.'],
        ['Vente croisée', "Tout pôle qui détecte un besoin pour un autre pôle le signale au propriétaire du compte, qui organise la proposition."],
        ['Proposition commune', 'Une seule proposition par client, avec un interlocuteur unique, même si plusieurs pôles interviennent.'],
        ['Chevauchement Fitness', "Le dossier Fitness prévoit sa propre fonction de développement et partenariats [FIT §2.2]. L'articulation avec la fonction "
                                  "commerciale du groupe est à arbitrer. [[A]]"],
    ], [3.8, 13.2], caption="Règles d'organisation commerciale proposées.")
    d.h(3, '14.2 Le pipeline commercial')
    d.p("Le dossier Fitness décrit un cheminement de prospection entreprise en neuf temps : identification, recherche du décideur, qualification du "
        "compte, dépôt d'une enveloppe commerciale, relance, rendez-vous, proposition, négociation, signature [FIT §6.2]. Il est proposé d'en faire "
        "le pipeline commun du groupe pour tous les comptes B2B, avec des étapes identiques dans l'outil de suivi.")
    d.table(['Étape du pipeline', 'Critère de passage', 'Indicateur'], [
        ['1. Compte identifié', 'Organisation correspondant à une cible', 'Comptes recensés'],
        ['2. Compte qualifié', 'Effectif, capacité budgétaire, accessibilité, décideur identifié [FIT §6.2]', 'Comptes qualifiés'],
        ['3. Premier contact', 'Enveloppe déposée, appel ou message', 'Contacts réalisés'],
        ['4. Rendez-vous', 'Rendez-vous tenu avec un décideur', 'Rendez-vous obtenus'],
        ['5. Proposition', 'Proposition écrite envoyée', 'Propositions envoyées'],
        ['6. Négociation', 'Retour du client sur la proposition', 'Propositions en négociation'],
        ['7. Signé', 'Contrat ou bon de commande signé', 'Contrats signés, taux de conversion'],
        ['8. Perdu', 'Refus ou absence de réponse après relances, motif renseigné', 'Motifs de perte'],
    ], [3.6, 8.6, 4.8], caption='Pipeline commercial commun proposé.')
    d.h(3, '14.3 Canaux de communication et d\'acquisition')
    d.table(['Canal', 'Usage', 'Responsable proposé', 'Statut'], [
        ['Site web', 'Vitrine institutionnelle, présentation des pôles, formulaires de contact', 'Marketing', 'Existence non documentée [[C]]'],
        ['Réseaux sociaux', 'Contenus, communauté, notoriété, acquisition des coachs et particuliers', 'Marketing, pôles', 'Cités [FIT §6.3] [ACA §VIII] ; comptes non documentés [[C]]'],
        ['WhatsApp Business', 'Premier contact, réponse rapide, rappels de séance, relances', 'Pôles', 'Cité [FIT §6.3]'],
        ['Téléphone, email professionnel', 'Prospection, suivi des comptes', 'Commercial, pôles', 'Cités [FIT §6.3]'],
        ['Flyers et QR codes par quartier', 'Acquisition de proximité, mesure de l\'origine des prospects', 'Fitness, marketing', 'Cités [FIT §6.1]'],
        ['Enveloppes commerciales', 'Prospection des entreprises', 'Commercial', 'Citées [FIT §6.2]'],
        ['Partenariats', 'Syndics de résidences, clubs, instituts, acteurs locaux', 'Commercial, pôles', 'Pistes [FIT §6.3]'],
        ['Événements', 'Notoriété, communauté, démonstration du savoir-faire', 'Events', 'Modèle défini [EVE §III]'],
        ['Communication institutionnelle', 'Partenaires, institutions, investisseurs, presse', 'DG, commission CRE', 'À organiser [[V]]'],
    ], [3.6, 5.6, 3.0, 4.8], size=8, caption="Canaux d'acquisition et de communication.")
    d.h(3, '14.4 Règles de communication')
    d.bullets([
        "Une seule charte pour tout le groupe : palette, typographies, logo et ton définis par le Brand Book. Aucune charte de pôle [CHA].",
        "On ne communique que sur l'acquis : aucune formation qui n'existe pas encore, aucun agrément ou partenariat non obtenu [ACA §VIII] [SEC §IX] [TEC §IX].",
        "Une solution partenaire (E-GYM) est toujours présentée comme telle, jamais comme un produit GBÔ [TEC §VI].",
        "Les références clients et les témoignages ne sont utilisés qu'avec l'accord écrit des intéressés.",
        "Un calendrier éditorial commun évite que les pôles publient en ordre dispersé. [[V]]"])
    d.h(3, '14.5 Données clients et protection des données personnelles')
    d.p("Le dossier Fitness pose que la collecte des contacts se fait toujours avec le consentement des personnes [FIT §6.1] ; le dossier Technology "
        "fait de la sécurité des données personnelles et sportives un enjeu central [TEC §X]. En Côte d'Ivoire, la loi n° 2013-450 du 19 juin 2013 "
        "relative à la protection des données à caractère personnel désigne l'ARTCI comme autorité de protection et soumet les traitements à des "
        "formalités préalables [EXT 2]. Les formalités applicables aux fichiers du groupe (prospects, clients, apprenants, intervenants, données de "
        "santé ou de performance) sont à vérifier avec un juriste avant le déploiement de l'outil de suivi commercial. [[C]]")
    d.h(3, '14.6 Indicateurs commerciaux et marketing')
    d.table(['Indicateur', 'Calcul', 'Fréquence', 'Source'], [
        ['Prospects générés', 'Par canal, par pôle, par quartier (QR codes)', 'Hebdomadaire', '[FIT §7.2]'],
        ['Taux de conversion', 'Clients signés / prospects qualifiés', 'Mensuelle', '[FIT §7.2]'],
        ['Pipeline entreprises', 'Comptes par étape', 'Hebdomadaire', '[FIT §7.2]'],
        ['Chiffre d\'affaires par activité', 'Montant facturé par type de prestation', 'Mensuelle', '[FIT §7.2]'],
        ['Coût d\'acquisition client', 'Dépenses commerciales et marketing / nouveaux clients', 'Mensuelle', '[FIT §5.3]'],
        ['Taux de vente croisée', 'Clients achetant à au moins deux pôles / clients actifs', 'Trimestrielle', 'Proposition'],
        ['Délai de réponse', 'Temps entre une demande entrante et la première réponse', 'Hebdomadaire', 'Proposition'],
    ], [4.2, 7.0, 2.6, 3.2], caption='Indicateurs commerciaux et marketing.')
