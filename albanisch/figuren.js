/* ---------- Farben, Zeichen-Helfer, Figuren ---------- */
const I = '#2a1420';
const FARBEN = {
  r: ['#e6392c', '#a8211b', 'rot', 'e kuqe', 'red'],
  o: ['#ff8a2b', '#cc5d0b', 'orange', 'portokalli', 'orange'],
  g: ['#ffd23a', '#d99a10', 'gelb', 'e verdhë', 'yellow'],
  n: ['#4fb04a', '#2c7836', 'grün', 'e gjelbër', 'green'],
  b: ['#2f86ea', '#1b559f', 'blau', 'blu', 'blue'],
  l: ['#9a5fd0', '#653590', 'violett', 'vjollcë', 'purple'],
  p: ['#ff93bb', '#d95a88', 'rosa', 'rozë', 'pink'],
  u: ['#a0683c', '#6b3f1f', 'braun', 'kafe', 'brown'],
  w: ['#ffffff', '#cdd5de', 'weiss', 'e bardhë', 'white'],
  s: ['#47424f', '#221f29', 'schwarz', 'e zezë', 'black'],
  a: ['#a9b1bb', '#747d88', 'grau', 'gri', 'grey']
};
const N0 = 'stroke="none"';
const P = (d, f, x = '') => `<path d="${d}" fill="${f}" ${x}/>`;
const E = (x, y, a, b, f, z = '') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${z}/>`;
const R = (x, y, w, h, q, f, z = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}" ${z}/>`;
const Z = (d, w = 3, c = I) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const AU = (a, b, y, r = 4) => [a, b].map(x => E(x, y, r, r * 1.15, I, N0) + E(x + r * .35, y - r * .45, r * .35, r * .35, '#fff', N0)).join('');
const GL = d => Z(d, 4, 'rgba(255,255,255,.75)');

