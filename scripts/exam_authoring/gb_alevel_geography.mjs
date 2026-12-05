// England · A-level Geography — modelled on AQA 7037.
// Paper 1 Physical geography (2 hours 30 minutes, 120 marks):
//   A Water and carbon cycles (36) · B one of hot deserts / coastal / glaciated (36; coastal is modelled) ·
//   C one of hazards / ecosystems under stress / cold environments (48; hazards is modelled).
// Paper 2 Human geography (2 hours 30 minutes, 120 marks):
//   A Global systems and global governance (36) · B Changing places (36) ·
//   C one of contemporary urban environments / population and the environment / resource security (48; urban is modelled).
// The real papers use figures (maps, graphs, tables); here the data are given in words.
// The NEA (fieldwork investigation) is not simulated, but fieldwork and quantitative skills are practised.
// Section structure here: 36 = 4 + 6 + 6 + 20 and 48 = 4 + 6 + 9 + 9 + 20. Numeric answers were recomputed.
import {bankKit,lesson} from './_kit.mjs';
const {items,S,N,O}=bankKit('gb-al-geog-');
const pr=(o={})=>({part:null,points:1,time:75,difficulty:1,...o});
const nu=(o={})=>({part:null,points:2,time:180,difficulty:2,...o});
const o4=p=>({part:p,time:360,difficulty:2}),o6=p=>({part:p,time:540,difficulty:2}),o9=p=>({part:p,time:810,difficulty:3}),o20=p=>({part:p,time:2100,difficulty:3});
const AO20=(a,b,c,d)=>[[a,4],[b,4],[c,6],[d,6]];

// ════ Water and carbon cycles ════
const w="water";
S("w1",w,"Which term describes the movement of water from the ground surface into the soil?",["infiltration","percolation","throughflow","interception"],0,"Percolation is movement from soil into rock.",pr());
S("w2",w,"What is the largest store of carbon on Earth?",["sedimentary rocks","the atmosphere","the oceans","vegetation"],0,"Limestone and other carbonate rocks hold most carbon.",pr());
S("w3",w,"What is the lag time on a storm hydrograph?",["the time between peak rainfall and peak discharge","the length of the storm","the time for discharge to return to base flow","the time between two storms"],0,"Impermeable surfaces and steep slopes shorten lag time.",pr());
S("w4",w,"Which process transfers carbon from the atmosphere to plants?",["photosynthesis","respiration","decomposition","combustion"],0,"Respiration and combustion return carbon to the atmosphere.",pr());
S("w5",w,"What is the biological carbon pump?",["the transfer of carbon from surface waters to the deep ocean by marine organisms","the release of carbon by volcanoes","the movement of carbon in rivers","burning fossil fuels"],0,"Phytoplankton absorb CO₂; dead organisms sink.",pr({difficulty:2}));
O("w41",w,"Outline the factors that affect drainage basin discharge.",[["Precipitation intensity and duration",1],["Soil and rock permeability; antecedent conditions",1],["Relief and drainage density",1],["Land use, e.g. urbanisation and deforestation",1]],"Link each factor to faster or slower runoff.",o4("GA4"));
O("w42",w,"Outline how the carbon cycle and the water cycle are linked.",[["Higher temperatures increase evaporation and atmospheric water vapour",1],["Vegetation stores carbon and transpires water",1],["Oceans absorb CO₂, which dissolves in water",1],["Changes in one cycle cause feedback in the other",1]],"Feedback can be positive or negative.",o4("GA4"));
O("w61",w,"Explain how deforestation affects the water cycle in a tropical rainforest.",[["Less interception and transpiration",2],["Faster surface runoff, more soil erosion, flooding",2],["Reduced local precipitation and humidity over time",2]],"Amazon examples support the answer.",o6("GA6"));
O("w62",w,"Explain the role of the oceans in the carbon cycle.",[["Physical pump: CO₂ dissolves in cold surface waters and sinks",2],["Biological pump: phytoplankton photosynthesise; carbon sinks in dead organisms",2],["Carbonate pump: shells form sediments; ocean acidification as CO₂ rises",2]],"Oceans are a major carbon sink.",o6("GA6"));
O("w63",w,"Explain how urbanisation changes the storm hydrograph of a drainage basin.",[["Impermeable surfaces reduce infiltration",2],["Drains carry water quickly to rivers",2],["Shorter lag time and higher peak discharge",2]],"Compare with a rural hydrograph.",o6("GA6"));
O("w201",w,"'Human activity is now the most important factor affecting the carbon cycle.' To what extent do you agree?",AO20("Knowledge of natural carbon stores and fluxes",'Knowledge of human impacts: fossil fuels, land-use change',"Analysis of the scale of human fluxes compared with natural ones",'Evaluation and a supported conclusion'),"AO1 knowledge; AO2 application, analysis and evaluation.",o20("GA20"));
O("w202",w,"Evaluate the effectiveness of strategies to manage the water and carbon cycles to mitigate climate change.",AO20("Knowledge of strategies: afforestation, wetland restoration, carbon capture","Knowledge of international agreements","Analysis of costs, scale and timescales",'Evaluation with a supported conclusion'),"Use specific case studies.",o20("GA20"));

