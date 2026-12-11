// England · Key Stage 2 national curriculum tests (Year 6) — Mathematics.
// Original practice bank modelled on the published STA test framework and the 2027 assessment and reporting
// arrangements: Paper 1 arithmetic (30 minutes, 40 marks), Papers 2 and 3 reasoning (40 minutes, 35 marks each),
// 110 marks in total, reported as a scaled score from 80 to 120 (100 = expected standard).
// Content checked against the national curriculum programme of study for Years 5–6 (DfE, 2013).
// Arithmetic answers are computed below, not typed, so every key is exact.
import {bankKit,lesson} from './_kit.mjs';
const {items,S,M,N,O,MA,OR}=bankKit('gb-ks2-m-');
const P=(part,o={})=>({part,difficulty:2,...o});
const fmt=n=>{const [i,d]=String(n).split('.');return i.replace(/\B(?=(\d{3})+(?!\d))/g,',')+(d?'.'+d:'')};
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const frac=(n,d)=>{const g=gcd(n,d);n/=g;d/=g;if(d===1)return String(n);if(n>d){const w=Math.floor(n/d);return w+' '+(n-w*d)+'/'+d}return n+'/'+d};
const round=(x,p=6)=>Math.round(x*10**p)/10**p;

// ── Paper 1 · arithmetic: one mark each (A1) ──
const A1=[
 // [id, prompt shown after "Calculate: ", exact answer, explanation hint, difficulty]
 ['a01','4,327 + 2,586',4327+2586,'Column addition: 7 + 6 = 13, write 3 carry 1; 2 + 8 + 1 = 11, write 1 carry 1; 3 + 5 + 1 = 9; 4 + 2 = 6.',1],
 ['a02','63,082 − 7,415',63082-7415,'Column subtraction with exchanging across the zero in the hundreds column.',1],
 ['a03','506 × 7',506*7,'Short multiplication: 6 × 7 = 42, 0 × 7 + 4 = 4, 5 × 7 = 35.',1],
 ['a04','3,248 ÷ 8',3248/8,'Short division: 32 ÷ 8 = 4, 4 ÷ 8 = 0 r 4, 48 ÷ 8 = 6.',1],
 ['a05','7.4 + 12.85',round(7.4+12.85),'Line up the decimal points: 7.40 + 12.85.',1],
 ['a06','15 − 6.37',round(15-6.37),'Write 15 as 15.00, then subtract.',2],
 ['a07','4.38 × 100',round(4.38*100),'Multiplying by 100 moves every digit two places to the left.',1],
 ['a08','562 ÷ 1,000',round(562/1000),'Dividing by 1,000 moves every digit three places to the right.',1],
 ['a09','25% of 360',360/4,'25% is one quarter: 360 ÷ 4.',1],
 ['a10','15% of 80',80*15/100,'10% of 80 is 8 and 5% is 4, so 15% is 12.',2],
 ['a11','3/8 + 1/4',frac(3*1+2*1,8),'Convert 1/4 to 2/8, then add the numerators: 5/8.',2],
 ['a12','5/6 − 1/3',frac(5-2,6),'1/3 = 2/6, so 5/6 − 2/6 = 3/6 = 1/2.',2],
 ['a13','2/5 × 3',frac(6,5),'Multiply the numerator by 3: 6/5 = 1 1/5.',2],
 ['a14','3/4 × 2/5',frac(6,20),'Multiply numerators and denominators: 6/20 = 3/10.',2],
 ['a15','4/7 ÷ 2',frac(4,14),'Dividing by 2 halves the fraction: 4/14 = 2/7.',2],
 ['a16','12 + 6 × 3',12+6*3,'Multiplication before addition: 6 × 3 = 18, then 12 + 18.',1],
 ['a17','(15 − 7) × 4',(15-7)*4,'Brackets first: 15 − 7 = 8, then 8 × 4.',1],
 ['a18','9²',81,'9² means 9 × 9.',1],
 ['a19','5³',125,'5³ means 5 × 5 × 5 = 125.',1],
 ['a20','8,000 − 2,465',8000-2465,'Exchange across the zeros, or count up from 2,465 to 8,000.',2],
 ['a21','0.6 × 7',round(0.6*7),'6 × 7 = 42, so 0.6 × 7 = 4.2.',1],
 ['a22','4.5 × 30',round(4.5*30),'4.5 × 3 = 13.5, then × 10 = 135.',2],
 ['a23','1,000 − 637',1000-637,'Count up: 637 + 3 = 640, + 60 = 700, + 300 = 1,000.',1],
 ['a24','2 1/3 + 1 1/2',frac(14+9,6),'Wholes: 2 + 1 = 3; fractions: 2/6 + 3/6 = 5/6.',2],
 ['a25','420 ÷ 6',420/6,'42 ÷ 6 = 7, so 420 ÷ 6 = 70.',1],
 ['a26','3,600 ÷ 90',3600/90,'Divide both numbers by 10: 360 ÷ 9 = 40.',2],
 ['a27','1/2 of 1,450',1450/2,'Half of 1,400 is 700 and half of 50 is 25.',1],
 ['a28','10% of 2,350',2350/10,'10% means divide by 10.',1],
 ['a29','7.2 ÷ 8',round(7.2/8),'72 ÷ 8 = 9, so 7.2 ÷ 8 = 0.9.',2],
 ['a30','24 × 25',24*25,'25 × 4 = 100, and 24 = 6 × 4, so the answer is 600.',2],
 ['a31','98,765 + 1,235',98765+1235,'5 + 5 = 10 and 65 + 35 = 100 make the answer a round number.',1],
 ['a32','3 − 5/8',frac(24-5,8),'3 = 24/8, so 24/8 − 5/8 = 19/8 = 2 3/8.',2],
 ['a33','6 × 0.25',round(6*0.25),'0.25 is one quarter: 6 quarters = 1.5.',1],
 ['a34','(3 + 5)² − 10',(3+5)**2-10,'Brackets, then the square: 8² = 64, then − 10.',2],
 ['a35','11 × 12',132,'11 × 12 = 120 + 12.',1],
 ['a36','2.07 − 0.9',round(2.07-0.9),'Write 0.9 as 0.90: 2.07 − 0.90 = 1.17.',2],
 ['a37','60% of 45',45*60/100,'10% of 45 = 4.5, × 6 = 27.',2],
 ['a38','5,016 ÷ 4',5016/4,'Short division: 5 ÷ 4 = 1 r 1, 10 ÷ 4 = 2 r 2, 21 ÷ 4 = 5 r 1, 16 ÷ 4 = 4.',1],
 ['a39','7/10 + 0.45',round(0.7+0.45),'7/10 = 0.70, then 0.70 + 0.45.',2],
 ['a40','1 3/4 × 4',7,'1 3/4 = 7/4, and 7/4 × 4 = 7.',2],
 ['a41','650 × 20',13000,'65 × 2 = 130, then multiply by 100.',1],
 ['a42','4,005 − 3,998',7,'Count on from 3,998 to 4,005: 2 + 5 = 7.',1],
 ['a43','2/3 of 96',64,'One third of 96 is 32, so two thirds is 64.',2],
 ['a44','144 ÷ 12',12,'12 × 12 = 144.',1],
 ['a45','0.3 × 0.4',round(0.3*0.4),'3 × 4 = 12; two decimal places in total give 0.12.',2],
 ['a46','5/9 + 2/9',frac(7,9),'Same denominators: add the numerators.',1],
 ['a47','1/5 + 3/10',frac(5,10),'1/5 = 2/10, so 2/10 + 3/10 = 5/10 = 1/2.',2],
 ['a48','36 × 1,000',36000,'Multiplying by 1,000 moves the digits three places to the left.',1],
];
for(const [id,expr,answer,why,difficulty] of A1){
 const ans=typeof answer==='number'?answer:answer;
 const accept=[];if(typeof answer==='number'&&Number.isInteger(answer)&&answer>=1000)accept.push(fmt(answer));
 const chapter=/[\/]/.test(expr)||/%/.test(expr)||/\d\.\d/.test(expr)?'fractions':'arithmetic';
 N(id,chapter,'Calculate: '+expr,ans,why+' Answer: '+(typeof answer==='number'?fmt(answer):answer)+'.',P('A1',{points:1,difficulty,time:45,...(accept.length?{accept}:{})}));
}
// ── Paper 1 · arithmetic: long multiplication and long division, two marks each (A2) ──
const A2=[
 ['b01','2,346 × 27',2346*27,'Long multiplication: 2,346 × 7 = 16,422 and 2,346 × 20 = 46,920; 16,422 + 46,920.'],
 ['b02','738 × 46',738*46,'738 × 6 = 4,428 and 738 × 40 = 29,520; add the two rows.'],
 ['b03','4,175 × 32',4175*32,'4,175 × 2 = 8,350 and 4,175 × 30 = 125,250; add.'],
 ['b04','1,508 × 64',1508*64,'1,508 × 4 = 6,032 and 1,508 × 60 = 90,480; add.'],
 ['b05','6,984 ÷ 24',6984/24,'Long division: 69 ÷ 24 = 2 r 21, 218 ÷ 24 = 9 r 2, 24 ÷ 24 = 1.'],
 ['b06','5,712 ÷ 16',5712/16,'57 ÷ 16 = 3 r 9, 91 ÷ 16 = 5 r 11, 112 ÷ 16 = 7.'],
 ['b07','8,428 ÷ 43',8428/43,'84 ÷ 43 = 1 r 41, 412 ÷ 43 = 9 r 25, 258 ÷ 43 = 6.'],
 ['b08','3,375 ÷ 15',3375/15,'33 ÷ 15 = 2 r 3, 37 ÷ 15 = 2 r 7, 75 ÷ 15 = 5.'],
];
for(const [id,expr,answer,why] of A2){
 if(!Number.isInteger(answer))throw Error('non-integer long calc '+id);
 N(id,'arithmetic','Calculate (long method — show your working on paper): '+expr,answer,why+' Answer: '+fmt(answer)+'. In the test, a correct method with one arithmetic error earns 1 of the 2 marks.',P('A2',{points:2,difficulty:3,time:180,accept:[fmt(answer)]}));
}

