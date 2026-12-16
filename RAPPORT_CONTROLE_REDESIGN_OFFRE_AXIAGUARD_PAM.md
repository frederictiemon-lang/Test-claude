# Rapport de contrôle : refonte graphique de l'offre AXIAGUARD Client Access (PAM)

Livrable contrôlé : `OFFRE_AXIAGUARD_CLIENT_ACCESS_PAM_KCS_REDESIGN.pptx` (15 diapositives, format 16:9, entièrement éditable).
Document de travail : `Offre_AXIAGUARD_Client_Access_PAM.pptx`. Modèle graphique : `Fiche produit ATSGI.pptx`.

## 1. Méthode

- Le fichier est construit sur le package de la fiche ATSGI : même masque, même thème, même photo de couverture, même logo KCS et même symbole K que la référence.
- Les textes de l'offre source sont repris tels quels. Seules la mise en forme, la position et les retours à la ligne changent.
- Les contrôles décrits plus bas ont été faits par script sur les deux fichiers, puis par rendu visuel de chaque diapositive. Le rendu a été fait avec LibreOffice, pas avec PowerPoint.

## 2. Améliorations graphiques

| Diapositive | Avant | Après |
|---|---|---|
| 1. Couverture | Panneau bleu uni et colonne de texte | Couverture ATSGI : photo et voile bleu nuit, cartouche logo, motif K, titre en deux couleurs, pastilles « DOCUMENT D'OFFRE » et « CONFIDENTIEL », bloc « PRÉPARÉ POUR PAM », cartouche pour la présentation de la solution |
| 2. Sommaire | Liste en deux colonnes | Panneau bleu nuit avec logo, quatre rubriques numérotées en grand format, accents bleu et orange |
| 3 à 15 | Bandeau latéral de section | En-tête ATSGI : logo et séparateur, surtitre, onglets de progression 01 à 04 (section active soulignée), titre en capitales avec mots clés en bleu, pied de page et pagination « NN / 15 » avec symbole K |
| 3. Besoins | Quatre blocs gris | Quatre cartes homogènes avec pictogramme et repère de couleur, bande dédiée pour les exigences transverses |
| 4. Architecture | Liste à gauche, image à droite | Schéma en cinq couches éditable, image technique d'origine encadrée |
| 5. Modules | Liste sous un téléphone | Maquette mobile mise en valeur, trois cartes modules, fonctions affichées en pastilles |
| 6. Mobile | Une image composite | Trois écrans séparés, de même taille, alignés et régulièrement espacés, chacun avec son libellé et son texte |
| 7 et 8. Extranet web | Captures et textes juxtaposés | Captures dans des cadres de fenêtre ATSGI ; sur la diapositive 7, le tableau de bord est mis en avant |
| 9. Administration | Blocs de tailles inégales | Panneau principal « Dashboard back-office », deux cartes de suivi, huit tuiles de fonctions avec pictogrammes |
| 10. Chatbot | Deux blocs et une image | Deux cartes comparatives, bande de note, illustration encadrée |
| 11 et 12. Planning | Diagrammes de Gantt simples | Diagrammes de Gantt natifs avec grille hebdomadaire et palette ATSGI |
| 13. Grille tarifaire | Deux colonnes | Cartes tarifaires : « Acquisition » (en-tête bleu, total année 1 mis en évidence) et « Option » (en-tête bleu nuit), carte de garantie séparée |
| 14. Conditions | Liste de lignes | Schéma en deux étapes (60 % puis 40 %), carte maintenance, panneau garantie, bandes « Validité » et « Couverture » |
| 15. Signatures | Deux cadres | Deux cartes de signature avec grandes zones en pointillés et lignes vierges |

## 3. Schémas et diagrammes créés

Tous sont faits de formes PowerPoint natives et restent modifiables. Aucun n'est une image.