// ════ Coastal systems and landscapes ════
const c="coasts";
S("c1",c,"Which coastal erosion process involves waves forcing air into cracks in the cliff?",["hydraulic action","abrasion","attrition","solution"],0,"Compressed air weakens the rock.",pr());
S("c2",c,"Which landform is formed by longshore drift where the coastline changes direction?",["spit","stack","wave-cut platform","arch"],0,"Spurn Head is an example.",pr());
S("c3",c,"What is a sediment cell?",["a stretch of coast within which sediment movement is largely self-contained","a type of beach","a section of cliff","a groyne compartment"],0,"England and Wales have 11 major sediment cells.",pr());
S("c4",c,"Which waves build up beaches?",["constructive waves with a strong swash","destructive waves with a strong backwash","tsunami waves","plunging waves"],0,"Constructive waves are low and have long wavelengths.",pr());
S("c5",c,"What does 'managed realignment' involve?",["allowing the sea to flood low-value land to create a new natural defence","building a sea wall","adding sand to a beach","building groynes"],0,"Salt marshes form and absorb wave energy.",pr());
O("c41",c,"Outline the formation of a wave-cut platform.",[["Wave erosion concentrated at the cliff base forms a notch",1],["The cliff above collapses",1],["Repeated, the cliff retreats",1],["Leaving a gently sloping platform exposed at low tide",1]],"Abrasion smooths the platform.",o4("GB4"));
O("c42",c,"Outline the sources of energy at the coast.",[["Waves generated by wind over a fetch",1],["Tides caused by the Moon and Sun",1],["Currents",1],["High- and low-energy coasts depend on these",1]],"Wave energy depends on wind speed, duration and fetch.",o4("GB4"));
O("c61",c,"Explain how sea-level change has created coastal landforms.",[["Eustatic change: global sea level change, e.g. after glaciation",2],["Isostatic change: land rising or sinking",2],["Rias, fjords (submergent) and raised beaches (emergent)",2]],"Use named examples.",o6("GB6"));
O("c62",c,"Explain the formation of a stack.",[["Erosion of a crack in a headland forms a cave",2],["The cave is eroded through to form an arch",2],["The arch roof collapses, leaving a stack",2]],"Old Harry Rocks is a UK example.",o6("GB6"));
O("c63",c,"Explain how geology influences coastal landforms.",[["Lithology: rock hardness and resistance",2],["Structure: concordant and discordant coastlines, dip of strata",2],["Results: headlands and bays, cliff profiles",2]],"Dorset shows both coastline types.",o6("GB6"));
O("c201",c,"Evaluate the success of coastal management at a named location.",AO20('Knowledge of the location and its problems','Knowledge of hard and soft strategies used',"Analysis of costs, benefits and impacts on other areas",'Evaluation with a supported conclusion'),"Holderness is a common case study.",o20("GB20"));
O("c202",c,"'Coastal landscapes are shaped more by sub-aerial processes than by marine processes.' To what extent do you agree?",AO20('Knowledge of marine processes','Knowledge of sub-aerial processes: weathering, mass movement',"Analysis of their interaction",'Evaluation with a supported conclusion'),"Use examples of contrasting coasts.",o20("GB20"));