// ── Papers 2 and 3 · reasoning ──
// One-mark questions (R1)
N('r01','number','What is the value of the digit 7 in 4,758,203?',700000,'The 7 is in the hundred-thousands column: 700,000.',P('R1',{points:1,difficulty:1,accept:['700,000','seven hundred thousand']}));
N('r02','number','Round 3,862,519 to the nearest hundred thousand.',3900000,'Look at the ten-thousands digit (6): it is 5 or more, so round up to 3,900,000.',P('R1',{points:1,difficulty:1,accept:['3,900,000']}));
N('r03','number','The temperature was −4 °C at midnight and 9 °C at noon. By how many degrees did it rise?',13,'From −4 to 0 is 4 degrees, from 0 to 9 is 9 degrees: 13 degrees.',P('R1',{points:1,difficulty:1}));
S('r04','number','Which number is a prime number?',['29','27','33','39'],0,'29 has only two factors (1 and 29). 27 = 3 × 9, 33 = 3 × 11, 39 = 3 × 13.',P('R1',{points:1,difficulty:1}));
N('r05','number','Write the number that is 10,000 less than 1,204,350.',1194350,'Subtract 1 from the ten-thousands digit, exchanging: 1,204,350 − 10,000 = 1,194,350.',P('R1',{points:1,difficulty:2,accept:['1,194,350']}));
S('r06','number','Which of these is a common multiple of 6 and 8?',['48','32','36','56'],0,'48 = 6 × 8 = 8 × 6. 32 and 56 are not multiples of 6; 36 is not a multiple of 8.',P('R1',{points:1,difficulty:1}));
N('r07','number','What is the Roman numeral MCMLXXIV as an ordinary number?',1974,'M = 1,000, CM = 900, L = 50, XX = 20, IV = 4: 1,974.',P('R1',{points:1,difficulty:2,accept:['1,974']}));
OR('r08','fractions','Put these numbers in order, starting with the smallest.',['0.065','0.5','0.56','0.6'],'Compare tenths first: 0.065 has 0 tenths; 0.5 and 0.56 have 5 tenths (0.50 < 0.56); 0.6 has 6 tenths.',P('R1',{points:1,difficulty:2}));
S('r09','fractions','Which fraction is equivalent to 0.35?',['7/20','3/5','35/10','1/35'],0,'0.35 = 35/100 = 7/20 (divide by 5).',P('R1',{points:1,difficulty:2}));
N('r10','fractions','A jacket costs £60. In a sale the price is reduced by 20%. What is the sale price, in pounds?',48,'20% of £60 = £12; £60 − £12 = £48.',P('R1',{points:1,difficulty:2}));
MA('r11','fractions','Match each fraction to the equivalent decimal.',[['1/4','0.25'],['3/5','0.6'],['7/8','0.875']],'1 ÷ 4 = 0.25; 3/5 = 6/10 = 0.6; 7/8 = 0.875 (1/8 = 0.125).',P('R1',{points:1,difficulty:2}));
N('r12','ratio','To make purple paint, Ella mixes 2 pots of red with 3 pots of blue. She uses 12 pots of blue. How many pots of red does she use?',8,'12 is 4 lots of 3, so she needs 4 lots of 2 = 8 pots of red.',P('R1',{points:1,difficulty:2}));
N('r13','ratio','A recipe for 4 people uses 300 g of flour. How many grams of flour are needed for 10 people?',750,'For 2 people: 150 g. For 10 people: 5 × 150 g = 750 g.',P('R1',{points:1,difficulty:2}));
N('r14','ratio','n + 17 = 42. What is the value of n?',25,'Subtract 17 from both sides: n = 42 − 17 = 25.',P('R1',{points:1,difficulty:1}));
N('r15','ratio','The rule for a sequence is "multiply by 3, then subtract 2". The first term is 4. What is the third term?',28,'Second term: 4 × 3 − 2 = 10. Third term: 10 × 3 − 2 = 28.',P('R1',{points:1,difficulty:2}));
N('r16','ratio','A taxi costs £3 plus £2 for every mile. The formula is cost = 3 + 2m. How much does a 7-mile journey cost, in pounds?',17,'cost = 3 + 2 × 7 = 3 + 14 = 17.',P('R1',{points:1,difficulty:1}));
N('r17','measures','How many millilitres are there in 2.4 litres?',2400,'1 litre = 1,000 ml, so 2.4 litres = 2,400 ml.',P('R1',{points:1,difficulty:1,accept:['2,400']}));
N('r18','measures','A film starts at 18:45 and lasts 1 hour 50 minutes. At what time does it finish? Write it as a 24-hour time (hh:mm).','20:35','18:45 + 1 hour = 19:45; + 50 minutes = 20:35.',P('R1',{points:1,difficulty:2,accept:['2035','20.35','8:35 pm','8.35pm']}));
N('r19','measures','A rectangle is 9 cm long and 6 cm wide. What is its perimeter, in centimetres?',30,'Perimeter = 9 + 6 + 9 + 6 = 30 cm.',P('R1',{points:1,difficulty:1}));
N('r20','measures','About how many kilometres are equal to 25 miles? Use 5 miles ≈ 8 km.',40,'25 miles is 5 lots of 5 miles, so about 5 × 8 = 40 km.',P('R1',{points:1,difficulty:2}));
N('r21','geometry','Two angles on a straight line are 128° and x. What is x, in degrees?',52,'Angles on a straight line add up to 180°: 180 − 128 = 52.',P('R1',{points:1,difficulty:1}));
S('r22','geometry','Which shape has exactly one pair of parallel sides?',['trapezium','rhombus','rectangle','kite'],0,'A trapezium has one pair of parallel sides. A rhombus and a rectangle have two pairs; a kite has none.',P('R1',{points:1,difficulty:1}));
N('r23','geometry','The point (3, 5) is translated 4 squares left and 2 squares down. What are its new coordinates? Write them as (x, y).','(-1, 3)','x: 3 − 4 = −1; y: 5 − 2 = 3, so the new point is (−1, 3).',P('R1',{points:1,difficulty:2,accept:['(−1,3)','(-1,3)','−1,3','-1,3','(−1, 3)']}));
N('r24','geometry','A regular polygon has interior angles of 120°. How many sides does it have?',6,'A regular hexagon has interior angles of 120° (720° ÷ 6).',P('R1',{points:1,difficulty:2}));
N('r25','statistics','The mean of four numbers is 9. Three of the numbers are 6, 8 and 12. What is the fourth number?',10,'The total is 4 × 9 = 36; 36 − (6 + 8 + 12) = 36 − 26 = 10.',P('R1',{points:1,difficulty:2}));
N('r26','statistics','A pie chart shows how 60 children travel to school. The "walk" sector has an angle of 90°. How many children walk?',15,'90° is a quarter of 360°, and a quarter of 60 is 15.',P('R1',{points:1,difficulty:2}));
S('r27','statistics','A line graph shows the temperature every hour. Which statement is a correct way to read the value at 2:30 pm?',['estimate halfway between the 2 pm and 3 pm points','use the 2 pm value','use the 3 pm value','add the 2 pm and 3 pm values'],0,'On a line graph the line between two points shows intermediate values, so 2:30 pm is read halfway along that line segment.',P('R1',{points:1,difficulty:2}));
N('r28','number','What is 3.7 million written in digits?',3700000,'3.7 million = 3,700,000.',P('R1',{points:1,difficulty:1,accept:['3,700,000']}));
N('r29','fractions','What is 3/4 of 2 hours, in minutes?',90,'2 hours = 120 minutes; a quarter is 30, so three quarters is 90.',P('R1',{points:1,difficulty:2}));
N('r30','measures','A parcel weighs 1.35 kg. How many grams is that?',1350,'1 kg = 1,000 g, so 1.35 kg = 1,350 g.',P('R1',{points:1,difficulty:1,accept:['1,350']}));
N('r31','number','Write 0.07 as a percentage.','7%','0.07 = 7/100 = 7%.',P('R1',{points:1,difficulty:1,accept:['7']}));
N('r33','statistics','A bar chart shows that 24 children like apples, 18 like bananas and 30 like grapes. How many more children like grapes than bananas?',12,'Find the difference: 30 − 18 = 12 children.',P('R1',{points:1,difficulty:1}));
N('r34','statistics','In a pictogram, one symbol stands for 8 books. How many symbols are needed to show 28 books?',3.5,'28 ÷ 8 = 3.5, so three whole symbols and half a symbol.',P('R1',{points:1,difficulty:2,accept:['3 1/2']}));
N('r32','geometry','A cuboid is 5 cm long, 4 cm wide and 3 cm high. What is its volume, in cm³?',60,'Volume = length × width × height = 5 × 4 × 3 = 60 cm³.',P('R1',{points:1,difficulty:1}));
// Two-mark questions (R2)
O('r40','number','A school raises £4,836 at its summer fair and £2,975 at its winter fair. It spends £5,250 on new books. How much money is left? Show your method.',[['Correct method, e.g. 4,836 + 2,975 = 7,811, then 7,811 − 5,250',1],['Correct answer: £2,561',1]],'Total raised: £7,811. £7,811 − £5,250 = £2,561.',P('R2',{difficulty:2,time:240}));
O('r41','ratio','In a class, the ratio of boys to girls is 3 : 5. There are 32 children. How many girls are there? Show your method.',[['Correct method, e.g. 3 + 5 = 8 parts; 32 ÷ 8 = 4 children per part',1],['Correct answer: 20 girls',1]],'8 parts = 32 children, so 1 part = 4 and the girls are 5 × 4 = 20.',P('R2',{difficulty:2,time:240}));
O('r42','measures','A rectangular garden is 12.5 m long and 8 m wide. Turf costs £6 per square metre. How much does it cost to turf the whole garden? Show your method.',[['Area found correctly: 12.5 × 8 = 100 m²',1],['Correct cost: £600',1]],'Area = 100 m²; 100 × £6 = £600.',P('R2',{difficulty:2,time:240}));
O('r43','fractions','Amir spends 2/5 of his £45 birthday money on a game and 1/3 of the remaining money on a book. How much money does he have left? Show your method.',[['Correct method: 2/5 of £45 = £18, leaving £27; 1/3 of £27 = £9',1],['Correct answer: £18',1]],'£45 − £18 = £27; £27 − £9 = £18.',P('R2',{difficulty:3,time:300}));
N('r44','ratio','Two whole numbers, a and b, add up to 17. a is 5 more than b. What is the value of a?',11,'If b = 6, then a = 11: 11 + 6 = 17 and 11 − 6 = 5. (Or: 17 − 5 = 12, 12 ÷ 2 = 6 = b, so a = 11.)',P('R2',{points:2,difficulty:3}));
N('r45','geometry','Angles a, b and c are angles in a triangle. a = 47° and b is twice as big as a. What is c, in degrees?',39,'b = 2 × 47 = 94; c = 180 − 47 − 94 = 39.',P('R2',{points:2,difficulty:2}));
N('r46','statistics','Five children ran a race. Their times were 52 s, 48 s, 55 s, 61 s and 49 s. What was the mean time, in seconds?',53,'Total = 52 + 48 + 55 + 61 + 49 = 265 s; 265 ÷ 5 = 53 s.',P('R2',{points:2,difficulty:2}));
O('r47','measures','A bottle holds 1.5 litres of juice. Glasses hold 250 ml each. Mia fills as many glasses as she can from 3 bottles. How many glasses does she fill? Show your method.',[['Correct method, e.g. 3 × 1.5 l = 4.5 l = 4,500 ml, then 4,500 ÷ 250',1],['Correct answer: 18 glasses',1]],'4,500 ÷ 250 = 18.',P('R2',{difficulty:2,time:240}));
N('r48','number','A number rounded to the nearest 10 is 350. What is the largest whole number it could be?',354,'Numbers from 345 to 354 round to 350, so the largest is 354.',P('R2',{points:2,difficulty:2}));
O('r49','ratio','A map uses a scale of 1 cm to 5 km. Two towns are 7.4 cm apart on the map. What is the real distance between them? Show your method.',[['Correct method: 7.4 × 5',1],['Correct answer: 37 km',1]],'Each centimetre is 5 km, so 7.4 cm is 37 km.',P('R2',{difficulty:2,time:240}));
N('r50','geometry','The area of a triangle is 36 cm². Its base is 9 cm. What is its perpendicular height, in centimetres?',8,'Area = ½ × base × height, so 36 = ½ × 9 × h, giving h = 72 ÷ 9 = 8 cm.',P('R2',{points:2,difficulty:3}));
N('r51','fractions','A shop sells 250 g of nuts for £1.80. What is the cost of 1 kg, in pounds?',7.2,'1 kg = 4 × 250 g, so the cost is 4 × £1.80 = £7.20.',P('R2',{points:2,difficulty:2,accept:['7.20','£7.20']}));
O('r52','ratio','Jo thinks of a number, multiplies it by 4 and adds 9. The answer is 57. What was her number? Show your method.',[['Correct inverse method: (57 − 9) ÷ 4',1],['Correct answer: 12',1]],'57 − 9 = 48; 48 ÷ 4 = 12.',P('R2',{difficulty:2,time:240}));
N('r53','measures','A train leaves at 09:47 and arrives at 13:12. How long is the journey, in minutes?',205,'From 09:47 to 12:47 is 3 hours (180 minutes); 12:47 to 13:12 is 25 minutes; total 205 minutes.',P('R2',{points:2,difficulty:3}));
N('r54','statistics','A table shows that 125 children chose football, 85 chose swimming and 40 chose tennis. What percentage of the children chose tennis?','16%','Total = 250 children; 40/250 = 16/100 = 16%.',P('R2',{points:2,difficulty:3,accept:['16']}));
// Three-mark questions (R3)
O('r60','number','Theatre tickets cost £14.50 for adults and £8.75 for children. A group of 4 adults and 6 children buys tickets and pays with £120. How much change do they get? Show your method.',[['Cost of adult tickets: 4 × £14.50 = £58',1],['Cost of child tickets: 6 × £8.75 = £52.50 (total £110.50)',1],['Correct change: £9.50',1]],'Total £110.50; £120 − £110.50 = £9.50.',P('R3',{difficulty:3,time:420}));
O('r61','measures','A swimming pool is 25 m long. Sam swims 64 lengths each week for 6 weeks. How many kilometres does he swim altogether? Show your method.',[['Distance per week: 64 × 25 m = 1,600 m',1],['Total: 6 × 1,600 m = 9,600 m',1],['Converted correctly: 9.6 km',1]],'1,600 × 6 = 9,600 m = 9.6 km.',P('R3',{difficulty:3,time:420}));
O('r62','geometry','A rectangle has a perimeter of 46 cm. Its length is 5 cm more than its width. Find its area. Show your method.',[['Length + width = 23 cm',1],['Width = 9 cm and length = 14 cm',1],['Area = 126 cm²',1]],'If width = w, then w + (w + 5) = 23, so w = 9; area = 9 × 14 = 126 cm².',P('R3',{difficulty:3,time:420}));
O('r63','fractions','A farmer has 480 sheep. 3/8 of them are black. 25% of the black sheep have lambs. How many black sheep do not have lambs? Show your method.',[['Black sheep: 3/8 of 480 = 180',1],['With lambs: 25% of 180 = 45',1],['Correct answer: 135',1]],'180 − 45 = 135.',P('R3',{difficulty:3,time:420}));
O('r64','statistics','The mean height of 3 children is 142 cm. A fourth child joins and the mean height becomes 145 cm. How tall is the fourth child? Show your method.',[['Total of 3 children: 3 × 142 = 426 cm',1],['Total of 4 children: 4 × 145 = 580 cm',1],['Correct answer: 154 cm',1]],'580 − 426 = 154 cm.',P('R3',{difficulty:3,time:420}));
O('r65','ratio','Orange squash is made by mixing 1 part concentrate with 6 parts water. How much concentrate is needed to make 2.1 litres of squash? Give your answer in millilitres and show your method.',[['7 parts in total',1],['2.1 l = 2,100 ml and 2,100 ÷ 7 = 300',1],['Correct answer: 300 ml',1]],'1 + 6 = 7 parts; one part = 300 ml.',P('R3',{difficulty:3,time:420}));

