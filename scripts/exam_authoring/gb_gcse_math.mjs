// England · GCSE Mathematics — modelled on AQA 8300 (the specification most schools use; Pearson Edexcel 1MA1
// and OCR J560 share the DfE subject content and the 3 × 80-mark structure).
// Original practice bank. Each paper: 1 hour 30 minutes, 80 marks; Paper 1 non-calculator, Papers 2 and 3
// calculator; Foundation tier (grades 1–5) or Higher tier (grades 4–9). The mocks here model Paper 1
// (non-calculator) for both tiers. Content checked against the DfE GCSE mathematics subject content (2013).
import {bankKit,lesson} from './_kit.mjs';
const {items,S,M,N,O,MA,OR}=bankKit('gb-gcse-m-');
const P=(part,o={})=>({part,difficulty:2,...o});

// ── Foundation · 1 mark (F1) ──
S('f01','number','Which fraction is equal to 0.7?',['7/10','7/100','1/7','70/10'],0,'0.7 = seven tenths = 7/10.',P('F1',{points:1,difficulty:1}));
N('f02','number','Write 3/5 as a percentage.','60%','3/5 = 6/10 = 60/100 = 60%.',P('F1',{points:1,difficulty:1,accept:['60']}));
N('f03','number','Round 6.473 to 1 decimal place.',6.5,'Look at the second decimal place (7): round the 4 up to 5.',P('F1',{points:1,difficulty:1}));
N('f04','algebra','Simplify 4a + 3b − a + 2b','3a + 5b','Collect like terms: 4a − a = 3a; 3b + 2b = 5b.',P('F1',{points:1,difficulty:1,accept:['3a+5b','5b+3a']}));
S('f05','number','Which of these numbers is a factor of 36?',['9','8','5','7'],0,'36 ÷ 9 = 4 exactly; 8, 5 and 7 do not divide 36.',P('F1',{points:1,difficulty:1}));
N('f06','number','Work out 2³ + 3²',17,'2³ = 8 and 3² = 9; 8 + 9 = 17.',P('F1',{points:1,difficulty:1}));
S('f07','number','Write 4 500 000 in standard form.',['4.5 × 10⁶','45 × 10⁵','4.5 × 10⁵','0.45 × 10⁷'],0,'Standard form is A × 10ⁿ with 1 ≤ A < 10: 4.5 × 1 000 000.',P('F1',{points:1}));
N('f08','geometry','What is the order of rotational symmetry of a square?',4,'A square looks the same 4 times in a full turn.',P('F1',{points:1,difficulty:1}));
N('f09','statistics','A fair six-sided dice is rolled. What is the probability of rolling a 4?','1/6','One favourable outcome out of six equally likely outcomes.',P('F1',{points:1,difficulty:1}));
N('f10','statistics','Find the mode of 3, 7, 7, 2, 9, 7, 4',7,'7 appears most often (three times).',P('F1',{points:1,difficulty:1}));
N('f11','ratio','Convert 3.2 km to metres.',3200,'1 km = 1 000 m, so 3.2 km = 3 200 m.',P('F1',{points:1,difficulty:1,accept:['3,200']}));
N('f12','algebra','Solve x/4 = 3',12,'Multiply both sides by 4: x = 12.',P('F1',{points:1,difficulty:1}));
N('f13','geometry','What is the size of each angle in an equilateral triangle, in degrees?',60,'The three equal angles share 180°: 180 ÷ 3 = 60.',P('F1',{points:1,difficulty:1}));
N('f14','algebra','Expand 3(x + 5)','3x + 15','Multiply each term in the bracket by 3.',P('F1',{points:1,difficulty:1,accept:['3x+15','15+3x']}));
// ── Foundation · 2 marks (F2) ──
N('f20','ratio','Work out 35% of £240.',84,'10% = £24, 30% = £72, 5% = £12; 35% = £84.',P('F2',{points:2}));
N('f21','algebra','Solve 5x − 7 = 18',5,'Add 7: 5x = 25; divide by 5: x = 5.',P('F2',{points:2,difficulty:1}));
N('f22','ratio','£72 is shared between Ali and Bea in the ratio 5 : 3. How much does Ali get, in pounds?',45,'8 parts = £72, so 1 part = £9; Ali gets 5 × £9 = £45.',P('F2',{points:2}));
N('f23','geometry','A triangle has base 12 cm and perpendicular height 7 cm. Work out its area, in cm².',42,'Area = ½ × 12 × 7 = 42 cm².',P('F2',{points:2,difficulty:1}));
N('f24','statistics','Find the median of 4, 9, 2, 7, 5, 11',6,'In order: 2, 4, 5, 7, 9, 11. The middle two are 5 and 7, so the median is 6.',P('F2',{points:2}));
N('f25','number','Work out 3/4 + 2/5. Give your answer as a mixed number.','1 3/20','Common denominator 20: 15/20 + 8/20 = 23/20 = 1 3/20.',P('F2',{points:2,accept:['23/20']}));
N('f26','number','Work out 2.4 × 0.3',0.72,'24 × 3 = 72; two decimal places: 0.72.',P('F2',{points:2}));
N('f27','algebra','Write an expression for the nth term of the sequence 5, 9, 13, 17, …','4n + 1','The difference is 4, so 4n; 4 × 1 = 4 and the first term is 5, so add 1.',P('F2',{points:2,accept:['4n+1','1+4n']}));
N('f28','ratio','A car travels 150 km in 2.5 hours. Work out its average speed in km/h.',60,'Speed = distance ÷ time = 150 ÷ 2.5 = 60 km/h.',P('F2',{points:2}));
N('f29','geometry','Work out the sum of the interior angles of a pentagon, in degrees.',540,'(n − 2) × 180 = 3 × 180 = 540°.',P('F2',{points:2}));
N('f30','algebra','Factorise fully 6x + 9','3(2x + 3)','The highest common factor of 6x and 9 is 3.',P('F2',{points:2,accept:['3(2x+3)','3(3+2x)']}));
N('f31','ratio','Increase £80 by 15%. Give your answer in pounds.',92,'15% of £80 = £12; £80 + £12 = £92.',P('F2',{points:2}));
N('f32','number','By rounding each number to 1 significant figure, estimate (49.8 × 3.1) ÷ 0.52',300,'50 × 3 ÷ 0.5 = 150 ÷ 0.5 = 300.',P('F2',{points:2}));
N('f33','number','Write 84 as a product of its prime factors (use index form).','2² × 3 × 7','84 = 2 × 42 = 2 × 2 × 21 = 2 × 2 × 3 × 7 = 2² × 3 × 7.',P('F2',{points:2,accept:['2^2×3×7','2^2x3x7','2×2×3×7','2x2x3x7','2²x3x7','2^2*3*7']}));
N('f34','statistics','The probability that a spinner lands on red is 0.35. What is the probability that it does not land on red?',0.65,'Probabilities of an event and its complement add up to 1: 1 − 0.35 = 0.65.',P('F2',{points:2,difficulty:1}));
// ── Foundation · 3 marks (F3) ──
O('f40','ratio','Cola is sold in packs of 6 cans for £3.30 or packs of 10 cans for £5.20. Which pack is better value? Show your working.',[['Cost per can for one pack, e.g. £3.30 ÷ 6 = 55p',1],['Cost per can for the other pack, e.g. £5.20 ÷ 10 = 52p',1],['Correct conclusion: the pack of 10 is better value, with comparable values',1]],'Any valid comparison (cost per can, cans per pound, or cost of 30 cans) earns full marks.',P('F3',{time:300}));
O('f41','geometry','A rectangle has an area of 48 cm² and a length of 8 cm. Work out its perimeter.',[['Width = 48 ÷ 8 = 6 cm',1],['Method for perimeter: 2 × (8 + 6)',1],['Perimeter = 28 cm',1]],'Width from area, then perimeter.',P('F3',{time:300}));
O('f42','statistics','A football team played 10 matches. They scored 0 goals in 3 matches, 1 goal in 5 matches and 2 goals in 2 matches. Work out the mean number of goals per match.',[['Total goals: 0 × 3 + 1 × 5 + 2 × 2 = 9',1],['Divide by the number of matches: 9 ÷ 10',1],['Mean = 0.9 goals',1]],'Mean from a frequency table = Σ(value × frequency) ÷ Σfrequency.',P('F3',{time:300}));
O('f43','geometry','A right-angled triangle has shorter sides of 6 cm and 8 cm. Work out the length of the hypotenuse.',[['Pythagoras: 6² + 8² = 36 + 64',1],['= 100',1],['Hypotenuse = √100 = 10 cm',1]],'Pythagoras: c² = a² + b² for the hypotenuse c.',P('F3',{time:300}));
O('f44','algebra','Solve 2(x + 3) = 5x − 9',[['Expand: 2x + 6 = 5x − 9',1],['Collect terms: 15 = 3x (or −3x = −15)',1],['x = 5',1]],'Check: 2(8) = 16 and 25 − 9 = 16.',P('F3',{time:300}));
O('f45','ratio','A jacket costs €87 in Paris and £72 in London. The exchange rate is £1 = €1.16. In which city is the jacket cheaper, and by how much? Show your working.',[['Convert one price, e.g. €87 ÷ 1.16 = £75 (or £72 × 1.16 = €83.52)',1],['Compare the prices in the same currency',1],['Correct conclusion: cheaper in London by £3 (or €3.48)',1]],'Convert to one currency before comparing.',P('F3',{time:360}));
O('f46','ratio','Ann and Ben share some money in the ratio 2 : 3. Ben gets £12 more than Ann. How much money do they share altogether?',[['One part = £12 (the difference of 1 part)',1],['Total parts = 5',1],['Total = £60',1]],'3 − 2 = 1 part = £12, so 5 parts = £60.',P('F3',{time:300}));
O('f47','geometry','A semicircle has radius 6 cm. Work out its area. Give your answer in terms of π.',[['Area of the full circle: π × 6² = 36π',1],['Halve it',1],['18π cm²',1]],'Area of a circle = πr².',P('F3',{time:300}));
O('f48','geometry','Triangle ABC is isosceles with AB = AC. Angle BAC = 40°. Work out the size of angle ABC, giving reasons.',[['180 − 40 = 140 (angles in a triangle add up to 180°)',1],['140 ÷ 2 (base angles of an isosceles triangle are equal)',1],['Angle ABC = 70°',1]],'Reasons must be given for full marks.',P('F3',{time:300}));
O('f49','ratio','The price of a ticket rises from £40 to £46. Work out the percentage increase.',[['Increase = £6',1],['6 ÷ 40 × 100',1],['15%',1]],'Percentage change = change ÷ original × 100.',P('F3',{time:300}));
O('f50','geometry','A fish tank is a cuboid 50 cm long, 40 cm wide and 30 cm high. How many litres of water does it hold when full? (1 litre = 1 000 cm³)',[['Volume = 50 × 40 × 30',1],['= 60 000 cm³',1],['= 60 litres',1]],'Volume of a cuboid = l × w × h.',P('F3',{time:300}));
O('f60','algebra','Solve 3x − 4 < 11 and list the integers that satisfy both 3x − 4 < 11 and x > −2.',[['3x < 15',1],['x < 5',1],['−1, 0, 1, 2, 3, 4',1]],'Treat the inequality like an equation, keeping the sign.',P('F3',{time:300}));
// ── Foundation · 4 marks (F4) ──
O('f55','geometry','A garden is a trapezium with parallel sides of 8 m and 12 m and a perpendicular height of 5 m. One box of grass seed covers 20 m² and costs £4.50. How much will it cost to seed the whole garden?',[['Area = ½ × (8 + 12) × 5',1],['= 50 m²',1],['Number of boxes: 50 ÷ 20 = 2.5, so 3 boxes',1],['Cost = 3 × £4.50 = £13.50',1]],'Part boxes cannot be bought, so round up.',P('F4',{time:420,difficulty:3}));
O('f56','statistics','A bag contains red, blue and green counters in the ratio 3 : 4 : 5. There are 20 blue counters. a) How many counters are there altogether? b) A counter is taken at random. What is the probability that it is green?',[['One part = 20 ÷ 4 = 5',1],['Total = 12 × 5 = 60 counters',1],['Green counters = 25',1],['P(green) = 25/60 = 5/12',1]],'Find one part from the blue counters.',P('F4',{time:420,difficulty:3}));
O('f57','ratio','A printer prints 15 pages per minute. How long will it take to print 30 copies of a 24-page booklet? Give your answer in minutes.',[['Total pages: 30 × 24 = 720',1],['720 ÷ 15',1],['= 48',1],['48 minutes (with units)',1]],'Rate × time = amount.',P('F4',{time:360}));
O('f58','ratio','£2 000 is invested at 3% compound interest per year. Work out the value of the investment after 2 years.',[['After 1 year: 2 000 × 1.03 (or + £60)',1],['= £2 060',1],['After 2 years: 2 060 × 1.03 (or + £61.80)',1],['= £2 121.80',1]],'Compound interest adds interest on the interest.',P('F4',{time:420,difficulty:3}));
O('f59','geometry','a) Work out the size of each interior angle of a regular octagon. b) Explain why three regular octagons cannot fit together around a point without a gap or overlap.',[['Exterior angle 360 ÷ 8 = 45°, or sum of interior angles 6 × 180 = 1 080°',1],['Interior angle = 135°',1],['3 × 135 = 405°',1],['405° is not 360° (it is more), so they overlap',1]],'Angles around a point add up to 360°.',P('F4',{time:420}));
O('f61','ratio','Sam walks 6 km at 4 km/h, then cycles 15 km at 20 km/h. How long does the whole journey take? Give your answer in hours and minutes.',[['Walking time: 6 ÷ 4 = 1.5 hours',1],['Cycling time: 15 ÷ 20 = 0.75 hours',1],['Total = 2.25 hours',1],['= 2 hours 15 minutes',1]],'Time = distance ÷ speed.',P('F4',{time:420}));
O('f62','ratio','A pancake recipe for 8 people uses 200 g flour, 2 eggs and 500 ml milk. Jo has 450 g flour, 5 eggs and 1 litre of milk. What is the greatest number of people she can make pancakes for?',[['Flour: 450 ÷ 25 = 18 people (25 g per person)',1],['Eggs: 5 × 4 = 20 people',1],['Milk: 1 000 ÷ 62.5 = 16 people',1],['Greatest number = 16 (milk runs out first)',1]],'The ingredient that runs out first limits the answer.',P('F4',{time:420,difficulty:3}));
O('f63','ratio','A map has a scale of 1 : 25 000. Two villages are 6 cm apart on the map. Lisa walks between them at 5 km/h. How many minutes does it take her?',[['6 × 25 000 = 150 000 cm',1],['= 1.5 km',1],['Time = 1.5 ÷ 5 = 0.3 hours',1],['= 18 minutes',1]],'Convert map distance to km, then use time = distance ÷ speed.',P('F4',{time:420,difficulty:3}));
O('f64','geometry','A ladder 5 m long leans against a vertical wall. The foot of the ladder is 1.4 m from the wall. For safety, the top must be at least 4.5 m up the wall. Is the ladder safe? Show your working.',[['5² − 1.4² = 25 − 1.96',1],['= 23.04',1],['Height = √23.04 = 4.8 m',1],['4.8 m ≥ 4.5 m, so it is safe',1]],'Use Pythagoras to find a shorter side: subtract the squares.',P('F4',{time:420,difficulty:3}));
O('f65','algebra','A rectangle has length (3x + 2) cm and width x cm. Its perimeter is 52 cm. Work out its area.',[['2(3x + 2) + 2x = 52, i.e. 8x + 4 = 52',1],['x = 6',1],['Length = 20 cm, width = 6 cm',1],['Area = 120 cm²',1]],'Form an equation from the perimeter first.',P('F4',{time:420,difficulty:3}));