/* id, de, sq, en, Gruppe, Farben, Zone, Rätsel de/sq/en, Zeichnung(c = Farbe, d = Schatten) */
const FIG = [
['ball','der Ball','Top','Ball','spiel','rognblp','gw','Er rollt und springt','Rrokulliset dhe kërcen','It rolls and bounces',
 (c,d)=>E(50,58,37,37,c)+P('M50 21a37 37 0 0 1 0 74q22-36 0-74z',d,N0+' opacity=".55"')+P('M15 48Q50 66 85 48q3 9 1 20Q50 86 14 68q-2-10 1-20z','#fff')+GL('M26 40q6-10 16-12')],
['ballon','der Ballon','Tullumbace','Balloon','fest','rognblp','fg','Innen ist nur Luft','Brenda ka vetëm ajër','There is only air inside',
 (c,d)=>Z('M50 74q-9 10 1 22',2.5)+E(50,38,29,34,c)+P('M50 72l-7 9h14z',d)+GL('M33 34q1-13 12-18')],
['drachen','der Drachen','Balonë','Kite','spiel','rognblp','fg','Er braucht Wind und eine Schnur','I duhet erë dhe një fije','It needs wind and a string',
 (c,d)=>Z('M50 76q-14 8-2 13t0 9',2.5)+P('M50 5L82 38 50 78 18 38Z',c)+P('M50 5L82 38 50 78Z',d,N0+' opacity=".6"')+Z('M50 5V78M18 38H82',2.5)+P('M38 88l-9-5v10zM38 88l9-5v10z','#fff','stroke-width="2"')],
['auto','das Auto','Makinë','Car','fahr','rognblps','g','Es hat vier Räder und eine Hupe','Ka katër rrota dhe bori','It has four wheels and a horn',
 (c,d)=>P('M5 80V62q0-8 10-10l13-3 11-16q3-5 9-5h20q7 0 10 5l9 16q9 2 9 12v19z',c)+P('M5 72h91v8H5z',d,N0)+P('M36 49l8-12q1-2 4-2h6v14zM60 35h8q4 0 5 2l6 12H60z','#d6f1ff')+E(27,82,12,12,I)+E(27,82,5,5,'#d5d9de',N0)+E(74,82,12,12,I)+E(74,82,5,5,'#d5d9de',N0)+E(91,62,4,5,'#fff3b0','stroke-width="2"')],
['zug','der Zug','Tren','Train','fahr','rnbsl','g','Er fährt auf Schienen','Ecën mbi shina','It runs on rails',
 (c,d)=>R(16,18,12,24,2,d)+R(12,14,20,8,3,I)+R(10,40,52,34,8,c)+R(54,16,34,58,4,c)+R(61,25,20,20,3,'#d6f1ff')+P('M10 62h78v12H10z',d,N0)+R(49,10,44,9,4,d)+[24,48,74].map(x=>E(x,82,11,11,I)+E(x,82,4,4,'#d5d9de',N0)).join('')+E(12,54,5,5,'#fff3b0')],
['schiff','das Schiff','Anije','Ship','fahr','rbnow','wg','Es schwimmt und hat ein Segel','Noton dhe ka vela','It floats and has a sail',
 (c,d)=>Z('M50 8v58',5)+P('M46 12v44H16q22-14 30-44z','#fff')+P('M55 20v36h27q-6-24-27-36z',d)+P('M6 64h88q-4 26-20 28H26Q10 90 6 64z',c)+P('M10 76h80q-6 15-16 16H26Q15 90 10 76z',d,N0+' opacity=".7"')],
['rakete','die Rakete','Raketë','Rocket','fahr','rowbl','fg','Sie fliegt bis zum Mond','Fluturon deri në Hënë','It flies to the moon',
 (c,d)=>P('M38 76q2 14 12 22 10-8 12-22z','#ffb52e')+P('M32 48L14 70v14l20-10zM68 48l18 22v14L66 74z',d)+P('M50 3q26 24 18 74H32Q24 27 50 3z',c)+P('M50 3q26 24 18 74H56Q62 30 50 3z',d,N0+' opacity=".45"')+E(50,38,10,10,'#d6f1ff')],
['flugzeug','das Flugzeug','Aeroplan','Plane','fahr','rbowg','fg','Es hat Flügel, ist aber kein Vogel','Ka krahë, por nuk është zog','It has wings but is no bird',
 (c,d)=>P('M12 26l12 0 12 22-18 0z',d)+P('M10 52q0-10 12-10h50q20 2 22 16-2 12-22 12H32q-22 0-22-18z',c)+P('M46 58h20L48 88H36z',d)+P('M74 46q12 2 15 10H74z','#d6f1ff')+[34,46,58].map(x=>E(x,51,3.4,3.4,'#d6f1ff','stroke-width="2"')).join('')],
['teddy','der Teddy','Arush','Teddy','spiel','uopa','g','Er ist weich und schläft bei dir im Bett','Është i butë dhe fle me ty','It is soft and sleeps in your bed',
 (c,d)=>E(26,18,11,11,c)+E(74,18,11,11,c)+E(22,66,11,14,c)+E(78,66,11,14,c)+E(32,88,14,9,d)+E(68,88,14,9,d)+E(50,70,26,25,c)+E(50,73,15,16,'#ffe9cf',N0)+E(50,34,30,27,c)+E(50,43,13,10,'#ffe9cf',N0)+E(50,39,5,3.6,I,N0)+Z('M50 42v4q-4 5-8 2M50 46q4 5 8 2',2.4)+AU(38,62,31)],
['ente','die Ente','Rosë','Duck','tier','g','wg','Sie schnattert und mag Wasser','Bën ga-ga dhe e do ujin','It quacks and loves water',
 (c,d)=>P('M12 60q10 8 24 2 6-6 4-18-2-26 20-28 20 0 22 20 0 10-6 16 18 6 18 20-2 20-30 22H42Q14 92 12 60z',c)+P('M44 68q18 14 34-2-2 20-20 18-14-2-14-16z',d)+P('M80 32q14-2 16 5-4 8-17 5z','#ff8a2b')+E(66,32,4.5,5,I,N0)+E(67.5,30,1.6,1.6,'#fff',N0)],
['fisch','der Fisch','Peshk','Fish','tier','robgpl','w','Er atmet unter Wasser','Merr frymë nën ujë','It breathes under water',
 (c,d)=>P('M70 54l24-20q-6 20 0 42z',d)+P('M40 30q14-14 26 0z',d)+P('M6 56q14-28 42-28 20 0 28 26-8 28-30 28-26 0-40-26z',c)+P('M34 32q10 24 0 48',"none")+P('M46 52q12-2 14 6-6 10-16 4z',d)+E(22,50,6,7,'#fff')+E(21,51,3,3.6,I,N0)+Z('M10 62q6 4 10 1',2.4)],
['vogel','der Vogel','Zog','Bird','tier','rbgn','fg','Er singt und baut ein Nest','Këndon dhe ndërton fole','It sings and builds a nest',
 (c,d)=>Z('M44 82v12M56 82v12',3)+P('M78 56l18-10-4 22-14 4z',d)+E(50,54,32,30,c)+E(44,64,18,17,'#fff3d8',N0)+P('M54 48q22-2 26 14-16 10-26-2z',d)+P('M20 46L4 52l16 8z','#ff9d2b')+AU(33,33,42,5)+P('M44 24q-2-14 8-14 0 8-2 14z',d)],
['katze','die Katze','Mace','Cat','tier','osaw','g','Sie schnurrt und fängt Mäuse','Mërrit dhe gjuan minj','It purrs and catches mice',
 (c,d)=>P('M70 88q26 2 20-24-2-10-9-8 6 18-12 18z',d)+P('M28 92q-4-40 22-40t24 40z',c)+P('M20 10l16 12h28L80 10q6 20 2 32-6 18-32 18T18 42q-4-12 2-32z',c)+P('M24 17l9 8-9 8zM76 17l-9 8 9 8z','#ffb5c8',N0)+P('M46 42h8l-4 5z','#e0557d',N0)+Z('M50 47q-4 6-8 2M50 47q4 6 8 2M14 40l14 3M86 40l-14 3',2.2, c==='#47424f'?'#fff':I)+E(37,34,6,7,'#ffe27a')+E(63,34,6,7,'#ffe27a')+E(37,34,2,5,I,N0)+E(63,34,2,5,I,N0)],
['falter','der Schmetterling','Flutur','Butterfly','tier','oblpg','fg','Früher war er eine Raupe','Më parë ishte vemje','It used to be a caterpillar',
 (c,d)=>P('M48 48Q30 8 10 20 0 44 26 54zM52 48Q70 8 90 20q10 24-16 34z',c)+P('M48 54Q18 56 20 78q16 16 28-14zM52 54q30 2 28 24-16 16-28-14z',d)+E(24,34,7,8,'#fff',N0+' opacity=".7"')+E(76,34,7,8,'#fff',N0+' opacity=".7"')+R(45,34,10,44,5,I,N0)+Z('M48 34Q44 18 36 16M52 34Q56 18 64 16',2.5)],
['schnecke','die Schnecke','Kërmill','Snail','tier','upbo','g','Sie trägt ihr Haus auf dem Rücken','E mban shtëpinë në shpinë','It carries its house on its back',
 (c,d)=>P('M6 92q2-10 16-10h38q10-4 10-26 0-10 11-10t11 14q0 30-22 32z','#ffe0b0')+Z('M76 48l-4-14M85 48l6-13',3)+E(72,32,3.5,3.5,I,N0)+E(92,33,3.5,3.5,I,N0)+E(38,56,29,28,c)+Z('M38 58q-6-8 3-11 12 0 11 13-4 14-18 12-15-5-12-21',3.4,d)+Z('M80 66q4 3 7 0',2.4)],
['kaefer','der Marienkäfer','Mollëkuqe','Ladybird','tier','r','g','Er hat Punkte und bringt Glück','Ka pika dhe sjell fat','It has dots and brings luck',
 (c,d)=>Z('M40 26Q34 12 26 12M60 26q6-14 14-14M16 52L5 46M16 70L5 76M84 52l11-6M84 70l11 6',3)+E(50,34,20,16,I)+E(50,62,35,32,c)+P('M50 30a35 32 0 0 1 0 64z',d,N0+' opacity=".45"')+Z('M50 31v62',3)+[[33,50,6],[31,72,7],[67,50,6],[69,72,7]].map(q=>E(q[0],q[1],q[2],q[2],I,N0)).join('')+E(42,30,3.6,4,'#fff',N0)+E(58,30,3.6,4,'#fff',N0)],
['frosch','der Frosch','Bretkosë','Frog','tier','n','gw','Er quakt und hüpft weit','Bën kua-kua dhe kërcen larg','It croaks and jumps far',
 (c,d)=>E(18,82,15,12,d)+E(82,82,15,12,d)+E(50,66,34,28,c)+E(50,76,22,16,'#e2f5b8',N0)+E(31,32,13,13,c)+E(69,32,13,13,c)+E(31,31,7,8,'#fff',N0)+E(69,31,7,8,'#fff',N0)+E(32,32,3.6,4.4,I,N0)+E(68,32,3.6,4.4,I,N0)+Z('M30 56q20 16 40 0',3)],
['hase','der Hase','Lepur','Rabbit','tier','wuap','g','Er hat lange Ohren und mag Rüebli','Ka veshë të gjatë dhe do karota','It has long ears and loves carrots',
 (c,d)=>P('M36 34Q22 4 32 4q12 2 13 28zM64 34Q78 4 68 4 56 6 55 32z',c)+P('M36 28q-6-16-3-18 5 2 7 17zM64 28q6-16 3-18-5 2-7 17z','#ffb5c8',N0)+E(50,76,25,20,c)+E(50,46,25,21,c)+E(33,92,11,5,d)+E(67,92,11,5,d)+P('M46 48h8l-4 5z','#e0557d',N0)+R(46,56,8,7,1,'#fff','stroke-width="2"')+AU(39,61,42)],
['eule','die Eule','Buf','Owl','tier','ual','fg','Sie ist in der Nacht wach','Rri zgjuar natën','It is awake at night',
 (c,d)=>P('M20 14q12 8 30 8t30-8q8 20 6 46-4 32-36 32T14 60q-2-26 6-46z',c)+P('M16 52q12 10 10 32-10-8-10-32zM84 52q-12 10-10 32 10-8 10-32z',d)+E(50,72,17,17,'#ffe9cf',N0)+E(35,40,14,14,'#fff')+E(65,40,14,14,'#fff')+E(36,41,6,6.5,I,N0)+E(64,41,6,6.5,I,N0)+P('M44 50h12l-6 11z','#ff9d2b')+Z('M40 92v5M60 92v5',4,'#cc5d0b')],
['krabbe','die Krabbe','Gaforre','Crab','tier','ro','gw','Sie läuft seitwärts','Ecën anash','It walks sideways',
 (c,d)=>Z('M22 74L8 82M24 82l-12 12M78 74l14 8M76 82l12 12',4)+Z('M24 58L14 44M76 58l10-14',5)+P('M14 46Q0 36 8 20l6 10 8-10q8 16-8 26zM86 46q14-10 6-26l-6 10-8-10q-8 16 8 26z',c)+E(50,68,34,23,c)+P('M18 74q32 20 64 0-6 17-32 17T18 74z',d,N0+' opacity=".6"')+Z('M40 48V36M60 48V36',3)+E(40,33,6,6,'#fff')+E(60,33,6,6,'#fff')+E(41,33,2.6,3,I,N0)+E(59,33,2.6,3,I,N0)+Z('M40 68q10 8 20 0',3)],
['apfel','der Apfel','Mollë','Apple','essen','rgn','g','Er wächst am Baum','Rritet në pemë','It grows on a tree',
 (c,d)=>Z('M50 32q0-14 8-22',4,'#6b3f1f')+P('M56 18q14-14 28-4-10 16-28 4z','#4fb04a')+P('M50 32q18-10 32 6 10 30-14 54-10 6-18 1-8 5-18-1Q8 68 18 38q14-16 32-6z',c)+P('M74 32q18 26-8 60Q90 72 82 38z',d,N0+' opacity=".6"')+GL('M25 46q4-7 10-8')],
['banane','die Banane','Banane','Banana','essen','g','g','Affen lieben sie','Majmunët e duan shumë','Monkeys love it',
 (c,d)=>P('M74 8l10 3q0 10 2 20 6 44-36 58-26 8-40-6l3-8Q60 80 72 32z',c)+P('M84 30q4 40-34 54-20 6-38-4l-2 3q14 14 40 6 42-14 36-58z',d,N0)+P('M74 8l10 3-1 9-9-2z','#6b3f1f')+P('M10 83l3-8 5 2-3 9z','#6b3f1f')],
['erdbeere','die Erdbeere','Luleshtrydhe','Strawberry','essen','r','g','Süss, mit vielen kleinen Kernen','E ëmbël, me shumë fara të vogla','Sweet, with many tiny seeds',
 (c,d)=>P('M50 96Q10 70 14 40q8-18 36-14 28-4 36 14 4 30-36 56z',c)+P('M50 96q40-26 36-56-3-9-12-13Q80 66 50 96z',d,N0+' opacity=".6"')+P('M50 28L30 40l2-14-16-4 18-6 16-10 16 10 18 6-16 4 2 14z','#4fb04a')+[[32,52],[50,48],[68,52],[40,66],[60,66],[50,80]].map(q=>E(q[0],q[1],2,3.2,'#ffe27a',N0)).join('')],
['ruebli','das Rüebli','Karotë','Carrot','essen','o','g','Hasen knabbern es gern','Lepujt e hanë me qejf','Rabbits love to nibble it',
 (c,d)=>P('M50 30Q36 10 30 6M50 30',"none")+P('M46 28Q22 24 24 6q16 0 24 16Q46 6 56 2q8 8 2 20 10-12 22-8-2 16-26 16z','#4fb04a')+P('M34 30q16-8 32 0 8 6 4 18L50 97 30 48q-4-12 4-18z',c)+P('M66 30q8 6 4 18L50 97q8-40 6-70 6 0 10 3z',d,N0+' opacity=".6"')+Z('M34 46h12M54 58h10M42 70h9',2.6,d)],
['pizza','die Pizza','Picë','Pizza','essen','g','g','Sie kommt aus Italien','Vjen nga Italia','It comes from Italy',
 (c,d)=>P('M10 28q40-22 80 0L50 96z',c)+P('M6 26Q50-2 94 26l-5 9Q50 10 11 35z','#cf8a45')+E(38,44,8,7,'#e6392c','stroke-width="2.4"')+E(62,42,8,7,'#e6392c','stroke-width="2.4"')+E(50,66,7,7,'#e6392c','stroke-width="2.4"')+Z('M50 40l4 8M44 56l-5 4',4,'#4fb04a')],
['glace','die Glace','Akullore','Ice cream','essen','puwn','g','Kalt und süss, sie schmilzt','E ftohtë dhe e ëmbël, shkrihet','Cold and sweet, it melts',
 (c,d)=>P('M28 48h44L50 97z','#e5a55a')+Z('M36 52l22 26M64 52L42 78',2.2,'#a86b2a')+E(50,32,28,26,c)+P('M22 40q4 14 12 6 6 14 16 4 8 12 16 0 8 8 12-10v8H22z',c)+P('M66 11q18 14 11 33-8 2-9-8 4-14-2-25z',d,N0+' opacity=".6"')+E(50,8,6,6,'#e6392c')+GL('M32 28q2-8 9-10')],
['torte','die Torte','Tortë','Cake','fest','pwu','g','Zum Geburtstag mit Kerzen','Për ditëlindje, me qirinj','For birthdays, with candles',
 (c,d)=>[34,50,66].map(x=>R(x-3,16,6,20,2,'#8fd8ff','stroke-width="2.4"')+P(`M${x} 4q6 7 0 12-6-5 0-12z`,'#ffb52e','stroke-width="2"')).join('')+R(18,36,64,26,8,c)+P('M18 46q8 12 16 0 8 12 16 0 8 12 16 0 8 12 16 0v-6H18z','#fff')+R(8,60,84,32,8,c)+P('M8 80h84v6q0 6-6 6H14q-6 0-6-6z',d,N0)+[20,40,60,80].map(x=>E(x,72,4,4,'#e6392c',N0)).join('')],
['kaese','der Käse','Djathë','Cheese','essen','g','g','Er hat Löcher und Mäuse mögen ihn','Ka vrima dhe minjtë e duan','It has holes and mice like it',
 (c,d)=>P('M6 56L66 22q24 4 28 34z',c)+P('M6 56h88v34H6z',c)+P('M6 80h88v10H6z',d,N0)+E(28,68,8,7,d)+E(58,74,6,5,d)+E(78,64,8,7,d)+E(62,40,7,5,d)],
['tasse','die Tasse','Filxhan','Cup','haus','rbngpw','g','Daraus trinkt man Tee','Prej saj pihet çaj','You drink tea from it',
 (c,d)=>Z('M34 26q-6-8 0-14t0-10M54 26q-6-8 0-14t0-10',3,'#fff')+Z('M74 48q20-2 18 14t-22 14',9)+Z('M74 48q20-2 18 14t-22 14',4,c)+P('M12 36h64v36q0 20-20 20H32q-20 0-20-20z',c)+P('M60 36h16v36q0 20-20 20h-8q12-6 12-22z',d,N0+' opacity=".6"')+E(44,36,32,7,'#7a4524')],
['muetze','die Mütze','Kapuç','Woolly hat','zieh','rbngpl','g','Im Winter hält sie den Kopf warm','Në dimër e mban kokën ngrohtë','It keeps your head warm in winter',
 (c,d)=>P('M14 74Q12 24 50 24t36 50z',c)+P('M60 25q28 6 26 49H66q4-30-6-49z',d,N0+' opacity=".6"')+Z('M34 32q-8 14-8 38M50 26v44M66 32q8 14 8 38',2.6,d)+E(50,16,12,11,'#fff')+R(8,68,84,22,10,'#fff')+Z('M24 72v14M38 72v14M52 72v14M66 72v14M80 72v14',2.4,'#cdd5de')],
['socke','die Socke','Çorape','Sock','zieh','rognblp','g','Eine geht in der Waschmaschine immer verloren','Një humbet gjithmonë në lavatriçe','One always gets lost in the wash',
 (c,d)=>P('M34 8h36v44q0 8-8 14L40 88q-12 10-24 0-10-12 4-22l14-12z',c)+P('M20 66q14 2 20 22-12 10-24 0-10-12 4-22z',d)+P('M70 40v12q0 8-8 14l-6 5q-4-20 14-31z',d,N0)+R(30,6,44,16,5,'#fff')+Z('M34 34h36',5,'#fff')],
['schuh','der Schuh','Këpucë','Shoe','zieh','rbnpsu','g','Er hat eine Zunge, kann aber nicht reden','Ka gjuhë, por nuk flet','It has a tongue but cannot talk',
 (c,d)=>P('M8 34q14 8 30-4l16 22q10 10 26 12 14 2 14 16H8z',c)+P('M8 34q6 4 14 2v44H8z',d,N0)+P('M70 62q24 2 24 18H66q-4-10 4-18z','#fff')+R(5,78,91,13,6,'#fff')+Z('M36 40l12-6M44 50l12-7M52 58l11-7',4,'#fff')+Z('M36 40l12-6M44 50l12-7M52 58l11-7',1.6)],
['shirt','das T-Shirt','Bluzë','T-shirt','zieh','rognblpw','g','Man zieht es über den Kopf an','Vishet nga koka','You pull it over your head',
 (c,d)=>P('M34 12q16 14 32 0l28 16-12 24-12-6v46H30V46l-12 6L6 28z',c)+P('M70 46v46H56q8-30 4-74l6-6 28 16-12 24z',d,N0+' opacity=".45"')+P('M34 12q16 14 32 0-4 18-16 18T34 12z',d)+P('M50 44l5 9 10 2-7 8 1 10-9-4-9 4 1-10-7-8 10-2z','#fff')],
['brille','die Brille','Syze','Glasses','zieh','rbnsl','g','Damit sieht man besser','Me to sheh më mirë','You see better with them',
 (c,d)=>Z('M12 50Q8 26 20 24M88 50Q92 26 80 24',9)+Z('M12 50Q8 26 20 24M88 50Q92 26 80 24',4,c)+E(28,62,24,22,c)+E(72,62,24,22,c)+E(28,62,15,14,'#d6f1ff')+E(72,62,15,14,'#d6f1ff')+Z('M20 62l8-8M64 62l8-8',4,'#fff')],
['schirm','der Regenschirm','Çadër','Umbrella','haus','rognblp','g','Man öffnet ihn, wenn es nass wird','Hapet kur bie shi','You open it when it gets wet',
 (c,d)=>Z('M50 14v68q0 12-10 12t-10-10',7)+Z('M50 14v68q0 12-10 12t-10-10',3,'#ffd9a0')+P('M4 54Q8 12 50 12t46 42q-8-10-15 0-8-10-16 0-7-10-15 0-8-10-15 0-8-10-16 0-7-10-15 0z',c)+P('M50 12q-16 14-15 42M50 12q16 14 15 42','none')+P('M50 12q42 0 46 42-8-10-15 0Q82 24 50 12z',d,N0+' opacity=".6"')+Z('M50 12V5',4)],
['rucksack','der Rucksack','Çantë','Backpack','zieh','rbnolp','g','Man trägt ihn in die Schule','E merr me vete në shkollë','You carry it to school',
 (c,d)=>Z('M38 18q0-12 12-12t12 12',5)+R(8,50,14,32,6,d)+R(78,50,14,32,6,d)+P('M18 40q0-24 32-24t32 24v46q0 8-8 8H26q-8 0-8-8z',c)+P('M18 42q32 14 64 0v8q-32 14-64 0z',d,N0)+R(28,58,44,28,6,d)+Z('M28 68h44',2.6)+R(45,64,10,10,2,'#ffd23a','stroke-width="2.4"')],
['wecker','der Wecker','Orë me zile','Alarm clock','haus','rbgnp','g','Er klingelt am Morgen','Bie në mëngjes','It rings in the morning',
 (c,d)=>Z('M28 84l-8 11M72 84l8 11',6)+E(26,20,15,11,d,'transform="rotate(-35 26 20)"')+E(74,20,15,11,d,'transform="rotate(35 74 20)"')+E(50,56,36,36,c)+E(50,56,26,26,'#fff')+Z('M50 56V40M50 56l12 6',4)+Z('M50 33v3M50 76v3M27 56h3M70 56h3',2.6)+E(50,56,3,3,I,N0)],
['lampe','die Lampe','Llambë','Lamp','haus','rgnbop','g','Sie macht es hell','Bën dritë','It makes light',
 (c,d)=>P('M22 56l-14 26h84L78 56z','#fff3b0',N0+' opacity=".55"')+Z('M50 50v36',6)+P('M30 8h40l16 46H14z',c)+P('M58 8h12l16 46H64z',d,N0+' opacity=".6"')+P('M30 86h40q6 0 6 8H24q0-8 6-8z',d)],
['buch','das Buch','Libër','Book','haus','rbnulo','g','Es hat viele Seiten','Ka shumë faqe','It has many pages',
 (c,d)=>P('M18 14q0-8 10-8h54v76H28q-10 0-10 8z',c)+P('M18 90q0-8 10-8h54v12H28q-10 0-10-4z','#fff')+Z('M28 88h54',1.8,'#cdd5de')+P('M18 14q0-8 10-8h4v76h-4q-10 0-10 8z',d)+R(42,20,30,20,3,'#fff3d8')+Z('M48 27h18M48 33h12',2.4)],
['schluessel','der Schlüssel','Çelës','Key','haus','gar','g','Er öffnet Türen','Hap dyer','It opens doors',
 (c,d)=>P('M46 50h46v12h-6v12H76V62h-6v9H60v-9H46z',c)+E(28,56,24,24,c)+E(28,56,10,10,'#fff')+P('M46 58h46v4h-6v12H76V62h-6v9H60v-9H46z',d,N0+' opacity=".55"')+GL('M12 48q4-9 12-11')],
['kerze','die Kerze','Qiri','Candle','fest','wrgb','g','Sie wird kleiner, wenn sie brennt','Zvogëlohet kur digjet','It gets smaller while it burns',
 (c,d)=>Z('M50 40V28',3)+P('M50 4q14 14 0 28Q36 20 50 4z','#ffb52e')+P('M50 16q6 7 0 14-6-6 0-14z','#fff3b0',N0)+P('M34 42q16-8 32 0v44H34z',c)+P('M56 38q6 1 10 4v44H56z',d,N0+' opacity=".7"')+P('M34 42q2 18 8 12 2-6 6 2 4 14 8 0 4-6 10-14-16-8-32 0z','#fff')+P('M20 84h60q0 12-14 12H34q-14 0-14-12z','#d99a10')],
['geschenk','das Geschenk','Dhuratë','Present','fest','rnblpg','g','Man packt es aus','Hapet me gëzim','You unwrap it',
 (c,d)=>P('M50 26Q30 2 20 14t30 14Q80 28 80 14T50 26z','#fff')+R(12,44,76,48,4,c)+R(66,44,22,48,4,d,N0+' opacity=".5"')+R(6,28,88,18,4,c)+R(42,28,16,64,0,'#fff')+E(50,28,7,6,'#fff')],
['stern','der Stern','Yll','Star','natur','g','fg','Er leuchtet nachts am Himmel','Ndriçon natën në qiell','It shines in the night sky',
 (c,d)=>P('M50 6l13 29 32 4-24 21 7 32-28-17-28 17 7-32L5 39l32-4z',c)+P('M50 6l13 29 32 4-24 21 7 32-28-17z',d,N0+' opacity=".4"')+AU(41,59,48)+Z('M42 60q8 7 16 0',2.8)],
['krone','die Krone','Kurorë','Crown','zieh','g','g','Eine Königin trägt sie','E mban mbretëresha','A queen wears it',
 (c,d)=>P('M8 26l20 22L50 12l22 36 20-22-8 62H16z',c)+P('M14 72h72l-2 16H16z',d)+E(8,24,6,6,'#e6392c')+E(50,11,6,6,'#e6392c')+E(92,24,6,6,'#e6392c')+E(50,60,6,7,'#2f86ea')+E(30,64,4,4,'#ff93bb')+E(70,64,4,4,'#ff93bb')],
['gitarre','die Gitarre','Kitarë','Guitar','musik','urbo','g','Sie hat sechs Saiten','Ka gjashtë tela','It has six strings',
 (c,d)=>`<g transform="rotate(28 50 50)">`+R(45,-6,10,58,2,'#6b3f1f')+R(41,-12,18,14,3,I)+P('M50 38q18 0 16 14-2 8 4 14 8 10 2 22-6 10-22 10t-22-10q-6-12 2-22 6-6 4-14-2-14 16-14z',c)+P('M60 40q8 4 6 12-2 8 4 14 8 10 2 22-4 8-14 9 12-28 2-57z',d,N0+' opacity=".6"')+E(50,64,8,8,I)+R(40,82,20,5,2,I,N0)+Z('M47 0v83M53 0v83',1.4,'#fff3d8')+'</g>'],
['trommel','die Trommel','Daulle','Drum','musik','rbgn','g','Man schlägt mit zwei Stöcken darauf','I bie me dy shkopinj','You hit it with two sticks',
 (c,d)=>P('M10 42h80v36q0 14-40 14T10 78z',c)+P('M70 42h20v36q0 8-20 12z',d,N0+' opacity=".6"')+Z('M12 52l14 32 14-30 12 34 12-34 12 30 12-32',3,'#fff')+E(50,42,40,13,'#fff3d8')+Z('M20 6l24 32M82 8L58 38',7)+Z('M20 6l24 32M82 8L58 38',3,'#e5a55a')+E(19,6,5,5,'#e5a55a')+E(83,7,5,5,'#e5a55a')],
['glocke','die Glocke','Kambanë','Bell','musik','g','g','Sie macht bim-bam','Bën bim-bam','It goes ding-dong',
 (c,d)=>E(50,88,9,8,d)+E(50,12,8,7,d)+P('M50 16q28 2 28 36 0 16 12 26 0 8-8 8H18q-8 0-8-8 12-10 12-26 0-34 28-36z',c)+P('M58 17q20 6 20 35 0 16 12 26 0 8-8 8H64q8-34-6-69z',d,N0+' opacity=".6"')+GL('M32 50q0-16 8-22')],
['blume','die Blume','Lule','Flower','natur','rgplbw','g','Bienen besuchen sie','Bletët e vizitojnë','Bees visit it',
 (c,d)=>Z('M50 50v46',6,'#2c7836')+P('M50 82q-22 2-26-14 20-4 26 14zM50 88q20 0 24-14-20-4-24 14z','#4fb04a')+[0,72,144,216,288].map(a=>`<ellipse cx="50" cy="16" rx="12" ry="14" fill="${c}" transform="rotate(${a} 50 36)"/>`).join('')+E(50,36,11,11,c==='#ffd23a'?'#cc5d0b':'#ffd23a')],
['kaktus','der Kaktus','Kaktus','Cactus','natur','n','g','Vorsicht, er sticht','Kujdes, të shpon','Careful, it stings',
 (c,d)=>P('M40 74V52H28q-12 0-12-12V28q0-6 6-6t6 6v10h12V20q0-14 11-14t11 14v28h10V36q0-6 6-6t6 6v14q0 12-12 12H62v12z',c)+Z('M47 18v50M56 18v50M22 30v8M78 40v9',2,d)+E(51,6,7,5,'#ff93bb')+P('M26 72h48l-6 24H32z','#cc6b3a')+R(22,68,56,10,3,'#e5854f')],
['tanne','die Tanne','Bredh','Fir tree','natur','n','g','Sie bleibt auch im Winter grün','Mbetet e gjelbër edhe në dimër','It stays green even in winter',
 (c,d)=>R(43,80,14,16,2,'#6b3f1f')+P('M50 48l36 36H14z',c)+P('M50 26l28 32H22z',c)+P('M50 4l20 28H30z',c)+P('M50 4l20 28H56zM56 38l22 20H58zM60 62l26 22H60z',d,N0+' opacity=".7"')],
['pilz','der Pilz','Kërpudhë','Mushroom','natur','r','g','Er wächst im Wald, aber nicht essen','Rritet në pyll, por mos e ha','It grows in the woods, do not eat it',
 (c,d)=>P('M36 54h28q-4 20 6 36 0 6-8 6H38q-8 0-8-6 10-16 6-36z','#fff3e0')+P('M6 56Q8 10 50 10t44 46q-20 8-44 8T6 56z',c)+P('M66 13q26 10 28 43-10 5-22 7 8-26-6-50z',d,N0+' opacity=".6"')+E(30,36,8,7,'#fff',N0)+E(54,26,7,6,'#fff',N0)+E(74,44,7,6,'#fff',N0)+E(50,50,6,5,'#fff',N0)],
['muschel','die Muschel','Guaskë','Shell','natur','pow','gw','Man findet sie am Strand','Gjendet në plazh','You find it on the beach',
 (c,d)=>P('M38 80h24l8 14H30z',d)+P('M50 86Q14 74 8 44q4-10 12-10 2-12 14-12 6-10 16-10t16 10q12 0 14 12 8 0 12 10-6 30-42 42z',c)+Z('M50 84V14M50 84L34 24M50 84L20 36M50 84L66 24M50 84L80 36',2.8,d)],
['schneemann','der Schneemann','Burrë bore','Snowman','natur','w','g','In der Sonne verschwindet er','Në diell zhduket','It vanishes in the sun',
 (c,d)=>Z('M24 62L6 50M76 62l18-12',4,'#6b3f1f')+E(50,74,29,23,c)+E(50,38,20,19,c)+P('M68 56q14 14 4 34-10 6-20 7 22-12 16-41z',d,N0)+R(34,2,32,20,3,I)+R(26,19,48,6,3,I)+P('M50 38l22 5-22 4z','#ff8a2b')+AU(43,57,33,3.2)+P('M32 50q18 10 36 0v8q-18 10-36 0z','#e6392c')+E(50,70,2.8,2.8,I,N0)+E(50,81,2.8,2.8,I,N0)],
['wuerfel','der Würfel','Zar','Dice','spiel','wrbn','g','Er zeigt ein bis sechs Punkte','Tregon nga një deri në gjashtë pika','It shows one to six dots',
 (c,d)=>P('M10 34L50 16l40 18-40 18z',c)+P('M10 34l40 18v44L10 76z',c)+P('M90 34L50 52v44l40-20z',d)+E(50,34,7,4,c==='#ffffff'?I:'#fff',N0)+[[22,54],[38,78],[30,66]].map(q=>E(q[0],q[1],4,5,c==='#ffffff'?I:'#fff',N0)).join('')+[[62,62],[78,56],[62,80],[78,73]].map(q=>E(q[0],q[1],4,5,c==='#ffffff'?I:'#fff',N0)).join('')],
['roboter','der Roboter','Robot','Robot','spiel','abro','g','Er braucht Strom statt Essen','I duhet rrymë, jo ushqim','It needs power, not food',
 (c,d)=>Z('M50 16V6',4)+E(50,6,5,5,'#ffd23a')+Z('M20 62l-10 14M80 62l10 14',6)+R(30,84,14,12,3,d)+R(56,84,14,12,3,d)+R(22,52,56,34,6,c)+R(22,76,56,10,5,d,N0)+R(20,14,60,36,9,c)+R(28,22,44,19,7,I)+E(40,31,5,5,'#8ff0ff',N0)+E(60,31,5,5,'#8ff0ff',N0)+E(38,66,4.5,4.5,'#ffd23a','stroke-width="2.4"')+E(50,66,4.5,4.5,'#4fb04a','stroke-width="2.4"')+E(62,66,4.5,4.5,'#e6392c','stroke-width="2.4"')],
['zahnbuerste','die Zahnbürste','Furçë dhëmbësh','Toothbrush','haus','rbngp','g','Morgens und abends in den Mund','Në gojë mëngjes e mbrëmje','In your mouth morning and night',
 (c,d)=>`<g transform="rotate(-38 50 54)">`+R(-4,50,108,13,6,c)+R(-4,57,108,6,3,d,N0)+R(70,30,30,21,3,'#fff')+Z('M77 32v17M85 32v17M93 32v17',2.2,'#8fd8ff')+'</g>'],
['schere','die Schere','Gërshërë','Scissors','haus','robgn','g','Sie schneidet Papier','Pret letrën','It cuts paper',
 (c,d)=>P('M26 6q8 2 12 14l20 42-8 8z','#d5d9de')+P('M74 6q-8 2-12 14L42 62l8 8z','#eef1f4')+E(50,52,3.4,3.4,I,N0)+E(30,78,18,17,c)+E(70,78,18,17,c)+E(30,79,8.5,8,'#fff')+E(70,79,8.5,8,'#fff')],
['stift','der Farbstift','Laps','Pencil','haus','rognblp','g','Damit malt man','Me të vizatohet','You draw with it',
 (c,d)=>`<g transform="rotate(35 50 50)">`+R(38,0,24,12,4,'#ff93bb')+R(38,10,24,8,0,'#d5d9de')+R(38,18,24,52,0,c)+R(54,18,8,52,0,d,N0)+P('M38 70h24L50 98z','#ffe0b0')+P('M45.5 88h9L50 98z',c)+'</g>'],
['gespenst','das Gespenst','Fantazmë','Ghost','fest','w','fg','Es ruft Buhu','Bën buuu','It says boo',
 (c,d)=>P('M14 92V46Q14 8 50 8t36 38v46l-12-9-12 9-12-9-12 9-12-9z',c)+P('M66 12q20 10 20 34v46l-12-9-6 5q8-40-2-76z',d,N0+' opacity=".7"')+E(38,42,5.5,8,I,N0)+E(60,42,5.5,8,I,N0)+E(49,60,6,8,I,N0)+E(29,54,5,3,'#ffb5c8',N0)+E(69,54,5,3,'#ffb5c8',N0)]
];
const F = {};
FIG.forEach(f => F[f[0]] = { id: f[0], n: [f[1], f[2], f[3]], cat: f[4], col: f[5], z: f[6], r: [f[7], f[8], f[9]], d: f[10] });
const malen = (id, k) => `<g stroke="${I}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${F[id].d(FARBEN[k][0], FARBEN[k][1])}</g>`;
const bild = (id, k, cls = '') => `<svg class="${cls}" viewBox="-6 -8 112 112" aria-hidden="true">${malen(id, k)}</svg>`;