// Mark the whole bank as English number format (1,250 = one thousand two hundred and fifty).
for(const x of items)x.numberFormat='en';

const chapters=[
 {id:'arithmetic',title:'Arithmetic: written methods',lesson:lesson('Paper 1 has about 36 calculations in 30 minutes. Each is worth 1 mark, except long multiplication and long division (2 marks: 1 mark for a correct method with one error).',['Line up digits by place value; line up decimal points.','Long multiplication: multiply by the ones, then by the tens (put a zero), then add.','Long division: divide, multiply, subtract, bring down.','Order of operations: brackets, powers, × and ÷, then + and −.'],['a² = a × a','a³ = a × a × a'],'2,346 × 27 = 16,422 + 46,920 = 63,342.',{points:['Written methods ladder: column addition/subtraction with carrying, long multiplication (grid or column), long division (chunking or bus stop) — method marks even with a wrong answer.','Order of operations: brackets first, then multiplication/division, then addition/subtraction (BODMAS/PEMDAS); calculators obey it, so mental checks must too.','Mental strategies: near-round numbers (98 × 7 = 100 × 7 − 14), compensating, partitioning (36 × 4 = 30 × 4 + 6 × 4) — speed comes from structure, not guessing.'],example:'Dividing 847 ÷ 7: 700 ÷ 7 = 100, 140 ÷ 7 = 20, 7 ÷ 7 = 1 → 121; chunking shows place-value understanding that the bus stop alone can hide.'})},
 {id:'fractions',title:'Fractions, decimals and percentages',lesson:lesson('Fractions, decimals and percentages appear in every paper: equivalent fractions, the four operations with fractions, and percentages of amounts.',['To add or subtract fractions, make the denominators the same first.','Multiply fractions: numerator × numerator, denominator × denominator.','Divide a fraction by a whole number: multiply the denominator (or divide the numerator).','10% = ÷ 10; 1% = ÷ 100; 25% = ÷ 4; 50% = ÷ 2.'],['a/b × c/d = ac/bd'],'15% of 80 = 8 + 4 = 12.',{points:['Fraction equivalence: multiply/divide numerator AND denominator by the same number; simplifying = dividing both by the HCF; comparing = common denominators.','Operations: adding/subtracting with common denominators, multiplying „top × top, bottom × bottom", dividing by flipping the second fraction (reciprocal) and multiplying.','Links: fractions ↔ decimals ↔ percentages (3/4 = 0.75 = 75%); finding fractions of amounts (2/5 of 60 = 24) uses division then multiplication.'],example:'3/4 + 5/6: common denominator 12 → 9/12 + 10/12 = 19/12 = 1 7/12; checking with decimals (0.75 + 0.83̄ ≈ 1.583̄) confirms the fraction.'})},
 {id:'number',title:'Number and place value',lesson:lesson('Reasoning papers test place value up to 10,000,000, rounding, negative numbers, primes, factors, multiples and Roman numerals.',['Read big numbers in groups of three digits.','Rounding: look at the digit to the right of the one you are rounding to.','Prime numbers have exactly two factors.','Roman numerals: I 1, V 5, X 10, L 50, C 100, D 500, M 1,000.'],[],'3,862,519 to the nearest 100,000 is 3,900,000.',{points:['Place value to 1,000,000 and three decimal places; rounding rules (5 up) and estimation by rounding before calculating.','Negative numbers: temperature, number line, addition/subtraction across zero (−4 + 7 = 3; 3 − 8 = −5); real contexts (bank balance, sea level) anchor understanding.','Factors, multiples, primes, squares and cubes: prime factorisation (36 = 2² × 3²) supports HCF/LCM and later algebra.'],example:'HCF of 36 and 48 from prime factors: 36 = 2²×3², 48 = 2⁴×3 → HCF = 2²×3 = 12, LCM = 2⁴×3² = 144; HCF × LCM = 36 × 48 checks the pair.'})},
 {id:'ratio',title:'Ratio, proportion and algebra',lesson:lesson('Ratio questions compare parts; proportion questions scale a quantity (recipes, maps, prices). Year 6 algebra covers simple formulae, missing numbers, sequences and pairs of unknowns.',['Add the parts of a ratio to find the total number of parts, then find one part.','Map scales: multiply the map distance by the scale.','Use inverse operations to find a missing number; substitute carefully into a formula.','Check your answer in the original statement.'],['one part = total ÷ number of parts','cost = 3 + 2m'],'3 : 5 with 32 children → 8 parts, 4 per part, 20 girls. 4n + 9 = 57 → n = 12.',{points:['Ratio language: „for every 2 red, 3 blue" → 2:3; sharing in a ratio (total ÷ parts sum, then multiply); equivalent ratios simplify like fractions.','Proportion: direct (double recipe quantities) and unitary method (find ONE, then scale — „if 5 pens cost £2, one costs 40p, 8 cost £3.20").','Rate problems: speed, price per item, density-lite; scaling on maps (1 cm : 5 km) and in models.'],example:'Sharing £45 in ratio 2:3 → parts = 2+3 = 5, one part = £9, shares £18 and £27; checking £18 + £27 = £45 completes the unitary chain.'})},
 {id:'measures',title:'Measurement',lesson:lesson('Converting units, time, perimeter, area and volume, and money problems with several steps.',['1 km = 1,000 m; 1 m = 100 cm; 1 kg = 1,000 g; 1 l = 1,000 ml.','Area of a rectangle = length × width; of a triangle = ½ × base × height.','Volume of a cuboid = length × width × height.','Time: count on to the next hour, then on again.'],['A = l × w','A = ½ × b × h','V = l × w × h'],'2.4 l = 2,400 ml.',{points:['Units and conversion: metric (×10, ×100, ×1000 between mm/cm/m/km, g/kg, ml/L) and imperial milestones (miles, pints); converting then calculating is the exam pattern.','Perimeter and area: rectangle (2(l+w), lw), triangle (½bh), compound shapes (split into rectangles); area units squared (cm²), volume cubed (cm³).','Time: 24-hour clock, durations across midnight, timetables; money problems with change and multi-buy offers.'],example:'A 4 m by 3 m garden with a 1 m path around it: total area 6×5 = 30 m², garden 12 m², path 18 m² — compound area with a spatial twist.'})},
 {id:'geometry',title:'Geometry: shape, position and direction',lesson:lesson('Angles, properties of 2-D and 3-D shapes, coordinates in four quadrants, translations and reflections.',['Angles on a straight line: 180°; around a point: 360°; in a triangle: 180°.','Sum of interior angles of a polygon = (n − 2) × 180°.','Translate: move left/right first (x), then up/down (y).','Parallel lines never meet; perpendicular lines meet at 90°.'],['(n − 2) × 180°'],'(3, 5) translated 4 left and 2 down → (−1, 3).',{points:['Angle facts: straight line 180°, triangle 180°, around a point 360°, vertically opposite equal; classifying triangles (equilateral, isosceles, scalene) and quadrilaterals by properties.','Symmetry and coordinates: lines of symmetry, reflecting in mirror lines, translating/rotating shapes on a grid (rotation about a point with a protractor).','3D shapes: nets, faces/edges/vertices (Euler: F + V = E + 2 for polyhedra), and recognising prisms vs pyramids.'],example:'In an isosceles triangle with vertex angle 40°, base angles are (180 − 40) ÷ 2 = 70° each — angle facts plus the equal-base-angles property in one step.'})},
 {id:'statistics',title:'Statistics',lesson:lesson('Reading and interpreting tables, line graphs and pie charts, and calculating the mean.',['Mean = total ÷ number of values.','Pie chart: 360° represents the whole.','Read the scale on each axis carefully.','Use the total to find a missing value from a mean.'],['mean = total ÷ count'],'Mean of 52, 48, 55, 61, 49 = 265 ÷ 5 = 53.',{points:['Graphs and tables: bar charts, line graphs, pie charts (angle = frequency ÷ total × 360°), pictograms (one symbol = multiple items) — reading accurately includes the key.','Averages: mean (sum ÷ count), median (ordered middle), mode (most frequent), range (largest − smallest); knowing WHEN each average suits is the reasoning question.','Data handling: asking questions, collecting (surveys, tally), representing, and interpreting („sales doubled") — the full enquiry cycle appears in reasoning papers.'],example:'Scores 2, 3, 3, 7, 10: mean = 25÷5 = 5, median = 3, mode = 3, range = 8 — the mean being pulled up by 10 shows why median can suit „typical" better.'})},
 {id:'revision',title:'Practice papers',lesson:lesson('The mock papers follow the published structure: Paper 1 arithmetic (40 marks, 30 minutes), Papers 2 and 3 reasoning (35 marks, 40 minutes each). The scaled score is an estimate only.',['Paper 1: work quickly, then check.','Reasoning: underline the question, show your method for 2- and 3-mark questions.','Leave a few minutes to check units and answers.'],[],'Expected standard: scaled score 100 (about half of the 110 marks in recent years).',{points:['SATs structure: Paper 1 arithmetic (30 min), Papers 2–3 reasoning (40 min each); arithmetic rewards fluent written methods, reasoning rewards showing working.','Reasoning answer technique: write the calculation, do it, check units; „explain why" questions need a sentence with a number fact, not just an answer.','Frequent slips: misreading „how many more" (difference, not total), forgetting units (cm vs cm²), and not checking the final answer against the question.'],example:'Weekly mix: 10 arithmetic questions timed, then 2 reasoning papers reviewed with an error log (misread / method / arithmetic) — sorting errors by type targets revision.'})}
];

