"""Schémas, cartes et diagrammes de l'ouvrage (matplotlib, sortie SVG)."""
import os, sys, textwrap
import matplotlib; matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib import font_manager as fm
from matplotlib.patches import FancyBboxPatch, Circle, Ellipse, FancyArrowPatch, Rectangle
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); POL=os.path.join(R,'outils','polices'); OUT=os.path.join(R,'figures')
for f in os.listdir(POL):
    if f.startswith(('LivreSans','GentiumPlus')): fm.fontManager.addfont(os.path.join(POL,f))
plt.rcParams.update({'font.family':['Livre Sans','Gentium Plus','DejaVu Sans'],'svg.fonttype':'path','font.size':9.5})
ENC='#23303f';NUIT='#2f4a63';OCRE='#a9762f';TERRE='#8a4b34';VERT='#5d7355';GRIS='#6d7278';PAPIER='#f7f3ea';SABLE='#e9dfc9';BLEUP='#dfe7ee';VERTP='#e3eadd';TERREP='#f0dfd6';GRISP='#e8e8e6'
def fig(w,h,xl=100,yl=None):
    f=plt.figure(figsize=(w,h));a=f.add_axes([0,0,1,1]);a.set_xlim(0,xl);a.set_ylim(0,yl or xl*h/w);a.axis('off');return f,a
def box(a,x,y,w,h,t,fc=PAPIER,ec=NUIT,tc=ENC,fs=9,b=False,lw=1,wrap=None,ha='center'):
    a.add_patch(FancyBboxPatch((x-w/2,y-h/2),w,h,boxstyle='round,pad=0,rounding_size=0.9',fc=fc,ec=ec,lw=lw))
    if wrap: t='\n'.join('\n'.join(textwrap.wrap(l,wrap)) for l in t.split('\n'))
    a.text(x if ha=='center' else x-w/2+1.2,y,t,ha=ha,va='center',fontsize=fs,color=tc,weight='bold' if b else 'normal',linespacing=1.25)
def tb(a,x,y,w,h,ti,t,fc,ec,fs=8.6,wrap=26,tc=ENC):
    """boîte à titre"""
    a.add_patch(FancyBboxPatch((x-w/2,y-h/2),w,h,boxstyle='round,pad=0,rounding_size=0.9',fc=fc,ec=ec,lw=1))
    a.text(x,y+h/2-1.6,ti,ha='center',va='top',fontsize=fs+0.9,weight='bold',color=ec)
    a.text(x,y+h/2-5.2,'\n'.join('\n'.join(textwrap.wrap(l,wrap)) for l in t.split('\n')),ha='center',va='top',fontsize=fs,color=tc,linespacing=1.25)
def arr(a,p,q,c=GRIS,s='-|>',lw=1.1,rad=0,ls='-'):
    a.add_patch(FancyArrowPatch(p,q,arrowstyle=s,mutation_scale=10,color=c,lw=lw,connectionstyle=f'arc3,rad={rad}',linestyle=ls,shrinkA=0,shrinkB=0))
def save(f,n): f.savefig(os.path.join(OUT,n+'.svg'),transparent=True);plt.close(f)

def registres():
    f,a=fig(6.3,3.7)
    L=[('F','Faits historiques','archives, fouilles, datations','Quelle trace ?',NUIT,BLEUP),('S','Découvertes scientifiques','mesure, expérience, réplication','Peut-on reproduire ?',NUIT,BLEUP),('P','Raisonnements philosophiques','arguments, distinctions, objections','L\'argument tient-il ?',OCRE,SABLE),('T','Interprétations théologiques','lecture d\'une révélation','Selon quelle tradition ?',OCRE,SABLE),('C','Croyances religieuses','adhésion partagée','Qui le croit, et comment ?',VERT,VERTP),('E','Enseignements ésotériques','transmission réservée','Quelle source contrôlable ?',TERRE,TERREP),('X','Expériences personnelles','vécu en première personne','Que s\'est-il passé, exactement ?',TERRE,TERREP)]
    for i,(k,n,d,q,c,p) in enumerate(L):
        y=54-i*7.5
        a.add_patch(FancyBboxPatch((2,y-2.9),96,5.8,boxstyle='round,pad=0,rounding_size=0.8',fc=p,ec='none'))
        a.add_patch(Circle((6,y),2.1,fc=c,ec='none'));a.text(6,y-.1,k,ha='center',va='center',color='white',weight='bold',fontsize=9)
        a.text(10,y,n,va='center',weight='bold',color=c,fontsize=9.2);a.text(40,y,d,va='center',color=ENC,fontsize=8.8);a.text(72,y,q,va='center',color=ENC,fontsize=8.8,style='italic')
    save(f,'registres')

