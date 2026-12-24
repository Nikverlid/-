/* Illustrated terrain for the geography board. Every scene is vector, deterministic and decorative. */
function geoTrailWorld(mod, lessonNumber) {
 'use strict';
 const n=Math.max(1,Math.min(36,Number(lessonNumber)||1)), uid='gworld'+n;
 const rand=(()=>{let x=(n*1337)^4753;return()=>{x=(Math.imul(x,1664525)+1013904223)|0;return (x>>>0)/4294967296}})();
 const range=(count,f)=>Array.from({length:count},(_,i)=>f(i)).join('');
 const g=(x,y,s,el)=>'<g transform="translate('+x+' '+y+') scale('+s+')">'+el+'</g>';
 const path=(d,fill,attrs='')=>'<path d="'+d+'" fill="'+fill+'" '+attrs+'/>';
 const poly=(d,fill)=>'<polygon points="'+d+'" fill="'+fill+'"/>';
 const box=(x,y,w,h,fill,attrs='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+fill+'" '+attrs+'/>';
 const circ=(cx,cy,r,fill)=>'<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="'+fill+'"/>';
 const ell=(x,y,rx,ry,fill,opacity=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" opacity="'+opacity+'"/>';
 const line=(d,colour,w=2,attrs='')=>path(d,'none','stroke="'+colour+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" '+attrs);
 const prism=(x,y,w,h,d,front='#b7a785',side='#7f715a',top='#dfd5af')=>box(x,y,w,h,front)+poly([x+w,y,x+w+d,y-d*.5,x+w+d,y+h-d*.5,x+w,y+h].join(' '),side)+poly([x,y,x+d,y-d*.5,x+w+d,y-d*.5,x+w,y].join(' '),top);
 const flat=(x,y,w,d,top,side='#736548')=>poly([x,y,x+w,y,x+w+d,y-d*.5,x+d,y-d*.5].join(' '),top)+poly([x,y,x+w,y,x+w+d,y-d*.5,x+w+d,y-d*.5+3,x+w,y+3,x,y+3].join(' '),side);
 const roof=(x,y,w,d,c='#834a3a',b='#a25d45')=>poly([x-3,y,x+w+3,y,x+w-6,y-12,x+8,y-12].join(' '),c)+poly([x+w+3,y,x+w+d+3,y-d*.5,x+w+d-6,y-12-d*.5,x+w-6,y-12].join(' '),b);
 const tree=(x,y,h,t=0)=>g(x,y,h/42,ell(7,2,18,5,'#182725',.22)+path('M-2 2 0-23 3 2Z','#594f3c')+ (t?path('M-16-11q-6-9 4-14-2-9 8-10 4-11 13-4 9 2 9 11 8 4 3 12-3 10-19 8-11 4-18-3Z','#587b49')+path('M-16-16q-1-8 7-10-1-8 7-8 8-12 15-2-1 6-7 9 3 9-10 11Z','#799b5e'):path('M0-45 8-29 5-29 14-13 9-13 17-2 0-5-17-2-10-13-14-13-5-29-8-29Z','#344f42')+path('M0-45V-7L-17-2l7-11-4 0 9-16-3 0Z','#54765a'))+line('M0 0v-12','#5e563c',1));
 const mound=(x,y,s,c='#9aa779',d='#64746c')=>g(x,y,s,ell(10,0,50,12,'#61766a',.26)+poly('-47,1 -26,-20 -13,-23 5,-47 21,-29 29,-22 51,0',c)+poly('5,-47 9,-21 18,-15 16,-8 51,0 29,-22 21,-29',d)+poly('-9,-28 5,-47 20,-30 14,-28 8,-33 3,-29 -3,-33','#f6e8cd')+line('M-39-1-23-15-9-18 2-29','#f9edc9',1,'opacity=".6"'));
 const bld=(x,y,s=1,c='#b68f65')=>g(x,y,s,ell(24,22,32,8,'#273b35',.20)+prism(2,-1,35,23,14,c,'#6f6354','#d4c492')+roof(2,-1,35,14)+box(9,8,7,5,'#354d4f')+box(18,8,7,5,'#354d4f')+box(28,9,5,13,'#665748')+line('M8 17h17','#eece96',1));
 const grain=(x,y,s)=>g(x,y,s,flat(-51,16,75,27,'#ab8650','#746d42')+
  range(6,i=>line('M'+(-45+i*12)+' 14l22-12','#e5c27b',2)+range(6,j=>{const ax=-44+i*12+j*4,ay=11-j*2.15;return line('M'+ax+' '+ay+'v-6m0 1-3-3m3 1 3-4','#f2d394',1.2)})));
 const road=(x,y,s)=>g(x,y,s,line('M-85 16 73-25','#7e827a',15)+line('M-85 15 73-26','#dcd0af',11)+line('M-85 15 73-26','#fff2c9',1.3,'stroke-dasharray="7 7"'));
 const silo=(x,y,s=1)=>g(x,y,s,ell(18,20,34,8,'#344e44',.2)+range(3,i=>g(i*13,-i*4,1,box(-8,-28,16,51,i%2?'#bfb691':'#cbbf96')+box(3,-27,4,50,'#968c70')+ell(0,23,8,3,'#9b9173')+ell(0,-28,8,4,'#e1d4ae')+line('M-8-19H8m-16 8H8m-16 8H8m-16 8H8m-16 8H8','#a5a083',1)+path('M-8-28 0-39 8-28Z','#9a7958')))+line('M4-39h32v29','#d6c6a1',3));
 const factory=(x,y,s=1,skin=0)=>g(x,y,s,ell(4,21,74,13,'#273b35',.26)+prism(-58,-12,28,34,14,skin?'#9b8e73':'#ad7958','#575b4b','#ccb38b')+
  prism(-27,-3,71,26,16,skin?'#aab0a0':'#b89065','#667062','#c7ba9b')+
  range(4,i=>g(-23+i*17,-3,1,path('M0 0 11-11 17-3v3Z','#675c4d')+line('M0 0 11-11 20-15','#d7c7a6',1.3)+box(4,5,9,6,'#4c6464')+box(4,5,9,1.5,'#e6c27b')))+box(-14,15,37,8,'#625846')+
  g(45,-2,1,path('M-6 10-3-37h9l5 47Z','#867c6b')+box(-3,-34,10,5,'#b67a5f')+ell(1,-37,5,1.8,'#3f514a')+
  path('M-3-41q-13-3-4-10-6-7 1-11 14-6 19 1 12-4 18 2 2 8-10 10-18 0-17 8Z','#aab4a5','opacity=".55"')));
 const waterTank=(x,y,s,c='#bfc9c1')=>g(x,y,s,ell(4,17,28,8,'#345752',.25)+box(-21,-19,42,35,c)+ell(0,16,21,7,c)+box(7,-19,12,35,'#859d98','opacity=".7"')+ell(0,-19,21,7,'#e3dbc0')+ell(0,-19,17,5,c)+line('M-21-9q21 13 42 0m-42 9q21 13 42 0','#69786f',.75)+line('M-9-20h16l-2 32H1v5','#ece1b8',1.4));
 const rails=(x,y,s)=>g(x,y,s,range(3,i=>g(0,i*12,1,line('M-101 0 104-18','#695e4a',10)+line('M-101 0 104-18','#a79872',8,'stroke-dasharray="2 7"')+line('M-101-3 104-21M-101 3 104-15','#dad1ab',1.8))) );
 const train=(x,y,s)=>g(x,y,s,ell(10,10,64,7,'#29413a',.37)+range(7,i=>circ(i*14-43,6,4,'#293b39'))+prism(-43,-9,74,13,12,'#af5847','#603e38','#d58d62')+prism(15,-22,27,25,11,'#416c68','#253f43','#66928b')+box(19,-17,9,7,'#bfdbca')+box(31,-17,7,7,'#a5cbba')+prism(-52,-5,9,11,10,'#c7a471','#786446','#e6c080')+line('M-39-6H12','#e7b276',2)+line('M45-3h10','#daae6f',4));
 const ship=(x,y,s)=>g(x,y,s,ell(5,15,56,11,'#468076',.42)+line('M-60 12q18 5 38 6m54 2 28-8','#c9dad2',1.5)+path('M-55-3 66-11 51 9-28 17Z','#804b40')+path('M-55-3 66-11 47 1-32 9Z','#ccaa78')+line('M-42 7 55-2','#f4e0ac',1.4)+range(4,i=>prism(-27+i*15,-8-i,12,10,6,['#607d70','#ac9165','#938265','#a97157'][i],'#5b6357','#cbc394'))+prism(34,-17,14,15,7,'#dadcc3','#83988d','#f2e7c7')+line('M43-17V-30l11 1','#496a62',1.5));
 const crane=(x,y,s)=>g(x,y,s,line('M-2 19V-38l38 3-33 8m-3 45-7-13h16l-15-10h13l-12-10h10','#414d43',3)+line('M33-34V-11l-2 4H26','#805f47',1.5)+prism(-13,15,23,7,11,'#a48157','#705742','#c1a477'));
 const pit=(x,y,s,c='#ae8d68')=>g(x,y,s,ell(2,7,83,27,'#667055',.26)+
  path('M-82 2-67-17-28-28 44-25 79-10 87 4 51 21-4 23-61 18Z',c)+
  path('M-68 1-53-15-22-21 45-18 68-8 72 3 43 15 0 18-51 12Z','#806e58')+
  path('M-49 2-39-12-14-14 40-12 55-6 51 3 33 11-10 13-34 7Z','#b39b74')+
  path('M-33 0-16-8 33-9 40 0 13 8-12 8Z','#605d54')+
  line('M-77-1-62-14-32-24 39-22 67-13m-130 22 13-14 40-12 55 4 20 7m-100 10 18-13 44 2 10 3','#e5c990',2)+
  range(13,i=>{const x=-37+rand()*74,y=-3+rand()*10;return poly((x-2)+','+y+' '+x+','+(y-2-i%4)+' '+(x+3)+','+y,i%2?'#818878':'#4d514d')}));
 const derrick=(x,y,s)=>g(x,y,s,ell(5,21,39,7,'#304d3e',.27)+line('M-28 17h63','#78634a',4)+line('M-15 17 2-41 20 17M-9 0h24m-20-15h16m-12-13h9M-14 15 16 0-6-15 9-28','#5c6251',2.4)+line('M2-41v-6h10m-9 6 6 58','#d7ba82',1.2)+prism(-30,7,14,11,8,'#b38859','#6c634b','#d3c59a'));
 const pump=(x,y,s)=>g(x,y,s,ell(1,16,39,7,'#304d3e',.29)+line('M-30 15h64','#6b5c45',5)+path('M-10 14 2-13 13 14Z','#777b62')+line('M-26-10 30-23','#a77048',7)+path('M21-24q12-8 17 0l-2 11-10 1Z','#bc8b56')+line('M35-18v30M-17-11v20','#636c59',2)+circ(1,-15,4,'#c9b181')+circ(-18,10,4,'#c09152'));
 const pipe=(x,y,s,c='#91b6aa')=>g(x,y,s,line('M-99 12h42l34-14h102l27-14','#394c43',5.5)+line('M-99 10h42l34-14h102l27-14',c,4)+range(6,i=>line('M'+(-85+32*i)+' '+(i<2?9:-5)+'v12','#625f50',3)));
 const tower=(x,y,s)=>g(x,y,s,ell(6,23,20,5,'#415649',.24)+line('M-13 22 0-50 13 22M-10 9 8-6-5-18 4-33M10 9-8-6 5-18-4-33M-27-24H27M-21-35h42m-35-9h28M-27-24v6m54-6v6m-48-17v6m42-6v6','#54685b',2.1)+line('M-28-24H28M-21-35h42m-35-9h28','#bac39c',1));
 const dam=(x,y,s)=>g(x,y,s,ell(0,3,83,27,'#679c97',.9)+ell(10,-1,68,22,'#76aaa7',.8)+prism(-58,-4,105,14,17,'#aba98d','#657970','#d9cdab')+range(8,i=>g(-55+i*13,1,1,box(0,0,4,8,'#5e716b')+line('M2 9 3 17 9 20','#d2e3d3',1.8)))+prism(-35,-15,16,11,13,'#bca98a','#77877a','#e2ccb0'));
 const turbine=(x,y,s,phase=0)=>g(x,y,s,ell(8,13,30,6,'#416456',.27)+path('M-4 14-2-33 2-33 4 14Z','#f1e7ca')+path('M0-33h2l2 47H1Z','#a4aca0')+'<g transform="translate(0 -33) rotate('+phase+')">'+range(3,i=>'<g transform="rotate('+(i*120)+')">'+path('M-2 2-5-14-1-36 3-38 2-17 3-3Z','#f8efd2')+line('M0-4-1-19 2-35','#b7bda9',.7)+'</g>')+circ(0,0,4,'#d7c79f')+circ(0,0,2,'#faf1d5')+'</g>');
 const panel=(x,y,s)=>g(x,y,s,ell(0,12,27,7,'#416456',.27)+line('M-13 3v11m26-11v11','#827b62',2)+poly('-22,3 12,3 22,-15 -12,-15','#3d636b')+line('M-22 3h34l10-18h-34zM-17-6h34m-27 9 10-18M1 3l10-18','#b9cebb',1));
 const furnace=(x,y,s)=>g(x,y,s,ell(4,18,54,10,'#544936',.3)+prism(-46,3,71,17,14,'#96816a','#524f49','#c2ad92')+path('M-23 14-18-10-12-23v-23h22v24L19-9 24 14Z','#826f63')+path('M-20 12-15-8-8-24v-19H1v55Z','#b49172')+line('M-16-5h34m-36 8h38m-32-24h23m-23-9h23m-23-8h23','#4d514b',1.5)+line('M4-47q0-12 12-11h20v48H20','#736a60',6)+line('M4-48q0-10 12-10h18v46h-12','#afa18a',2)+box(-8,6,16,9,'#744331')+path('M-7 14q-1-4 4-4L1 3l3 6 3-1 3 6Z','#f9a551')+line('M5 15h20l9 5','#df7846',3)+line('M39 17v-49h14v47m-14-35h14m-14 14h14m-14 14h14','#88775c',2.2));
 const mill=(x,y,s)=>g(x,y,s,ell(3,19,62,11,'#3d4d43',.3)+prism(-49,2,94,17,16,'#7f8e83','#4b615c','#adaf93')+range(3,i=>g(-39+i*28,0,1,prism(0,-12,15,18,12,'#8e9c90','#516760','#c0c5ad')+circ(14,-4,5,'#485953')+circ(14,-4,2,'#9eac98')))+poly('-49,7 35,7 48,1 -36,1','#d28556')+line('M-44 5h79','#f9b772',2.4));
 const ore=(x,y,s,c='#a3755e')=>g(x,y,s,ell(8,10,45,10,'#42594e',.27)+range(10,i=>{const x=-35+(i%5)*15+rand()*5,y=7-Math.floor(i/5)*9,sz=10+rand()*5;return poly((x-sz)+','+y+' '+(x-3)+','+(y-sz)+' '+(x+6)+','+(y-sz+3)+' '+(x+sz)+','+(y-2)+' '+(x+4)+','+(y+4),i%2?c:'#827368')+poly((x-3)+','+(y-sz)+' '+(x+6)+','+(y-sz+3)+' '+(x+4)+','+(y+4)+' '+x+','+y,'#674f49')}));
 const blocks=(x,y,s)=>g(x,y,s,ell(2,15,56,12,'#40554d',.25)+range(3,i=>g(-34+i*27,1-i*3,1,prism(0,0,25,8,11,'#a2b3ad','#617e7c','#cfdbce')+prism(2,-7,22,7,11,'#b7c8be','#698886','#e0e5d0')+prism(5,-13,17,6,10,'#bccaab','#778e87','#eff0d6'))));
 const workshop=(x,y,s)=>g(x,y,s,factory(0,0,1,1)+crane(60,-5,.9)+prism(24,6,25,8,10,'#b59768','#675846','#d4c39f')+line('M-46 9h12m-12 5h12','#deb981',1.7));
 const compass=(x,y)=>g(x,y,1,'<g opacity=".63">'+circ(0,0,24,'none').replace('/>',' stroke="#e4dbac" stroke-width="1.2"/>')+circ(0,0,17,'none').replace('/>',' stroke="#e4dbac" stroke-width=".6"/>')+poly('0,-31 5,-5 31,0 5,5 0,31 -5,5 -31,0 -5,-5','#e7d79e')+poly('0,-31 5,-5 0,0 -5,-5','#355347')+poly('31,0 5,5 0,0 5,-5','#355347')+poly('0,31 -5,5 0,0 5,5','#355347')+poly('-31,0 -5,-5 0,0 -5,5','#355347')+circ(0,0,3,'#e4db9f')+'</g>');
 const worlds={
  crop:{ground:['#809468','#4c714f','#cad39a'],river:1,features:[()=>grain(340,132,1.3)+grain(662,130,1.2),()=>grain(177,239,1.45)+silo(402,234,1.1)+bld(811,228,.8),()=>bld(355,340,.9)+factory(656,336,.72),()=>road(510,443,1)+bld(202,440,1),()=>grain(200,557,1.25)+silo(620,551,.7)]},
  sea:{ground:['#849079','#4f7c74','#c4cba3'],river:2,features:[()=>bld(319,129,.8)+bld(617,126,.86)+bld(660,119,.7),()=>road(295,238,.8)+crane(677,238,.78),()=>ship(501,346,1.02)+crane(585,332,.8),()=>ship(267,374,.84)+crane(806,441,.9),()=>ship(737,179,1.12)+rails(792,552,.64)]},
  cargo:{ground:['#879179','#64755a','#bfc9a2'],river:0,features:[()=>workshop(340,127,.77)+bld(704,129,.8),()=>road(185,241,1.02)+blocks(547,236,.92),()=>workshop(241,342,1)+factory(683,336,.91),()=>blocks(495,442,.9)+crane(813,442,.78),()=>bld(328,549,1)+road(658,553,1.1)]},
  survey:{ground:['#a2996d','#5f7857','#d7c58c'],river:1,features:[()=>mound(253,139,.8)+mound(667,130,.83),()=>bld(326,236,.9)+road(664,238,1),()=>grain(265,344,1.25)+silo(610,337,.87),()=>road(171,441,.75)+factory(750,441,.83),()=>compass(502,548)+bld(814,548,.89)]},
  coal:{ground:['#8c8d75','#4d6058','#beb390'],river:0,features:[()=>mound(252,140,.9)+pit(656,127,.85,'#897964'),()=>pit(318,235,1.15,'#92846a')+rails(688,237,.85),()=>rails(544,344,1.5)+train(552,330,1),()=>ore(177,444,.96,'#60665a')+furnace(810,446,.82),()=>factory(430,550,.95)+rails(784,548,.65)]},
  oil:{ground:['#978f6d','#5b725f','#d3c49a'],river:1,features:[()=>derrick(348,130,.92)+pump(710,128,.94),()=>pump(191,234,.92)+pipe(403,234,.9)+derrick(809,237,.73),()=>waterTank(356,335,.9)+waterTank(398,336,.77)+pipe(697,334,1.2),()=>factory(205,441,.9)+crane(795,445,.78),()=>pipe(393,549,.83)+ship(522,550,.85)]},
  gas:{ground:['#82968d','#51736d','#c3d1b3'],river:1,features:[()=>mound(341,137,.92)+derrick(617,127,.9),()=>pipe(298,238,1.15)+waterTank(689,233,1),()=>waterTank(205,338,.86)+waterTank(268,334,.9)+factory(746,336,.69,true),()=>pipe(510,442,1.55)+tower(817,447,.7),()=>bld(197,548,1)+bld(263,548,.72)+pipe(660,548,.9)]},
  grid:{ground:['#799493','#507568','#b7c8a9'],river:2,features:[()=>dam(395,132,.95)+tower(677,130,.73),()=>tower(199,236,.82)+factory(773,233,.8),()=>dam(513,340,1.13),()=>tower(339,445,.82)+tower(655,443,.72)+line('M339 416q154 27 316 5','#c6c6a9',1.8),()=>tower(181,549,.73)+bld(533,553,1)+bld(608,547,.83)]},
  wind:{ground:['#89a079','#537e72','#c5d89c'],river:2,features:[()=>turbine(244,133,.78,18)+turbine(337,130,.89,52)+turbine(661,131,.73,89),()=>range(4,i=>panel(240+i*51,231+(i%2)*6,.74))+turbine(790,235,.81,33),()=>dam(482,337,.84)+turbine(746,338,.83,-29),()=>turbine(258,446,.74,44)+range(4,i=>panel(614+i*54,444,.82)),()=>bld(339,548,.76)+tower(697,554,.77)]},
  energy:{ground:['#819481','#546d61','#c3c6a0'],river:1,features:[()=>pit(268,129,.85)+derrick(717,132,.76),()=>pump(203,232,.88)+waterTank(532,231,.89),()=>dam(361,335,.88)+turbine(747,340,.78,32),()=>tower(321,449,.83)+factory(676,444,.81,true),()=>tower(186,551,.68)+bld(611,548,.85)+bld(675,545,.86)]},
  ores:{ground:['#998d77','#5a6d60','#ceb995'],river:1,features:[()=>mound(330,139,.83)+pit(674,128,.91),()=>ore(229,234,1.12)+rails(640,241,.97),()=>pit(342,336,.78)+furnace(730,341,.92),()=>factory(329,441,.82)+train(692,441,.82),()=>crane(244,551,.79)+ship(536,550,.86)]},
  steel:{ground:['#a48e75','#636c5e','#d6ba8b'],river:0,features:[()=>ore(238,127,1.24,'#ad7059')+furnace(670,130,.91),()=>furnace(306,236,1.05)+factory(702,232,.79),()=>rails(470,344,1.56)+train(491,326,1.02),()=>rails(677,445,1)+train(678,430,.86)+crane(819,442,.83),()=>mill(338,554,1.14)+blocks(697,550,1.23)]},
  alum:{ground:['#8d9b8a','#5b7971','#c4d2b1'],river:1,features:[()=>pit(338,131,1.02,'#a78061')+ore(677,126,.85,'#b68460'),()=>factory(327,232,.98,true)+pipe(689,235,.83),()=>dam(328,340,.8)+tower(657,339,.74),()=>workshop(357,442,.8)+mill(691,442,.88),()=>blocks(320,544,1.11)+blocks(693,550,1.18)]},
  factory:{ground:['#8c9d77','#536f5f','#c6cd98'],river:0,features:[()=>factory(293,132,.83,true)+workshop(674,130,.82),()=>workshop(337,232,.82)+blocks(682,234,1.06),()=>rails(434,344,1.3)+train(426,327,.9),()=>workshop(357,444,.9)+mill(710,443,.91),()=>workshop(475,551,1.01)+crane(783,549,.7)]},
  rail:{ground:['#928f70','#546f5f','#cdc49a'],river:1,features:[()=>rails(335,136,.95)+train(329,121,.86)+bld(657,126,.9),()=>rails(415,240,1.75)+train(431,229,.93)+crane(816,236,.83),()=>factory(342,337,.82,true)+rails(688,340,1.03),()=>rails(334,448,1.07)+train(329,436,.9)+factory(676,440,.81,true),()=>mound(220,560,.86)+rails(664,552,1.05)+train(665,539,.91)]}
 };
 const grove=(x,y,s)=>g(x,y,s,range(13,i=>tree(((i*19)%105)-52,((i*11)%24)-5,25+(i*7)%29,i%4===0)));
 const samples={
  chem:[['#7c9786','#41675d','#c3d6af'],1,[()=>ore(255,132,1)+waterTank(637,135,.95),()=>pipe(358,237,1.2)+factory(757,234,.95,true),()=>waterTank(223,341,1)+waterTank(277,336,.86)+factory(634,338,.94),()=>tower(325,445,1)+pipe(670,442,1.2),()=>rails(479,544,1.6)+train(493,537,1)]],
  forest:[['#7f9a68','#325e50','#c0d29a'],2,[()=>grove(280,124,1.7)+grove(690,125,1.5),()=>grove(181,233,1.35)+road(370,230,1.1),()=>factory(322,340,.85)+grove(730,336,1.6),()=>ship(468,441,.87)+crane(753,446,.87),()=>grove(229,546,1.5)+bld(630,549,1)]],
  mixed:[['#8d9270','#476b58','#cbd29e'],1,[()=>grove(286,132,1.3)+ore(643,133,1),()=>factory(313,235,.85)+pipe(660,235,.95),()=>waterTank(293,335,.94)+workshop(699,336,.8),()=>rails(430,443,1.5)+train(469,432,1),()=>grove(215,548,1.38)+bld(688,549,.92)]],
  food:[['#999b66','#63794e','#eed39b'],0,[()=>grain(340,132,1.4)+silo(659,131,.96),()=>silo(247,237,1.4)+road(663,231,1.1),()=>factory(298,333,.9,true)+workshop(675,335,.77),()=>road(342,444,1.16)+blocks(684,442,.9),()=>bld(309,552,1)+bld(623,549,1)]],
  transport:[['#8b9b8d','#4d7580','#bacdac'],2,[()=>road(311,136,1.38)+bld(687,134,.8),()=>rails(411,239,1.64)+train(417,228,1),()=>ship(301,341,1.14)+crane(710,332,1),()=>blocks(223,441,1)+rails(685,446,1.1),()=>bld(259,550,.85)+factory(677,545,1,true)]],
  comms:[['#84a085','#456a65','#c9d6a5'],1,[()=>tower(257,128,1)+tower(672,127,.85),()=>bld(252,233,1)+tower(677,233,.88),()=>line('M270 331Q490 279 699 332','#cfdfcd',2,'stroke-dasharray="6 7"')+tower(252,340,.92)+tower(714,337,1),()=>road(346,444,1)+bld(692,440,.95),()=>bld(300,551,1)+tower(668,548,.84)]],
  policy:[['#879b88','#577667','#cbd5ac'],0,[()=>bld(277,138,1)+road(674,130,1),()=>road(375,232,1.15)+tower(688,231,1),()=>factory(287,342,1,true)+workshop(692,339,.83),()=>rails(363,444,1.31)+train(347,434,.9),()=>bld(232,546,.96)+grove(674,546,1.3)]],
  ecology:[['#7c9b80','#426d67','#cde1a7'],2,[()=>factory(288,133,.92)+road(683,131,1.16),()=>waterTank(279,234,1)+waterTank(623,227,1.22),()=>dam(465,340,.88)+grove(728,337,1.22),()=>pipe(277,440,1)+grove(688,440,1.38),()=>grove(264,549,1.55)+grove(687,548,1.58)]],
  north:[['#729498','#406473','#bed2c8'],2,[()=>mound(267,132,.95,'#b1b9a2','#6e8385')+mound(666,134,.8,'#aebeb4','#687d7d'),()=>grove(279,237,1.13)+ship(666,233,.98),()=>bld(254,336,1)+crane(684,334,.9),()=>rails(404,444,1.42)+train(410,432,.81),()=>grove(269,550,1.4)+ship(680,548,1.07)]],
  population:[['#89a08b','#587977','#d4d7ae'],2,[()=>bld(263,133,1.07)+bld(664,128,1.17),()=>bld(233,231,1)+bld(290,239,.86)+road(654,238,.92),()=>ship(391,337,.97)+crane(678,333,.9),()=>bld(231,444,1.08)+bld(692,446,1.03),()=>grove(294,548,1.27)+bld(699,548,.9)]]
 };
 const v=samples[mod],scene=v?{ground:v[0],river:v[1],features:v[2]}:worlds[mod]??worlds.survey;
 const [hi,low,buff]=scene.ground;
 const mesa=range(16,i=>{
  const y=15+i*44,x=(i*157)%680-100,h=32+rand()*53,w=220+rand()*240;
  return path('M'+x+' '+y+'q'+(w*.22)+' '+(-h)+' '+(w*.45)+' '+(-h*.25)+'t'+(w*.55)+' 0l-18 25q-'+(w*.4)+' 15-'+(w*.53)+' 9t-'+(w*.47)+' 0Z',i%3?buff:low,'opacity="'+(i%3?.13:.25)+'"');
 });
 const contours=range(8,j=>range(7,i=>{
  const x=-166+j*228,y=43+(j%3)*218,s=60+i*13;
  return line('M'+(x-s*2)+' '+(y+s*.13)+'q'+s+' '+(-s*.5)+' '+(s*1.25)+' '+(-s*.18)+'t'+(s*1.44)+' -8t'+(s*.8)+' 16q'+(-s*.42)+' '+(s*.24)+' '+(-s*1.19)+' '+(s*.13)+'t'+(-s*1.17)+' 3t'+(-s*1.14)+' -1Z',i%2?'#e1d6a5':'#3e5b4e',.8,'opacity="'+(i%2?.28:.34)+'"');
 }));
 const r=scene.river===2?'M-65 372Q78 273 204 312T427 378Q519 384 575 302T693 192Q825 165 879 111T1041 21':'M533-70Q574 47 537 117T463 220Q421 286 508 339T589 425Q599 481 545 526T552 729';
 const water=scene.river?line(r,'#b6b992',scene.river===2?64:40,'opacity=".65"')+line(r,'#446f68',scene.river===2?47:29,'opacity=".78"')+line(r,'#629691',scene.river===2?41:24,'opacity=".95"')+line(r,'#a7c7b4',scene.river===2?31:16,'opacity=".27"')+line(r,'#c7d7bd',1.1,'opacity=".52" stroke-dasharray="14 38"'):'';
 const brush=range(38,i=>{
  const r=Math.floor(i/8),x=37+(i%8)*136+(rand()-.5)*68,y=125+r*106+(rand()-.5)*29;
  return range(2+(i%3),j=>tree(x+(j-1)*11+(rand()-.5)*11,y+(rand()-.5)*12,11+rand()*17,(i+j)%3===0));
 });
 const yards=mod==='steel'?range(3,i=>g([663,382,656][i],[134,232,548][i],[1,1.35,1.15][i],
  flat(-105,10,177,49,'#786e5d','#5f5c52')+flat(-99,8,168,45,'#9b8a73','#837661')+line('M-97 6H69l44-21M-82-2h167','#c7aa83',1,'opacity=".68"'))):'';
 const ink=range(135,i=>{
  const x=rand()*1000,y=rand()*680,w=1+rand()*5;
  return i%7===0?poly((x-w)+','+y+' '+x+','+(y-w)+' '+(x+w)+','+y+' '+x+','+(y+2),'#475c48'):line('M'+x+' '+y+'l'+w+' -1',i%3?'#e4d7a8':'#3e5b4e',.65,'opacity=".43"');
 });
 return '<svg class="gg-world" viewBox="0 0 1000 680" preserveAspectRatio="none" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg"><defs>'+
 '<linearGradient id="'+uid+'bg" x1="0%" y1="0%" x2="89%" y2="100%"><stop stop-color="'+buff+'"/><stop offset=".37" stop-color="'+hi+'"/><stop offset="1" stop-color="'+low+'"/></linearGradient>'+
 '<radialGradient id="'+uid+'edge"><stop offset=".55" stop-color="#293c33" stop-opacity="0"/><stop offset="1" stop-color="#263b33" stop-opacity=".47"/></radialGradient>'+
 '<pattern id="'+uid+'grain" width="17" height="19" patternUnits="userSpaceOnUse"><path d="M2 5h1.7m9 8h1.1m-9 4h1.3" stroke="#f4e4b7" opacity=".3" stroke-width=".65"/><path d="M10 6h1m-9 6h2" stroke="#2b483c" opacity=".27" stroke-width=".76"/></pattern></defs>'+
 box(0,0,1000,680,'url(#'+uid+'bg)')+mesa+contours+water+box(0,0,1000,680,'url(#'+uid+'edge)')+box(0,0,1000,680,'url(#'+uid+'grain)')+ink+brush+yards+
 scene.features.map(f=>f()).join('')+
 '<rect x="14" y="13" width="972" height="654" rx="7" fill="none" stroke="#e8d9a9" stroke-width="1" opacity=".49"/><rect x="20" y="19" width="960" height="642" rx="5" fill="none" stroke="#e8d9a9" stroke-width=".75" opacity=".25"/>'+compass(950,626)+'</svg>';
}
