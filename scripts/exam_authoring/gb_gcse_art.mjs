// England · GCSE Art and Design — modelled on AQA 8201 (Art, craft and design).
// The real qualification has NO written exam: Component 1 Portfolio (96 marks, 60%) and Component 2 Externally set
// assignment (96 marks, 40%: preparatory period + 10 hours of supervised time). Both are marked against AO1–AO4 (24 marks each).
// This bank therefore trains the knowledge and the written planning behind the work: visual elements, media and techniques,
// artists and movements (facts only, no reproduced images) and AO-based planning tasks. The practice paper is NOT an AQA format.
import {bankKit,lesson} from './_kit.mjs';
const {items,S,O,MA}=bankKit('gb-gcse-art-');
const k=(o={})=>({part:'AK',points:1,time:45,difficulty:1,...o});

// ════ Visual elements and colour ════
const e="elements";
S("e1",e,"Which pair of colours are complementary?",["red and green","red and orange","blue and purple","yellow and orange"],0,"Complementary colours sit opposite each other on the colour wheel.",k());
S("e2",e,"Which colours are the traditional primary colours in painting?",["red, yellow and blue","red, green and blue","orange, green and purple","black, white and grey"],0,"Red, green and blue are the primaries of light (RGB).",k());
S("e3",e,"What is a 'tint'?",["a colour mixed with white","a colour mixed with black","a colour mixed with grey","a colour mixed with its complementary"],0,"A shade adds black; a tone adds grey.",k());
S("e4",e,"Which term describes the lightness or darkness of a colour or area?",["tone","texture","line","form"],0,"Tonal drawing uses a range from light to dark.",k());
S("e5",e,"What is 'negative space'?",["the space around and between objects","a dark background","an empty sketchbook page","a cold colour"],0,"Drawing negative space helps proportion.",k({difficulty:2}));
S("e6",e,"In one-point perspective, parallel lines going into the distance meet at:",["a single vanishing point on the horizon line","the edge of the paper","two points on the horizon","the centre of the foreground"],0,"Two-point perspective uses two vanishing points.",k({difficulty:2}));
S("e7",e,"Which colours are usually described as 'warm'?",["reds, oranges and yellows","blues and greens","greys and blacks","purples and blues"],0,"Warm colours appear to advance; cool colours recede.",k());
S("e8",e,"What does 'composition' mean in art?",["the arrangement of elements within a work","the chemical make-up of paint","the title of a work","the size of the canvas"],0,"The rule of thirds is one compositional guide.",k());
S("e9",e,"Which technique creates tone using lines that cross each other?",["cross-hatching","stippling","blending","sgraffito"],0,"Stippling uses dots.",k());
S("e10",e,"Which word describes how a surface feels or looks as if it would feel?",["texture","pattern","shape","scale"],0,"Implied texture can be drawn; actual texture can be touched.",k());

// ════ Media, materials and techniques ════
const m="media";
S("m1",m,"Which printmaking technique involves cutting away the areas that should NOT print?",["relief printing such as linocut","etching","screen printing","monoprinting"],0,"Raised areas take the ink in relief printing.",k());
S("m2",m,"In etching, the image is:",["bitten into a metal plate with acid","cut from wood","painted on glass","stencilled through a mesh"],0,"Etching is an intaglio process.",k({difficulty:2}));
S("m3",m,"Which paint is water-based, dries quickly and can be used thickly or thinly?",["acrylic","oil","encaustic","fresco"],0,"Oil paint dries slowly.",k());
S("m4",m,"What is 'collage'?",["sticking paper and other materials onto a surface","painting on wet plaster","carving stone","printing with a potato"],0,"Picasso and Braque developed collage around 1912.",k());
S("m5",m,"What is 'slip' in ceramics?",["liquid clay used to join pieces or decorate","a glaze firing","a type of kiln","a carving tool"],0,"Score and slip to join clay.",k({difficulty:2}));
S("m6",m,"What does 'mixed media' mean?",["a work made with more than one material or technique","a work made by several artists","a digital image","a sculpture in bronze"],0,"Mixed media combines, e.g., paint, collage and print.",k());
S("m7",m,"Which technique involves scratching through a top layer to reveal a colour underneath?",["sgraffito","impasto","glazing","scumbling"],0,"Impasto is thick paint.",k({difficulty:2}));
S("m8",m,"Which tool is used in digital art to work on separate parts of an image independently?",["layers","a kiln","a brayer","a burin"],0,"A brayer rolls ink; a burin engraves.",k());
S("m9",m,"What is a 'maquette'?",["a small model for a larger sculpture","a large painting","a type of print","a sketchbook"],0,"Henry Moore made many maquettes.",k({difficulty:2}));

