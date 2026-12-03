# Italia — metadati e fonti ufficiali (verificate 2026-12-03)
# Primo ciclo: D.M. 221/2025 (GU 27-1-2026) dal 2026/27 per le classi prime di primaria e secondaria di I grado;
# le classi intermedie (P2–P5, M2–M3) restano con le Indicazioni D.M. 254/2012 fino alla conclusione del corso.
# Licei: D.M. 211/2010 in vigore per tutte le classi nel 2026/27 (le nuove Indicazioni licei sono ancora uno schema; dal 2027/28 al più presto).
IN25='https://www.normattiva.it/atto/caricaDettaglioAtto?atto.codiceRedazionale=26G00021&atto.dataPubblicazioneGazzetta=2026-01-27'
IN12='https://www.gazzettaufficiale.it/eli/id/2013/02/05/13G00034/sg'
LIC='https://www.gazzettaufficiale.it/eli/id/2010/12/14/010G0232/sg'
SAP_LET='https://corsidilaurea.uniroma1.it/it/course/33531'
STAGE={**{'P%d'%i:'beginner' for i in range(1,6)},**{'M%d'%i:'lower' for i in range(1,4)},**{'S%d'%i:'medium' for i in range(1,6)}}
ORD=['prima','seconda','terza','quarta','quinta']
NAMES={**{'P%d'%i:'Classe '+ORD[i-1]+' primaria' for i in range(1,6)},
       **{'M%d'%i:'Classe '+ORD[i-1]+' secondaria di primo grado' for i in range(1,4)},
       **{'S%d'%i:'Classe '+ORD[i-1]+' liceo' for i in range(1,6)}}
def imeta(subject,grade,source,sourceTitle,subjName,label=None):
    g=str(grade)
    stage='advanced' if g.startswith('uni-ba-') else STAGE[g]
    lab=label or ('Laurea triennale, anno '+g[-1] if stage=='advanced' else NAMES[g])
    note=('Esercizi originali costruiti sul piano di studi del corso di laurea; non sostituiscono lezioni, esercitazioni ed esami.' if stage=='advanced'
          else 'Attività originali secondo le Indicazioni nazionali, non una prova ufficiale né un testo copiato da un libro.')
    return dict(subject=subject,country='IT',lang='it',stage=stage,grade=g,source=source,sourceTitle=sourceTitle,
     labels=['Attività originale · Italia · '+subjName+' · '+lab,'Impariamo','Esempio originale','Spiegazione','Esercizi','Verifica',
      note,'Se non hai capito: passo dopo passo','Soluzioni (controlla solo dopo aver finito)'])
def L(t,th,s,w,ex,te,st,an):return [t,th,s,w,ex,te,st,an]