// ════ Hazards ════
const h="hazards";
S("h1",h,"Which type of plate boundary produces the most explosive volcanoes?",["destructive (convergent)","constructive (divergent)","conservative","hotspot"],0,"Viscous, gas-rich andesitic magma forms.",pr());
S("h2",h,"Which hazard is caused by the sudden displacement of a large volume of water?",["tsunami","lahar","pyroclastic flow","storm surge"],0,"Usually caused by sub-sea earthquakes.",pr());
S("h3",h,"What does the Park model show?",["how quality of life changes before and after a disaster","the frequency of earthquakes","the structure of a volcano","the path of a hurricane"],0,"It shows relief, rehabilitation and reconstruction.",pr());
S("h4",h,"Which condition is needed for a tropical storm to form?",["sea surface temperatures of at least 26 °C","cold ocean currents","high wind shear","a location on the equator"],0,"The Coriolis effect is needed to create spin, so not on the equator.",pr());
S("h5",h,"What is the hazard risk equation?",["risk = hazard × vulnerability ÷ capacity to cope","risk = magnitude × frequency","risk = population × area","risk = deaths ÷ population"],0,"Capacity to cope reduces risk.",pr({difficulty:2}));
O("h41",h,"Outline the causes of plate movement.",[["Mantle convection currents",1],["Slab pull at subduction zones",1],["Ridge push at mid-ocean ridges",1],["Heat from radioactive decay in the core",1]],"Slab pull is now seen as most important.",o4("GC4"));
O("h42",h,"Outline the primary and secondary effects of earthquakes.",[["Primary: ground shaking, building collapse",1],["Primary: surface faulting",1],["Secondary: tsunami, landslides, liquefaction",1],["Secondary: fires, disease, economic losses",1]],"Support each point with a named example.",o4("GC4"));
O("h61",h,"Explain why the impacts of tectonic hazards vary between countries at different levels of development.",[["Building quality and preparedness",2],["Emergency services and healthcare",2],["Governance, wealth and insurance",2]],"Compare named events.",o6("GC6"));
O("h62",h,"Explain how wildfires are caused and managed.",[["Natural and human causes: lightning, arson, power lines",2],["Conditions: dry fuel, heat, wind",2],["Management: controlled burning, firebreaks, warnings",2]],"Australia and California are examples.",o6("GC6"));
O("h91",h,"Assess the effectiveness of prediction and warning in reducing the impact of volcanic hazards.",[["Monitoring: seismometers, tiltmeters, gas emissions",3],["Evidence from case studies of successful evacuations",3],["Limitations: timing uncertain, cost and false alarms; assessment",3]],"Mount Pinatubo 1991 is a successful example.",o9("GC9"));
O("h92",h,"Assess the extent to which the impacts of a named tropical storm were influenced by human factors.",[["Description of the storm and its physical strength",3],["Human factors: preparation, warnings, building quality, response",3],["Weighing physical and human factors; assessment",3]],"Typhoon Haiyan or Hurricane Katrina.",o9("GC9"));
O("h93",h,"Assess the importance of seismicity in the formation of hazards at destructive plate boundaries.",[["Earthquakes produced by subduction",3],["Secondary hazards: tsunami, landslides",3],["Compared with volcanic hazards; assessment",3]],"Japan 2011 is an example.",o9("GC9"));
O("h201",h,"'The impacts of tectonic hazards depend more on human than physical factors.' Discuss.",AO20('Knowledge of physical factors: magnitude, depth, type','Knowledge of human factors: development, population density',"Analysis using contrasting case studies",'Evaluation with a supported conclusion'),"Haiti 2010 and Chile 2010 are a good comparison.",o20("GC20"));
O("h202",h,"To what extent can multi-hazardous environments be managed successfully?",AO20("Knowledge of a multi-hazardous environment, e.g. the Philippines","Knowledge of management: mitigation, adaptation, prediction","Analysis of successes and failures",'Evaluation with a supported conclusion'),"Refer to the hazard management cycle.",o20("GC20"));