// ════ Artists and movements ════
const h="history";
S("h1",h,"Which movement is Claude Monet associated with?",["Impressionism","Cubism","Surrealism","Pop Art"],0,"The name comes from his painting Impression, Sunrise (1872).",k());
S("h2",h,"Which artists developed Cubism?",["Pablo Picasso and Georges Braque","Andy Warhol and Roy Lichtenstein","Salvador Dalí and René Magritte","Claude Monet and Edgar Degas"],0,"Cubism shows objects from several viewpoints at once.",k());
S("h3",h,"Which movement explored dreams and the unconscious?",["Surrealism","Impressionism","Pop Art","Minimalism"],0,"Salvador Dalí and René Magritte were Surrealists.",k());
S("h4",h,"Andy Warhol is best known as a leading figure of:",["Pop Art","Fauvism","Baroque art","Cubism"],0,"He used screen printing and images from mass culture.",k());
S("h5",h,"Katsushika Hokusai's 'The Great Wave off Kanagawa' is a:",["woodblock print","oil painting","fresco","marble sculpture"],0,"It belongs to the Japanese ukiyo-e tradition.",k({difficulty:2}));
S("h6",h,"Which artist made large paper cut-outs late in his career?",["Henri Matisse","Vincent van Gogh","Leonardo da Vinci","Rembrandt"],0,"Matisse called it 'drawing with scissors'.",k({difficulty:2}));
S("h7",h,"Bridget Riley is associated with:",["Op Art","Surrealism","Impressionism","Cubism"],0,"Op Art uses patterns to create optical effects.",k({difficulty:2}));
S("h8",h,"Which Renaissance artist painted the 'Mona Lisa'?",["Leonardo da Vinci","Michelangelo","Raphael","Titian"],0,"Painted in the early 1500s.",k());
S("h9",h,"Vincent van Gogh is usually grouped with which movement?",["Post-Impressionism","Pop Art","Cubism","Abstract Expressionism"],0,"His expressive brushwork influenced later Expressionism.",k());
MA("h10",h,"Match each artist to their main medium.",[["Henry Moore","sculpture"],["Hokusai","woodblock printing"],["Andy Warhol","screen printing"],["Claude Monet","oil painting"]],"Knowing an artist's techniques helps you explain their influence on your work.",{part:null,points:2,time:120,difficulty:2});
S("h11",h,"Frida Kahlo is best known for:",["self-portraits drawing on her life and Mexican culture","abstract colour field paintings","Pop Art screen prints","Impressionist landscapes"],0,"Analyse context: identity, pain and Mexican folk art.",k({difficulty:2}));

// ════ The creative process: AO1–AO4 ════
const p="process";
S("p1",p,"Which assessment objective is about developing ideas through investigations informed by contextual and other sources?",["AO1","AO2","AO3","AO4"],0,"AO1: develop ideas, showing critical understanding of sources.",k());
S("p2",p,"Which assessment objective is about refining work by exploring media, materials, techniques and processes?",["AO2","AO1","AO3","AO4"],0,"AO2: refine through experimenting.",k());
S("p3",p,"Which assessment objective is about recording ideas, observations and insights?",["AO3","AO4","AO1","AO2"],0,"AO3 includes drawing, photography and annotation.",k());
S("p4",p,"Which assessment objective is about presenting a personal and meaningful response that realises intentions?",["AO4","AO3","AO2","AO1"],0,"AO4 is usually shown in the final piece.",k());
S("p5",p,"How many hours of supervised time are there for the Externally set assignment?",["10 hours","2 hours","24 hours","5 hours"],0,"Students first have a preparatory period.",k());
S("p6",p,"What percentage of the GCSE is the Portfolio worth?",["60%","40%","50%","100%"],0,"The Externally set assignment is worth 40%.",k());
S("p7",p,"What is the purpose of annotation in a sketchbook?",["to explain ideas, decisions and reflections","to fill empty space","to copy text from websites","to replace drawing"],0,"Good annotation shows critical understanding (AO1) and recording (AO3).",k());
S("p8",p,"Why is it important to make work in response to artists rather than just copying them?",["it shows your own understanding and ideas develop from your sources","copying is not allowed in art","examiners never look at artist studies","it saves time"],0,"Artist studies should lead to your own personal response.",k({difficulty:2}));
const P=(id,ch,prompt,b,expl)=>O(id,ch,prompt,b,expl,{part:'AP',time:900,difficulty:3});
P("o1",p,"The Externally set assignment theme is 'Reflections'. Plan how you would develop ideas (AO1): name two artists or designers you would research and explain how each could influence your work.",[["Two relevant artists or designers named, with a clear link to the theme",3],["Analysis of their techniques, subject matter or meaning",4],["Explanation of how each will influence your own ideas",3]],"For example, Monet's water reflections or reflective surfaces in photography; explain what you would take from each.");
P("o2",p,"Explain how you would experiment with media and techniques (AO2) for a project on 'Natural forms'.",[["At least three appropriate media or techniques, e.g. ink, clay, printmaking",3],["Explanation of what each experiment would test",4],["How you would select and refine the most successful results",3]],"Show progression: experiment → review → refine.");
P("o3",p,"Describe how you would record ideas and observations (AO3) at the start of a project on 'Urban environments'.",[["First-hand recording: drawing from observation, own photography",4],["Variety of methods and viewpoints",3],["Written annotation explaining insights",3]],"First-hand sources are valued over images found online.");
P("o4",p,"Plan a final piece (AO4) for a project on 'Identity'. Describe the idea, the media, the scale, and how it links to your research.",[["Clear, personal intention",3],["Appropriate media and scale justified",3],["Links to artists and development work",2],["How the piece realises your intentions",2]],"A strong final piece grows clearly from the preparatory work.");
P("o5",e,"Analyse how an artist of your choice uses colour and composition to create mood in one named work.",[["Named artist and work",2],["Analysis of colour: palette, contrast, temperature",3],["Analysis of composition: placement, viewpoint, balance",3],["Link to mood or meaning",2]],"Use subject-specific vocabulary.");
P("o6",h,"Compare the approaches of an Impressionist and a Cubist artist to representing the world.",[["Impressionism: light, colour, brief moments, visible brushstrokes",3],["Cubism: multiple viewpoints, geometric forms, fragmented space",3],["Named artists and works as examples",2],["Comparison with a reasoned conclusion",2]],"E.g. Monet and Picasso or Braque.");
P("o7",m,"Explain the stages of making a reduction linocut print in two colours.",[["Design transferred to lino; areas to stay white are cut first",3],["The first (lighter) colour is printed on all sheets",2],["More is cut away and the darker colour is printed in register",3],["Safety: cut away from the body, use a bench hook",2]],"Picasso used reduction linocuts.");
P("o8",p,"Evaluate your own final piece from a recent project: what worked, what you would change, and why.",[["Description of the intention",2],["Strengths explained with reference to visual elements",3],["Weaknesses identified honestly",2],["Specific improvements with reasons",3]],"Reflection shows critical understanding.");

