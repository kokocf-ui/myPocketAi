C2='https://www.education.gouv.fr/sites/default/files/document/Annexe%203%20%E2%80%93%20Programme%20de%20fran%C3%A7ais%20du%20cycle%202-403818.pdf'
C3='https://www.education.gouv.fr/bo/2025/Hebdo16/MENE2504620A'
C4='https://www.education.gouv.fr/les-programmes-du-college-470408'
LY='https://www.education.gouv.fr/bo/19/Special1/MENE1901575A.htm'
LYP='https://eduscol.education.gouv.fr/5793/programmes-et-ressources-en-francais-voie-gt'
SU='https://formations-lettres.sorbonne-universite.fr/fr/index/licence-XA/arts-lettres-langues-ALL/licence-lettres-lettres-modernes-LLETT1L_603.html'
STAGE={'CP':'beginner','CE1':'beginner','CE2':'beginner','CM1':'beginner','CM2':'beginner','6e':'lower','5e':'lower','4e':'lower','3e':'lower','2nde':'medium','1re':'medium','terminale':'medium'}
NAMES={'CP':'CP','CE1':'CE1','CE2':'CE2','CM1':'CM1','CM2':'CM2','6e':'6e','5e':'5e','4e':'4e','3e':'3e','2nde':'Seconde','1re':'Première','terminale':'Terminale'}
def fmeta(subject,grade,source,sourceTitle,subjName,label=None,uni=False):
    g=str(grade)
    stage='advanced' if g.startswith('uni-ba-') else STAGE[g]
    lab=label or ('Licence L'+g[-1] if stage=='advanced' else NAMES[g])
    note=('Exercices originaux d’après la maquette de licence ; ils ne remplacent ni les cours magistraux, ni les TD, ni les examens.' if stage=='advanced'
          else 'Exercices originaux d’après le programme officiel, pas une évaluation officielle ni un extrait de manuel.')
    return dict(subject=subject,country='FR',lang='fr',stage=stage,grade=g,source=source,sourceTitle=sourceTitle,
     labels=['Activité originale · France · '+subjName+' · '+lab,'Nous apprenons','Exemple original','Explication','Exercices','Teste-toi',
      note,'Si tu n’as pas compris : étape par étape','Corrigés (à regarder seulement quand tu as fini)'])
def L(t,th,s,w,ex,te,st,an):return [t,th,s,w,ex,te,st,an]
M2='https://www.education.gouv.fr/bo/2024/Hebdo41/MENE2415135A'
MLY2='https://www.education.gouv.fr/bo/2026/Hebdo14/MENE2602914A'
MLY1='https://www.education.gouv.fr/bo/2026/Hebdo14/MENE2602917A'
MLYT='https://eduscol.education.gouv.fr/5817/programmes-et-ressources-en-mathematiques-voie-gt'
SUM1='https://formations-sciences.sorbonne-universite.fr/dl/UE%20licences/UE_licence_cycle_integration/UL1MA003.pdf'
SUM23='https://exed.alliance.sorbonne-universite.fr/nos-formations/licence-de-mathematiques-parcours-mono-disciplinaire/'
HG34='https://www.education.gouv.fr/bo/20/Hebdo31/MENE2018714A.htm'
HGLY='https://www.education.gouv.fr/bo/19/Special1/MENE1901577A.htm'
HGT='https://www.education.gouv.fr/bo/19/Special8/MENE1921243A.htm'
SUH='https://formations-lettres.sorbonne-universite.fr/plugins/odf-web/www/_content/program-lhist1l-601/main/LICENCE%20Histoire.pdf'
SUG='https://formations-lettres.sorbonne-universite.fr/fr/index/licence-XA/sciences-humaines-et-sociales-SHS/licence-geographie-et-amenagement-LGEAM1L_601.html'
SNT='https://www.education.gouv.fr/bo/19/Special1/MENE1901641A.htm'
NSI1='https://www.education.gouv.fr/bo/19/Special1/MENE1901633A.htm'
NSIT='https://www.education.gouv.fr/bo/19/Special8/MENE1921247A.htm'
SUI='https://www-licence.ufr-info-p6.jussieu.fr/lmd/licence/public/espace_etudiant/sites/sites.php'
ST3='https://www.education.gouv.fr/bo/2026/Hebdo24/MENE2611650A'
SC4='https://www.education.gouv.fr/bo/20/Hebdo31/MENE2018714A.htm'
PC2='https://www.education.gouv.fr/bo/19/Special1/MENE1901634A.htm'
SVT2='https://www.education.gouv.fr/bo/19/Special1/MENE1901647A.htm'
PC1='https://www.education.gouv.fr/bo/19/Special1/MENE1901635A.htm'
SVT1='https://www.education.gouv.fr/bo/19/Special1/MENE1901648A.htm'
PCT='https://www.education.gouv.fr/bo/19/Special8/MENE1921249A.htm'
SVTT='https://www.education.gouv.fr/bo/19/Special8/MENE1921252A.htm'
SUP='https://fc.sorbonne-universite.fr/nos-offres/licence-physique-parcours-mono-disciplinaire/'
SUC='https://licence.chimie.sorbonne-universite.fr/_resources/Licence_Generale/A%20mettre%20en%20ligne/Livret%20L3%20(2022%E2%80%932023)-07-09-22.pdf?download=true'
SUSV='https://sciences.sorbonne-universite.fr/formation-sciences/offre-de-formation/licences/les-l2-l3-nos-huit-disciplines-de-licence/licence'