// ════ Global systems and global governance ════
const g="global";
S("g1",g,"What is a transnational corporation (TNC)?",["a company that operates in more than one country","a government trade agreement","a charity working abroad","a national bank"],0,"TNCs are key players in globalisation.",pr());
S("g2",g,"Which organisation regulates international trade rules?",["the World Trade Organization","the World Health Organization","NATO","UNESCO"],0,"The WTO settles trade disputes.",pr());
S("g3",g,"What is meant by 'the global commons'?",["areas and resources beyond national control, such as Antarctica and the high seas","shared parks in cities","land owned by the UN","public transport"],0,"They need international governance.",pr());
S("g4",g,"Which treaty governs Antarctica?",["the Antarctic Treaty (1959)","the Paris Agreement","the Kyoto Protocol","the Treaty of Rome"],0,"It bans military activity and mining claims.",pr());
S("g5",g,"Which term describes the movement of production to lower-cost countries?",["offshoring","outsourcing to a domestic firm","reshoring","nationalisation"],0,"Reshoring returns production home.",pr());
O("g41",g,"Outline the factors that have driven globalisation.",[["Improved transport, e.g. containerisation",1],["Information and communication technologies",1],["Trade liberalisation and free trade agreements",1],["Growth of TNCs and financial markets",1]],"Support each point with a named example.",o4("HA4"));
O("g42",g,"Outline the threats to Antarctica.",[["Climate change and ice melt",1],["Fishing and whaling",1],["Tourism",1],["Potential mineral exploitation",1]],"Governed by the Antarctic Treaty System.",o4("HA4"));
O("g61",g,"Explain how TNCs contribute to global inequality.",[["TNCs locate where labour is cheap",2],["Profits flow to headquarters countries",2],["But they create jobs and transfer technology",2]],"Illustrate the answer with a named TNC.",o6("HA6"));
O("g62",g,"Explain the role of the United Nations in global governance.",[["Security Council: peace and security",2],["Agencies such as the WHO and UNHCR",2],["Limitations: vetoes, funding",2]],"Support each point with a named example.",o6("HA6"));
O("g63",g,"Explain why some countries are more integrated into the global economy than others.",[["Infrastructure and connectivity",2],["Political stability and openness to trade",2],["Resources and education",2]],"Contrast switched-on and switched-off countries.",o6("HA6"));
O("g201",g,"'Globalisation has benefited all countries.' To what extent do you agree?",AO20("Knowledge of globalisation's benefits",'Knowledge of disadvantages and unequal outcomes',"Analysis using examples of countries",'Evaluation with a supported conclusion'),"Discuss winners and losers.",o20("HA20"));
O("g202",g,"Evaluate the effectiveness of global governance in protecting Antarctica.",AO20("Knowledge of the Antarctic Treaty System","Knowledge of threats","Analysis of successes and limitations",'Evaluation with a supported conclusion'),"The role of NGOs and scientists also matters.",o20("HA20"));

