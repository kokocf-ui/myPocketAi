import {EDUCATION_EUROPE_COUNTRIES,EDUCATION_SCHOOL_STAGES,educationCountrySchoolYears,educationSubjectSchoolPlan,EDUCATION_CORE_SUBJECTS} from './education_all_country_subject_matrix.mjs';

const COUNTRIES=['RO','GB-ENG','MD','FR','IT','DE','PL'];
for(const code of COUNTRIES){
  console.log('\n===== '+code+' =====');
  for(const stage of ['beginner','lower','medium']){
    const years=educationCountrySchoolYears(code,stage).years;
    console.log('  ['+stage+'] years: '+years.map(y=>y.id).join(','));
    for(const subject of EDUCATION_CORE_SUBJECTS){
      if(subject==='foreign_languages')continue;
      const gradesWith=new Set();
      for(const y of years){
        const plan=educationSubjectSchoolPlan({country:code,stage,grade:y.id,subject});
        gradesWith.add(y.id+':'+plan.status);
      }
      console.log('    '+subject+': '+[...gradesWith].join('  '));
    }
  }
}
