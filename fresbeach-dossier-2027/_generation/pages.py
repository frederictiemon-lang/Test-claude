import subprocess, json, sys
pdf = sys.argv[1]
n = int([l for l in subprocess.run(['pdfinfo', pdf], capture_output=True, text=True).stdout.splitlines() if l.startswith('Pages')][0].split()[1])
texts = [subprocess.run(['pdftotext', '-f', str(i), '-l', str(i), '-layout', pdf, '-'], capture_output=True, text=True).stdout.replace(' ', ' ').replace(' ', ' ') for i in range(1, n + 1)]
keys = {"bref": "Fres’Beach en bref", "mot": "Mot du commissaire général", "c01": "Présentation générale", "c02": "Genèse et histoire",
        "c03": "Les trois premières éditions", "c04": "Bilan comparatif et évolution", "c05": "Impact et valeur territoriale",
        "c06": "Fres’Beach 4 : l’édition 2027", "c07": "Programmation prévisionnelle", "c08": "Une opportunité pour les entreprises",
        "c09": "Perspectives et ambitions", "c10": "Conclusion et appel"}
som = next(i for i, t in enumerate(texts) if "Au fil du dossier" in t)
out = {}
for k, v in keys.items():
    for i in range(som + 1, n):
        if v in texts[i]:
            out[k] = i + 1; break
print(json.dumps(out))
json.dump(out, open(sys.argv[2], 'w'))
