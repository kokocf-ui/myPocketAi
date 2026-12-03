# España — metadados y fuentes oficiales (verificadas 2026-12-03)
# RD 157/2022 (LOMLOE) para Primaria, Secundaria y Bachillerato.
ES_PRIM='https://www.boe.es/buscar/act.php?id=BOE-A-2022-10062'
ES_UNI='https://www.uned.es/'
STAGE={}
for i in range(1,7): STAGE['P%d'%i]='beginner'
for i in range(1,5): STAGE['ESO%d'%i]='lower'
for i in range(1,3): STAGE['B%d'%i]='medium'
for i in range(1,4): STAGE['uni-ba-%d'%i]='advanced'
ORD_P=['primera','segunda','tercera','cuarta','quinta','sexta']
ORD_E=['primero','segundo','tercero','cuarto']
ORD_B=['primero','segundo']
def name(g):
    if g.startswith('P'): return '%s de Primaria'%ORD_P[int(g[1:])-1]
    if g.startswith('ESO'): return '%s de ESO'%ORD_E[int(g[3:])-1]
    if g.startswith('B'): return '%s de Bachillerato'%ORD_B[int(g[1:])-1]
    return 'año %s'%g[-1]
def imeta(subject,grade,source,sourceTitle,subjName,label=None):
    stage=STAGE[grade]
    lab=label or ('Grado, año '+grade[-1] if stage=='advanced' else name(grade))
    note=('Ejercicios originales construidos sobre el plan de estudios del grado universitario; no sustituyen clases, ejercicios ni exámenes.' if stage=='advanced'
          else 'Actividad original según el currículo oficial, no un examen oficial ni un texto copiado de un libro.')
    return dict(subject=subject,country='ES',lang='es',stage=stage,grade=grade,source=source,sourceTitle=sourceTitle,
     labels=['Actividad original · España · '+subjName+' · '+lab,'Aprendamos','Ejemplo original','Explicación','Ejercicios','Verificación',
      note,'Si no entendiste: paso a paso','Soluciones (comprueba solo después de terminar)'])
def L(t,th,s,w,ex,te,st,an):return [t,th,s,w,ex,te,st,an]