// ════ Changing places ════
const p="places";
S("p1",p,"What is meant by an 'insider' perspective on place?",["the view of someone who lives in and feels attached to the place","the view of a tourist","an official statistic","a map of the place"],0,"Outsiders have a different perspective.",pr());
S("p2",p,"Which source is qualitative?",["an interview","census data","a population density map","house price statistics"],0,"Qualitative data describe meanings and experiences.",pr());
S("p3",p,"What is 'rebranding'?",["changing the image of a place to attract people and investment","building a new place","adding a new logo to a company","moving the population"],0,"Often used in post-industrial places.",pr());
S("p4",p,"What is meant by 'endogenous factors'?",["internal factors that shape a place, such as location and topography","external flows of people","government policies only","global events"],0,"Exogenous factors are external relationships.",pr());
S("p5",p,"What is a 'placeless' place?",["a place that lacks a distinctive identity, such as a motorway service station","a remote island","a place without a name","a rural village"],0,"The term was used by Edward Relph.",pr({difficulty:2}));
O("p41",p,"Outline how places are shaped by flows of people, resources and money.",[["Migration changes population and culture",1],["Investment changes the economy",1],["Resources and trade connect places",1],["Ideas and information shape identity",1]],"Illustrate with a local place you know.",o4("HB4"));
O("p42",p,"Outline how quantitative and qualitative sources can be used to represent a place.",[["Quantitative: census, deprivation indices",1],["Qualitative: photographs, interviews, art",1],["They show different aspects of place",1],["Each has limitations",1]],"Combine sources for a fuller picture.",o4("HB4"));
O("p61",p,"Explain how a place's character can change over time.",[["Economic change, e.g. deindustrialisation",2],["Demographic change, e.g. migration",2],["Physical and cultural change: regeneration",2]],"Use your local place study.",o6("HB6"));
O("p62",p,"Explain why people may have different perceptions of the same place.",[["Age, gender, ethnicity",2],["Insider and outsider perspectives",2],["Media representations",2]],"Support each point with a named example.",o6("HB6"));
O("p63",p,"Explain how the media influence the representation of places.",[["Films, novels and advertisements create images",2],["These may be positive or negative stereotypes",2],["They affect investment and tourism",2]],"Contrast media with lived experience.",o6("HB6"));
O("p201",p,"'Place identity is shaped more by external forces than internal ones.' Discuss with reference to places you have studied.",AO20('Knowledge of endogenous factors','Knowledge of exogenous factors',"Analysis using a local and a distant place",'Evaluation with a supported conclusion'),"Use specific detail from your place studies.",o20("HB20"));
O("p202",p,"Evaluate the success of rebranding in a place you have studied.",AO20("Knowledge of the place and its rebranding",'Knowledge of strategies: culture, sport, heritage',"Analysis of the impacts on different groups",'Evaluation with a supported conclusion'),"Consider winners and losers.",o20("HB20"));

// ════ Contemporary urban environments ════
const u="urban";
S("u1",u,"What is counter-urbanisation?",["the movement of people from urban to rural areas","the growth of cities","the movement of people to city centres","the growth of suburbs"],0,"Reurbanisation is the return to city centres.",pr());
S("u2",u,"What is an urban heat island?",["a city area that is warmer than the surrounding countryside","an island city","a park in a city","an industrial zone"],0,"Caused by dark surfaces, buildings and heat from human activity.",pr());
S("u3",u,"What is a megacity?",["a city with more than 10 million people","a city with more than 1 million people","a capital city","a city with skyscrapers"],0,"Lagos and Mumbai are examples.",pr());
S("u4",u,"What is gentrification?",["the renovation of deprived areas by wealthier people moving in","building new towns","clearing slums","building out-of-town shopping centres"],0,"It can displace existing residents.",pr());
S("u5",u,"What is a sustainable urban drainage system (SUDS) designed to do?",["reduce surface runoff and flood risk","increase runoff","provide drinking water","treat sewage"],0,"It uses permeable surfaces and ponds.",pr());
O("u41",u,"Outline the characteristics of the urban heat island effect.",[["Higher temperatures, especially at night",1],["Caused by absorption by concrete and tarmac",1],["Waste heat from buildings and transport",1],["Less evaporation from green spaces",1]],"Illustrate the answer with a named city.",o4("HC4"));
O("u42",u,"Outline the causes of urban air pollution.",[["Vehicle emissions",1],["Industry and power generation",1],["Weather conditions such as temperature inversions",1],["Particulates and photochemical smog",1]],"Support each point with a named example.",o4("HC4"));
O("u61",u,"Explain how urban drainage differs from rural drainage.",[["Impermeable surfaces",2],["Drains and sewers",2],["Shorter lag time, higher peaks",2]],"SUDS reduce the problem.",o6("HC6"));
O("u91",u,"Assess the effectiveness of strategies to manage waste in a named city.",[["Waste sources and types",3],["Strategies: recycling, incineration, landfill",3],["Assessment of effectiveness with evidence",3]],"Compare cities at different levels of development.",o9("HC9"));
O("u92",u,"Assess the social and economic consequences of urban segregation.",[["Causes of segregation: income, ethnicity",3],["Consequences: inequality, services",3],["Assessment using a named city",3]],"Use detailed evidence from a named city.",o9("HC9"));
O("u93",u,"Assess the extent to which urban regeneration has improved quality of life in a named area.",[["Description of regeneration",3],["Evidence of improvements",3],["Limitations, gentrification; assessment",3]],"London Docklands is a common example.",o9("HC9"));
O("u201",u,"'Urban areas can never be truly sustainable.' Discuss.",AO20("Knowledge of the dimensions of sustainability","Knowledge of urban sustainability strategies","Analysis using named cities",'Evaluation with a supported conclusion'),"Freiburg or Curitiba are examples.",o20("HC20"));
O("u202",u,"To what extent has urban change created inequality in a city you have studied?",AO20("Knowledge of the city and its changes",'Knowledge of inequality: housing, income, health',"Analysis of causes and effects",'Evaluation with a supported conclusion'),"Use specific evidence.",o20("HC20"));

