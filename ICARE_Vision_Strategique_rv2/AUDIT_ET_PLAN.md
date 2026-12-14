# Projet ICARE : refonte de la présentation (révision 2)

## 1. Audit de la version rv1 (31 diapositives)

### Modifications de la version rv1 reprises
- Partenaires : KCS « Partenaire pour le développement », RISKLOGICS « Partenaire data science » ; INEXA retiré des diapositives.
- Mission : quatre axes, dont le pilotage de la performance des établissements et l'entrepreneuriat des jeunes.
- Septième objectif : assistance au pilotage de la performance pour les managers des cliniques et des hôpitaux.
- Principes directeurs : déploiement sur le site du client ou en ligne.
- Défis : ajouts de rv1 conservés (assistance au diagnostic, médecine du sport, capteurs connectés pour la télésurveillance, facturation particuliers, entreprises et assureurs).
- Sécurité : identité du patient politiquement exposé chiffrée à l'interface et en base de données.
- Architecture : modules complémentaires Réanimation, Buanderie (orthographe corrigée), Dialyse, Télésurveillance.
- Domaines : service de location d'ambulance orienté aussi vers les cliniques, service Nursing ; « Soutien à la production » retiré.
- Application mobile : fonctions de la diapositive image de rv1 reprises en vectoriel, sans les éléments parasites (« 4 », « suivant », signes +).

### Éléments supprimés en rv1 et non réintroduits
Anciennes diapositives SIH modules, patients, médecins et mobile ; diapositives économiques 31 à 34 ; comparaison cloisonné / interopérable ; bandeau R&D.

### Diapositives 19 à 21 de rv1
Non supprimées : elles portent l'architecture, les domaines et l'application mobile, que la mission demande explicitement. Elles sont refondues en partie IV.

## 2. Architecture éditoriale

Présentation principale `ICARE_Vision_Strategique.pptx` (47 diapositives) :

| N° | Diapositive |
|---|---|
| 1 à 3 | Couverture, sommaire, ICARE en un coup d'œil |
| 4 à 8 | **I. Genèse** : transition, accès aux soins, limites des outils existants, frise ATLANTIS HIS vers ICARE, porteur et partenaires |
| 9 à 14 | **II. Vision, mission, objectifs** : transition, vision, mission et quatre axes, sept objectifs, cinq principes, cercles géographiques |
| 15 à 23 | **III. Écosystème et interopérabilité** : transition, défis, besoins (2 diapositives), écosystème centré patient, flux HL7 / PN13 / DICOM, sécurité, fonds social, ambition |
| 24 à 35 | **IV. Plateforme et architecture** : transition, schéma, quatre zones, référence et échange, zone métier, zone de pilotage, domaines complémentaires, application mobile (services, avancement), Marketplace Ambulance, Marketplace Add-on, service Nursing |
| 36 à 40 | **V. Perspectives** : transition, quatre étapes, pays prioritaires, partenariats locaux, clôture |
| 41 à 47 | Annexes A1 à A6 : glossaire, acteurs, modules, parcours, gouvernance, risques |

Document distinct `ICARE_Annexes_Economiques.pptx` (3 diapositives, diffusion restreinte) : couverture, offres et options de revenus, prévisions financières 2023-2028.

## 3. Arbitrages
- Code visuel : plein pour l'existant, pointillés pour ce qui est en projet, ciblé ou non disponible. Les trois nouveaux services portent la pastille « En projet ».
- Montants retirés du corps principal (la levée de fonds apparaît sans montant dans les étapes).
- Certification ANS mentionnée comme visée, sans en faire le centre ; Interop'Santé, ANS et IHE présentés selon leur rôle.
- Fonds social : 20 % des bénéfices, pas du chiffre d'affaires.
- Aucune photographie : les sources n'en contiennent pas et les banques d'images ne sont pas accessibles depuis cet environnement. Les visuels sont des schémas vectoriels et une maquette conceptuelle de téléphone (signalée comme telle).
- Aucun logo inventé : seuls les logos fournis (ICARE, LukeHealthTech, KCS, RISKLOGICS) sont utilisés.

## 4. Points à trancher par l'équipe
1. **Compte rendu de la réunion du 14 décembre 2026** : absent des fichiers reçus. Les arbitrages appliqués sont ceux du prompt de mission.
2. **Sécurité** : rv1 parle de l'identité du patient « politiquement exposé » chiffrée, le prompt de l'identité du patient en général. La formulation de rv1 est conservée.
3. **Interop'Santé** : rv1 indique que LukeHealthTech est membre ; les documents d'origine attribuaient l'adhésion à KCS.
4. **Besoins des mutuelles et des entreprises** : non décrits dans le business plan ; reconstruits à partir des fonctions de la plateforme.
5. **Axe entrepreneuriat des jeunes** : aucun contenu détaillé dans les sources ; une seule ligne affichée.
6. **Date de création de LukeHealthTech** : inconnue, non affichée.
7. **Application mobile** : gestion des publicités et messages de prévention sans statut dans le fichier fonctionnel (« Statut non renseigné »).
8. **Glossaire** : définitions de connaissance générale (ANS, IHE, etc.) à relire.
9. **Prévisions financières** : établies pour 2023-2028 ; les premières années sont passées et devraient être actualisées.
10. **Photos** : à fournir si l'équipe souhaite des visuels réalistes de contexte africain.

## 5. Contrôle qualité
- `validate.py` : « All validations PASSED! » sur les deux fichiers.
- Rendu LibreOffice de chaque diapositive inspecté (dossier `PREVIEW`) ; chevauchements et textes coupés corrigés.
- Recherche de mots exclus (tirets longs, « synthèse », « documenté », « découpage », noms de fichiers, « Buandérie », « éducation ») : aucune occurrence.
- Police Manrope intégrée au thème ; les fichiers sont fournis dans `POLICES` (licence OFL).
