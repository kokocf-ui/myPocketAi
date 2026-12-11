#!/usr/bin/env python3
"""Materialize Austrian maths sources from shared, repository-owned German lessons.

This is deliberate reuse of original supplementary exercises, NOT a relabelling
of Hessen's curriculum: selection/order, metadata, extensions and university year
allocation are Austrian. See docs/AT_MATH_AUTHORING.md for limitations/provenance.
Run from the repository root. Grade 1/2 are independently authored sources.
"""
import copy,json,pathlib,pprint,re,sys
sys.path.insert(0,str(pathlib.Path(__file__).resolve().parent))
from at_math_extensions import EXTRA
ROOT=pathlib.Path(__file__).resolve().parents[3]
BANK={}
FIELDS=['title','theory','sample','worked','exercises','test','steps','answers']
for p in sorted((ROOT/'public/education/math/authored/DE').glob('de-*.json')):
    grade=p.stem[3:]
    pack=json.loads(p.read_text())
    for i,r in enumerate(pack['chapters'].values(),1):
        BANK[f'{grade}:{i}']=[r['de'][f] for f in FIELDS]

def R(g,*ids):return [f'{g}:{i}' for i in ids]
def X(*keys):return ['X:'+k for k in keys]
# Ordered textbook themes. Entries select original lessons, not textbook text.
PLAN={
'3':[
 ('Zahlen bis 1000',R('3',1,2,3,4)),
 ('Addieren und Subtrahieren',R('3',5,6,7,8)),
 ('Multiplizieren, Dividieren und Sachaufgaben',R('3',9,10,11,12,13,14)),
 ('Raum und Form',R('3',15,16,17,18)),
 ('Größen, Daten und Zufall',R('3',19,20,21,22,23,24))],
'4':[
 ('Große Zahlen und Rechenmuster',R('4',1,2,3,4,5)),
 ('Schriftliches Rechnen und Rechengesetze',R('4',6,7,8,9,10,11)),
 ('Flächen, Maßstab und Körper',R('4',12,13,14,15,16)),
 ('Größen und Anwendungen',R('4',17,18,19,20,21)),
 ('Daten, Zufall und systematisches Zählen',R('4',22,23,24))],
'5':[
 ('Die Welt der Zahlen – natürliche Zahlen',R('5',2,3,4)),
 ('Rechnen mit natürlichen Zahlen',R('5',6,7,8,9,10)),
 ('Genau soll es sein – Dezimalzahlen',R('6',8,18)),
 ('Rechnen mit Dezimalzahlen',R('6',16,17)),
 ('Brüche',R('6',4,6)),
 ('Größen und ihre Einheiten',R('5',17,18)),
 ('Variable, Terme und Gleichungen',R('5',11)+X('equation5')),
 ('Arbeiten mit Daten',R('5',1,5)),
 ('Grundbegriffe aus der Geometrie',R('5',12,13)+R('6',21)),
 ('Rechtecke und zusammengesetzte Flächen',R('5',19,20,21)),
 ('Quader und zusammengesetzte Körper',R('5',22,23,24))],
'6':[
 ('Einstieg',R('5',9)),
 ('Vielfache und Teiler',R('6',1,2,3)),
 ('Brüche',R('6',5,7,12,13,14,15)),
 ('Ganze Zahlen',X('integer')),
 ('Direkte und indirekte Proportionalität',R('7',5,6,7)),
 ('Prozentrechnung',R('6',10)+R('7',8)),
 ('Gleichungen, Terme, Formeln',R('7',12,15)+R('8',4)),
 ('Arbeiten mit Daten',R('6',25)+R('5',1)),
 ('Kartesisches Koordinatensystem und Symmetrie',R('6',20,23)),
 ('Dreiecke',R('7',19,20,22)),
 ('Vierecke',R('5',16)+X('trianglearea'))],
'7':[
 ('Einstieg',R('6',15)),
 ('Ganze Zahlen',X('integer')),
 ('Rationale Zahlen',R('7',1,2,3,4)),
 ('Potenzen',R('10',1)+R('9',4)),
 ('Terme',R('7',12,13,14)),
 ('Gleichungen',R('7',15,16)+R('8',4)),
 ('Lineare Wachstums- und Abnahmeprozesse',X('lineargrowth')),
 ('Prozentrechnung',R('7',8,9,10)),
 ('Statistik',R('6',25)+R('7',24)),
 ('Wahrscheinlichkeit',R('7',25)),
 ('Vielecke und ihre Flächeninhalte',R('8',14,15)),
 ('Ähnliche Figuren',R('9',15,16)),
 ('Prismen und Pyramiden',R('8',19,20)+R('9',21))],
'8':[
 ('Einstieg',R('7',14)),
 ('Reelle Zahlen',R('9',1,2,3)),
 ('Terme, Gleichungen und Formeln',R('8',1,2,3,4)+R('7',15)),
 ('Funktionen',R('8',5,6,7,8,9)),
 ('Lineare Gleichungssysteme',R('8',10,11,12,13)),
 ('Statistik',R('6',25)+R('7',24)),
 ('Wahrscheinlichkeiten bei ein- und zweistufigen Zufallsexperimenten',R('7',25)+R('8',23,24,25)),
 ('Lehrsatz des Pythagoras',R('9',18,19)),
 ('Kreis',R('8',16,17,18)),
 ('Drehzylinder und Drehkegel',R('8',21,22)+R('9',22))],
'9':[
 ('Grundlegende Begriffe und Fertigkeiten',R('7',14)+R('10',1)),
 ('Zahlen und Zahlenmengen',R('9',2)+R('6',1)+X('sets')+R('11',1)),
 ('Quadratische Gleichungen',R('9',9,10,11,12)),
 ('Berechnungen in rechtwinkeligen Dreiecken',R('10',11,12,13,14)),
 ('Berechnungen in beliebigen Dreiecken',R('10',19,15,16,17,18)),
 ('Reelle Funktionen',R('8',5)+R('11',5)),
 ('Lineare Funktionen',R('8',6,7,8,9)),
 ('Nichtlineare Funktionen',R('9',5,6,8)+R('7',6)),
 ('Lineare Gleichungssysteme in zwei Variablen',R('8',11,12,13)),
 ('Vektoren in R² und ihre geometrische Darstellung',X('r2')),
 ('Geraden in R²',X('r2line'))],
'10':[
 ('Potenzen, Wurzeln, Logarithmen',R('10',1,2,4,8)),
 ('Ungleichungen',R('7',17)),
 ('Reelle Funktionen',R('11',1)+R('9',6)+X('monotonic')),
 ('Exponential- und Logarithmusfunktionen',R('10',5,6,7,9)+R('11',19)),
 ('Winkelfunktionen',R('10',19,20,21)),
 ('Verkettung und Umkehrfunktion',X('inverse')),
 ('Folgen und Reihen',R('11',6)+X('series')),
 ('Vektoren in R³',R('12',17,18,19,20)),
 ('Geraden und Ebenen im Raum',R('12',21,22,23,24,25)),
 ('Beschreibende Statistik',R('7',24)+R('6',25)),
 ('Wahrscheinlichkeiten und Rechnen mit Wahrscheinlichkeiten',R('10',22,23,24,25))],
'11':[
 ('Gleichungen und Polynomfunktionen',R('11',2,3,4)),
 ('Differentialrechnung',R('11',7,8,9,10,11)),
 ('Untersuchen von Polynomfunktionen',R('11',12,13,14,15,16)),
 ('Kreis und Kugel',X('circleball')),
 ('Ellipse, Hyperbel, Parabel',X('conics')),
 ('Kurven und Parameter',R('13',19,20,21)),
 ('Verkettung und Umkehrfunktion',X('inverse')+R('12',11,12)),
 ('Grenzwertregeln und Stetigkeit',X('continuity')),
 ('Anwendungen in Wirtschaft und Naturwissenschaften',R('11',17,18,20,21,24)),
 ('Wahrscheinlichkeitsverteilungen',R('13',7,8)),
 ('Binomialverteilung',R('13',9,10,11,12,13)),
 ('Komplexe Zahlen',X('complex'))],
'12':[
 ('Stammfunktion und Integral',R('12',1,2,3,4,5)),
 ('Anwendungen der Integralrechnung',R('12',6,7,8,9,10)),
 ('Vertiefung',R('13',24)+R('12',15)),
 ('Normalverteilung',X('normal')),
 ('Schätzen von Anteilen',X('interval')),
 ('Testen von Anteilen',R('13',14,15,16,17,18)),
 ('Differenzen- und Differentialgleichungen',X('difference','diffeq')),
 ('Vernetzte Systeme',X('network')),
 ('Vernetzung zur Reifeprüfung – Algebra und Geometrie',R('8',13)+X('r2line')),
 ('Vernetzung zur Reifeprüfung – Funktionen und Analysis',R('10',10)+R('11',16,17)),
 ('Vernetzung zur Reifeprüfung – Wahrscheinlichkeit und Statistik',R('13',4,12,25))],
'uni-ba-1':[
 ('StEOP – Einführung in das mathematische Arbeiten',R('uni-ba-1',1,2,3,4,5)),
 ('Analysis 1 und Analysis 2',R('uni-ba-1',6,7,8,9,10,11,12,13)),
 ('Lineare Algebra 1 und Lineare Algebra 2',R('uni-ba-1',14,15,16,17,18,19,20,21,22)),
 ('Diskrete Mathematik und Theoretische Informatik',R('uni-ba-2',19,20,21,22,23,24,25)),
 ('Mathematisches Programmieren',X('program'))],
'uni-ba-2':[
 ('Core – Numerische Mathematik',R('uni-ba-2',13,14,15,16,17,18)),
 ('Core – Algebra',R('uni-ba-3',1,2,3,4,5,6,7)),
 ('Core – Integration und Stochastik',R('uni-ba-2',1,2,3,4,5,8,9,10,11)),
 ('Foundation – Auswahl Wahrscheinlichkeitstheorie',R('uni-ba-2',6,7)),
 ('Foundation – Auswahl Analysis 3',R('uni-ba-1',23,24,25)+R('uni-ba-2',12)),
 ('Foundation – Auswahl Differentialgleichungen und Modellierung',R('uni-ba-3',14,15,16,17,18))],
'uni-ba-3':[
 ('Foundation – Auswahl Komplexe und Harmonische Analysis',R('uni-ba-3',9,10,11,12,13)),
 ('Foundation – Auswahl Topologie und Funktionalanalysis',R('uni-ba-3',19,20,21,22)),
 ('Specialisation – exemplarische Vertiefung Wahrscheinlichkeit und Statistik',R('uni-ba-2',1,2,4,6,7)+R('uni-ba-3',23,24,25)),
 ('Specialisation – exemplarische Vertiefung Algebra und Diskrete Mathematik',R('uni-ba-3',8)+R('uni-ba-2',19,20,24,25)),
 ('Specialisation – exemplarische Vertiefung Numerik und Modellierung',R('uni-ba-2',13,15,17)+X('network')),
 ('Bachelorseminar und mathematische Darstellung',X('seminar'))]
}

