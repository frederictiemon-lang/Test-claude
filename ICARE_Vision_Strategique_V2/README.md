# ICARE, vision stratégique : version V2

`VISION_STRATEGIQUE_ICARE_V2.pptx` est le fichier PowerPoint de l'utilisateur, `VISION_STRATEGIQUE_ICARE.pptx` (34 diapositives), enrichi d'une seule diapositive : « Régie publicitaire intégrée à l'application mobile ». Elle est placée en position 25, juste après « Marketplace Add-on ». Le fichier compte désormais 35 diapositives.

## Ce qui a changé dans le fichier

| Partie | Changement |
|---|---|
| Diapositive 25 | Ajoutée, avec ses notes de présentation |
| Diapositive 2 (sommaire) | Plages décalées : partie IV « 19 à 26 », partie V « 27 et 28 », annexes « 29 à 35 » |
| Section « IV. Plateforme et architecture » | La nouvelle diapositive y est rattachée |
| `docProps/app.xml` | Compteurs de diapositives et de notes |

Toutes les autres parties du fichier (diapositives, notes, images, gabarits, thème) sont recopiées octet pour octet. Les numéros de page sont des champs automatiques : ils se mettent à jour d'eux-mêmes.

## Contenu de la diapositive

- **Les annonceurs** : cliniques et établissements de santé, pharmacies, laboratoires d'analyses médicales, mutuelles et assurances santé, partenaires et prestataires de services de santé.
- **Les espaces de diffusion** : un smartphone montre une interface fictive de l'application, avec quatre emplacements repérés de A à D :
  - A, bannières sur l'écran d'accueil ;
  - B, cartes et contenus sponsorisés ;
  - C, mise en avant d'établissements et de services partenaires ;
  - D, notifications promotionnelles, selon le consentement et les préférences de l'utilisateur.
- **La gestion des campagnes** : un parcours en six étapes, de l'inscription de l'annonceur au suivi des performances.
- **Les modèles de monétisation** : forfait de campagne, coût par impression, coût par clic, et les indicateurs de performance suivis.
- **Le message central**, dans le bandeau final : « Valoriser l'audience de l'application mobile et développer une nouvelle source de revenus pour ICARE. »

La diapositive ne donne aucun tarif, volume, partenaire ni revenu. Elle précise qu'aucune donnée médicale ni information sensible des patients n'est utilisée pour le ciblage.

## Regénérer le fichier

Les scripts s'appuient sur le système de design de `../ICARE_Vision_Strategique_rv3/SOURCE_CODE` : les dépendances doivent y être installées avec `npm install`.

```bash
node SOURCE_CODE/regie.js regie.pptx
```

```bash
python3 SOURCE_CODE/insert_slide.py VISION_STRATEGIQUE_ICARE.pptx regie.pptx VISION_STRATEGIQUE_ICARE_V2.pptx
```

`PREVIEW/` contient le rendu de la nouvelle diapositive et une planche qui la montre avec le sommaire et les diapositives voisines.
