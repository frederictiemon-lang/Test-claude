import subprocess, json, sys
pdf = sys.argv[1]
n = int([l for l in subprocess.run(['pdfinfo', pdf], capture_output=True, text=True).stdout.splitlines() if l.startswith('Pages')][0].split()[1])
texts = [' '.join(subprocess.run(['pdftotext', '-f', str(i), '-l', str(i), pdf, '-'], capture_output=True, text=True).stdout.replace(' ', ' ').replace(' ', ' ').split()) for i in range(1, n + 1)]
keys = {"mot": "Mot aux futurs partenaires", "p01": "Qui sommes-nous", "p02": "Trois éditions, une dynamique", "p03": "Pourquoi soutenir",
        "p04": "Les opportunités de partenariat", "p05": "Nos publics et nos opportunités", "p06": "Le dispositif de visibilité des",
        "p07": "Nos formules de sponsoring", "p08": "Partenariats personnalisés", "p09": "Les secteurs d", "p10": "Engagements et garanties",
        "p11": "Modalités de collaboration", "p12": "Devenir partenaire"}
som = next(i for i, t in enumerate(texts) if "Au sommaire" in t)
out = {}
for k, v in keys.items():
    for i in range(som + 1, n):
        if v in texts[i]:
            out[k] = i + 1; break
print(json.dumps(out))
json.dump(out, open(sys.argv[2], 'w'))
