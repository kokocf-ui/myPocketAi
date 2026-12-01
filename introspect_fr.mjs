import {educationCountrySchoolYears,educationSubjectSchoolPlan,EDUCATION_CORE_SUBJECTS} from './education_all_country_subject_matrix.mjs';
const code='FR';
for(const stage of ['beginner','lower','medium']){
  const years=educationCountrySchoolYears(code,stage).years;
  console.log('===== FR ['+stage+'] years: '+years.map(y=>y.id).join(','));
  for(const subject of EDUCATION_CORE_SUBJECTS){
    if(subject==='foreign_languages')continue;
    const rows=years.map(y=>{const p=educationSubjectSchoolPlan({country:code,stage,grade:y.id,subject});return y.id+':'+p.status;});
    console.log('  '+subject+': '+rows.join('  '));
  }
}
