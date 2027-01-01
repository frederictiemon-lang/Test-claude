# LukeHealthTech : affiche de vœux 2027

| Fichier | Format |
|---|---|
| `LukeHealthTech_Voeux_2027_4K_carre.png` | 3840 × 3840 px, format carré épuré (source : `SOURCE/poster_carre.html`) |
| `LukeHealthTech_Voeux_2027_4K_paysage.png` | 3840 × 2160 px (4K UHD), pour les écrans, LinkedIn et les e-mails |
| `LukeHealthTech_Voeux_2027_4K_portrait.png` | 2160 × 3840 px, pour les statuts WhatsApp et les stories |

**Concept** : le tracé d'un battement de cœur devient la traînée d'un feu d'artifice en forme de réseau. On y lit à la fois la santé, le numérique et la fête. Les couleurs sont celles du logo : bleu-vert, cyan et corail. La police est Manrope, sous licence libre SIL OFL.

**Logo** : il est placé en tête, directement sur le fond, sans cartouche blanc. On utilise une version pour fond sombre, produite par `SOURCE/logo_dark.py` : le symbole garde ses couleurs d'origine, le nom passe en blanc et « TECH » en cyan clair.

**Regénérer** (Playwright requis) :

```bash
node SOURCE/render.js . carre paysage portrait
```

Les textes et les positions se modifient dans `SOURCE/poster.html`.
