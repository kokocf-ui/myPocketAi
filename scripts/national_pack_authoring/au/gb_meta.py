# England (GB-ENG) — official sources (verified 2026-12-03)
# National Curriculum for England (gov.uk): Key Stages 1-5; QAA Subject Benchmark Statements.
GB_PRIM='https://www.gov.uk/government/publications/national-curriculum-in-england-primary-curriculum'
GB_SEC='https://www.gov.uk/government/publications/national-curriculum-in-england-secondary-curriculum'
GB_UNI='https://www.gov.uk/government/publications/subject-benchmark-statements'
STAGE={}
for i in range(1,7): STAGE['Y%d'%i]='beginner'
for i in range(7,10): STAGE['Y%d'%i]='lower'
for i in range(10,14): STAGE['Y%d'%i]='medium'
def name(g):
    n=int(g[1:])
    return 'Year %d'%n
def imeta(subject,grade,source,sourceTitle,subjName,label=None):
    stage=STAGE[grade]
    lab=label or name(grade)
    note=('Original exercises built on the QAA Subject Benchmark Statements and national curriculum; they are not a substitute for a course, worksheet or official examination.' if stage=='medium'
          else 'Original activity aligned with the national curriculum; not an official examination or copied textbook material.')
    return dict(subject=subject,country='GB-ENG',lang='en',stage=stage,grade=grade,source=source,sourceTitle=sourceTitle,
     labels=['Original activity · England · '+subjName+' · '+lab,'Learning','Original example','Explanation','Exercises','Check',
      note,'If you did not understand: step by step','Solutions (check only after you finish)'])
def L(t,th,s,w,ex,te,st,an):return [t,th,s,w,ex,te,st,an]