- **Diapositive 4 : schéma en cinq couches.** Les couches sont présentées dans l'ordre de la source : Frontend, Backend / Services, Intégration, Sécurité & Conformité, Services transverses. Le schéma ne contient aucune flèche ni connexion : la source ne décrit pas de relation explicite entre les couches.
- **Diapositive 11 : Gantt sur 8 semaines.** Toutes les barres partent de S1 : Extranet web S1 à S4, Application mobile S1 à S6, Chatbot S1 à S8. Les libellés « 4 semaines », « 6 semaines » et « 8 semaines » sont ceux de la source.
- **Diapositive 12 : Gantt sur 10 semaines.** Il reprend les 12 étapes et les 5 phases. Les positions ont été relevées sur la géométrie de la source (largeur d'une semaine : 0,662 pouce) et reproduites à l'identique :

  | Étape | Semaines |
  |---|---|
  | Kick off | S1 |
  | Recueil des exigences | S1 à S2 |
  | Spécification des exigences | S2 à S3 |
  | Développement | S3 à S7 |
  | Tests internes | S6 à S7 |
  | Mise à disposition infrastructure client | S5 à S6 |
  | Déploiement environnement de test | S6 à S7 |
  | Formation clients | S7 à S8 |
  | Test de recette | S8 à S9 |
  | Déploiement en production | S9 |
  | Assistance post-go-live | S9 à S10 |
  | Clôture, signature du PV de livraison | S10 |

  Le diagramme ne contient ni dépendance ni date calendaire.
- **Diapositive 14 : schéma de paiement en deux étapes.** La flèche relie « À la commande » à « À la recette », un ordre déjà présent dans la source.

## 4. Images d'origine conservées

- **Huit images de la source sont reprises à l'octet près**, sans aucune retouche de pixel :
  - le schéma technique (diapositive 4) ;
  - la maquette mobile (diapositive 5) ;
  - l'image composite des trois téléphones (diapositive 6) ;
  - les quatre captures de l'extranet (diapositives 7 et 8) ;
  - l'illustration « Utilisation du chatbot » (diapositive 10).
- **Les recadrages sont non destructifs** (propriétés de recadrage PowerPoint) et le fichier d'origine reste intact :
  - diapositive 6 : la même image est recadrée trois fois, une fois par téléphone ;
  - diapositive 10 : les marges blanches au-dessus et au-dessous du dessin sont retirées.
- **Aucune déformation** : l'écart entre le ratio affiché et le ratio de l'image (recadrage compris) est de 0,00 % pour toutes les images.
- **Aucune diapositive n'est aplatie en image** et aucune capture de diapositive ne sert de fond. Seule la couverture porte une photo en pleine page, celle de la référence ATSGI.

## 5. Contrôle de conformité

| Contrôle | Résultat |
|---|---|
| Toutes les informations de la source sont présentes | Oui. Une exception : le monogramme texte « KCS » du sommaire, remplacé par le logo KCS officiel (voir section 6) |
| Aucune information inventée | Aucun texte de contenu ajouté. Ajouts purement graphiques listés en section 6 |
| Montants identiques | Oui. L'ensemble des montants, pourcentages et durées est strictement identique entre la source et la version finale : aucun ajouté, aucun retiré |
| Total année 1 | 17 250 000 FCFA HT, sans le module chatbot, comme dans la source. Aucun recalcul |
| Durées et étapes du planning | Identiques (section 3) |
| Conditions commerciales | Identiques : 60 % / 9 000 000, 40 % / 6 000 000, maintenance 2 250 000/an facturée d'avance, garantie 6 mois à compter de la date de réception, validité 30 jours |
| Images conservées | 8 sur 9 (section 4). Le logo de la source est remplacé par le logo KCS de la référence ATSGI |
| Aucune déformation d'image | Oui (0,00 %) |
| Schémas sans ajout de contenu | Oui |
| Identité ATSGI respectée | Palette, polices Montserrat et Inter, en-tête, cartes, ombres, pastilles, pied de page et symbole K repris de la référence |
| Lisibilité | Texte courant de 10 à 14 pt ; libellés, onglets et pied de page de 7,5 à 9,5 pt ; titres de 22 pt ; aucun chevauchement ni débordement constaté au rendu |
| Tableaux et schémas modifiables | Oui, formes natives |
| Zones de signature disponibles | Oui, champs PAM laissés vierges (Nom, Désignation, Signature, Fait à, le) |

## 6. Écarts de forme à valider

1. **Monogramme « KCS » du sommaire** : il est remplacé par le logo KCS officiel. Le logo JPEG de la source est remplacé par le logo PNG de la référence ATSGI, qui représente la même marque.
2. **Photo de couverture** : la source n'en contient pas. La photo de la fiche ATSGI a été reprise comme élément d'identité.
3. **Pictogrammes** : des pictogrammes linéaires ont été ajoutés sur les cartes, comme dans la fiche ATSGI. Ils sont tirés de la bibliothèque libre Lucide et sont purement graphiques. Ils peuvent être retirés si vous le souhaitez.
4. **Numérotation 01 à 05 des couches (diapositive 4)** : c'est un repère visuel qui suit l'ordre de la source. La source ne numérotait pas les couches.
5. **Hiérarchie de la diapositive 4**, établie selon votre consigne :
   - titre : « UNE ARCHITECTURE FONCTIONNELLE ÉPROUVÉE » ;
   - sous-titre : « Un extranet web et mobile moderne, sécurisé et évolutif ».

   Dans la source, ces deux textes avaient les rôles inverses.
6. **Surtitres des diapositives 3 et 10** : la source n'a pas de surtitre sur ces deux diapositives. Le surtitre reprend donc le nom de la section (« CONTEXTE ET BESOIN », « NOTRE SOLUTION »).
7. **Couleurs du planning** : les couleurs de phase de la source (rouge, bleu, vert, ocre) sont remplacées par la palette ATSGI. Un filet de couleur regroupe les étapes par phase, dans l'ordre de la source.
8. **Pied de page** : la mention « OFFRE COMMERCIALE · AXIAGUARD CLIENT ACCESS », présente sur le sommaire de la source, est reprise dans le pied de page de toutes les diapositives de contenu, sur le modèle ATSGI.
9. **Présentation de certains textes** :
   - les titres s'affichent en capitales par mise en forme, le texte stocké garde sa casse d'origine ;
   - des retours à la ligne ont été ajoutés dans les titres sur deux lignes ;
   - les listes de fonctions séparées par « · » (diapositive 5) sont affichées en pastilles.

## 7. Points de fond relevés dans la source (non modifiés)

- **Adresses différentes** : la couverture indique « 25 BP 2327 Abidjan 25 », la page de signatures « 25 BP 303 Abidjan 25 ». Les deux sont conservées telles quelles. Je ne sais pas laquelle est correcte.
- **Devise absente sur la diapositive 14** : les montants (9 000 000, 6 000 000, 2 250 000/an) sont affichés sans « FCFA HT », comme dans la source.
- **Écart avec la consigne sur le sommaire** : la consigne mentionne « quatre rubriques » et en cite cinq, dont « KCS ». Le sommaire conserve les quatre rubriques numérotées de la source.

## 8. Problèmes de mise en page restants

- **Diapositive 6** : l'écran central porte un rectangle de sélection bleu, présent dans l'image source. Il est conservé, car le retirer reviendrait à retoucher la capture. Une capture propre permettrait de le supprimer.
- **Diapositive 6** : les trois téléphones sont coupés en haut dans l'image source. Ils sont alignés sur le haut du cadre pour que la coupe paraisse voulue.
- **Diapositive 7** : la capture « Tableau de bord » est coupée en bas dans l'image source (bloc « Dernières opérations »).
- **Polices** : Montserrat et Inter, les mêmes que dans la référence ATSGI, ne sont pas incorporées au fichier. Sur un poste où elles ne sont pas installées, PowerPoint les remplacera, ce qui peut modifier les retours à la ligne.
- **Rendu non vérifié dans PowerPoint** : le contrôle visuel a été fait avec LibreOffice. Je ne sais pas si le rendu PowerPoint est identique au point près. Une relecture dans PowerPoint est recommandée avant envoi.