def synthese():
    f,a=fig(6.3,6.6);cx,cy=50,52
    P=[('I. Poser la question',NUIT,BLEUP,[(1,'Fondements'),(2,'Le Divin')]),('II. Qui cherche ?',OCRE,SABLE,[(3,'Conscience'),(4,'Âme')]),('III. Où et comment ?',VERT,VERTP,[(5,'Traditions africaines'),(6,'Religions du monde'),(7,'Pratiques')]),('IV. Que rencontre-t-on ?',TERRE,TERREP,[(8,'Mondes invisibles'),(9,'Symboles, rituels'),(10,'Expériences')]),('V. Que devient-on ?',NUIT,BLEUP,[(11,'Transformation'),(12,'Vérité et rencontre')])]
    y=101
    for i,(t,c,p,ch) in enumerate(P):
        y0=92-i*19
        a.add_patch(FancyBboxPatch((3,y0-7),94,14.5,boxstyle='round,pad=0,rounding_size=1.2',fc=p,ec='none'))
        a.text(6,y0+4.6,t,weight='bold',color=c,fontsize=10,va='center')
        n=len(ch);w=27
        xs={2:[33,67],3:[20,50,80]}[n]
        for x,(k,nm) in zip(xs,ch):
            box(a,x,y0-1.9,w,7,'',fc='white',ec=c)
            a.text(x-w/2+2,y0-1.9,str(k),weight='bold',color=c,fontsize=12,va='center');a.text(x-w/2+6.4,y0-1.9,nm,color=ENC,fontsize=8.8,va='center')
        if i<4: arr(a,(50,y0-7.2),(50,y0-11.3),c=GRIS)
    save(f,'synthese')

def conceptuelle():
    f,a=fig(6.3,5.3);cx,cy=50,42
    N=[('Sens','Pourquoi vivre ?\nPourquoi souffrir ?',50,74,NUIT,BLEUP),('Relation','À soi, aux autres,\nà la nature, au Divin',83,60,OCRE,SABLE),('Pratique','Prière, méditation,\nrite, service',83,25,VERT,VERTP),('Expérience','Émerveillement,\nprésence, unité',50,10,TERRE,TERREP),('Tradition','Récits, textes,\ncommunauté, maîtres',17,25,NUIT,BLEUP),('Transformation','Vertus, liberté,\nsagesse',17,60,OCRE,SABLE)]
    for n,t,x,y,c,p in N:
        arr(a,(cx+(x-cx)*.33,cy+(y-cy)*.33),(cx+(x-cx)*.62,cy+(y-cy)*.62),c=c,s='<|-|>')
    for (n,t,x,y,c,p),(n2,t2,x2,y2,c2,p2) in zip(N,N[1:]+N[:1]):
        a.plot([x,x2],[y,y2],color='#c9c4b8',lw=1,zorder=0,ls=(0,(4,3)))
    for n,t,x,y,c,p in N: tb(a,x,y,28,14.5,n,t,p,c,wrap=40)
    a.add_patch(Ellipse((cx,cy),30,16,fc=NUIT,ec='none'));a.text(cx,cy,'SPIRITUALITÉ\nrecherche vécue de ce\nqui dépasse et oriente',ha='center',va='center',color='white',fontsize=9,weight='bold',linespacing=1.3)
    save(f,'conceptuelle')

