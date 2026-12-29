"""Assemble l'ouvrage : Markdown étendu -> HTML -> PDF A4 (WeasyPrint)."""
import re, os, html, glob, sys, json, unicodedata
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def rd(p): return open(os.path.join(R,p),encoding='utf8').read()
BIB={}
for l in rd('donnees/bibliographie.txt').splitlines():
    if l and l[0]!='#':
        k,t,a,y,ti,v,d,st=l.split('|'); BIB[k]=dict(k=k,t=t,a=a,y=y,ti=ti,v=v,d=d,st=st)
SEP={}
for l in rd('donnees/sep.txt').splitlines():
    k,t,a,y,d,n=l.split('|'); SEP[k]=dict(t=t,a=a,y=y,d=d,n=n)
IMG={}
for l in rd('donnees/images.txt').splitlines():
    if l and l[0]!='#':
        k,cap,cred,lic,url,w=l.split('|'); IMG[k]=dict(cap=cap,cred=cred,lic=lic,url=url,w=w)
FIG=dict(x.split('|',1) for x in rd('donnees/figures.txt').splitlines() if x)
REG={'F':('Fait','r1'),'S':('Science','r1'),'P':('Philosophie','r2'),'T':('Théologie','r2'),'C':('Croyance','r3'),'E':('Ésotérisme','r4'),'X':('Vécu','r4')}
BOX={'objectifs':'Objectifs','definition':'Définition','retenir':'À retenir','attention':'Attention','debat':'Débat','cas':'Étude de cas','etabli':'Ce qui est établi','hypothese':'Ce qui est hypothétique','croyance':'Ce qui relève de la croyance','essentiel':'L\'essentiel du chapitre','glossaire':'Glossaire du chapitre','questions':'Dix questions de compréhension','philosophie':'Cinq questions philosophiques','exercice':'Exercice pratique','lectures':'Trois lectures','idees':'Idées reçues'}
warn=[];cited={};cur='';used_img=[];FIGL=[];TABL=[];GLO={};nf=nt=0
E=lambda s:html.escape(s,quote=False)
NB='\u00a0';NN='\u202f'
def typo(s):
    """typographie française, hors balises"""
    out=[]
    for p in re.split(r'(<[^>]+>)',s):
        if not p.startswith('<'):
            p=p.replace("'",'’')
            p=re.sub(r'« ?','«'+NB,p);p=re.sub(r' ?»',NB+'»',p)
            p=re.sub(r' :(?=\s|$|<)',NB+':',p);p=re.sub(r' ([;?!])',NN+r'\1',p)
            p=re.sub(r'(\d) (?=\d{3}\b)',r'\1'+NN,p)
            p=re.sub(r'\b(p\.|n°|§|chap\.|vol\.|env\.|chapitre|vers) (?=[\dIVX])',lambda m:m[1]+NB,p)
            p=re.sub(r'(\d) (%|ans|av\.)',r'\1'+NB+r'\2',p);p=p.replace('av. J.-C.','av.'+NB+'J.-C.')
            p=re.sub(r'\b([IVX]+)(er|e)(?= siècle| millénaire| s\.|, | et | au | ou |\)|\.|$)',r'\1<sup>\2</sup>',p)
        out.append(p)
    return ''.join(out)
def wraps(s):
    s=re.sub(r'([\u0590-\u05ff]+(?:[ ][\u0590-\u05ff]+)*)',r'<span class="he">\1</span>',s)
    s=re.sub(r'([\u0600-\u06ff]+(?:[ ][\u0600-\u06ff]+)*)',r'<span class="ar">\1</span>',s)
    return re.sub(r'([\u0900-\u097f]+)',r'<span class="dv">\1</span>',s)
def au1(a):
    n=[x.strip() for x in re.split(r' et |(?<=\.), ',a)]
    return (n[0].split(',')[0]+' et al.') if len(n)>2 or 'et al' in a else ' et '.join(x.split(',')[0] for x in n)
def tit(b):
    q=b['t'] in 'a'
    t=E(b['ti'])
    return ('« '+t+' »') if q else ('<i>'+t+'</i>' if not t.startswith('«') else t)
def short(k):
    if k.startswith('sep:'):
        e=k[4:]
        if e not in SEP: warn.append('SEP? '+e);return e
        s=SEP[e];cited.setdefault(cur,[]).append(k);return f"{E(s['a'].replace(' ; ',' et '))}, « {E(s['t'])} », <i>Stanford Encyclopedia of Philosophy</i>, {s['n']} du {s['d']}"
    if k not in BIB: warn.append('BIB? '+k+' '+cur);return '??'+k
    b=BIB[k];cited.setdefault(cur,[]).append(k)
    return f"{E(au1(b['a']) if b['t']!='w' else b['a'])}, {tit(b)}, {b['y']}"
