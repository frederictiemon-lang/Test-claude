from gbo_doc import *


def partie1(d, F):
    d.divider('01', 'Identité et ambition du groupe',
              "Qui est GBÔ AFRICA GROUP, pourquoi le groupe existe, ce qu'il promet et jusqu'où il veut aller.",
              [('01', 'Présentation générale du groupe'), ('02', 'Vision, mission, valeurs et identité de marque'),
               ('03', 'Positionnement stratégique et ambition de développement')])

    # ------------------------------------------------------------------ 1
    d.h(2, '1. Présentation générale du groupe', label='Chapitre 01 · Identité')
    d.chapeau("GBÔ AFRICA GROUP est un groupe du sport et du bien-être qui réunit, sous une marque mère unique, des activités "
              "complémentaires : la pratique encadrée, la formation, l'événementiel, la sécurité des événements et, en cours d'arbitrage, "
              "la technologie appliquée au sport.")
    d.h(3, '1.1 Identité du groupe')
    d.p("La marque mère est **GBÔ AFRICA GROUP**. Elle porte une promesse, « Nous faisons avancer le sport. », et une signature "
        "institutionnelle, « Nous construisons les solutions qui font avancer le sport en Afrique. » [CHA]. Le slogan « Plus qu'une "
        "pratique, un style de vie. » figure dans le logotype officiel lui-même. Le groupe se positionne comme un **acteur intégré du "
        "sport et du bien-être** [CHA] : il ne vend pas une prestation isolée, il organise un ensemble de solutions qui se renforcent.")
    d.kv([
        ['Dénomination', 'GBÔ AFRICA GROUP (marque mère)'],
        ['Positionnement', 'Acteur intégré du sport et du bien-être [CHA]'],
        ['Pôles publics', 'GBÔ FITNESS, GBÔ ACADEMY, GBÔ EVENTS, GBÔ SECURITY [CHA]'],
        ['Activité à arbitrer', 'GBÔ TECHNOLOGY, présentée comme pôle ou division dans trois dossiers [EVE] [SEC] [TEC] [[A]]'],
        ['Zone d\'intervention', "Côte d'Ivoire, avec Abidjan comme zone de lancement [FIT §6.1] [ACA §I] ; ambition sous-régionale puis africaine"],
        ['Forme juridique, siège, date de création', 'Non documentés dans les sources disponibles [[C]]'],
        ['Dirigeants et actionnariat', 'Non documentés [[C]]'],
        ['Effectifs, chiffre d\'affaires, clients de référence', 'Non documentés [[C]]'],
    ], caption="Fiche d'identité du groupe. Les rubriques non documentées sont à compléter par la Direction.")
    d.h(3, '1.2 Historique, origine et contexte de création')
    d.p("Les documents disponibles ne retracent ni la date de création, ni les fondateurs, ni les étapes de constitution du groupe [[C]]. "
        "Ils permettent en revanche d'établir l'ordre de développement des activités : GBÔ Fitness est « l'activité la plus avancée du "
        "groupe, celle par laquelle la promesse de marque prend une forme concrète » et « la priorité de lancement » [FIT Introduction, §1.3]. "
        "Les autres pôles disposent d'un dossier de structuration récent qui les présente comme des projets à organiser plutôt que comme "
        "des activités déjà installées [ACA] [EVE] [SEC] [TEC].")
    d.p("Le contexte de création se lit dans le projet lui-même. Le dossier Events décrit l'ambition de « démocratiser l'accès au sport, "
        "au fitness et au bien-être, tout en développant un écosystème de services complémentaires » [EVE §I]. Le dossier Academy décrit un "
        "secteur où « beaucoup de personnes exercent aujourd'hui des métiers du sport sans parcours de formation reconnu » [ACA §I], et le "
        "dossier Technology des organisations qui « gèrent encore manuellement leurs membres et leurs abonnements » [TEC §II]. GBÔ AFRICA "
        "GROUP naît de ce constat : la demande de sport progresse, mais l'offre structurée, professionnelle et accessible reste à construire.")
    d.callout('À compléter par la Direction', "Un court historique (date et contexte de création, fondateurs, premières réalisations vérifiables, "
              "étapes clés) renforcera la crédibilité du document auprès des partenaires et des investisseurs. Il doit reposer sur des faits "
              "vérifiables et datés. [[C]]", 'decision')
    d.h(3, '1.3 Secteurs d\'intervention')
    d.table(['Secteur', 'Ce que fait le groupe', 'Porté par'], [
        ['Pratique sportive encadrée', 'Coaching à domicile, en salle et en entreprise ; nutrition en appui', 'GBÔ FITNESS [FIT §1.2]'],
        ['Services aux salles de sport', 'Mise à disposition de coachs et de personnel qualifié', 'GBÔ FITNESS [FIT §1.2]'],
        ['Formation et professionnalisation', 'Formation initiale, perfectionnement, accompagnement des organisations', 'GBÔ ACADEMY [ACA §III]'],
        ['Événementiel sportif et bien-être', 'Événements propres et prestations pour des tiers, sponsoring, activations', 'GBÔ EVENTS [EVE §III à §VII]'],
        ['Sécurité événementielle', 'Dispositifs de sécurité pour tout type de rassemblement', 'GBÔ SECURITY [SEC §I à §III]'],
        ['Technologie appliquée au sport', 'Solutions numériques, objets connectés, intégration de solutions partenaires (E-GYM)', 'GBÔ TECHNOLOGY [TEC §III] [[A]]'],
    ], [4.2, 8.4, 4.4], caption="Secteurs d'intervention et pôles porteurs.")
    d.h(3, '1.4 Publics cibles')
    d.p("Le groupe s'adresse à cinq grandes familles de clients. Chaque pôle en sert plusieurs, ce qui fonde la logique de vente croisée "
        "décrite au chapitre 14.")
    d.table(['Public', 'Besoin principal', 'Pôles concernés'], [
        ['Particuliers', 'Pratiquer de façon encadrée, régulière et adaptée ; vivre des expériences sportives', 'Fitness, Events'],
        ['Entreprises (segment Corporate)', 'Bien-être et cohésion des équipes, formation des salariés, événements internes', 'Fitness, Academy, Events, Technology'],
        ['Salles de sport et centres de fitness', 'Personnel qualifié, équipes formées, outils de gestion', 'Fitness, Academy, Technology'],
        ['Organisations sportives, institutions, marques', 'Événements, visibilité, structuration des pratiques', 'Events, Academy, Security'],
        ['Coachs et futurs professionnels', 'Se former, se perfectionner, trouver des missions', 'Academy, Fitness'],
    ], [4.6, 7.8, 4.6], caption='Publics cibles du groupe. Synthèse des segments décrits dans les dossiers de pôles.')
    d.h(3, '1.5 Zone géographique')
    d.p("Le lancement est centré sur **Abidjan**. GBÔ Fitness cible en priorité les communes de Cocody, Marcory, Bingerville et le Plateau "
        "pour ses actions de proximité [FIT §6.1] ; GBÔ Academy prévoit de concentrer son activité sur Abidjan et sa région avant une extension "
        "vers l'intérieur du pays puis la sous-région [ACA §I]. Tous les pôles partagent la même perspective : s'imposer en Côte d'Ivoire, "
        "puis étudier le développement en Afrique de l'Ouest [EVE §XII] [SEC §VIII] [TEC §XI].")
    d.h(3, '1.6 Proposition de valeur du groupe')
    d.p("La proposition de valeur de GBÔ AFRICA GROUP tient en trois idées, qui découlent directement des dossiers de pôles.")
    d.table(None, [
        ['Un interlocuteur, plusieurs solutions', "Un client peut trouver dans le même groupe le coaching de ses équipes, leur formation, l'organisation d'un événement, sa sécurisation et les outils de gestion. Chaque pôle intervient dans son domaine sans chevauchement [EVE §IX] [SEC §VI]."],
        ['Des professionnels qualifiés et suivis', "Coachs certifiés et gérés sur tout leur cycle [FIT §2.3], formateurs sélectionnés [ACA §VI], agents formés [SEC §VII] : la qualité repose sur des personnes encadrées, pas sur des promesses."],
        ['Une exigence de preuve', "Les offres sont décrites honnêtement, les agréments et partenariats ne sont annoncés qu'une fois obtenus, la communication correspond à la réalité de l'offre [ACA §VIII] [TEC §IX]."],
    ], [4.4, 12.6], caption='Les trois composantes de la proposition de valeur.')

    # ------------------------------------------------------------------ 2
    d.h(2, '2. Vision, mission, valeurs et identité de marque', label='Chapitre 02 · Identité', page_break=True)
    d.chapeau("La vision dit où le groupe veut aller, la mission ce qu'il fait chaque jour, les valeurs comment il le fait. Ces éléments "
              "sont fixés par la charte de marque et ne sont pas à réinventer pôle par pôle.")
    d.h(3, '2.1 Vision')
    d.callout('Vision officielle', '« Devenir un acteur de référence du sport et du bien-être en Afrique. » [CHA]', 'dark')
    d.p("La vision fixe un cap à long terme et une échelle : l'Afrique. Les dossiers de pôles la déclinent de façon réaliste, en commençant "
        "par la Côte d'Ivoire. Academy veut devenir « un acteur de référence de la formation aux métiers du sport, d'abord en Côte d'Ivoire, "
        "puis à l'échelle régionale » [ACA §I] ; Security « un acteur reconnu de la sécurité événementielle en Côte d'Ivoire » [SEC §II] ; "
        "Technology « un acteur de référence de la Sport-Tech en Côte d'Ivoire, puis en Afrique de l'Ouest » [TEC §I].")
    d.h(3, '2.2 Mission')
    d.callout('Mission officielle', "« Développer des solutions accessibles et adaptées qui contribuent à la pratique, à la professionnalisation "
              "et au développement du sport en Afrique. » [CHA]", 'principe')
    d.p("Concrètement, la mission se traduit différemment pour chaque type de client.", keep=True)
    d.table(['Pour', 'Ce que le groupe apporte concrètement', 'Source'], [
        ['Les particuliers', 'Un coach dédié, un programme construit autour d\'un objectif, un cadre qui installe la régularité, un suivi qui mesure la progression', '[FIT §1.1]'],
        ['Les professionnels du sport', 'Des formations concrètes, ancrées dans le terrain, et des parcours pour progresser ; des missions via le vivier de coachs', '[ACA §I] [FIT §2.3]'],
        ['Les salles de sport', 'Du personnel qualifié géré dans la durée, des équipes formées, des outils de gestion (E-GYM)', '[FIT §3.4] [ACA §III] [TEC §VI]'],
        ['Les entreprises', 'Des séances collectives adaptées aux équipes, des formations potentiellement finançables, des événements de cohésion', '[FIT §4.2] [ACA §II] [EVE §IV]'],
        ['Les organisations et institutions', 'Des événements conçus de l\'idée à l\'exécution, sécurisés, et des solutions numériques d\'organisation', '[EVE §VII] [SEC §III] [TEC §IV]'],
    ], [3.6, 10.6, 2.8], caption='La mission déclinée par type de client.')
    d.h(3, '2.3 Valeurs')
    d.p("Quatre valeurs officielles guident l'action du groupe [CHA]. Le dossier Academy en propose une lecture opérationnelle [ACA §I], "
        "étendue ici à l'ensemble des pôles.", keep=True)
    d.table(['Valeur', 'Ce qu\'elle signifie', 'Comment elle se vérifie'], [
        ['Accessibilité', 'Rendre la pratique, la montée en compétences et les services possibles pour le plus grand nombre', 'Offres graduées (packs de 4 à 24 séances), tarifs par personne en groupe, financement FDFP recherché pour la formation'],
        ['Excellence', 'Viser la qualité à chaque étape, de la séance à l\'événement', 'Coachs sélectionnés et vérifiés, standards de séance, évaluation systématique, procédures de sécurité'],
        ['Communauté', 'Fédérer pratiquants, coachs, apprenants, partenaires', 'Événements communautaires, communauté d\'apprenants, fidélisation et recommandation'],
        ['Écoute', 'Partir des besoins réels avant de proposer', 'Qualification du besoin dans tous les processus, suivi de satisfaction, traitement des réclamations'],
    ], [3.0, 6.4, 7.6], caption='Les quatre valeurs et leurs preuves attendues.')
    d.h(3, '2.4 Identité verbale et ton')
    d.p("Le ton de GBÔ est **clair, direct, professionnel, accessible, énergique, concret et humain** [CHA]. Il privilégie les formulations "
        "précises, les arguments vérifiables et les bénéfices concrets. La règle commune à tous les pôles est formulée par Academy : "
        "« Dire ce que l'on fait, faire ce que l'on dit » [ACA §VIII].")
    d.table(['Élément', 'Formulation officielle [CHA]'], [
        ['Promesse de marque', '« Nous faisons avancer le sport. »'],
        ['Signature institutionnelle', '« Nous construisons les solutions qui font avancer le sport en Afrique. »'],
        ['Slogan', '« Plus qu\'une pratique, un style de vie. »'],
        ['Positionnement', 'Acteur intégré du sport et du bien-être'],
    ], [5.0, 12.0], caption='Éléments verbaux officiels.')
    d.callout('Point d\'harmonisation', "Certains dossiers ajoutent leurs propres formules : « Vivez le sport, rejoignez la communauté. » pour "
              "GBÔ Event [EVE §II], « démocratiser l'accès au sport » [EVE §I]. Ces formulations sont cohérentes avec la marque mais ne figurent "
              "pas parmi les éléments officiels. Il est proposé que toute signature propre à un pôle soit validée par la Direction avant usage "
              "public, afin de préserver l'unité de la marque mère. [[V]]", 'decision')
    d.h(3, '2.5 Identité visuelle')
    d.p("Une seule identité visuelle pour tout le groupe : noir, blanc, vert GBÔ (#C6F202) et neutres ; BROAVEN pour les titres, MANROPE "
        "pour les textes ; logo officiel en vert, noir ou blanc selon le fond [CHA]. Les pôles se distinguent par leurs contenus, "
        "**jamais par une charte propre**.")

    # ------------------------------------------------------------------ 3
    d.h(2, '3. Positionnement stratégique et ambition de développement', label='Chapitre 03 · Identité', page_break=True)
    d.chapeau("Ce qui distingue GBÔ AFRICA GROUP n'est pas une activité en particulier, mais la combinaison d'activités complémentaires "
              "sous une même exigence de qualité.")
    d.h(3, '3.1 Ce qui distingue le groupe')
    d.p("Pris séparément, chaque pôle affronte des concurrents spécialisés : coachs indépendants, organismes de formation, agences "
        "événementielles, sociétés de sécurité, éditeurs de logiciels. Le positionnement du groupe repose sur trois différences que les "
        "dossiers de pôles décrivent chacun à leur échelle.")
    d.table(['Différence', 'Description', 'Appui dans les sources'], [
        ['Intégration', 'Un même client peut être servi par plusieurs pôles. Un événement mobilise Events, Fitness, Security et Technology sans recours à des tiers.', '[EVE §IX] [SEC §VI] [TEC §VIII]'],
        ['Spécialisation sportive', "Chaque pôle est centré sur le sport et le bien-être. Technology « n'est pas une entreprise informatique généraliste » ; Academy forme aux métiers du sport.", '[TEC §I] [ACA §I]'],
        ['Ancrage local et preuve', 'Des offres adaptées au contexte ivoirien, une communication fondée sur la preuve, une croissance par paliers.', '[EVE §XI] [ACA §XII] [TEC §II]'],
    ], [3.4, 9.8, 3.8], caption='Les trois leviers de différenciation.')
    d.h(3, '3.2 Le modèle : un écosystème plutôt qu\'un conglomérat')
    d.p("Le groupe fonctionne comme un écosystème : Fitness produit l'expérience terrain et les premiers revenus ; Academy transforme ce "
        "savoir-faire en compétences vendables à des tiers ; Events crée la visibilité et la communauté ; Security sécurise les rassemblements ; "
        "Technology outille l'ensemble. Le dossier Fitness l'exprime clairement : en générant les premiers revenus, le pôle « contribue aussi à "
        "financer le développement progressif des autres pôles » [FIT §1.3]. Le dossier Academy décrit le pôle formation comme « une porte "
        "d'entrée et un facteur de fidélisation à l'échelle du groupe » [ACA §I].")
    d.callout('Conséquence de gestion (proposition)', "Un écosystème ne fonctionne que si les flux entre pôles sont organisés : qui détient le "
              "client, qui facture, comment les coûts communs sont répartis, comment les décisions sont prises. C'est l'objet des parties 3 à 5.", 'principe')
    d.h(3, '3.3 Ambition de développement')
    d.p("L'ambition est formulée de façon homogène par tous les pôles, en trois horizons : structurer et lancer en Côte d'Ivoire, consolider "
        "et diversifier, puis s'étendre à la sous-région ouest-africaine [ACA §XII] [EVE §XII] [SEC §VIII] [TEC §XI]. Elle est toujours "
        "présentée comme « une trajectoire à construire, pas un acquis » [EVE §II].")
    d.table(['Horizon', 'Ambition du groupe (synthèse)', 'Condition de passage'], [
        ['Court terme', 'Rendre Fitness régulier et rentable ; installer la gouvernance ; lancer les autres pôles sur une offre resserrée', 'Paramètres financiers arrêtés, responsables désignés'],
        ['Moyen terme', "Développer les comptes entreprises multi-pôles, les partenariats, les premiers événements propres et l'offre de formation", 'Premières références et résultats démontrés'],
        ['Long terme', "Devenir un acteur de référence en Côte d'Ivoire, étudier l'expansion en UEMOA et en Afrique de l'Ouest", 'Modèle économique éprouvé, crédibilité institutionnelle'],
    ], [2.8, 9.4, 4.8], caption="Ambition de développement en trois horizons. Détail opérationnel au chapitre 18.")
    d.callout('Fil conducteur', "« Grandir par la preuve. Chaque nouvelle étape s'appuie sur les résultats de la précédente, pas sur "
              "l'anticipation d'un succès. » [ACA §XII]", 'dark')