// ════ Fieldwork and quantitative skills (practice) ════
const sk="skills";
N("s1",sk,"Pebble lengths (cm) at a beach site: 12, 15, 11, 18, 20, 9, 13. Calculate the mean.",14,"Sum 98 ÷ 7 = 14.",nu({difficulty:1}));
N("s2",sk,"Using the same pebble lengths (12, 15, 11, 18, 20, 9, 13), find the median.",13,"Ordered: 9, 11, 12, 13, 15, 18, 20.",nu({difficulty:1}));
N("s3",sk,"Five sites are ranked for two variables. The differences in ranks are −1, 1, −1, 1 and 0. Calculate Spearman's rank correlation coefficient.",0.8,"Σd² = 4; rs = 1 − (6 × 4) ÷ (5 × 24) = 0.8.",nu({difficulty:3,tolerance:0.01}));
N("s4",sk,"Mean annual rainfall rose from 3.5 m to 4.2 m. Calculate the percentage increase.",20,"(4.2 − 3.5) ÷ 3.5 × 100 = 20%.",nu());
N("s5",sk,"A city has 250,000 people living in 50 km². Calculate the population density (people per km²).",5000,"250,000 ÷ 50 = 5000.",nu({difficulty:1}));
N("s6",sk,"Calculate the standard deviation (population formula) of: 2, 4, 4, 4, 5, 5, 7, 9.",2,"Mean 5; variance (9+1+1+1+0+0+4+16) ÷ 8 = 4; √4 = 2.",nu({difficulty:3,tolerance:0.01}));
N("s7",sk,"A river channel has a cross-sectional area of 3.5 m² and a mean velocity of 0.4 m/s. Calculate the discharge in m³/s.",1.4,"Discharge = area × velocity.",nu({tolerance:0.01}));
N("s8",sk,"A country's population doubles in 35 years. Using the rule of 70, what is its annual growth rate in per cent?",2,"Growth rate ≈ 70 ÷ 35 = 2% per year.",nu());
S("s9",sk,"Which sampling method selects sites at regular intervals along a transect?",["systematic sampling","random sampling","stratified sampling","opportunistic sampling"],0,"Stratified sampling divides the area into sub-groups.",pr());
S("s10",sk,"Which statistical test measures the strength of a correlation between two ranked variables?",["Spearman's rank","chi-squared","Mann–Whitney U","mean"],0,"A significance table checks whether it could be due to chance.",pr({difficulty:2}));