const mische = s => { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } h ^= h >>> 15; h = Math.imul(h, 2246822507); h ^= h >>> 13; return h >>> 0; };
/* ---------- Szenen (400 x 520) ---------- */
const reihe = (y, s, xs, z = 'g') => xs.map(x => ({ x, y, s, z }));
const schweben = () => { const a = []; for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) a.push({ x: 52 + c * 99 + (r % 2 ? 6 : -4), y: 98 + r * 101, s: .82, z: 'x' }); return a; };
const flocken = (n, w, h, x0 = 0, y0 = 0) => { let s = ''; for (let i = 0; i < n; i++) s += `<circle cx="${(x0 + mische('x' + i) % w)}" cy="${(y0 + mische('y' + i) % h)}" r="${1.6 + i % 3}"/>`; return s; };
const SZENEN = [
{ id: 'stube', n: ['Winterstube', 'Dhoma e dimrit', 'Winter lounge'], ohne: ['tanne'],
  slots: [...reihe(172, .66, [48, 118]), ...reihe(150, .7, [218, 286, 354]), ...reihe(282, .62, [36, 98, 160]), ...reihe(398, .84, [52, 150, 250, 350]), ...reihe(504, .94, [52, 152, 250, 350])],
  bg: `<rect width="400" height="350" fill="#f3b8a0"/><g fill="#eeaa90">${[0,1,2,3,4,5,6,7,8,9].map(i=>`<rect x="${i*40}" width="16" height="350"/>`).join('')}</g>
<rect y="340" width="400" height="180" fill="#b87a4e"/><g stroke="#a56a40" stroke-width="2"><path d="M0 372h400M0 412h400M0 458h400"/><path d="M80 340v32M230 340v32M150 372v40M320 372v40M60 412v46M240 412v46"/></g>
<rect x="10" y="24" width="146" height="150" rx="6" fill="#8a5a3c"/><rect x="19" y="33" width="128" height="132" fill="#3b4a7a"/><path d="M19 140q30-26 60-8t68-10v43H19z" fill="#dfe8f5"/><g fill="#fff">${flocken(26,124,98,21,36)}</g><path d="M83 33v132M19 96h128" stroke="#8a5a3c" stroke-width="6"/><rect x="2" y="170" width="162" height="12" rx="3" fill="#a06c48"/>
<rect x="186" y="150" width="204" height="14" rx="3" fill="#8b4a3a"/><rect x="198" y="164" width="180" height="178" fill="#c98974"/><g fill="#b97762">${[0,1,2,3,4,5,6,7].map(r=>[0,1,2,3].map(c=>`<rect x="${200+c*45+(r%2?-14:0)}" y="${168+r*22}" width="38" height="16" rx="2"/>`).join('')).join('')}</g>
<path d="M230 342V240q0-34 58-34t58 34v102z" fill="#45262a"/><path d="M262 340q-14-26 8-46 2 14 10 16-4-26 14-42 4 24 18 38 10 18-2 34z" fill="#e08a4a"/><path d="M276 340q-6-16 8-26 12 12 8 26z" fill="#f4cd86"/><rect x="246" y="332" width="86" height="12" rx="6" fill="#6f4430"/>
<rect x="4" y="280" width="190" height="11" rx="3" fill="#a06c48"/><path d="M24 291v16M172 291v16" stroke="#8a5a3c" stroke-width="7"/>
<ellipse cx="200" cy="462" rx="186" ry="44" fill="#a9c6cf"/><ellipse cx="200" cy="462" rx="160" ry="34" fill="#bcd5dc"/>` },
{ id: 'zimmer', n: ['Kinderzimmer', 'Dhoma e fëmijëve', 'Playroom'],
  slots: [...reihe(112, .72, [46, 118, 190]), ...reihe(206, .74, [46, 122, 198, 274]), ...reihe(300, .74, [46, 122, 198, 274, 350]), ...reihe(402, .84, [52, 150, 250, 350]), ...reihe(506, .96, [54, 152, 250, 348])],
  bg: `<rect width="400" height="330" fill="#a9d3ea"/><g fill="#b8dcef"><circle cx="70" cy="60" r="30"/><circle cx="110" cy="50" r="36"/><circle cx="150" cy="64" r="26"/><circle cx="230" cy="250" r="28"/><circle cx="270" cy="240" r="36"/></g>
<rect y="326" width="400" height="194" fill="#e3b987"/><path d="M0 366h400M0 420h400M0 476h400" stroke="#d4a670" stroke-width="2"/>
<rect x="272" y="18" width="116" height="116" rx="58" fill="#f6efe2"/><rect x="282" y="28" width="96" height="96" rx="48" fill="#7fb9d6"/><path d="M284 92q22-22 44-6t48-8q-4 44-46 46-36-2-46-32z" fill="#8dbb8a"/><path d="M330 28v96M282 76h96" stroke="#f6efe2" stroke-width="7"/>
<g fill="#f2e6d2"><rect x="8" y="110" width="226" height="12" rx="4"/><rect x="8" y="204" width="312" height="12" rx="4"/><rect x="8" y="298" width="384" height="12" rx="4"/></g><g fill="#dccbb0"><path d="M8 122h226v4H8zM8 216h312v4H8zM8 310h384v4H8z"/></g>
<ellipse cx="200" cy="456" rx="188" ry="50" fill="#c98fa4"/><ellipse cx="200" cy="456" rx="158" ry="38" fill="#d6a3b5"/><ellipse cx="200" cy="456" rx="120" ry="26" fill="#c98fa4"/>` },
{ id: 'strand', n: ['Am Strand', 'Në plazh', 'At the beach'],
  slots: [...reihe(92, .74, [48, 148, 250, 350], 'f'), ...reihe(168, .7, [100, 200, 302], 'f'), ...reihe(246, .72, [52, 150, 250, 348], 'w'), ...reihe(338, .8, [48, 148, 250, 350]), ...reihe(424, .86, [54, 152, 250, 348]), ...reihe(510, .9, [50, 150, 250, 350])],
  bg: `<linearGradient id="h1" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#7cc7e8"/><stop offset="1" stop-color="#cdebf2"/></linearGradient><rect width="400" height="200" fill="url(#h1)"/><g fill="#e9f7fb"><ellipse cx="92" cy="40" rx="46" ry="13"/><ellipse cx="120" cy="30" rx="28" ry="14"/><ellipse cx="300" cy="118" rx="52" ry="13"/><ellipse cx="282" cy="106" rx="28" ry="14"/></g>
<path d="M0 190q60-34 130-12t120 4 150 4v20H0z" fill="#8bb3bd"/><rect y="190" width="400" height="96" fill="#4aa3bf"/><g fill="none" stroke="#7cc3d6" stroke-width="4" stroke-linecap="round"><path d="M10 212q14-8 28 0t28 0M180 206q14-8 28 0t28 0M320 220q14-8 28 0t28 0M90 262q14-8 28 0t28 0M270 266q14-8 28 0t28 0"/></g>
<path d="M0 270q50-18 100 0t100 0 100 0 100 0v250H0z" fill="#d9f0ee"/><path d="M0 280q50-18 100 0t100 0 100 0 100 0v240H0z" fill="#efd6a2"/><g fill="#e2c489"><ellipse cx="80" cy="366" rx="70" ry="8"/><ellipse cx="290" cy="378" rx="86" ry="9"/><ellipse cx="170" cy="452" rx="96" ry="9"/><ellipse cx="350" cy="470" rx="60" ry="7"/></g>` },
{ id: 'wiese', n: ['Auf der Wiese', 'Në livadh', 'In the meadow'],
  slots: [...reihe(90, .74, [48, 146, 246, 350], 'f'), ...reihe(170, .7, [46, 330], 'f'), ...reihe(306, .74, [44, 126]), ...reihe(300, .72, [270, 350], 'w'), ...reihe(394, .84, [50, 150, 250, 350]), ...reihe(504, .94, [50, 152, 250, 350])],
  bg: `<linearGradient id="h2" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#8fcdeb"/><stop offset="1" stop-color="#e0f2ee"/></linearGradient><rect width="400" height="260" fill="url(#h2)"/><path d="M0 210l60-70 40 34 60-90 76 100 50-44 114 76v60H0z" fill="#a7bdd2"/><path d="M138 116l22-32 26 34-14-4-10 8-10-10z" fill="#eef5f8"/>
<path d="M0 230q90-50 200-16t200-14v320H0z" fill="#9cc98a"/><rect x="172" y="172" width="70" height="62" fill="#c4806e"/><path d="M162 176l45-40 45 40z" fill="#8d5a50"/><rect x="194" y="200" width="26" height="34" fill="#8d5a50"/>
<path d="M0 270q120-30 230-6t170-6v262H0z" fill="#86ba74"/><ellipse cx="312" cy="296" rx="92" ry="25" fill="#6fb3cc"/><path d="M250 292q12-6 24 0M330 304q12-6 24 0" stroke="#9bd0e0" stroke-width="4" fill="none" stroke-linecap="round"/>
<path d="M0 346q200-30 400 0v174H0z" fill="#76ad66"/><g stroke="#639955" stroke-width="4" stroke-linecap="round"><path d="M20 416l-4-12M26 416l2-14M120 434l-4-12M126 434l3-13M210 424l-4-12M216 424l3-14M310 432l-4-12M316 432l3-13M100 372l-3-9M300 366l-3-9"/></g>` },
{ id: 'weltall', n: ['Im Weltall', 'Në gjithësi', 'In space'], frei: 1, slots: schweben(),
  bg: `<rect width="400" height="520" fill="#33264d"/><circle cx="330" cy="430" r="150" fill="#5c477d"/><path d="M330 280a150 150 0 0 1 70 283z" fill="#4c3a6b"/><circle cx="290" cy="400" r="20" fill="#513e70"/><circle cx="350" cy="350" r="13" fill="#513e70"/><circle cx="70" cy="96" r="58" fill="#7d6a99"/><ellipse cx="70" cy="96" rx="94" ry="17" fill="none" stroke="#a493bb" stroke-width="7" transform="rotate(-16 70 96)"/><path d="M14 88a58 58 0 0 1 112-8" fill="#7d6a99"/><g fill="#cfc4e0">${flocken(70,400,520)}</g>` },
{ id: 'meer', n: ['Unter Wasser', 'Nën ujë', 'Under water'], frei: 1, slots: schweben(),
  bg: `<linearGradient id="h3" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#6cc3cf"/><stop offset="1" stop-color="#1f6d8c"/></linearGradient><rect width="400" height="520" fill="url(#h3)"/><g fill="#8fd6dc" opacity=".45"><path d="M40 0h50l-60 400h-90zM160 0h40l10 420h-90zM280 0h60l100 400h-80z"/></g>
<path d="M0 470q80-34 180-10t220-12v72H0z" fill="#c9b98c"/><g fill="none" stroke-linecap="round" stroke-width="13"><path d="M26 490q-18-40 0-80t-2-76" stroke="#2f8a77"/><path d="M58 492q16-34 0-66t6-54" stroke="#3a9c86"/><path d="M372 484q18-44 0-84t4-70" stroke="#2f8a77"/><path d="M200 480v-44M200 456l-22-24M200 450l22-26" stroke="#b57f92"/></g><g fill="none" stroke="#bfe9ee" stroke-width="3"><circle cx="102" cy="60" r="8"/><circle cx="116" cy="38" r="5"/><circle cx="300" cy="180" r="9"/><circle cx="312" cy="154" r="6"/><circle cx="198" cy="312" r="7"/><circle cx="386" cy="50" r="6"/></g>` }
];