// ── Higher · 1 mark (H1) ──
S('h01','number','Write 0.000 56 in standard form.',['5.6 × 10⁻⁴','5.6 × 10⁴','56 × 10⁻⁵','5.6 × 10⁻³'],0,'Move the decimal point 4 places to the right: 5.6 × 10⁻⁴.',P('H1',{points:1}));
N('h02','number','Work out the value of 27^(2/3)',9,'27^(1/3) = 3, and 3² = 9.',P('H1',{points:1}));
S('h03','algebra','Simplify (x³)⁴',['x¹²','x⁷','x⁸¹','4x³'],0,'Power of a power: multiply the indices.',P('H1',{points:1,difficulty:1}));
S('h04','number','Which of these numbers is irrational?',['√2','√9','0.3̇','22/7'],0,'√9 = 3; 0.3̇ = 1/3; 22/7 is a fraction. √2 cannot be written as a fraction.',P('H1',{points:1}));
N('h05','algebra','What is the gradient of the line y = 3 − 2x?',-2,'Write it as y = −2x + 3; the gradient is the coefficient of x.',P('H1',{points:1,accept:['−2']}));
S('h06','number','Write 1/8 as a power of 2.',['2⁻³','2³','2⁻⁸','2^(1/3)'],0,'8 = 2³, so 1/8 = 2⁻³.',P('H1',{points:1}));
N('h07','geometry','Write down the exact value of sin 30°.','1/2','sin 30° = 1/2 (from the half-equilateral triangle).',P('H1',{points:1,accept:['0.5']}));
N('h08','number','A length is 7.4 cm, correct to 1 decimal place. What is its upper bound, in cm?',7.45,'Half of 0.1 is 0.05, so the bounds are 7.35 ≤ L < 7.45.',P('H1',{points:1}));
// ── Higher · 2 marks (H2) ──
N('h10','algebra','Expand and simplify (x + 4)(x − 7)','x² − 3x − 28','x² − 7x + 4x − 28 = x² − 3x − 28.',P('H2',{points:2,accept:['x^2-3x-28','x²-3x-28','x2-3x-28']}));
O('h11','algebra','Solve x² − 5x + 6 = 0',[['Factorise: (x − 2)(x − 3) = 0',1],['x = 2 or x = 3',1]],'Two numbers that multiply to 6 and add to −5: −2 and −3.',P('H2',{time:240}));
S('h12','number','Work out (2.4 × 10⁵) × (3 × 10⁻²). Give your answer in standard form.',['7.2 × 10³','7.2 × 10⁷','72 × 10³','7.2 × 10⁻¹⁰'],0,'2.4 × 3 = 7.2 and 10⁵ × 10⁻² = 10³.',P('H2',{points:2}));
S('h13','algebra','Make x the subject of y = (x + 3)/5',['x = 5y − 3','x = 5y + 3','x = (y − 3)/5','x = y/5 − 3'],0,'Multiply by 5: 5y = x + 3; subtract 3.',P('H2',{points:2}));
S('h14','algebra','Find the equation of the line that passes through (0, −1) and is parallel to y = 4x + 2.',['y = 4x − 1','y = −4x − 1','y = 4x + 1','y = −¼x − 1'],0,'Parallel lines have the same gradient (4); the y-intercept is −1.',P('H2',{points:2}));
S('h15','number','Simplify √50 + √18',['8√2','√68','2√17','34'],0,'√50 = 5√2 and √18 = 3√2; 5√2 + 3√2 = 8√2.',P('H2',{points:2}));
S('h16','algebra','Find the nth term of the quadratic sequence 3, 9, 19, 33, …',['2n² + 1','n² + 2','3n²','2n² + n'],0,'Second difference is 4, so 2n²; 3 − 2 = 1, 9 − 8 = 1… so add 1.',P('H2',{points:2,difficulty:3}));
N('h17','statistics','Two fair coins are thrown. Work out the probability of getting at least one head.','3/4','Outcomes HH, HT, TH, TT: three include a head. Or 1 − P(TT) = 1 − 1/4.',P('H2',{points:2,accept:['0.75']}));
N('h18','ratio','In a sale, prices are reduced by 20%. A coat costs £64 in the sale. What was the original price, in pounds?',80,'£64 is 80% of the original: 64 ÷ 0.8 = £80.',P('H2',{points:2}));
N('h19','ratio','y is directly proportional to x². When x = 2, y = 12. Work out y when x = 5.',75,'y = kx²: 12 = 4k, k = 3; y = 3 × 25 = 75.',P('H2',{points:2}));
S('h20','geometry','A cone has base radius 3 cm and perpendicular height 4 cm. What is its volume?',['12π cm³','36π cm³','4π cm³','15π cm³'],0,'V = ⅓πr²h = ⅓ × π × 9 × 4 = 12π.',P('H2',{points:2}));
N('h21','number','Write the recurring decimal 0.363636… as a fraction in its simplest form.','4/11','Let x = 0.3636…; 100x = 36.3636…; 99x = 36; x = 36/99 = 4/11.',P('H2',{points:2}));
// ── Higher · 3 marks (H3) ──
O('h30','algebra','Solve the simultaneous equations 3x + 2y = 16 and 2x − y = 6.',[['Eliminate or substitute correctly, e.g. y = 2x − 6 so 3x + 4x − 12 = 16',1],['x = 4',1],['y = 2',1]],'Check: 12 + 4 = 16 and 8 − 2 = 6.',P('H3',{time:360}));
O('h31','algebra','Write x² + 6x + 2 in the form (x + a)² + b. Hence write down the coordinates of the turning point of y = x² + 6x + 2.',[['(x + 3)²',1],['(x + 3)² − 7',1],['Turning point (−3, −7)',1]],'(x + 3)² = x² + 6x + 9, so subtract 7.',P('H3',{time:360}));
O('h32','geometry','A, B and C are points on a circle with centre O. Angle ACB = 38°. Work out angle AOB, giving a reason.',[['Angle AOB = 2 × 38°',1],['= 76°',1],['Reason: the angle at the centre is twice the angle at the circumference',1]],'Circle theorem — state it in words.',P('H3',{time:300}));
O('h34','ratio','4 workers can build a wall in 15 days. How long would it take 6 workers, working at the same rate?',[['Total work = 4 × 15 = 60 worker-days',1],['60 ÷ 6',1],['10 days',1]],'Inverse proportion: more workers, fewer days.',P('H3',{time:300}));
O('h35','number','A rectangle measures 6.2 cm by 4.5 cm, each to 1 decimal place. Work out the upper bound for its area.',[['Upper bound of length 6.25',1],['Upper bound of width 4.55',1],['Area upper bound = 6.25 × 4.55 = 28.4375 cm²',1]],'For a maximum product use both upper bounds.',P('H3',{time:360,difficulty:3}));
O('h36','number','a) Rationalise the denominator of 6/√3, giving your answer in its simplest form. b) Work out (3 + √2)(3 − √2).',[['6√3/3',1],['= 2√3',1],['(3 + √2)(3 − √2) = 9 − 2 = 7',1]],'Multiply top and bottom by √3; difference of two squares.',P('H3',{time:360}));
O('h37','number','Solve a) 2^(x + 1) = 32 b) 9^x = 27',[['32 = 2⁵, so x + 1 = 5',1],['x = 4',1],['3^(2x) = 3³, so x = 1.5',1]],'Write both sides as powers of the same base.',P('H3',{time:360,difficulty:3}));
O('h38','statistics','The table shows the times, t minutes, that 20 students took to finish a puzzle: 0 < t ≤ 10: 4 students; 10 < t ≤ 20: 10 students; 20 < t ≤ 30: 6 students. Work out an estimate for the mean time.',[['Midpoints 5, 15, 25',1],['Σfx = 20 + 150 + 150 = 320',1],['Mean ≈ 320 ÷ 20 = 16 minutes',1]],'Grouped data: use midpoints, so the mean is an estimate.',P('H3',{time:360}));
O('h39','geometry','OA = a and OB = b. M is the midpoint of AB. Find OM in terms of a and b, in its simplest form.',[['AB = b − a',1],['AM = ½(b − a)',1],['OM = a + ½(b − a) = ½a + ½b',1]],'Route O → A → M.',P('H3',{time:360,difficulty:3}));
O('h40','geometry','Two cylinders are mathematically similar. Their heights are 6 cm and 9 cm. The volume of the smaller cylinder is 160 cm³. Work out the volume of the larger cylinder.',[['Length scale factor 9 ÷ 6 = 1.5',1],['Volume scale factor 1.5³ = 3.375',1],['160 × 3.375 = 540 cm³',1]],'Volumes scale by the cube of the length scale factor.',P('H3',{time:360,difficulty:3}));
O('h41','algebra','f(x) = 2x + 1 and g(x) = x². a) Work out fg(3). b) Find f⁻¹(x).',[['g(3) = 9',1],['fg(3) = f(9) = 19',1],['f⁻¹(x) = (x − 1)/2',1]],'fg(x) means do g first, then f.',P('H3',{time:360}));
O('h51','number','Prove algebraically that the recurring decimal 0.4̇5̇ = 5/11.',[['Let x = 0.4545…, 100x = 45.4545…',1],['99x = 45',1],['x = 45/99 = 5/11',1]],'Subtracting removes the recurring part.',P('H3',{time:300}));
// ── Higher · 4 marks (H4) ──
O('h33','statistics','A bag contains 5 red and 3 blue counters. Two counters are taken at random without replacement. Work out the probability that both counters are the same colour.',[['P(red, red) = 5/8 × 4/7 = 20/56',1],['P(blue, blue) = 3/8 × 2/7 = 6/56',1],['Add the two probabilities',1],['26/56 = 13/28',1]],'Without replacement, the second fraction changes.',P('H4',{time:420,difficulty:3}));
O('h45','algebra','Solve the inequality x² − x − 12 < 0',[['Factorise: (x − 4)(x + 3)',1],['Critical values 4 and −3',1],['Identify the region between the roots (the graph is below the x-axis)',1],['−3 < x < 4',1]],'A positive quadratic is negative between its roots.',P('H4',{time:420,difficulty:3}));
O('h46','geometry','In triangle ABC, AB = 8 cm, AC = 10 cm and angle BAC = 60°. a) Work out the area of the triangle. b) Work out the exact length of BC.',[['Area = ½ × 8 × 10 × sin 60° = 40 × (√3/2)',1],['Area = 20√3 cm²',1],['BC² = 8² + 10² − 2 × 8 × 10 × cos 60° = 64 + 100 − 80',1],['BC = √84 = 2√21 cm',1]],'sin 60° = √3/2 and cos 60° = 1/2.',P('H4',{time:480,difficulty:3}));
O('h47','algebra','Prove that (2n + 1)² − (2n − 1)² is a multiple of 8 for all positive integers n.',[['Expand (2n + 1)² = 4n² + 4n + 1',1],['Expand (2n − 1)² = 4n² − 4n + 1',1],['Subtract to get 8n',1],['Conclude: 8n = 8 × n, so it is a multiple of 8',1]],'An algebraic proof must work for every n.',P('H4',{time:420,difficulty:3}));
O('h48','algebra','Simplify fully (x² − 9)/(x² + 5x + 6)',[['Numerator = (x − 3)(x + 3)',1],['Denominator = (x + 2)(x + 3)',1],['Cancel the common factor (x + 3)',1],['(x − 3)/(x + 2)',1]],'Factorise first, then cancel factors (not terms).',P('H4',{time:420}));
O('h49','geometry','The point P(3, 4) lies on the circle x² + y² = 25. Find the equation of the tangent to the circle at P.',[['Gradient of radius OP = 4/3',1],['Gradient of tangent = −3/4',1],['y − 4 = −¾(x − 3)',1],['y = −¾x + 25/4 (or 3x + 4y = 25)',1]],'The tangent is perpendicular to the radius.',P('H4',{time:480,difficulty:3}));
O('h50','ratio','A town has a population of 2 000. It increases by 10% each year. Work out the population after 3 years.',[['Multiplier 1.1',1],['2 000 × 1.1³',1],['1.1³ = 1.331',1],['2 662',1]],'Repeated percentage change: use a multiplier to a power.',P('H4',{time:420}));
// ── Higher · 5 marks (H5) ──
O('h55','algebra','Solve the simultaneous equations y = x + 1 and x² + y² = 13.',[['Substitute: x² + (x + 1)² = 13',1],['2x² + 2x − 12 = 0, so x² + x − 6 = 0',1],['(x + 3)(x − 2) = 0',1],['x = 2, y = 3',1],['x = −3, y = −2',1]],'Substitute the linear equation into the quadratic.',P('H5',{time:600,difficulty:3}));
O('h56','geometry','A solid metal sphere of radius 3 cm is melted down and recast as a solid cylinder of radius 2 cm. a) Work out the height of the cylinder. b) Work out the total surface area of the cylinder, in terms of π.',[['Volume of sphere = 4/3 × π × 27 = 36π',1],['π × 2² × h = 36π',1],['h = 9 cm',1],['Surface area = 2π(2²) + 2π(2)(9)',1],['= 8π + 36π = 44π cm²',1]],'Volume is conserved when the metal is recast.',P('H5',{time:600,difficulty:3}));
O('h57','statistics','A bag contains n sweets. 6 of them are orange. Two sweets are taken at random without replacement. The probability that both are orange is 1/3. Work out n.',[['6/n × 5/(n − 1) = 1/3',1],['30/(n(n − 1)) = 1/3, so n(n − 1) = 90',1],['n² − n − 90 = 0',1],['(n − 10)(n + 9) = 0',1],['n = 10',1]],'n must be a positive integer, so reject −9.',P('H5',{time:600,difficulty:3}));
O('h58','ratio','A car starts from rest and accelerates uniformly to 20 m/s in 8 seconds. It travels at 20 m/s for 12 seconds, then decelerates uniformly to rest in 5 seconds. a) Work out the acceleration in the first 8 seconds. b) Work out the total distance travelled.',[['Acceleration = 20 ÷ 8 = 2.5 m/s²',1],['Distance while accelerating: ½ × 8 × 20 = 80 m',1],['Distance at constant speed: 12 × 20 = 240 m',1],['Distance while decelerating: ½ × 5 × 20 = 50 m',1],['Total = 370 m',1]],'Distance = area under the velocity–time graph.',P('H5',{time:600}));
O('h59','algebra','For the curve y = x² − 4x − 5, find a) the roots, b) the coordinates of the turning point, c) the y-intercept.',[['Factorise: (x − 5)(x + 1)',1],['Roots x = 5 and x = −1',1],['Turning point x = 2 (midway between roots or by completing the square)',1],['Turning point (2, −9)',1],['y-intercept (0, −5)',1]],'Completing the square: (x − 2)² − 9.',P('H5',{time:600}));
O('h60','ratio','In a club, the ratio of boys to girls is 4 : 5. Then 6 boys leave and 3 girls join. The ratio of boys to girls is now 2 : 3. How many members did the club have at first?',[['Boys 4x, girls 5x',1],['(4x − 6)/(5x + 3) = 2/3',1],['3(4x − 6) = 2(5x + 3), so 12x − 18 = 10x + 6',1],['x = 12',1],['48 + 60 = 108 members',1]],'Set up the ratio as an equation.',P('H5',{time:600,difficulty:3}));