def cites(s): return re.sub(r'@((?:sep:)?[a-z][a-z0-9_-]*)',lambda m:'\x01'+short(m[1])+'\x02',s)
def inline(s,fn=True):
    s=E(s)
    if fn: s=notes(s)
    s=re.sub(r'\{([FSPTCEX])\}',lambda m:f'<span class="reg {REG[m[1]][1]}">{REG[m[1]][0]}</span>',s)
    s=cites(s).replace('\x01','').replace('\x02','')
    s=re.sub(r'\*\*(.+?)\*\*',r'<b>\1</b>',s);s=re.sub(r'\*(.+?)\*',r'<i>\1</i>',s)
    return wraps(typo(s))
def notes(s):
    out='';i=0
    while True:
        j=s.find('^[',i)
        if j<0: return out+s[i:]
        d=1;k=j+2
        while d: 
            c=s[k];d+=(c=='[')-(c==']');k+=1
        t=s[j+2:k-1].strip()
        t=t if t[-1] in '.!?»' else t+'.'
        out+=s[i:j]+'<span class="fn">'+t+'</span>';i=k
slugs={}
def slug(t):
    s=re.sub(r'[^a-z0-9]+','-',unicodedata.normalize('NFD',re.sub('<[^>]+>','',t).lower()).encode('ascii','ignore').decode()).strip('-');slugs[s]=slugs.get(s,0)+1
    return f"{s}-{slugs[s]}"
TOC=[]
def table(rows,cap=None):
    global nt
    cells=[[c.strip() for c in re.split(r'(?<!\\)\|',r.strip().strip('|')) ] if not r.strip().endswith('| |') else [c.strip() for c in r.strip()[1:-1].split('|')] for r in rows]
    h=cells[0];n=len(h);body=cells[2:]
    o=''
    if cap:
        nt+=1;i=f'tab-{nt}';TABL.append((nt,cap,i));o=f'<caption id="{i}"><b>Tableau {nt}.</b> {inline(cap,False)}</caption>'
    o='<table class="t%d%s%s">'%(n,' court' if len(body)<=11 else '',' vide' if all(not c for r in body for c in r[1:]) else '')+o+'<thead><tr>'+''.join(f'<th>{inline(c)}</th>' for c in h)+'</tr></thead><tbody>'
    for r in body:
        if len(r)!=n: warn.append(f'table {cap}: {r}')
        o+='<tr>'+''.join(f'<td>{inline(c)}</td>' for c in r)+'</tr>'
    return o+'</tbody></table>'
def court(c):
    t=re.split(r'(?<!\bav)(?<!\s[A-Z])\. (?=[A-ZÉÈÀÂ«])',c)[0].rstrip('.')
    return t+'.' if t.endswith('J.-C') else t
ORDRE=[]
def image(k):
    global nf
    p=os.path.join(R,'images',k+'.jpg')
    if k not in IMG or not os.path.exists(p): warn.append('IMG manquante '+k);return ''
    nf+=1;ORDRE.append('![['+k+']]');m=IMG[k];used_img.append((nf,k));FIGL.append((nf,court(m['cap']),f'fig-{nf}'))
    return f'<figure class="ph" id="fig-{nf}"><img src="images/{k}.jpg" style="{m["w"]}"><figcaption><b>Figure {nf}.</b> {inline(m["cap"],False)} <span class="cr">{typo(E(m["cred"]))}, {E(m["lic"])}, Wikimedia Commons.</span></figcaption></figure>'
def diag(k):
    global nf
    nf+=1;ORDRE.append('{{fig:'+k+'}}');c=FIG[k];FIGL.append((nf,court(c),f'fig-{nf}'))
    return f'<figure class="dg dg-{k}" id="fig-{nf}"><img src="figures/{k}.svg"><figcaption><b>Figure {nf}.</b> {inline(c,False)} <span class="cr">Schéma réalisé pour cet ouvrage.</span></figcaption></figure>'