def relations():
    f,a=fig(6.3,4.7)
    for x,y,w,h,c in ((36,46,62,40,NUIT),(64,46,62,40,OCRE),(50,27,56,38,TERRE)):
        a.add_patch(Ellipse((x,y),w,h,fc=c,alpha=.13,ec=c,lw=1.4))
    a.add_patch(Ellipse((50,42),24,13,fc='white',ec=VERT,lw=1.6))
    a.text(19,57,'RELIGION',color=NUIT,weight='bold',ha='center',fontsize=10.5);a.text(17.5,46,'croyances, rites,\nmorale, institution,\nmémoire commune',ha='center',va='center',fontsize=8.8,color=ENC)
    a.text(81,57,'SPIRITUALITÉ',color=OCRE,weight='bold',ha='center',fontsize=10.5);a.text(82.5,46,'recherche personnelle\nde sens et de lien,\navec ou sans Dieu',ha='center',va='center',fontsize=8.8,color=ENC)
    a.text(50,18,'ÉSOTÉRISME',color=TERRE,weight='bold',ha='center',fontsize=10.5);a.text(50,12.6,'savoir réservé, correspondances',ha='center',va='center',fontsize=8.6,color=ENC)
    a.text(50,43.6,'MYSTICISME',color=VERT,weight='bold',ha='center',fontsize=10,va='center');a.text(50,39.6,'union, présence',ha='center',va='center',fontsize=8.6,color=ENC)
    a.text(50,56,'prière, vie intérieure\ndans une tradition',ha='center',va='center',fontsize=8.3,color=GRIS,style='italic')
    a.text(29,27.5,'kabbale, tantra',ha='center',va='center',fontsize=8.3,color=GRIS,style='italic');a.text(71,27.5,'théosophie,\nNew Age',ha='center',va='center',fontsize=8.3,color=GRIS,style='italic')
    save(f,'relations')

def divin():
    f,a=fig(6.3,5.6);X0,X1,Y0,Y1=12,96,12,84
    a.add_patch(Rectangle((X0,Y0),X1-X0,Y1-Y0,fc=PAPIER,ec='none',zorder=0.2))
    a.plot([X0,X1],[48,48],color='#cfc8b8',lw=1,zorder=0.5);a.plot([54,54],[Y0,Y1],color='#cfc8b8',lw=1,zorder=0.5)
    arr(a,(X0,Y0-3),(X1,Y0-3),c=ENC);arr(a,(X0-3,Y0),(X0-3,Y1),c=ENC)
    a.text(X0,3.5,'DISTINCT DU MONDE',fontsize=8.6,weight='bold',color=ENC);a.text(X1,3.5,'IDENTIQUE AU MONDE',ha='right',fontsize=8.6,weight='bold',color=ENC)
    a.text(4,Y0,'IMPERSONNEL',rotation=90,va='bottom',fontsize=8.6,weight='bold',color=ENC);a.text(4,Y1,'PERSONNEL',rotation=90,va='top',fontsize=8.6,weight='bold',color=ENC)
    for t,s,x,y,c,p in [('Théisme','Dieu crée, parle, répond',26,76,NUIT,BLEUP),('Polythéisme','plusieurs volontés divines',44,64.5,OCRE,SABLE),('Déisme','Dieu crée, n\'intervient pas',26,54,NUIT,BLEUP),('Panenthéisme','le monde en Dieu,\nDieu plus que le monde',74,72,VERT,VERTP),('Panthéisme','Dieu, c\'est-à-dire la Nature',82.5,41,TERRE,TERREP),('L\'Un de Plotin','source au-delà de l\'être',27,38,OCRE,SABLE),('Brahman sans attributs','seul réel, sans second',80,22,TERRE,TERREP),('Tao','source sans nom ni volonté',55,30,VERT,VERTP)]:
        h=11.5 if '\n' in s else 8.6
        box(a,x,y,26,h,'',fc=p,ec=c);a.text(x,y+h/2-2.4,t,ha='center',va='center',weight='bold',color=c,fontsize=9);a.text(x,y-1.5,s,ha='center',va='center',fontsize=7.9,color=ENC,linespacing=1.15)
    save(f,'divin')

