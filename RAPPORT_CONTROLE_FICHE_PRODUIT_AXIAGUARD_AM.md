# Rapport de contrôle : fiche produit AXIAGUARD AM (KCS)

Livrable contrôlé : `FICHE_PRODUIT_AXIAGUARD_AM_KCS.pptx`, 18 diapositives, format 16:9.
Date du contrôle : 17 décembre 2026.

## 1. Sources et méthode

| Document | Rôle | Lecture |
|---|---|---|
| `DSF_AXIAGUARD_AM.pdf` (36 pages) | Source prioritaire : périmètre, modules, sécurité, reprise des données | Intégrale |
| `MANUEL_UTILISATEUR_AXIAGUARD_AM_.pdf` (100 pages) | Fonctionnement réel, règles de gestion, captures d'écran | Intégrale |
| `FICHE_PRODUIT_AXIAGUARD_BUSINESS_SUITE.pptx` | Référence graphique et package de base | Analyse des 15 diapositives |
| `Fiche_produit_ATSGI.pptx` | Référence graphique complémentaire | Analyse des 15 diapositives |

Méthode :
- La fiche est construite sur le package de la fiche Business Suite : même masque, même couverture, même diapositive « Qui sommes-nous ? », même diapositive de clôture, mêmes en-têtes, pieds de page et numérotation. Les trois fiches peuvent donc être présentées côte à côte.
- Le logo KCS et le symbole K proviennent du masque de référence, sans modification.
- Les textes sont reformulés à partir du DSF et du manuel ; aucun chiffre, délai ou caractéristique technique n'a été ajouté.

## 2. Diapositives

| N° | Diapositive | Contenu principal | Sources |
|---|---|---|---|
| 1 | Couverture | AXIAGUARD AM, « Solution de gestion des Sociétés de Gestion d'OPCVM », éditée par KCS ; Performance, Évolutivité, Sécurité, Actif et passif, UEMOA · CEMAC | DSF §2.1 à §2.3 |
| 2 | Qui sommes-nous ? | Contenu KCS de la fiche de référence, inchangé ; ajout de la ligne « Ingénierie logicielle · Comptabilité des OPCVM · Gestion d'actifs » | Fiche Business Suite ; DSF §2.1 |
| 3 | Présentation générale | Application web, actif, passif, accès par habilitations ; capture annotée (menu, fonds, onglets, KPI, filtres) ; 5 cartes de synthèse | DSF §1.4, §2.2, §2.4 ; manuel §I.2 |
| 4 | Couverture fonctionnelle | Schéma actif / passif autour du noyau AXIAGUARD AM ; socle transverse | DSF §2.4 ; manuel §V et §VI |
| 5 | Architecture fonctionnelle | 11 modules numérotés selon le DSF, en 4 ensembles ; encadré « Restructurations : à confirmer » | DSF tableau 1 et §7.1 |
| 6 | Tableau de bord | Capture annotée (5 repères) ; bandeau des autres rubriques de la page | DSF §3.2.1 ; manuel §II |
| 7 | Clients | Cycle saisie, envoi en validation, validation, vie du compte ; 4 rubriques ; 2 captures ; bandeau LBC-FT | DSF §3.2.2 |
| 8 | Opérations | Parcours souscription / rachat ; 3 rubriques ; rapports ; 2 captures | DSF §3.2.3 ; manuel §V.2 |
| 9 | Ordres et transactions | Chaîne ordre, validation, exécution, transaction, dénouement ; instruments ; types d'ordres ; règles ; 2 captures | DSF §3.2.4 ; manuel §VI.1 |
| 10 | Portefeuille | 2 captures ; 6 rubriques | DSF §3.2.5 |
| 11 | Trésorerie et OD | 2 captures ; opérations diverses ; cycle de validation ; créances d'exploitation | DSF §3.2.6 ; manuel §VI.3 |
| 12 | Comptabilité et VL | Processus VL en 5 étapes ; contrôle par trois méthodes ; règles ; 2 captures ; états | DSF §3.2.7 ; manuel §IX.1 |
| 13 | Contrôle | Capture ; mode opératoire ; 9 contrôles | DSF §3.2.8 et §7.3 |
| 14 | Administration et sécurité | 2 captures ; 4 paramètres de sécurité présentés comme « paramétrage en vigueur, ajustable » ; politique de mot de passe | DSF §3.2.9 et §4 |
| 15 | Paramétrage et simulation | 3 familles de paramètres ; 4 étapes de simulation ; 2 captures | DSF §3.2.10 et §3.2.11 |
| 16 | Architecture technique | Parcours d'accès ; 10 diligences de mise en service avec intervenants KCS / client ; fiabilité des données | DSF §2.4, §6 ; manuel §I et §IX.2 |
| 17 | Profils utilisateurs | Matrice profils × domaines (indicative) ; rôles et permissions, workflows, client sensible | DSF §1.4, §3.2.9, §3.2.10 |
| 18 | Clôture | Titre issu du DSF §2.3 ; 3 axes ; mission KCS ; coordonnées KCS de la référence | DSF §2.3 ; fiche Business Suite |