/* ---------- Zufall mit Startwert: gleicher Code = gleiches Spiel auf jedem Handy ---------- */
const wuerfeln = s => { let a = mische(s); return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
const mix = (a, r) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const passt = (f, z) => z === 'x' || f.z.includes(z);

function baueSzene(r, szene, anzahl, schon = []) {
  const farben = Object.keys(FARBEN), heiss = mix('rognblp'.split(''), r)[0];
  // Plätze: zuerst gut verteilt über das ganze Bild
  const plaetze = mix(szene.slots, r).slice(0, anzahl);
  const pool = mix(FIG.map(f => f[0]).filter(i => !(szene.ohne || []).includes(i)), r);
  const dinge = [];
  for (const p of plaetze.sort((a, b) => 'fwgx'.indexOf(a.z) - 'fwgx'.indexOf(b.z))) {
    const i = pool.findIndex(id => passt(F[id], p.z));
    if (i < 0) continue;
    const id = pool.splice(i, 1)[0], cs = F[id].col;
    const k = cs.includes(heiss) && r() < .42 ? heiss : cs[Math.floor(r() * cs.length)];
    dinge.push({ id, k, x: Math.round(p.x + (r() - .5) * 8), y: p.y, s: p.s, w: szene.frei ? Math.round((r() - .5) * 44) : 0 });
  }
  dinge.sort((a, b) => a.y - b.y);
  const zahl = {}; dinge.forEach(d => zahl[d.k] = (zahl[d.k] || 0) + 1);
  const gut = dinge.filter(d => zahl[d.k] >= 2 && zahl[d.k] <= 6 && !schon.includes(d.id));
  const wahl = gut.length ? gut : dinge.filter(d => !schon.includes(d.id));
  const geheim = (wahl.length ? wahl : dinge)[Math.floor(r() * (wahl.length || dinge.length))];
  const rest = pool.filter(id => id !== geheim.id).slice(0, 5).map(id => ({ id, k: F[id].col[Math.floor(r() * F[id].col.length)] }));
  return { szene, dinge, geheim: dinge.indexOf(geheim), karten: mix([{ id: geheim.id, k: geheim.k }, ...rest], r) };
}
const STUFEN = [{ n: 11, P: 34 }, { n: 14, P: 28 }, { n: 20, P: 24 }];
function baueSpiel(seed, stufe, runden) {
  const r = wuerfeln(seed), schon = [];
  const szenen = mix(SZENEN, r), arten = ['farbe', 'raetsel', 'lampe', 'fehlt'];
  let reiheA = []; while (reiheA.length < runden) reiheA = reiheA.concat(reiheA.length ? mix(arten, r) : ['farbe', ...mix(arten.slice(1), r)]);
  return Array.from({ length: runden }, (_, i) => {
    const art = i === runden - 1 ? 'farbe' : reiheA[i];
    const s = baueSzene(r, szenen[i % szenen.length], STUFEN[stufe].n - (art === 'fehlt' ? 3 : 0), schon);
    schon.push(s.dinge[s.geheim].id);
    return { ...s, art, finale: i === runden - 1 };
  });
}
