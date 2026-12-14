# ICARE, vision stratégique : audit, plan et contrôle de la révision 3

Révision 3 construite à partir de `VISION_STRATEGIQUE_ICARE_rv_1.pptx`, qui compte 31 diapositives. Le principe directeur est la fidélité au document d'origine : on garde les gabarits, la palette bleu, cyan et orange, les polices Arial et Calibri, les logos, la place des titres et les schémas, et on perfectionne.

## 1. Méthode

1. **Audit diapositive par diapositive de la révision 1.** Le texte a été extrait et chaque diapositive rendue en image.
2. **Régénération depuis le même code source que la révision 1.** Les gabarits, la palette et les composants sont identiques. Toutes les retouches manuelles faites dans la révision 1 ont été reportées dans le code. Le PowerPoint reste ainsi entièrement éditable (textes, formes, tableaux et graphique natifs) et cohérent d'une diapositive à l'autre.
3. **Refonte ciblée.** Elle porte sur la couverture, la diapositive 14 (besoins), la diapositive 21 devenue 22 (application mobile) et le schéma « Plateforme ICARE ». Ce schéma était une image collée ; il est redessiné en formes vectorielles.
4. **Contrôle qualité.**
   - Rendu de chaque diapositive et comparaison avec la révision 1.
   - Validation du fichier par `validate.py` : réussie pour les deux decks.
   - Recherche des tirets longs, des coquilles relevées et des anciennes formulations.

## 2. Audit de la révision 1 et décision