La fiche ne comporte pas de sommaire, comme les deux fiches de référence.

## 3. Modules présentés

Onze modules, numérotés selon le tableau 1 du DSF :

1. Tableau de bord
2. Clients
3. Opérations
4. Ordres et transactions
5. Portefeuille
6. Trésorerie et opérations diverses
7. Comptabilité
8. Contrôle
9. Administration
10. Paramètres
11. Simulation

Le regroupement en quatre ensembles de la diapositive 5 est un choix de présentation :
- A, gestion de l'actif : modules 4 à 7 (manuel, §VI « Gestion actif »).
- B, gestion du passif : modules 2 et 3 (manuel, §V « Gestion du passif »).
- C, pilotage et projection : modules 1 et 11.
- D, contrôle et configuration : modules 8 à 10.

## 4. Captures d'écran

Toutes les captures proviennent des deux PDF fournis. Aucune interface n'a été recréée et chaque module est illustré par une capture de ce module. Les éléments fonctionnels n'ont pas été modifiés. Le masquage est un flou appliqué aux zones sensibles.

| Diapo | Capture | Source (page PDF) | Recadrage | Masquage |
|---|---|---|---|---|
| 3 | Module Opérations, interface générale | Manuel, figure 4, p. 8 | Non | Noms, codes clients et libellés de la liste ; bloc utilisateur (e-mail, version) |
| 6 | Tableau de bord | Manuel, figure 2, p. 7 (même écran que DSF figure 2) | Non | Bloc utilisateur (e-mail, version) |
| 7 | Création d'un compte client | Manuel, figure 30, p. 37 | Oui | Aucun : champs vides, exemples fictifs |
| 7 | Fiche LBC-FT | Manuel, figure 31, p. 37 | Oui | Aucun : champs vides |
| 8 | Nouvelle souscription / rachat | Manuel, figure 49, p. 49 | Oui | Aucun |
| 8 | Rapport « Évolution des opérations » | Manuel, figure 52, p. 52 | Oui | Aucun |
| 9 | Création d'un ordre | Manuel, figure 55, p. 55 (DSF figure 8) | Oui | Aucun |
| 9 | Exécution d'un ordre | Manuel, figure 56, p. 57 (DSF figure 9) | Oui | Aucun |
| 10 | Portefeuille titre | Manuel, figure 89, p. 97 | Oui, menu et annotation rouge du manuel exclus | Aucun |
| 10 | Création d'un dépôt à terme | Manuel, figure 61, p. 69 (DSF figure 11) | Oui | Aucun |
| 11 | Liste des opérations diverses | Manuel, figure 65, p. 73 | Oui, bloc utilisateur exclu | Aucun |
| 11 | Dividende à percevoir | Manuel, figure 66, p. 74 | Oui | Aucun |
| 12 | Calcul de la VL | DSF, figure 14, p. 16 | Non | Bloc utilisateur |
| 12 | États comptables | DSF, figure 15, p. 16 | Non | Bloc utilisateur |
| 13 | Module Contrôle | DSF, figure 16, p. 17 | Non | Noms, codes et numéros de compte clients ; bloc utilisateur |
| 14 | Piste d'audit | Manuel, figure 13, p. 13 | Non | Noms d'utilisateurs, postes et adresses IP ; bloc utilisateur |
| 14 | Paramètres de sécurité | DSF, figure 27, p. 24 | Non | Aucun |
| 15 | Stratégie d'investissement | Manuel, figure 22, p. 35 (DSF figure 20) | Oui | Aucun |
| 15 | Module Simulation | DSF, figure 23, p. 21 | Non | Nom du créateur de la simulation ; bloc utilisateur |

Contrôles effectués :
- Proportions de toutes les images conservées (écart inférieur à 1 %).
- Absence d'annotation rouge du manuel dans les captures retenues.
- Zones masquées vérifiées illisibles à l'agrandissement.

Captures écartées :
- Piste d'audit du DSF (figure 17) et plusieurs figures du manuel : marque « ATSGO / ATSgo SGO ».
- Écran de connexion (manuel, figure 1) : marque « ATSGO », mention « © 2026 Atlantique Asset Management » et modèle d'adresse e-mail d'un autre établissement.
- Captures avec barre de navigateur ou barre des tâches (DSF p. 19 et 20).
- Captures portant des cadres d'annotation rouges du manuel.
- Formulaire de fonds mentionnant une société réelle (« CGF BOURSE »).