const chapters=[
 {id:'elements',title:'Visual elements and colour',lesson:lesson('The formal elements: line, tone, colour, shape, form, texture, pattern, space and composition.',['Colour wheel: primary, secondary, complementary, warm and cool colours.','Tone: tints, shades, hatching, cross-hatching, stippling.','Composition, perspective and negative space.'],[],'Use these words in annotation to analyse artworks.')},
 {id:'media',title:'Media, materials and techniques',lesson:lesson('Drawing, painting, printmaking, ceramics, sculpture, collage, photography and digital media.',['Relief (linocut), intaglio (etching) and screen printing.','Acrylic, watercolour, oil; impasto, glazing, sgraffito.','Clay: slip, score, coil, slab; maquettes.'],[],'Experiment and record what each technique does.')},
 {id:'history',title:'Artists and movements',lesson:lesson('Key movements and artists you can research: Renaissance to contemporary, Western and non-Western traditions.',['Impressionism (Monet), Post-Impressionism (Van Gogh), Cubism (Picasso, Braque).','Surrealism (Dalí, Magritte), Pop Art (Warhol), Op Art (Riley).','Japanese ukiyo-e (Hokusai), Frida Kahlo, Matisse, Henry Moore.'],[],'Analyse: content, form, process, mood.')},
 {id:'process',title:'The creative process (AO1–AO4)',lesson:lesson('Both components are marked against four assessment objectives worth 24 marks each: develop, refine, record, present.',['AO1 develop ideas from sources; AO2 refine by experimenting.','AO3 record observations and insights; AO4 present a personal response.','Portfolio 60%; Externally set assignment 40% (10 hours supervised).'],[],'Plan your preparatory period around all four AOs.')},
 {id:'revision',title:'Practice check',lesson:lesson('GCSE Art has no written exam. This practice check (knowledge questions and written planning tasks) is a training tool, not an AQA paper.',['Use the knowledge quiz to secure vocabulary.','Use the planning tasks before the Externally set assignment.','The grade shown is only an indication of knowledge, not of your practical work.'],[],'Your real grade depends on your portfolio and the Externally set assignment.')}
];
export default {
 schema:'mypocket-exam-bank/v1',country:'GB-ENG',exam:'gcse',subject:'art',language:'en',
 title:'GCSE Art and Design (AQA 8201 · knowledge and planning)',status:'review-pending',
 source:'https://www.aqa.org.uk/subjects/art-and-design/gcse/art-and-design-8201-8206',
 official:[{type:'page',label:'AQA GCSE Art and Design 8201–8206',url:'https://www.aqa.org.uk/subjects/art-and-design/gcse/art-and-design-8201-8206'}],
 notice:'GCSE Art and Design has no written exam: it is assessed through a Portfolio (60%) and an Externally set assignment (40%). These original questions train the knowledge and planning behind the practical work. The practice check is not an AQA format, and its grade is only an indication.',
 simulation:{formulaSheet:false,office:0,papers:[
  {id:'check',label:'Practice check · knowledge and planning · 50 marks (not an AQA paper)',minutes:60,marks:50,total:50,gradeScale:[[0,'U'],[10,3],[15,4],[20,5],[25,6],[30,7],[35,8],[40,9]],parts:[
   {id:'AK',label:'Knowledge · 20 marks',take:20,points:1,types:['single']},
   {id:'AP',label:'Planning and analysis · 3 × 10 marks',take:3,types:['open']}]}
 ]},
 chapters,items
};