def blocks(L,ctx):
    o='';i=0;cap=None
    while i<len(L):
        l=L[i]
        if not l.strip(): i+=1;continue
        if l.startswith(':::'):
            m=re.match(r':::\s*(\w+)\s*(.*)',l);j=i+1
            while L[j].strip()!=':::': j+=1
            ty,ti=m[1],m[2].strip();inner=L[i+1:j]
            if ty not in BOX: warn.append('boîte '+ty)
            if ty=='glossaire':
                for x in inner:
                    g=re.match(r'- \*\*(.+?)\*\* ?:\s*(.*)',x)
                    if g: GLO.setdefault(g[1],[]).append((g[2],ctx['n']))
                    elif x.strip(): warn.append('glossaire: '+x[:50])
            lab=BOX[ty];hd=f'<span class="bt">{typo(lab)}</span>'+(f'<span class="bs">{inline(ti)}</span>' if ti else '')
            o+=f'<div class="box b-{ty}"><div class="bh">{hd}</div>{blocks(inner,ctx)}</div>';i=j+1;continue
        m=re.match(r'\{\{(fig|table):(.*)\}\}$',l.strip())
        if m:
            if m[1]=='fig': o+=diag(m[2])
            else: cap=m[2]
            i+=1;continue
        m=re.match(r'!\[\[(\w+)\]\]$',l.strip())
        if m: o+=image(m[1]);i+=1;continue
        if l.startswith('@@'): o+=GEN[l.strip()]();i+=1;continue
        m=re.match(r'(#{1,3}) (.*?)(?: \{\.(\w+)\})?$',l)
        if m:
            n=len(m[1]);t=m[2];c=m[3];ti=inline(t)
            sid=slug(t)
            if n==1:
                num=ctx['n'];TOC.append((1,num,ti,sid));plain=re.sub('<[^>]+>','',inline(re.sub(r'\^\[.*','',t)))
                o+=f'<header class="ch{" av" if not num else ""}" id="{sid}">'+(f'<div class="cn">Chapitre {num}</div>' if num else '')+f'<h1>{ti}</h1><span class="rh">{("Chapitre "+str(num)+" · ") if num else ""}{plain}</span></header>'
            elif n==2:
                if ctx['n'] and c!='outils': ctx['s']+=1;num=f"{ctx['n']}.{ctx['s']}"
                else: num=''
                TOC.append((2,num,ti,sid));o+=f'<h2 id="{sid}" class="{c or ""}">'+(f'<span class="hn">{num}</span>' if num else '')+f'{ti}</h2>'
            else: o+=f'<h3 id="{sid}">{ti}</h3>'
            i+=1;continue
        if l.startswith('|'):
            j=i
            while j<len(L) and L[j].startswith('|'): j+=1
            o+=table(L[i:j],cap);cap=None;i=j;continue
        m=re.match(r'(- |\d+\. )',l)
        if m:
            tag='ul' if m[1]=='- ' else 'ol';j=i;it=[]
            while j<len(L) and re.match(r'(- |\d+\. )',L[j]): it.append(re.sub(r'^(- |\d+\. )','',L[j]));j+=1
            o+=f'<{tag}>'+''.join(f'<li>{inline(x)}</li>' for x in it)+f'</{tag}>';i=j;continue
        if l.startswith('> '):
            j=i;q=[]
            while j<len(L) and L[j].startswith('>'): q.append(L[j].lstrip('> '));j+=1
            o+='<blockquote>'+''.join(f'<p>{inline(x)}</p>' for x in q if x)+'</blockquote>';i=j;continue
        j=i;p=[]
        while j<len(L) and L[j].strip() and not re.match(r'(:::|\{\{|!\[\[|#|\||- |\d+\. |> |@@)',L[j]): p.append(L[j].strip());j+=1
        if j==i: p=[l];j=i+1
        o+=f'<p>{inline(" ".join(p))}</p>';i=j
    return o
def key(b): return unicodedata.normalize('NFD',b.lower()).encode('ascii','ignore').decode()
def full(k,ver=False):
    if k.startswith('sep:'):
        s=SEP[k[4:]];r=f"{E(s['a'].replace(' ; ',' et '))}, « {E(s['t'])} », <i>The Stanford Encyclopedia of Philosophy</i>, {s['n']} du {s['d']}, plato.stanford.edu/entries/{k[4:]}/.";m='V'
    else:
        b=BIB[k];r=f"<b class=\"au\">{E(b['a'])}</b> ({b['y']}). {tit(b)}."+(f" {E(b['v'])}." if b['v'] else '')
        if b['d']: r+=' '+(('doi : '+b['d']) if b['t']=='a' else E(b['d'].replace('https://','')))+'.'
        m=b['st']
    if ver:
        lab={'V':'<span class="v ok">contrôlée</span>','W':'<span class="v ok">page web consultée</span>','G':'<span class="v ok">texte consulté</span>','N':'<span class="v no">non confirmée automatiquement</span>'}.get(m) or '<span class="v ap">contrôlée, écart d’année ('+m[2:]+')</span>'
        r+=' '+lab
    return wraps(typo(r))