## 5. Schémas natifs (modifiables dans PowerPoint)

| Diapo | Schéma |
|---|---|
| 4 | Actif / passif autour d'un noyau, avec socle transverse |
| 5 | Grille des 11 modules en 4 ensembles, encadré « à confirmer » |
| 7, 8, 9, 12 | Chaînes de chevrons (cycle client, parcours souscription / rachat, cycle ordre, processus VL) |
| 11 | Cycle de validation d'une opération diverse |
| 12 | Confrontation des trois méthodes de calcul de la VL |
| 13 | Mode opératoire en 3 étapes ; liste numérotée des 9 contrôles |
| 15 | Parcours de simulation en 4 étapes |
| 16 | Parcours d'accès en 5 étapes ; 10 diligences de mise en service |
| 17 | Matrice profils × domaines |
| 18 | Trois axes Performance, Évolutivité, Sécurité |

## 6. Conformité graphique

| Point | Résultat |
|---|---|
| Polices | Montserrat (titres) et Inter (texte), comme les fiches de référence ; aucune autre police dans les diapositives |
| Couleurs | Toutes présentes dans la fiche Business Suite (bleu 2161FF, orange FF6138, marine 0B1A3B, gris neutres) ; aucune couleur hors charte |
| Logo KCS | Issu du masque de référence, non modifié, proportions d'origine |
| Validation du fichier | Contrôle de structure OOXML réussi ; rendu vérifié page par page |
| Métadonnées | Titre « AXIAGUARD AM - Fiche produit », auteur Kyria Consultancy Services ; notes héritées de la référence supprimées |

## 7. Points vérifiés

Chaque point ci-dessous figure dans la fiche et a été vérifié dans les sources.

- Application web accessible par navigateur, Google Chrome recommandé (DSF §2.2).
- Gestion de l'actif (valorisation, calcul de la VL, comptabilité) et du passif (comptes des porteurs de parts) (DSF §2.2 ; manuel, introduction).
- Conception « en conformité avec les normes et règles applicables aux OPCVM sur les marchés de l'espace UEMOA et CEMAC » (DSF §2.2).
- Trois axes : performance, évolutivité, sécurité (DSF §2.3).
- Sélection du fonds préalable à toute opération ; menu latéral ; onglets ; KPI ; filtres (DSF §2.4 ; manuel §I.2).
- Utilisateurs cibles : gestionnaires de portefeuille, comptables OPCVM, agents de back-office, responsables du contrôle, administrateurs applicatifs (DSF §1.4).
- Client en attente jusqu'à sa validation ; seuls les clients actifs peuvent réaliser des opérations ; fiche LBC-FT ; taux préférentiels (DSF §3.2.2).
- Types d'ordres au marché, à cours limité, tout ou rien ; instruments actions, parts d'OPCVM, obligations, bons du Trésor ; écritures automatiques en comptabilité générale et matière ; distinction marché secondaire / primaire et monétaire (DSF §3.2.4).
- Un ordre « En cours » ou clôturé ne peut être ni modifié ni supprimé (manuel §VI.1).
- VL calculée par clôture de journée, confrontation systématique de trois méthodes avec alerte en cas d'écart, pas d'ajout ni de suppression d'opération après calcul sans annulation (DSF §3.2.7).
- Neuf contrôles de surveillance (DSF §3.2.8 et tableau 10).
- Déconnexion automatique 20 min, OTP 5 min, désactivation des comptes inactifs 90 jours, « paramétrage en vigueur » ajustable par l'administrateur (DSF §4, §4.8, §4.10, §4.11) ; mêmes valeurs dans la capture DSF figure 27.
- Client sensible : masquage de données personnelles aux utilisateurs non autorisés (DSF §3.2.10).
- Workflows : poids et score minimal par validateur (DSF §3.2.10).
- Simulation : copie du fonds dans un bac à sable, bannière, retour au réel, analyse comparée (DSF §3.2.11).
- Mise en service : 10 diligences et répartition KCS / client (DSF §6, tableau 16) ; reprise en environnement de test avant la production (DSF §6.1).
- Importations : modèle téléchargeable, prévisualisation, validation (manuel §IX.2).

## 8. Points à confirmer et incohérences relevées dans les sources