def normalize(lesson):
    l=copy.deepcopy(lesson)
    # Austrian conventions and explicit independent-example designation.
    def at(s):return s.replace('Januar','Jänner').replace('Kosinus','Cosinus').replace('Kosinus','Cosinus')
    for i in (0,1,2,3):l[i]=at(l[i])
    for i in (4,5,6,7):l[i]=[at(s) for s in l[i]]
    if not l[2].endswith('(eigenes Beispiel).'):
        l[2]=l[2].rstrip().rstrip('.')+' (eigenes Beispiel).'
    if l[0]=='Steigung und y-Achsenabschnitt':
        l[3]='Der Startpunkt ist (0 | −1). Drei Einheiten nach rechts und zwei nach oben führen zu (3 | 1). Die Gerade durch diese Punkte hat die Steigung 2/3 und den y-Achsenabschnitt −1.'
    # Qualify theorem questions: hypotheses matter, even in a short quiz.
    fixes={
      'Welches Vorzeichen hat f′, wo f steigt?':('Welches Vorzeichen hat f′ auf einem Intervall, auf dem f′ > 0 gilt?', 'Die Ableitung ist dort positiv.'),
      'Was gilt für f′, wo f fällt?':('Welche Ableitungsbedingung ist hinreichend für strenges Fallen auf einem Intervall?', 'Die Bedingung f′ < 0 auf dem ganzen Intervall ist hinreichend.'),
      'Welche Werte hat f′ auf einem Fallintervall?':('Kann die Ableitung einer streng fallenden differenzierbaren Funktion an einzelnen Stellen null sein?', 'Ja, zum Beispiel bei f(x) = −x³ an der Stelle null.'),
      'Was ist die notwendige Bedingung für ein Extremum?':('Welche notwendige Bedingung gilt an einer inneren Extremstelle einer differenzierbaren Funktion?', 'Die Ableitung erfüllt f′(x₀) = 0.'),
      'Was ist die notwendige Bedingung für einen Wendepunkt?':('Welche notwendige Bedingung gilt am Wendepunkt bei stetiger zweiter Ableitung?', 'Die zweite Ableitung erfüllt f″(x₀) = 0.'),
      'Ist eine Verschiebung linear?':('Ist eine Verschiebung um einen Vektor ungleich null linear?', 'Nein, sie bildet den Nullvektor nicht auf den Nullvektor ab.'),
      'Kann ℝ² → ℝ³ surjektiv sein?':('Kann eine lineare Abbildung von ℝ² nach ℝ³ surjektiv sein?', 'Nein, ihr Rang ist höchstens zwei.'),
      'Wie viele Punkte braucht man, um eine Gerade festzulegen?':('Wie viele verschiedene Punkte legen eine Gerade eindeutig fest?', 'Es genügen zwei verschiedene Punkte.'),
      'Wie viele Parameter hat die Lösung bei n Unbekannten und Rang r?':('Wie viele freie Parameter hat ein lösbares lineares System mit n Unbekannten und Rang r?', 'Die Lösung hat n − r freie Parameter.'),
      'Wann ist eine symmetrische Matrix positiv definit?':('Wann ist eine reelle symmetrische Matrix positiv definit?', 'Genau dann, wenn alle ihre Eigenwerte positiv sind.'),
      'Was ist ein Ideal?':('Was ist ein Ideal in einem kommutativen Ring R?', 'Eine additive Untergruppe I mit rI ⊆ I für alle r aus R.'),
      'Was ist notwendig für ein inneres Extremum?':('Was ist an einer inneren Extremstelle einer differenzierbaren Funktion notwendig?', 'Der Gradient ist dort der Nullvektor.'),
      'Was gilt bei positiv definiter Hesse-Matrix?':('Was folgt an einem kritischen Punkt einer C²-Funktion aus einer positiv definiten Hesse-Matrix?', 'Es liegt ein striktes lokales Minimum vor.'),
      'Was bedeutet eine indefinite Hesse-Matrix?':('Was folgt an einem kritischen Punkt einer C²-Funktion aus einer indefiniten Hesse-Matrix?', 'Es liegt ein Sattelpunkt vor.'),
      'In welche Richtung zeigt ∇f?':('In welche Richtung zeigt ein von null verschiedener Gradient bezüglich der euklidischen Norm?', 'In die Richtung des stärksten lokalen Anstiegs.'),
      'Welche obere Schranke gilt für |E| bei planaren Graphen?':('Welche Kantenschranke gilt für einen einfachen planaren Graphen mit mindestens drei Ecken?', '|E| ≤ 3|V| − 6.'),
      'Wie lautet die Eulersche Polyederformel?':('Welche Euler-Formel gilt für einen zusammenhängenden ebenen Graphen einschließlich Außenfläche?', '|V| − |E| + |F| = 2.'),
      'Was ist ∫ einer einfachen Funktion definiert?':('Wie ist das Integral einer einfachen Funktion auf disjunkten messbaren Mengen definiert?', 'Als Summe der Werte mal den jeweiligen Maßen.'),
      'Ist die Dirichlet-Funktion Lebesgue-integrierbar?':('Ist die Indikatorfunktion der rationalen Zahlen auf [0; 1] Lebesgue-integrierbar?', 'Ja, ihr Lebesgue-Integral ist null.'),
      'Was erlaubt der Satz von Fubini?':('Was erlaubt Fubini bei absolut integrierbaren Funktionen auf einem Produktraum?', 'Das iterierte Integrieren in beiden Reihenfolgen mit gleichem Ergebnis.'),
      'Welche Ungleichung liefert Fatou?':('Welche Ungleichung liefert Fatou für nichtnegative messbare Funktionen fₙ?', '∫ liminf fₙ ≤ liminf ∫ fₙ.'),
      'Wie ist P(A | B) definiert?':('Wie ist P(A | B) für P(B) > 0 definiert?', 'P(A | B) = P(A ∩ B)/P(B).'),
      'Wie groß ist Var(X̄ₙ) bei Var Xᵢ = σ²?':('Wie groß ist Var(X̄ₙ) bei unabhängigen Xᵢ mit gemeinsamer endlicher Varianz σ²?', 'Die Varianz beträgt σ²/n.'),
      'Wie viele Stützstellen bestimmen ein Polynom vom Grad n eindeutig?':('Wie viele paarweise verschiedene Stützstellen bestimmen ein Interpolationspolynom vom Grad höchstens n eindeutig?', 'Es sind n + 1 Stützstellen.'),
      'Welche Konvergenzordnung hat Newton bei einfachen Nullstellen?':('Welche lokale Konvergenzordnung hat Newton bei einer einfachen Nullstelle unter den üblichen Glattheitsbedingungen?', 'Die Konvergenz ist lokal quadratisch.'),
      'Welche Bedingung braucht die Bisektion?':('Welche Voraussetzungen garantieren bei der Bisektion eine Nullstelle im Startintervall?', 'Stetigkeit und ein Vorzeichenwechsel zwischen den Intervallenden.'),
    }
    for i,q in enumerate(l[5]):
        if q in fixes:l[5][i],l[7][i]=fixes[q]
    # Retain the actual answer, merely add a sentence wrapper to terse entries.
    l[7]=[a if len(a.strip())>=8 else 'Antwort: '+a+'.' for a in l[7]]
    l[6]=[s if len(s.strip())>=20 else s.rstrip('.')+' im vorliegenden Beispiel.' for s in l[6]]
    if not l[6][-1].startswith('Achtung:'):
        l[6][-1]='Achtung: '+l[6][-1][0].lower()+l[6][-1][1:]
    return l

if __name__=='__main__':
    for grade,plan in PLAN.items():
        units=[];seen=set()
        for title,refs in plan:
            lessons=[]
            for ref in refs:
                assert ref not in seen,(grade,ref)
                seen.add(ref)
                lessons.append(normalize(EXTRA[ref[2:]] if ref.startswith('X:') else BANK[ref]))
            units.append((title,lessons))
        n=sum(len(ls) for _,ls in units)
        assert 24<=n<=40,(grade,n)
        focus='; '.join(t for t,_ in plan)
        meta=f"uni_math_meta({grade[-1]!r},{focus!r})" if grade.startswith('uni') else f"math_meta({grade!r},{focus!r})"
        out=pathlib.Path(__file__).parent/('at_math_'+grade.replace('uni-ba-','uni_')+'.py')
        content=("# Materialized by build_at_math_sources.py; shared original exercises + AT sequence.\nimport os,sys;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))\nfrom at_meta import *\n\nMETA="+meta+'\n\nUNITS='+pprint.pformat(units,width=110,sort_dicts=False)+'\n')
        if '--check' in sys.argv:
            assert out.read_text()==content, 'Stale generated source: '+str(out)
        else:
            out.write_text(content)
        print(out.name,n)