for(const x of items)x.numberFormat='en';

const chapters=[
 {id:'number',title:'Number',lesson:lesson('Fractions, decimals, percentages, powers and roots, standard form, surds, bounds and estimation. Paper 1 is non-calculator, so written methods matter.',['Standard form: A × 10ⁿ with 1 ≤ A < 10.','Index laws: aᵐ × aⁿ = aᵐ⁺ⁿ; (aᵐ)ⁿ = aᵐⁿ; a⁻ⁿ = 1/aⁿ; a^(1/n) = ⁿ√a.','Surds: √ab = √a√b; rationalise by multiplying by √a/√a.','Bounds: ± half the unit of accuracy.'],['aᵐ × aⁿ = aᵐ⁺ⁿ','a^(m/n) = (ⁿ√a)ᵐ'],'27^(2/3) = 3² = 9.')},
 {id:'algebra',title:'Algebra',lesson:lesson('Expressions, equations, inequalities, sequences, graphs, functions and proof. Higher papers carry about 30% algebra.',['Expand, then collect like terms; factorise by taking out the HCF.','Quadratics: factorise, complete the square or use the formula.','Simultaneous equations: eliminate or substitute.','Proof: start from general expressions (n, 2n, 2n + 1).'],['x = (−b ± √(b² − 4ac)) / 2a','(x + a)² + b'],'x² + 6x + 2 = (x + 3)² − 7.')},
 {id:'ratio',title:'Ratio, proportion and rates of change',lesson:lesson('Ratio, percentages, compound measures (speed, density, pressure), direct and inverse proportion and growth and decay.',['Share in a ratio: total parts, one part, then multiply.','Percentage change = change ÷ original × 100.','Compound interest: amount × (multiplier)ⁿ.','Direct proportion y = kx; inverse proportion y = k/x.'],['speed = distance ÷ time','A = P(1 + r/100)ⁿ'],'£2 000 at 3% for 2 years → £2 121.80.')},
 {id:'geometry',title:'Geometry and measures',lesson:lesson('Angles, polygons, area and volume, Pythagoras, trigonometry, circle theorems, similarity and vectors.',['Interior angle sum = (n − 2) × 180°.','Pythagoras: a² + b² = c²; trig: SOH CAH TOA.','Area of a triangle = ½ab sin C; cosine rule a² = b² + c² − 2bc cos A.','Similar shapes: area factor k², volume factor k³.'],['a² + b² = c²','½ab sin C','V = ⅓πr²h'],'Angle at the centre = 2 × angle at the circumference.')},
 {id:'statistics',title:'Probability and statistics',lesson:lesson('Probability (including trees, without replacement) and statistics (averages, grouped data, charts).',['P(not A) = 1 − P(A).','AND → multiply; OR (mutually exclusive) → add.','Without replacement: the second probability changes.','Mean from grouped data uses midpoints (an estimate).'],['mean = Σfx ÷ Σf'],'5 red, 3 blue, two without replacement: P(same) = 13/28.')},
 {id:'revision',title:'Practice papers',lesson:lesson('Each GCSE paper is 1 hour 30 minutes and 80 marks. Paper 1 is non-calculator; Papers 2 and 3 allow a calculator. Choose your tier: Foundation (grades 1–5) or Higher (grades 4–9).',['Show your working: method marks are available even if the answer is wrong.','Use about a minute per mark.','Check that your answer is sensible and has units.'],[],'The grade shown is an estimate from an orientative table — real grade boundaries change every year.')}
];