def sk(k): return key(SEP[k[4:]]['a'] if k.startswith('sep:') else BIB[k]['a']+BIB[k]['y'])
def chapbib(n):
    ks=sorted(set(cited.get(n,[])),key=sk)
    return '<h3>Bibliographie du chapitre</h3><ul class="bib">'+''.join(f'<li>{full(k)}</li>' for k in ks)+'</ul>' if ks else ''
# --- sections générées
def g_editions():
    T=[l.split('|') for l in rd('donnees/editions.txt').splitlines() if l]
    return table(['| Texte | Version consultée | Projet Gutenberg |','|---|---|---|']+[f'| {a} | {b} | n° {c} |' for a,b,c in T],'Versions du domaine public consultées')
def g_verif():
    allk=set(k for v in cited.values() for k in v)
    B=[BIB[k] for k in allk if not k.startswith('sep:')]
    c=lambda t,s:sum(1 for b in B if b['t']==t and b['st'][0] in s)
    nn=[b for b in B if b['st']=='N']
    r=[('Articles scientifiques',c('a','V'),'Auteurs, année, volume et pages comparés aux notices Crossref'),('Livres, année concordante',c('b','V'),'Titre, auteur et année trouvés dans Open Library ; les pages et chapitres cités n\'ont pas tous été contrôlés'),('Livres, léger écart d\'année',c('b','P'),'Notice trouvée, avec une année différente pour l\'édition cataloguée'),('Notices non confirmées automatiquement',len(nn),'Références connues, sans notice concordante au moment du contrôle ; à vérifier avant citation savante'),('Articles de la Stanford Encyclopedia',len([k for k in allk if k.startswith('sep:')]),'Titre, auteurs et date de révision lus sur le site'),('Pages institutionnelles et de presse',c('w','WVN')+c('a','W'),'Consultées par recherche en ligne')]
    o=table(['| Catégorie | Nombre | Contrôle effectué |','|---|---|---|']+[f'| {a} | {b} | {d} |' for a,b,d in r],'Contrôle des références citées')
    for t in ['**Notices non confirmées automatiquement.** '+' ; '.join(sorted(f"{au1(b['a'])}, {b['y']}" for b in nn))+'.','**Ce qui n\'a pas été fait.** Les livres sous droits n\'ont pas été relus intégralement pour cet ouvrage. Leurs thèses sont résumées à partir de la connaissance générale de ces travaux, des notices, des résumés et des encyclopédies citées. Aucune citation littérale de ces livres n\'est donnée entre guillemets sans être signalée. Les traductions n\'ont pas été contrôlées sur les langues originales. Les termes yoruba, fon, akan, sanskrits, arabes et hébreux suivent des transcriptions simplifiées.','**Information non vérifiée.** La formulation exacte de la phrase d\'Amadou Hampâté Bâ sur le vieillard et la bibliothèque n\'a pas pu être contrôlée dans l\'enregistrement ou le compte rendu original de l\'UNESCO. Le livre le signale au chapitre 5.','**Une erreur ?** Il en reste probablement. La règle est celle de tout le livre : préférer la source à la citation de la source.']: o+=f'<p>{inline(t)}</p>'
    return o
def g_credits(): 
    o='<ul class="bib">'
    for n,k in used_img: m=IMG[k];o+=f'<li>{typo(f"<b>Figure {n}.</b> "+E(m["cred"])+", "+E(m["lic"])+".")} <span class="url">{E(m["url"].replace("https://",""))}</span></li>'
    return o+'</ul>'