def conscience():
    f,a=fig(6.3,5.0)
    L=[('Éveil','être réveillé plutôt qu\'endormi ou dans le coma','clinique, électroencéphalogramme',NUIT,BLEUP),('Conscience du monde','percevoir, ressentir, avoir un point de vue','comptes rendus, imagerie',NUIT,BLEUP),('Conscience de soi','savoir que c\'est moi qui perçois','miroir, langage, mémoire',OCRE,SABLE),('Conscience réflexive','penser ses pensées, juger, délibérer','tâches, introspection contrôlée',OCRE,SABLE),('Conscience morale','sentir ce que l\'on doit','éthique, psychologie morale',VERT,VERTP),('États modifiés','rêve, extase, méditation profonde, dissolution du moi','récits, imagerie, questionnaires',TERRE,TERREP)]
    a.text(4,76,'Dimension',weight='bold',color=GRIS,fontsize=8.6);a.text(34,76,'Ce que c\'est',weight='bold',color=GRIS,fontsize=8.6);a.text(74,76,'Comment on l\'étudie',weight='bold',color=GRIS,fontsize=8.6)
    for i,(n,d,m,c,p) in enumerate(L):
        y=68.5-i*10
        a.add_patch(FancyBboxPatch((2,y-4),96,8,boxstyle='round,pad=0,rounding_size=0.9',fc=p,ec='none'));a.add_patch(Rectangle((2,y-4),1,8,fc=c,ec='none'))
        a.text(5,y,'\n'.join(textwrap.wrap(n,22)),va='center',weight='bold',color=c,fontsize=9.3);a.text(34,y,'\n'.join(textwrap.wrap(d,38)),va='center',color=ENC,fontsize=8.7,linespacing=1.15);a.text(74,y,'\n'.join(textwrap.wrap(m,24)),va='center',color=ENC,fontsize=8.7,linespacing=1.15)
    a.text(50,6.5,'Au-delà de toutes ces mesures : pourquoi y a-t-il un effet que cela fait ?',ha='center',va='center',style='italic',color=ENC,fontsize=9.4)
    save(f,'conscience')

