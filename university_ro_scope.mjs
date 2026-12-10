// User-approved scope, not a ranking, admission regulation or syllabus proof.
// Limit this stage in Romania only; do not delete the wider international catalog.
export const UNIVERSITY_RO_SCOPE=[
 {id:'computer-science',ro:'Informatică',en:'Computer science',programs:['computer-science','software-engineering']},
 {id:'law',ro:'Drept',en:'Law',programs:['law']},
 {id:'medicine',ro:'Medicină',en:'Medicine',programs:['medicine-general']},
 {id:'architecture',ro:'Arhitectură',en:'Architecture',programs:['architecture']},
 {id:'humanities',ro:'Litere / Literatură',en:'Literature and languages',programs:['literature']},
 {id:'economics',ro:'Studii economice',en:'Economic studies',programs:['economics','business']}
];
export function universityScopedDomains(country,domains){
 if(country!=='RO')return domains;
 return UNIVERSITY_RO_SCOPE.map(scope=>{
  const domain=domains.find(row=>row.id===scope.id);
  return domain?{...domain,ro:scope.ro,en:scope.en}:null;
 }).filter(Boolean);
}
export function universityScopedPrograms(country,domain,programs){
 const rows=programs.filter(row=>row.domain===domain);
 if(country!=='RO')return rows;
 const scope=UNIVERSITY_RO_SCOPE.find(row=>row.id===domain);
 return rows.filter(row=>scope?.programs.includes(row.id));
}
export const UNIVERSITY_RO_SCOPE_SCRIPT='var UNIVERSITY_RO_SCOPE='+JSON.stringify(UNIVERSITY_RO_SCOPE)+';\n'+[
 ['universityScopedDomains',universityScopedDomains],['universityScopedPrograms',universityScopedPrograms]
].map(([name,fn])=>'var '+name+'='+fn.toString()+';').join('\n')+'\n';