def g_carnet():
    P=[('Observations','Ce que j\'ai vu, entendu, fait. Sans interpréter.',2),('Questions','Ce que je ne sais pas et que je voudrais savoir.',1),('Expériences spirituelles','Lieu, date, durée, état physique, ce qui s\'est passé, ce qu\'il en reste une semaine après.',2),('Interprétations','Au moins deux explications pour chaque expérience.',1),('Découvertes','Une lecture, une rencontre, une idée qui a déplacé quelque chose.',1),('Doutes','Ce qui résiste. Ce que je n\'ose pas dire.',1),('Conclusions provisoires','Ce que je tiens pour vrai aujourd\'hui, et ce qui me ferait changer d\'avis.',1)]
    o=''
    for t,d,n in P:
        for i in range(n): o+=f'<section class="cp"><h2 class="ct">{typo(t)}{" (suite)" if i else ""}</h2><p class="cd">{typo(d)}</p><p class="cd dt">Date et lieu : </p><div class="lignes">{"<i></i>"*19}</div></section>'
        slugt=slug(t);TOC.append((2,'',typo(t),slugt));o=o[::-1].replace((f'<h2 class="ct">{typo(t)}{" (suite)" if n>1 else ""}')[::-1],(f'<h2 class="ct" id="{slugt}">{typo(t)}{" (suite)" if n>1 else ""}')[::-1],1)[::-1] if n==1 else o.replace(f'<h2 class="ct">{typo(t)}</h2>',f'<h2 class="ct" id="{slugt}">{typo(t)}</h2>',1)
    return o
GEN={'@@CARNET@@':g_carnet,'@@EDITIONS@@':g_editions,'@@VERIF@@':g_verif,'@@CREDITS@@':g_credits}
def head(t,extra=''):
    s=slug(t);TOC.append((1,'',typo(t),s));return f'<header class="ch av" id="{s}"><h1>{typo(t)}</h1><span class="rh">{typo(t)}</span></header>{extra}'
def build():
    global cur
    body='';n=0;annex=''
    for f in sorted(glob.glob(os.path.join(R,'contenu','*.md'))):
        s=open(f,encoding='utf8').read();b=os.path.basename(f)
        if b.startswith('18'): body+=biblio()+glossaire()
        for part in re.split(r'(?m)^(?=# )',s):
            if not part.strip(): continue
            un=part.split('\n',1)[0].endswith('{.avant}')
            if not un: n+=1
            cur=n if not un else b
            x=blocks(part.split('\n'),{'n':n if not un else '','s':0})
            if not un: x+=chapbib(n)
            body+=f'<section class="chap c{b[:2]}">{x}</section>'
    body+=index(body)
    return body
def biblio():
    allk=set(k for v in cited.values() for k in v);H=head('Bibliographie générale','<p>'+inline('Chaque référence porte le résultat de son contrôle, détaillé à l\'annexe 3. Les textes primaires figurent aux annexes 1 et 2.')+'</p>')
    G=[('Livres',[k for k in allk if BIB.get(k,{}).get('t')=='b']),('Articles scientifiques',[k for k in allk if BIB.get(k,{}).get('t')=='a']),('Stanford Encyclopedia of Philosophy',[k for k in allk if k.startswith('sep:')]),('Textes numérisés, institutions et presse',[k for k in allk if BIB.get(k,{}).get('t') in('w','p')])]
    for t,ks in G:
        s=slug(t);TOC.append((2,'',typo(t),s));H+=f'<h2 id="{s}">{typo(t)}</h2><ul class="bib">'+''.join(f'<li>{full(k,not k.startswith("sep:"))}</li>' for k in sorted(ks,key=sk))+'</ul>'
    return f'<section class="chap">{H}</section>'
def glossaire():
    H=head('Glossaire général');H+='<dl class="glo">'
    for t in sorted(GLO,key=key):
        ds=GLO[t];d,c=max(ds,key=lambda x:len(x[0]))
        H+=f'<div><dt>{inline(t)}</dt><dd>{inline(d)} <span class="gc">{", ".join("ch. "+str(x) for x in sorted({y for _,y in ds}))}</span></dd></div>'
    return f'<section class="chap">{H}</dl></section>'
def index(body):
    """index thématique : place des ancres dans les paragraphes puis renvoie aux pages"""
    global BODY
    return ''