export default {
 schema:'mypocket-exam-bank/v1',country:'GB-ENG',exam:'gcse',subject:'math',language:'en',
 title:'GCSE Mathematics (AQA 8300 model)',status:'review-pending',
 source:'https://www.aqa.org.uk/subjects/mathematics/gcse/mathematics-8300',
 official:[{type:'page',label:'AQA 8300 past papers and mark schemes',url:'https://www.aqa.org.uk/find-past-papers-and-mark-schemes'},{type:'page',label:'DfE GCSE mathematics subject content',url:'https://www.gov.uk/government/publications/gcse-mathematics-subject-content-and-assessment-objectives'}],
 notice:'Original practice questions modelled on AQA GCSE Mathematics 8300 (each paper 80 marks, 1 hour 30 minutes). The mocks reproduce Paper 1 (non-calculator) for the Foundation and Higher tiers; calculator papers use the same content. Grades are estimated from orientative boundaries — check your own exam board and tier.',
 simulation:{formulaSheet:false,office:0,papers:[
  {id:'foundation',label:'Foundation tier · Paper 1 (non-calculator) · 80 marks',minutes:90,marks:80,total:80,gradeScale:[[0,'U'],[12,1],[25,2],[38,3],[51,4],[63,5]],parts:[
   {id:'F1',label:'8 questions · 1 mark each',take:8},
   {id:'F2',label:'10 questions · 2 marks each',take:10},
   {id:'F3',label:'8 questions · 3 marks each',take:8},
   {id:'F4',label:'7 questions · 4 marks each',take:7}]},
  {id:'higher',label:'Higher tier · Paper 1 (non-calculator) · 80 marks',minutes:90,marks:80,total:80,gradeScale:[[0,'U'],[8,3],[17,4],[27,5],[38,6],[49,7],[60,8],[70,9]],parts:[
   {id:'H1',label:'4 questions · 1 mark each',take:4},
   {id:'H2',label:'8 questions · 2 marks each',take:8},
   {id:'H3',label:'8 questions · 3 marks each',take:8},
   {id:'H4',label:'4 questions · 4 marks each',take:4},
   {id:'H5',label:'4 questions · 5 marks each',take:4}]}
 ]},
 chapters,items
};
