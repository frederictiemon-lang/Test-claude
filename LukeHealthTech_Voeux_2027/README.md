# LukeHealthTech : affiche de vœux 2027

| Fichier | Format |
|---|---|
| `LukeHealthTech_Voeux_2027_4K_carre_photo.png` | 3840 × 3840 px (carré), vraie photo d'Abidjan de nuit, feux d'artifice, ligne cardiaque sur la lagune (source : `SOURCE/poster_photo.html`) |
| `LukeHealthTech_Voeux_2027_4K_chiffres_illustres.png` | 3072 × 3840 px (4:5), chiffres « 2027 » découpés et illustrés, rubans fluides (source : `SOURCE/poster_da.html`) |
| `LukeHealthTech_Voeux_2027_4K_carre.png` | 3840 × 3840 px, format carré épuré (source : `SOURCE/poster_carre.html`) |
| `LukeHealthTech_Voeux_2027_4K_paysage.png` | 3840 × 2160 px (4K UHD), pour les écrans, LinkedIn et les e-mails |
| `LukeHealthTech_Voeux_2027_4K_portrait.png` | 2160 × 3840 px, pour les statuts WhatsApp et les stories |

**Concept** : le tracé d'un battement de cœur devient la traînée d'un feu d'artifice en forme de réseau. On y lit à la fois la santé, le numérique et la fête. Les couleurs sont celles du logo : bleu-vert, cyan et corail. La police est Manrope, sous licence libre SIL OFL.

**Logo** : il est placé en tête, directement sur le fond, sans cartouche blanc. On utilise une version pour fond sombre, produite par `SOURCE/logo_dark.py` : le symbole garde ses couleurs d'origine, le nom passe en blanc et « TECH » en cyan clair.

**Regénérer** (Playwright requis) :

```bash
node SOURCE/render.js . photo da carre paysage portrait
```

Les textes et les positions se modifient dans `SOURCE/poster.html`.

**Chiffres illustrés** : chaque chiffre contient une scène dessinée (ville au bord de la lagune, établissement de santé, application mobile, tableau de bord). Pour mettre des photos à la place, renseigner le tableau `PHOTOS` en tête de `SOURCE/poster_da.html`. Polices ajoutées : Poppins Black et Great Vibes, sous licence SIL OFL.

**Photo de la version carrée photo** : « Plateau Abidjan de nuit », par abdallahh, licence CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/), via Wikimedia Commons (https://commons.wikimedia.org/wiki/File:Plateau_Abidjan_de_nuit.jpg). Image agrandie (vignette 1920 px portée à 3840 px) et étalonnée ; le crédit figure en bas à droite de l'affiche, comme l'exige la licence. Fichier retouché : `SOURCE/photo_plateau_nuit.jpg`.