const chapters=[
 {id:'water',title:'Paper 1 · Water and carbon cycles',lesson:lesson('The water and carbon cycles as natural systems: stores, flows, drainage basins, hydrographs and links to climate change.',['Systems: inputs, outputs, stores, flows, feedback.','Drainage basins and storm hydrographs; lag time.','Carbon stores and fluxes; human impacts and mitigation.'],[],'Learn named case studies: a tropical rainforest and a river catchment.')},
 {id:'coasts',title:'Paper 1 · Coastal systems and landscapes',lesson:lesson('Coastal processes, landforms and management, including sea-level change and named case studies.',['Energy: waves, tides, currents; sediment cells.','Erosion, transport, deposition; erosional and depositional landforms.','Hard and soft engineering; Shoreline Management Plans.'],[],'Use a UK coast (e.g. Holderness) and a coast elsewhere.')},
 {id:'hazards',title:'Paper 1 · Hazards',lesson:lesson('Plate tectonics, volcanic and seismic hazards, storms and wildfires, and how risk is managed.',['Plate boundaries and their hazards.','Hazard perception, the Park model and the hazard management cycle.','Case studies at different levels of development.'],['risk = hazard × vulnerability ÷ capacity'],'Compare contrasting events.')},
 {id:'global',title:'Paper 2 · Global systems and governance',lesson:lesson('Globalisation, trade, TNCs, international organisations and the global commons such as Antarctica.',['Factors in globalisation; global systems and inequality.','Trade, TNCs and world markets.','Global governance; Antarctica and its treaty system.'],[],'Learn one TNC and one commodity in detail.')},
 {id:'places',title:'Paper 2 · Changing places',lesson:lesson('Place meaning, insider and outsider perspectives, endogenous and exogenous factors, rebranding and representation.',['Local and distant place studies.','Quantitative and qualitative sources.','Change over time: economic, demographic, cultural.'],[],'Use detail from your own place studies.')},
 {id:'urban',title:'Paper 2 · Contemporary urban environments',lesson:lesson('Urbanisation processes, urban forms, environments, social issues and sustainability.',['Urbanisation, suburbanisation, counter- and reurbanisation.','Urban climate, drainage, waste, air pollution.','Social and economic issues; sustainable cities.'],[],'Use contrasting cities.')},
 {id:'skills',title:'Fieldwork and quantitative skills',lesson:lesson('Sampling, data presentation and statistical techniques used in the NEA and in exam questions.',['Random, systematic and stratified sampling.','Mean, median, mode, range, standard deviation.','Spearman\'s rank and significance.'],['rs = 1 − 6Σd² ÷ (n³ − n)'],'Always state units and the hypothesis being tested.')},
 {id:'revision',title:'Practice papers',lesson:lesson('Paper 1 and Paper 2 are each 2 hours 30 minutes and 120 marks; the extended 20-mark answers carry most marks.',['About 1.25 minutes per mark.','Plan 20-mark answers with a clear argument.','Use case studies and data.'],[],'The grade shown is an orientative estimate — real boundaries change every year.')}
];
const parts=(pre,big)=>big?[
 {id:pre+'4',label:'4-mark question',take:1},{id:pre+'6',label:'6-mark question',take:1},{id:pre+'9',label:'9-mark questions',take:2},{id:pre+'20',label:'20-mark essay',take:1}]:[
 {id:pre+'4',label:'4-mark question',take:1},{id:pre+'6',label:'6-mark questions',take:2},{id:pre+'20',label:'20-mark essay',take:1}];
const label=(l,ps)=>ps.map(x=>({...x,label:l+' · '+x.label}));
const scale120=[[0,'U'],[30,'E'],[43,'D'],[56,'C'],[69,'B'],[82,'A'],[96,'A*']];
export default {
 schema:'mypocket-exam-bank/v1',country:'GB-ENG',exam:'alevel',subject:'geography',language:'en',
 title:'A-level Geography (AQA 7037 model)',status:'review-pending',
 source:'https://www.aqa.org.uk/subjects/geography/a-level/geography-7037',
 official:[{type:'page',label:'AQA 7037 specification',url:'https://www.aqa.org.uk/subjects/geography/a-level/geography-7037'},{type:'page',label:'AQA past papers and mark schemes',url:'https://www.aqa.org.uk/find-past-papers-and-mark-schemes'}],
 notice:'Original questions modelled on AQA A-level Geography 7037 (coastal, hazards and urban options). Figures are replaced by data in the question; the NEA is not simulated. Grades are orientative estimates.',
 simulation:{formulaSheet:false,office:0,papers:[
  {id:'paper1',label:'Paper 1 · Physical geography · 120 marks',minutes:150,marks:120,total:120,gradeScale:scale120,parts:[...label('A Water and carbon',parts('GA')),...label('B Coasts',parts('GB')),...label('C Hazards',parts('GC',true))]},
  {id:'paper2',label:'Paper 2 · Human geography · 120 marks',minutes:150,marks:120,total:120,gradeScale:scale120,parts:[...label('A Global systems',parts('HA')),...label('B Changing places',parts('HB')),...label('C Urban environments',parts('HC',true))]}
 ]},
 chapters,items
};