| rv1 | Contenu | Constat | rv3 |
|---|---|---|---|
| 1 | Couverture | Schéma patient retouché : étiquettes qui se chevauchent, ambulance en double, nœud « Entreprises » vide. Le titre empiète sur le panneau. | 1. Même composition, schéma reconstruit, logos haute définition, doublon supprimé |
| 2 | Sommaire | Cinq cartes avec un trou, plages de diapositives fausses | 2. Cinq parties et les annexes, plages exactes |
| 3 | Coup d'œil | Textes de l'utilisateur à harmoniser | 3. Textes repris et harmonisés |
| 4 | Contexte | Fond correct ; « LukeHealth  tech » mal orthographié | 4. Mini visuels pour les chiffres, nom corrigé |
| 5 | Frise | Bonne ; texte « inex@ » conservé | 5. Inchangée sur le fond |
| 6 | Partenariats | Rôles peu lisibles ; faute « dévéloppement » | 6. « Les partenaires du projet et leurs rôles » |
| 7 | Vision | Sans titre (choix de l'utilisateur) | 7. Gardée sans titre, avec le libellé « Notre vision » |
| 8 | Mission | Zone de texte ajoutée par-dessus les cartes | 8. Nouvelle mission en bandeau et quatre axes |
| 9 | Objectifs | Septième objectif mal placé, chevauchement | 9. Sept objectifs, le septième relié au centre |
| 10 | Principes | « Déploiement sur site client ou en ligne » flottant | 10. Bandeau « Deux modes de déploiement » |
| 11 | Positionnement | Certification ANS dans l'institutionnel | 11. ANS retirée, référentiel sous-régional ajouté |
| 12 | Défis | Troisième colonne sans icônes, icônes parasites | 12. Grille réorganisée en deux blocs : structures de santé et SIH moderne |
| 13 | Image « Plateforme ICARE » | Image matricielle, logos tiers | 19. Schéma vectoriel fidèle à l'image |
| 14 | Besoins (tableau) | Tableau dense | 14. Infographie Acteurs → Besoins → Réponses d'ICARE |
| 15 | Écosystème | Schéma identique à la couverture | 13. Même schéma, quatre familles en légende |
| 16 | Standards | Bas de diapositive vide | 15. Cartes et schéma des flux vers le DMP |
| 17 | Sécurité | « Anonymisation » confondue avec le chiffrement | 16. Quatre dimensions, voir le point 4.3 |
| 18 | Ambition | Icône de chargement parasite ; ANS au centre | 18. Cinq actions et bandeau des partenaires |
| 19 | Architecture | Pastilles désordonnées, « Buandérie » | 20. Modules complémentaires regroupés, « Buanderie » |
| 20 | Domaines | « ( Orienté aussi la def Clinique) », nursing sans texte | 21. Formulation corrigée, statut « En projet » |
| 21 | Application mobile (image) | Image collée, éléments parasites | 22. Téléphone redessiné, connecteurs bidirectionnels |
| 22 | Perspectives | Montant de la levée de fonds | 26. Montant renvoyé au document économique |
| 23 | Transition des annexes | Liste A1 à A8 | 28. Liste A1 à A6 |
| 24 à 27 | A1 à A4 | Correctes | 29 à 32 |
| 28 et 29 | A5 Offres, A6 Prévisions | Contenu économique | Document économique distinct |
| 30 | A7 Gouvernance | Nom retiré dans la case Audit | 33. A5, nom toujours retiré |
| 31 | A8 Risques | Correct | 34. A6 |

Diapositives nouvelles : 17 (fonds social), 23 (Marketplace Ambulance), 24 (Marketplace Add-on), 25 (service Nursing) et 27 (expansion vers le Burkina Faso, le Mali, le Niger et le Bénin).

Aucune diapositive n'a été supprimée sur la seule base de son numéro. L'application mobile est conservée.

## 3. Plan final

**Deck principal : 34 diapositives**

- Introduction : 1 à 3
- I. Genèse et présentation du projet : 4 à 6
- II. Vision, mission et objectifs : 7 à 11
- III. Écosystème et interopérabilité : 12 à 18
- IV. Plateforme et architecture : 19 à 25
- V. Perspectives : 26 et 27
- Annexes A1 à A6 : 28 à 34

Toutes les diapositives ont des notes de présentation à jour.

**Document économique : 3 diapositives.** Il contient une couverture, les offres et options de revenus, puis les prévisions financières. Il est séparé du deck stratégique, conformément à l'arbitrage de la réunion du 14 décembre.

## 4. Points à trancher par le porteur du projet

1. **Régénération.** Le fichier n'a pas été retouché diapositive par diapositive dans PowerPoint. Il a été regénéré depuis le code source qui avait produit la révision 1. Le rendu visuel reste le même, mais les retouches manuelles de la révision 1 ont été réécrites dans le code et non copiées.
2. **Photos.** Aucune photo n'a été ajoutée. Les sources n'en contiennent pas, et la consigne demande de ne pas en ajouter pour remplir.
3. **Sécurité.** La révision 1 indiquait « Identité patient politiquement exposé crypté sur l'interface et en base de donnée ». La consigne demande « identité du patient chiffrée ». La révision 3 suit la consigne. À confirmer : le chiffrement concerne-t-il tous les patients ou seulement les personnes politiquement exposées ?
4. **Interop'Santé.** La révision 1 indique que LukeHealthTech en est membre ; une version antérieure l'attribuait à KCS. La révision 3 suit la révision 1. À confirmer.
5. **Axe « Promouvoir l'entrepreneuriat des jeunes ».** Aucun contenu n'est disponible. L'axe est affiché avec la mention « contenu à préciser ».
6. **Troisième axe de la mission.** La veille épidémiologique et l'ajout « pilotage de la performance des cliniques » sont réunis sous « Veille et pilotage de la performance ». À valider.
7. **Gouvernance (A5).** Le nom retiré de la case « Audit, contrôle de gestion » reste retiré ; la case porte la mention « Titulaire non indiqué ».
8. **Logos des grossistes.** Les logos de grossistes tiers présents dans l'image « Plateforme ICARE » ne sont pas reproduits. Ils sont remplacés par « Grossistes privés » et « Grossiste public ».
9. **Certification ANS.**
   - Retirée : de l'ambition, du positionnement institutionnel et de l'étape 4 des perspectives.
   - Conservée : l'ANS figure parmi les partenaires ciblés, et le tableau des risques (A6) garde le levier « certification ANS visée », issu des sources.
10. **Version v1.13.9.**
    - Retirée : de la frise, par l'utilisateur dans la révision 1.
    - Conservée : dans l'étape « Aujourd'hui » des perspectives et dans les notes de l'annexe A3.
11. **Réunion du 14 décembre.** Le compte rendu de la réunion n'a pas été fourni. Seuls les arbitrages résumés dans la consigne ont été appliqués.
12. **Services en projet.** Pour les marketplaces Ambulance et Add-on et le service Nursing, les étapes reprennent la consigne ; les descriptions restent volontairement courtes faute de détails. Les règles de partage des revenus de la marketplace Add-on ne sont pas précisées.
13. **Leviers d'expansion.** Les descriptions courtes des quatre leviers reformulent leurs intitulés : aucune source n'en donne le détail.

## 5. Contrôle qualité

- **Validation du fichier** (`validate.py`) : réussie pour les deux decks.
- **Notes** : 34 diapositives sur 34 en ont.
- **Recherche de termes** : aucun tiret cadratin ou demi-cadratin, aucun « Buandérie », « iCARE », « Anonymisation », « dévéloppement » ou « Prestataion » dans le texte des diapositives et des notes.
- **Contrôle visuel** : rendu LibreOffice de chaque diapositive. Les débordements et chevauchements relevés pendant le contrôle ont été corrigés.
- **Rendu des polices** : Calibri y est remplacée par Carlito, de mêmes métriques, si bien que le contrôle des débordements reste fiable.