def ames():
    f,a=fig(6.3,6.4)
    L=[('Égypte ancienne',['ba, mobile','ka, puissance vitale','akh, défunt glorifié','cœur, siège moral'],NUIT,BLEUP),('Platon',['raison','ardeur','désirs'],OCRE,SABLE),('Aristote',['nutritive','sensitive','intellective'],OCRE,SABLE),('Bible hébraïque',['nefesh, être vivant','rûah, souffle','neshamah, haleine'],VERT,VERTP),('Islam',['nafs, le soi','rûh, esprit insufflé'],VERT,VERTP),('Advaita',['âtman = brahman','corps et mental : apparences'],TERRE,TERREP),('Bouddhisme',['cinq agrégats','pas de soi permanent'],TERRE,TERREP),('Akan',['okra, part reçue de Dieu','sunsum, personnalité','honam, corps ; mogya, sang'],NUIT,BLEUP),('Yoruba',['èmí, souffle','orí, tête et destin','ara, corps'],NUIT,BLEUP)]
    w,h=31,29
    for i,(t,it,c,p) in enumerate(L):
        x=17.5+(i%3)*32.5;y=85-(i//3)*32
        a.add_patch(FancyBboxPatch((x-w/2,y-h/2),w,h,boxstyle='round,pad=0,rounding_size=1',fc=p,ec=c,lw=1))
        a.text(x,y+h/2-3,t,ha='center',va='center',weight='bold',color=c,fontsize=10)
        for j,s in enumerate(it): box(a,x,y+h/2-8.7-j*5.6,w-3,4.7,s,fc='white',ec='none',fs=8.3)
    save(f,'ames')

def chronologie():
    f,a=fig(6.3,8.6)
    E=[(-9500,'Göbekli Tepe : grands édifices ornés','I'),(-2350,'Textes des pyramides (Égypte)','I'),(-1500,'Rigveda, composition orale (env. 1500 à 1000)','A'),(-1340,'Réforme d\'Akhénaton','I'),(-700,'Upanishads anciennes (env. VIIe au IIe s.)','A'),(-586,'Destruction du Temple de Jérusalem, exil','O'),(-500,'Le Bouddha, Mahâvîra, Confucius (Ve s. env.)','A'),(-399,'Mort de Socrate','E'),(30,'Mort de Jésus (env. 30)','O'),(250,'Plotin enseigne à Rome','E'),(622,'Hégire','O'),(750,'Shankara (VIIIe s. probable)','A'),(1106,'Al-Ghazali, La Délivrance de l\'erreur (vers 1106 à 1109)','O'),(1200,'Ifè, cité sacrée yoruba, à son apogée (XIIe au XVe s. env.)','F'),(1273,'Mort de Rûmî','O'),(1290,'Zohar, Castille (fin XIIIe s.)','O'),(1517,'Thèses de Luther','E'),(1577,'Thérèse d\'Avila, Le Château intérieur','E'),(1677,'Spinoza, Éthique (posthume)','E'),(1791,'Soulèvement de Saint-Domingue, mémoire vodou','F'),(1882,'Nietzsche, « Dieu est mort »','E'),(1902,'James, The Varieties of Religious Experience','E'),(1945,'Découverte de Nag Hammadi ; La Philosophie bantoue','F'),(1995,'Chalmers, le « problème difficile »','E'),(2008,'Ifá inscrit au patrimoine de l\'UNESCO','F')]
    C={'I':(GRIS,'Préhistoire, Égypte'),'A':(TERRE,'Asie'),'O':(VERT,'Proche-Orient et islam'),'E':(NUIT,'Europe et Amérique'),'F':(OCRE,'Afrique et diasporas')}
    H=100*8.6/6.3;top=H-10;st=(top-4)/(len(E)-1)
    x=5
    for i,(k,(c,n)) in enumerate(C.items()): 
        a.add_patch(Circle((x,H-3.5),1,fc=c,ec='none'));a.text(x+2,H-3.5,n,va='center',fontsize=8.2,color=ENC);x+={'I':19,'A':9,'O':22,'E':19.5,'F':0}[k]
    a.plot([24,24],[2,top+2],color='#c9c4b8',lw=2,zorder=0)
    for i,(y,t,k) in enumerate(E):
        yy=top-i*st;c=C[k][0]
        a.add_patch(Circle((24,yy),1.25,fc=c,ec='white',lw=1.2,zorder=3))
        lab=f'{-y} av. J.-C.' if y<0 else str(y)
        a.text(21,yy,lab,ha='right',va='center',fontsize=8.6,weight='bold',color=c);a.text(27.5,yy,t,va='center',fontsize=9,color=ENC)
    save(f,'chronologie')

def egregore():
    f,a=fig(6.3,2.5)
    L=[('Grec ancien','egrêgoros :\n« éveillé »,\n« qui veille »',NUIT,BLEUP),('Livre d\'Hénoch','les Veilleurs,\nanges descendus\nsur terre',NUIT,BLEUP),('1859','V. Hugo,\nLa Légende\ndes siècles',OCRE,SABLE),('Fin du XIXe s.','occultisme :\nun être collectif\n(Guaita)',TERRE,TERREP),('XXe et XXIe s.','loges, New Age,\nInternet : énergie\nd\'un groupe',TERRE,TERREP)]
    for i,(t,d,c,p) in enumerate(L):
        x=10.6+i*19.7;tb(a,x,26,17.6,21,t,d,p,c,fs=8.2,wrap=40)
        if i<4: arr(a,(x+9,24),(x+10.8,24),c=GRIS)
    a.plot([1.8,37.8],[7,7],color=NUIT,lw=2);a.text(20,3.2,'des anges, non des groupes',ha='center',va='center',fontsize=8.6,color=NUIT,style='italic')
    a.plot([61,98.2],[7,7],color=TERRE,lw=2);a.text(80,3.2,'le sens collectif apparaît ici',ha='center',va='center',fontsize=8.6,color=TERRE,style='italic')
    save(f,'egregore')

def types():
    f,a=fig(6.3,5.4)
    box(a,50,80,40,7.5,'EXPÉRIENCE JUGÉE SPIRITUELLE',fc=NUIT,ec=NUIT,tc='white',fs=9.6,b=True)
    C=[('Avec un Autre','le moi demeure',18,VERT,VERTP,[('Présence','quelqu\'un est là'),('Union d\'amour','Thérèse, Rûmî'),('Vision, audition','Hildegarde, Isaïe')]),('Unité','la limite du moi s\'efface',50,OCRE,SABLE,[('Extravertie','l\'Un dans le monde'),('Introvertie','conscience sans objet'),('Vacuité','ni moi, ni fond')]),('Décentrement','le lieu du moi se déplace',82,TERRE,TERREP,[('Sortie du corps','se voir d\'ailleurs'),('Mort imminente','lumière, revue de vie'),('Transe, possession','un autre agit en moi')])]
    for t,s,x,c,p,it in C:
        arr(a,(50,76),(x,70.2),c=c);a.add_patch(FancyBboxPatch((x-15.4,16),30.8,54,boxstyle='round,pad=0,rounding_size=1',fc=p,ec=c,lw=1))
        a.text(x,66.3,t,ha='center',va='center',weight='bold',color=c,fontsize=10);a.text(x,62.6,s,ha='center',va='center',style='italic',fontsize=8.4,color=ENC)
        for j,(n,d) in enumerate(it):
            y=53.5-j*14;box(a,x,y,27.5,11,'',fc='white',ec='none');a.text(x,y+2.2,n,ha='center',va='center',weight='bold',fontsize=9,color=ENC);a.text(x,y-2.2,d,ha='center',va='center',fontsize=8.4,color=ENC)
    box(a,50,7,96,9,'Ce classement décrit des récits. Il ne dit rien de la cause : une même forme peut avoir plusieurs origines.',fc='white',ec='#c9c4b8',fs=8.7)
    save(f,'types')

def discernement():
    f,a=fig(6.3,7.2)
    S=[('1. Décrire','Que s\'est-il passé, sans interprétation ?','Écrire le vécu dans l\'heure, dater.',NUIT,BLEUP),('2. Écarter l\'ordinaire','Fatigue, jeûne, deuil, substance, maladie, suggestion ?','Si oui ou en cas de détresse : avis médical.',NUIT,BLEUP),('3. Confronter','Qu\'en dit une personne de confiance, extérieure au groupe ?','Écouter surtout l\'avis qui déplaît.',OCRE,SABLE),('4. Situer','Que dit la tradition ? Que disent les autres ?','Chercher la source, non la confirmation.',OCRE,SABLE),('5. Attendre','La paix demeure-t-elle après l\'émotion ?','Aucune décision irréversible à chaud.',VERT,VERTP),('6. Juger aux fruits','Suis-je plus libre, plus juste, plus humble ?','Demander à ceux qui vivent avec moi.',VERT,VERTP)]
    for i,(t,q,c2,c,p) in enumerate(S):
        y=106-i*14.2
        a.add_patch(FancyBboxPatch((3,y-5.2),94,10.4,boxstyle='round,pad=0,rounding_size=1',fc=p,ec=c,lw=1))
        a.text(6,y,t,va='center',weight='bold',color=c,fontsize=10);a.text(33,y+2.1,q,va='center',fontsize=9,color=ENC);a.text(33,y-2.1,c2,va='center',fontsize=8.6,style='italic',color=GRIS)
        if i<5: arr(a,(50,y-5.4),(50,y-8.8),c=GRIS)
    a.add_patch(FancyBboxPatch((3,3),94,19,boxstyle='round,pad=0,rounding_size=1',fc=TERREP,ec=TERRE,lw=1.4))
    a.text(50,18.3,'ARRÊT IMMÉDIAT, À TOUTE ÉTAPE',ha='center',va='center',weight='bold',color=TERRE,fontsize=9.8)
    a.text(50,10,'On me demande une relation sexuelle, de l\'argent dans l\'urgence, l\'arrêt d\'un traitement,\nla rupture avec mes proches ou le secret. On me menace si je pars.\nUne voix m\'ordonne de me faire du mal ou d\'en faire à autrui : appeler les secours.',ha='center',va='center',fontsize=8.8,color=ENC,linespacing=1.4)
    save(f,'discernement')

def carteafrique():
    import geopandas as gpd
    g=gpd.read_file(os.path.join(R,'donnees','naturalearth','ne_110m_admin_0_countries.shp'));af=g[g.CONTINENT=='Africa']
    f=plt.figure(figsize=(6.3,6.9));a=f.add_axes([0,.0,1,1]);a.axis('off');a.set_aspect('equal')
    af.plot(ax=a,fc=SABLE,ec='white',lw=.7);a.set_xlim(-40,66);a.set_ylim(-48,42)
    P=[('Dogon','Mali',-3.3,14.4,-20,29,TERRE),('Bamana','Mali',-6.8,13,-27,20,TERRE),('Sérère','Sénégal',-16.4,14.2,-30,12,TERRE),('Sénoufo','Côte d\'Ivoire, Mali, Burkina',-5.9,9.8,-27,3,TERRE),('Baoulé, Agni','Côte d\'Ivoire',-4.6,7.2,-25,-5,OCRE),('Akan (Ashanti)','Ghana',-1.6,6.7,-20,-12,OCRE),('Fon, Ewe','Bénin, Togo, Ghana',1.8,7,-14,-19,OCRE),('Yoruba','Nigeria, Bénin',4.3,7.7,-7,-26,OCRE),('Igbo','Nigeria',7.3,6,0,-33,OCRE),('Kongo','RDC, Congo, Angola',14.4,-5.5,8,-41,VERT),('Rwanda, Burundi','imana',30,-2.4,50,-4,VERT),('Ndembu','Zambie',24.3,-11.5,47,-13,VERT),('Shona','Zimbabwe',31,-18.5,55,-30,VERT),('Zoulou, Xhosa','Afrique du Sud',30,-30,46,-39,VERT),('Kikuyu','Kenya',37,-.7,53,5,NUIT),('Nuer, Dinka','Soudan du Sud',31.5,8,50,14,NUIT),('Éthiopie','christianisme guèze',38.7,12.5,52,23,NUIT)]
    for n,s,x,y,lx,ly,c in P:
        a.plot([x,lx],[y,ly],color=c,lw=.7,zorder=2,alpha=.8);a.plot(x,y,'o',ms=5,mfc=c,mec='white',mew=.8,zorder=3)
        a.text(lx,ly,n,ha='center',va='bottom',fontsize=8.8,weight='bold',color=c,zorder=5,bbox=dict(fc='white',ec='none',pad=.8,alpha=.93));a.text(lx,ly-.3,s,ha='center',va='top',fontsize=7.4,color=ENC,zorder=5,bbox=dict(fc='white',ec='none',pad=.4,alpha=.9))
    save(f,'carteafrique')
if __name__=='__main__':
    os.makedirs(OUT,exist_ok=True)
    for n in (sys.argv[1:] or ['registres','synthese','conceptuelle','relations','divin','conscience','ames','chronologie','egregore','types','discernement','carteafrique']): globals()[n]()