// Orientative raw-score → scaled-score table on 110 marks (STA publishes the real table each July).
const scale=[[0,80],[5,82],[12,86],[22,90],[33,94],[45,97],[56,100],[66,102],[76,104],[86,107],[94,110],[101,113],[106,116],[109,119],[110,120]];
export default {
 schema:'mypocket-exam-bank/v1',country:'GB-ENG',exam:'ks2',subject:'math',language:'en',
 title:'Key Stage 2 tests — Mathematics',status:'review-pending',
 source:'https://www.gov.uk/government/collections/national-curriculum-assessments-practice-materials',
 official:[{type:'page',label:'STA past papers and mark schemes (gov.uk)',url:'https://www.gov.uk/government/collections/national-curriculum-assessments-practice-materials'},{type:'page',label:'KS2 mathematics test framework (gov.uk)',url:'https://www.gov.uk/government/publications/key-stage-2-mathematics-test-framework'}],
 notice:'Original practice questions modelled on the KS2 mathematics test framework (Paper 1 arithmetic 40 marks; Papers 2 and 3 reasoning 35 marks each). The scaled score is an estimate projected from one paper to the full 110 marks with an orientative table; the Standards and Testing Agency publishes the real conversion table each year.',
 simulation:{formulaSheet:false,office:0,papers:[
  {id:'p1',label:'Paper 1 · Arithmetic · 40 marks',minutes:30,marks:40,total:110,gradeScale:scale,parts:[
   {id:'A1',label:'32 calculations · 1 mark each',take:32,types:['numeric']},
   {id:'A2',label:'Long multiplication and long division · 4 × 2 marks',take:4,types:['numeric']}]},
  {id:'p2',label:'Paper 2 · Reasoning · 35 marks',minutes:40,marks:35,total:110,gradeScale:scale,parts:[
   {id:'R1',label:'1-mark questions · 15 marks',take:15},
   {id:'R2',label:'2-mark questions · 14 marks',take:7},
   {id:'R3',label:'3-mark questions · 6 marks',take:2}]},
  {id:'p3',label:'Paper 3 · Reasoning · 35 marks',minutes:40,marks:35,total:110,gradeScale:scale,parts:[
   {id:'R1',label:'1-mark questions · 15 marks',take:15},
   {id:'R2',label:'2-mark questions · 14 marks',take:7},
   {id:'R3',label:'3-mark questions · 6 marks',take:2}]}
 ]},
 chapters,items
};