| N° | Sujet | Constat | Traitement dans la fiche |
|---|---|---|---|
| 1 | Nombre de modules | DSF §3.1 : « douze modules », mais le tableau 1 en liste 11. DSF §7.1 : 12 modules, dont « Restructurations (Fractionnement ; Scission) ». Manuel : 11 modules ; §I.2 en cite 10 (sans Simulation). Le menu de certaines captures marquées ATSGO (manuel, figure 10, p. 11) affiche « Restructurations ». Aucune description fonctionnelle de ce module n'existe. | 11 modules présentés ; encadré « à confirmer » sur la diapositive 5 |
| 2 | Nombre de fonctionnalités | DSF §7.2 : « 38 fonctionnalités » ; la grille §7.1 en compte 37 | Non cité |
| 3 | Dates du DSF | Version datée du 20 novembre 2027, approbations en 2026, état « À valider » | Non cité |
| 4 | Longueur minimale du mot de passe | DSF §4.3 : 8 caractères ; manuel : 10 | Non citée ; « complexité » seulement |
| 5 | Double authentification | DSF §4.9 : « impose » un code à chaque connexion ; tableau de synthèse DSF : « Paramétrable » | « 2FA paramétrable » |
| 6 | Délai de dénouement | Manuel : « T+2 » et, ailleurs, « dans 3 jours » | Aucun délai cité |
| 7 | Ancien nom et marques | Manuel : « version la plus récente d'ATLANTIS SGO » ; plusieurs captures portent la marque ATSGO | Captures ATSGO écartées ; ancien nom non cité |
| 8 | Workflows | DSF tableau 12 : 3 circuits ; texte DSF et manuel : 5 (comptes clients, S/R, VL, fonds, instruments) | Les 3 circuits communs cités, plus « poids et score minimal » |
| 9 | Numérotation | DSF : figure 12 et tableau 9 absents ; manuel : figure 63 (calendrier ESV) absente | Sans effet sur la fiche |
| 10 | Légendes du manuel | Figure 33 (LBC-FT d'une entité) légendée « particulier » ; champ « Objet » des métadonnées repris du DSF | Sans effet sur la fiche |
| 11 | Régulateur | Le manuel mentionne les « redevances CREMPF » | Non repris |
| 12 | Planning de reprise | DSF §6.3 : planning prévisionnel sur 8 semaines | Diligences reprises, durée non citée (prévisionnelle) |

## 9. Choix éditoriaux à valider par KCS

1. Regroupement des modules en quatre ensembles (diapositive 5) et intitulés « Pilotage et projection », « Contrôle et configuration ».
2. Rattachement d'exemples de fonctionnalités aux trois axes (diapositive 18). Le DSF cite les axes sans leur associer de fonctionnalités.
3. Matrice des profils (diapositive 17) : correspondance indicative déduite des descriptions fonctionnelles, signalée comme telle sur la diapositive. Le DSF ne définit pas de droits par profil.
4. Phrase de couverture « Administrer les OPCVM dans un environnement unifié et sécurisé », reformulée à partir du DSF §2.3.
5. Titre de clôture « Soutenez la productivité, fiabilisez vos traitements, sécurisez les accès », reformulé à partir du DSF §2.3.
6. Diapositive 2 : contenu KCS validé dans la fiche Business Suite (dont « 56 collaborateurs ») conservé tel quel.
7. Diapositive 16 : l'architecture technique détaillée du DSF (§5 : serveurs, ports, technologies) n'est volontairement pas reprise dans ce document commercial.

## 10. Données visibles dans les captures

Les données personnelles identifiables ont été masquées. Restent visibles :
- Fonds de test (« FCP KYRIA FORTUNE », « FCP KYRIA SAMEDI », « FCP TEST NDA SPECIAL », « FCP TEST FINAL2 ») et montants de test.
- Libellé de compte de test « inexa test / Business Analyst » dans la barre supérieure. À confirmer : il s'agit bien d'un compte de démonstration diffusable.
- Noms de titres et d'émetteurs cotés (par exemple « SICABLE CI », « OBLIGATION ADDOHA 5% », « EMPRUNT OBLIGATAIRE ETAT DU NIGER 6,75% 2026-2031 », « BOA FR ») avec des cours et quantités de test. Ce sont des données de marché, sans caractère personnel. À valider si KCS préfère des référentiels fictifs.

Chaque légende précise que les données sont affichées à titre d'illustration.

## 11. Captures manquantes ou à fournir

| Besoin | Raison |
|---|---|
| Écran de connexion aux couleurs d'AXIAGUARD AM | Seule capture disponible marquée ATSGO / Atlantique Asset Management |
| Calendrier des ESV | Figure 63 du manuel absente |
| Liste des ordres et des transactions (statuts) | Aucune capture propre disponible ; seules les fenêtres de création et d'exécution sont présentées |
| Module Restructurations | Aucune description ni capture marquée AXIAGUARD AM |
| Piste d'audit du DSF | Figure 17 marquée ATSGO ; remplacée par la figure 13 du manuel |