def mkindex(body):
    IX=[l.split('|',1) for l in rd('donnees/index.txt').splitlines() if l]
    cut=body.find('id="programme-de-progression')
    parts=re.split(r'(<p>.*?</p>|<li>.*?</li>|<h[23] [^>]*>.*?</h[23]>)',body[:cut],flags=re.S);hits={}
    sec=0;last={}
    for i in range(len(parts)):
        p=parts[i]
        if i%2==0:
            if '<ul class="bib">' in p: bib=True
            continue
        if p.startswith('<h'): sec+=1
        plain=re.sub(r'<span class="fn">.*?</span>|<[^>]+>','',p,flags=re.S).replace('’',"'")
        a=''
        for t,rx in IX:
            if last.get(t,-9)<sec-0 and re.search(rx,plain) and ('au">' not in p):
                h=hits.setdefault(t,[])
                last[t]=sec;s=f'ix{len(h)}-{key(t).replace(" ","-").replace(",","")[:30]}';s=re.sub(r'[^a-z0-9-]','',s);h.append((s,p.startswith('<h'),len(re.findall(rx,plain))));a+=f'<a id="{s}"></a>'
        if a: parts[i]=re.sub(r'^(<[^>]+>)',lambda m:m[1]+a,p,count=1)
    H=head('Index thématique','<p>'+typo('Noms et notions. Les numéros renvoient aux pages principales.')+'</p>')+'<div class="ix">';L=''
    for t in sorted(hits,key=key):
        h=hits[t]
        if len(h)>9: h=[x for x,_ in zip(sorted(h,key=lambda x:(-x[1],-x[2])),range(9))];h.sort(key=lambda x:int(x[0][2:].split('-')[0]))
        if key(t)[0].upper()!=L: L=key(t)[0].upper();H+=f'<div class="il">{L}</div>'
        H+=f'<div class="ie">{typo(E(t))} '+' '.join(f'<a class="pr" href="#{s}"></a>' for s,_,_ in h)+'</div>'
    for t,_ in IX:
        if t not in hits: warn.append('index vide: '+t)
    return ''.join(parts)+body[cut:]+f'<section class="chap">{H}</div></section>'
def toc():
    o='<section class="toc"><h1>Table des matières</h1>'
    for l,n,t,s in TOC:
        t=re.sub(r'<span class="fn">.*?</span>','',t)
        o+=f'<a class="l{l}{" num" if l==1 and n else ""}" href="#{s}"><span class="tn">{n}</span><span class="tt">{t}</span></a>'
    return o+'</section>'
def lists():
    o='<section class="toc lst"><h1>Figures et tableaux</h1><h2>Figures</h2>'
    for n,t,i in FIGL: o+=f'<a class="l2" href="#{i}"><span class="tn">{n}</span><span class="tt">{inline(t,False)}</span></a>'
    o+='<h2>Tableaux</h2>'
    for n,t,i in TABL: o+=f'<a class="l2" href="#{i}"><span class="tn">{n}</span><span class="tt">{inline(t,False)}</span></a>'
    return o+'</section>'
if __name__=='__main__':
    b=mkindex(build())
    H=f'<!doctype html><html lang="fr"><head><meta charset="utf8"><title>SPIRITUALITÉ — À LA RECHERCHE DU DIVIN ET DE LA CONNAISSANCE</title><meta name="description" content="Philosophie, traditions, conscience, mysticisme et exploration intérieure"><link rel="stylesheet" href="outils/style.css"></head><body>{rd("outils/couverture.html")}{toc()}{lists()}<main>{b}</main></body></html>'
    open(os.path.join(R,'ouvrage.html'),'w',encoding='utf8').write(H)
    for w in dict.fromkeys(warn): print('!',w)
    print(len(TOC),'entrées,',nf,'figures,',nt,'tableaux,',len(GLO),'termes')
    if '--html' not in sys.argv:
        import weasyprint
        def rendre(h): return weasyprint.HTML(string=h,base_url=R+'/').render(optimize_images=True,jpeg_quality=85,dpi=220)
        # premier passage : pages reelles des ancres ; second : index sans renvoi en double
        D=rendre(H);P={a:i for i,g in enumerate(D.pages,1) for a in g.anchors}
        if '--brouillon' in sys.argv:
            import json
            json.dump({'pos':{a:[i,xy[1]*25.4/96] for i,g in enumerate(D.pages,1) for a,xy in g.anchors.items()},'ordre':ORDRE},open(sys.argv[1]+'.json','w'))
            D.write_pdf(sys.argv[1]);sys.exit()
        def ligne(m):
            vus=set();o=[]
            for l in re.findall(r'<a class="pr" href="#([^"]+)"></a>',m[2]):
                if P.get(l) not in vus: vus.add(P.get(l));o.append(f'<a class="pr" href="#{l}"></a>')
            return m[1]+' '.join(o)+'</div>'
        H=re.sub(r'(<div class="ie">[^<]*(?:<i>[^<]*</i>[^<]*)*)((?:<a class="pr"[^>]*></a> ?)+)</div>',ligne,H)
        open(os.path.join(R,'ouvrage.html'),'w',encoding='utf8').write(H)
        rendre(H).write_pdf(os.path.join(R,sys.argv[1] if len(sys.argv)>1 else 'ouvrage.pdf'))
