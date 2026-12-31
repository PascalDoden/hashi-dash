{
const $=i=>document.getElementById(i),cv=$('c'),G=cv.getContext('2d'),H=540,TAU=Math.PI*2;
let W=960,sc=1,g=G;
let fitW=0,fitH=0;
/* Ein Fenster ohne Höhe hätte die Bildbreite unendlich gemacht und das Spiel aufgehängt */
function fit(){fitW=innerWidth;fitH=innerHeight;if(fitW<40||fitH<40)return;const d=Math.min(devicePixelRatio||1,2);cv.width=innerWidth*d;cv.height=innerHeight*d;sc=cv.height/H;W=cv.width/sc;if(W<640){sc=cv.width/640;W=640}if(W>2400){sc=cv.width/2400;W=2400}}
addEventListener('resize',fit);fit();
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* ---------- Speicher ----------
   WEB gibt es nur auf der eigenen Webseite (web/web.js): Anmeldung, Spielstand im Account und Online-Räume über Firebase. */
const WEB=self.HD||null;
let save={best:0,sparks:0,skin:0,mute:false,nick:'',e:0,m:0,i:0,s:0,r:0,n:0,g:0};
try{Object.assign(save,WEB?WEB.start:JSON.parse(localStorage.getItem('laternenlauf')||'{}'))}catch(e){}
const store=()=>{if(WEB)return WEB.save(JSON.stringify(save));try{localStorage.setItem('laternenlauf',JSON.stringify(save))}catch(e){}};
/* Alles, was man besitzen kann. Preise in Funken. */
const FIGS=[['Strichläufer',0],['Laterne',0]];
const HATS=[['Ohne Hut',0],['Papierhut',250],['Wollmütze',750],['Kochmütze',1600],['Krone',8000],['Eiskrone',1500],['Blütenkranz',1500],['Strohhut',350],['Stirnband',280],['Katzenkopfhörer',5500],['Oni-Hörner',12000],['Flammenkrone',30000],['Mondhelm',30000],['Partyhut',1500],['Hexenhut',1500],['Schirmmütze',320],['Froschmütze',1100],['Samurai-Helm',6500],['Hasenohren',900],['Heiligenschein',6000],['Piratenhut',1300],['Rentiergeweih',1500],['Raumhelm',12000],['Krone der Leere',30000],['Krone des Schöpfers',30000],['Hörner des Raumzeitdrachen',50000]];
const TRAILS=[['Keine Spur',0],['Glut',300],['Blätter',1200],['Konfetti',4000],['Schneeflocken',1200],['Sternenregen',30000],['Seifenblasen',950],['Polarlicht',12000],['Drachenfeuer',30000],['Feuerwerk',1500],['Kirschblüten',1500],['Geisterspur',1500],['Herzen',1200],['Goldmünzen',5000],['Noten',500],['Spur der Leere',30000],['Welten-Spur',30000],['Zeitriss-Spur',50000]];
const EYES=[['Ohne',0],['Runde Brille',250],['Große Augen',320],['Augenklappe',600],['Sternenbrille',1800],['Eckige Brille',300],['Neonvisier',12000],['Blitzaugen',30000],['Sonnenbrille',400],['Herzbrille',4500],['Feierbrille',1500],['Monokel',800]];
const FACES=[['Ohne',0],['Breites Grinsen',200],['Fuchsmaske',5000],['Schnurrbart',600],['Drachenmaske',30000],['Pflaster',200],['Goldene Oni-Maske',30000],['Schneebart',1500],['Katzenschnauze',350],['Samurai-Maske',12000],['Ninja-Tuch',950],['Pandamaske',5000]];
const HANDS=[['Handlaterne',0],['Leere Hände',0],['Fächer',650],['Dango-Spieß',700],['Papierschirm',1400],['Teebecher',650],['Luftballon',750],['Goldfächer',6000],['Mondstab',12000],['Drachenklinge',30000],['Blütenzweig',1500],['Kürbislaterne',1500],['Lolli',380],['Katana',12000],['Wunderkerze',1500],['Boba-Tee',950],['Goldlaterne',5500],['Sichel der Leere',30000],['Zepter der Schöpfung',30000],['Zeiger der Zeit',50000]];
const SHOES=[['Barfuß',0],['Holzsandalen',250],['Rote Schuhe',700],['Wolkenschuhe',1900],['Gummistiefel',800],['Goldsandalen',5000],['Flammenschuhe',30000],['Turnschuhe',400],['Mondstiefel',5000],['Blütensandalen',1500],['Rollschuhe',1400]];
const BACKS=[['Ohne',0],['Schriftrolle',400],['Papierdrachen',1300],['Mottenflügel',6000],['Phönixflügel',30000],['Rucksack',900],['Koi-Fahne',7000],['Libellenflügel',12000],['Drachenflügel',30000],['Donnertrommeln',30000],['Düsenrucksack',12000],['Fledermausflügel',1500],['Schildkrötenpanzer',1300],['Engelsflügel',7000],['Bambusbündel',450],['Umhang der Leere',30000],['Hände des Schöpfers',30000],['Kleiner Jikuryu',50000]];
const NECKS=[['Schal',0],['Ohne',0],['Umhang',1500],['Fliege',350],['Perlenkette',4500],['Galaxie-Umhang',30000],['Lichterkette',1500],['Glöckchen',400],['Goldmedaille',4500],['Blumenkette',900]];
const LANDS=[['Abendrot',0],['Morgendunst',900],['Regennacht',1400],['Blütenzeit',4500],['Winterdorf',1500],['Neonstadt',5000],['Wüstenwind',900],['Zuckerland',1800],['Vulkaninsel',12000],['Tiefsee',5500],['Weltall',30000],['Bambuswald',800]];
/* Skins für die Profilkarte: Name, Preis, Farben oben/unten, Schrift */
const PROFS=[['Profil Türkis',0,'#1f8f8a','#1f8f8a'],['Profil Rot',400,'#d8404f','#9c1f3a'],['Profil Gelb',400,'#ffd34d','#eba62a'],['Profil Pink',400,'#f796c2','#e2709f'],['Profil 2027',2500,'#0b1038','#5a2470'],['Hashi Dash Team',30000,'#14060c','#6e0f22'],['Profil Grün',450,'#4fb06a','#1f7a45'],['Profil Lila',450,'#8d62d9','#553094'],['Profil Gold',4000,'#ffe999','#b9720f'],['Profil des Schöpfers',30000,'#0f4a78','#3aa6b0'],['Profil Raum und Zeit',50000,'#0c0428','#7a2a9a']];
const PAL=[['#3a1748','#a8446a','#ffa07a','#ffe3cf','#f7c9bd','#8c3b68','#64295c','#471c4f'],['#2f6f8f','#8fc9c0','#ffe3c2','#fff6e0','#ffdcae','#6aa6a8','#4a868f','#2f6173'],['#10142e','#2b3566','#5a6aa0','#cfd8f5','#9fabd6','#34407a','#262f60','#191f45'],['#7a3f7d','#e58fb0','#ffd9dc','#fff3e2','#ffe0e6','#c46f9d','#9a4f86','#6f3569'],['#1c2f5a','#5b86b8','#cfe4f4','#fff','#e2effa','#7f9fc4','#5f7fa8','#46628a'],['#0d0830','#2a1262','#8a1f86','#ff7a5c','#ff3dc8','#241355','#1b0f42','#120a30'],['#e8a04a','#f6c97a','#ffe9b8','#fff6d8','#ffe08a','#dba765','#c78f4c','#a87238'],['#8f7fe0','#f7a8cf','#ffe6c8','#fff','#fff3fa','#e58fbf','#d272a8','#b85a92'],['#1a0a12','#5c1420','#e0501f','#ffb04a','#ff7a2d','#451a24','#331219','#220b10'],['#06304f','#0f6a86','#3fb8b0','#d8fff6','#a8f0e4','#167089','#105a72','#0b4459'],['#07061c','#1c1450','#4a2a8a','#ff9d6b','#ffc48a','#3a3570','#2c2858','#1f1c42'],['#3f8f7a','#a4d49a','#f0f6c8','#fffbe0','#fff3b8','#7ab87a','#559a60','#3a7a4a']];
/* Sets: Name, Wert, Inhalt. Es gibt sie nie im Shop */
const SETS=[['Samurai-Set',20000,['h17','m9','i13']],['Raumfahrer-Set',22000,['h22','r10','s8']],['Drachen-Set',90000,['m4','r8','i9','t8']],['Winter-Set',6000,['h21','n6','m7','t4']],['Halloween-Set',6000,['h14','r11','i11','t11']],['Frühlings-Set',6000,['h6','i10','s9','t10']],['Neujahrs-Set',6000,['h13','e10','i14','t9']],['Set der Leere',90000,['h23','r15','i17','t15']],['Set des Schöpfers',150000,['h24','i18','r16','c9','t16','p9']],['Set des Raumzeitdrachen',250000,['h25','i19','r17','c10','t17','p10']]];
/* Powerups kauft man einmal, danach sind sie in jeder Runde wieder voll (save.pu). Kürzel, Name, Preis, wie oft pro Runde, Wert eines Stücks.
   Einzelne Stücke gibt es noch als Startgeschenk und Belohnung (save.w, .b, .l), sie verbrauchen sich. Wer das Powerup schon hat, bekommt dafür Funken. */
const EXTRA=[['w','Windstoß',1500,1,70],['b','Glasglocke',2500,1,120],['l','Flügelschlag',2000,3,80]];
const hasP=k=>!!save.pu?.[k],perRun=k=>{const m=EXTRA.find(q=>q[0]===k)[3];return hasP(k)?m:Math.min(m,+save[k]||0)};
const swapP=x=>{const y={...x};for(const[k,,,,v]of EXTRA)if(y[k]>0&&hasP(k)){y.coins=(+y.coins||0)+Math.floor(y[k])*v;y[k]=0}return y};
const SKINS=[['#ff6b57','Koralle',0],['#7ff0d2','Minze',600],['#ffc9dd','Kirsche',1500],['#b9a2ff','Flieder',4500],['#fff3e2','Mond',6500],['#5fb8ff','Himmel',650],['#a8e05f','Limette',650],['#ffcf3f','Gold',5000],['#6f7dff','Nachtblau',1100],['#ffe6a6','Schöpfer-Skin',30000],['#b48aff','Raumzeit-Skin',50000]];
if(!save.v2){Object.assign(save,{v2:1,coins:save.sparks,own:[0,60,150,300,600].flatMap((k,i)=>k&&save.sparks>=k?['c'+i]:[]),f:0,h:0,t:0,w:0,b:0,top:save.best?[save.best]:[],runs:0,dist:0,mc:0,xp:save.best})}
save.l=Math.max(0,Math.floor(+save.l||0));
if(!save.pw){save.pw=1;save.w=(+save.w||0)+2;save.b=(+save.b||0)+1}
save.p=PROFS[save.p]?+save.p:0;save.trades??=Array.isArray(save.done)?save.done.length:0;save.hs??=[+save.best||0,0,0];save.top=save.top.map(v=>typeof v==='number'?[v,0]:v);
/* Rekorde zählen in Metern. Früher waren es Punkte, die lassen sich nicht umrechnen: sie bleiben in alt liegen, gezählt wird neu */
if(save.hv!==2){save.alt={hs:save.hs,top:save.top};save.hv=2;save.hs=[0,0,0];save.top=[];save.best=0}
const KINDS=[['f','Figur',FIGS],['c','Farbe',SKINS.map(([,n,k])=>[n,k])],['h','Kopf',HATS],['e','Augen',EYES],['m','Gesicht',FACES],['i','Hände',HANDS],['s','Schuhe',SHOES],['r','Rücken',BACKS],['n','Hals',NECKS],['t','Spur',TRAILS],['g','Texturepack',LANDS],['p','Profil',PROFS],['z','Set',SETS]];
/* Seltenheit je Gegenstand: 0 und 1 gewöhnlich, 2 Premium, 3 Rare, 4 Event, 5 Ultra */
const RN=['Gewöhnlich','Gewöhnlich','Premium','Rare','Event','Ultra'];
const RAR={f:'00',c:'01322002155',h:'00132440023554401212143555',e:'000130350241',m:'002150540312',i:'00113112354403412555',s:'00131250241',r:'003251235534120555',n:'0030254021',t:'003245135444120555',g:'013212013250',p:'01114511255',z:'3354444555'};
/* Im Shop gibt es nur gewöhnliche Sachen. Premium (Gold) kommt aus dem Auktionshaus, Rare, Event und Ultra über Gutscheine und Tauschen */
const SHOP='01',PRICE=1.2;for(const[k,,l]of KINDS)l.forEach((e,i)=>{if(e[1]&&SHOP.includes(RAR[k][i]))e[1]=Math.round(e[1]*PRICE/10)*10});
/* Shop: eine Liste, von links nach rechts erst nach Seltenheit, dann nach Preis */
const SHOPL=KINDS.flatMap(([k,t,l])=>l.map(([n,p],i)=>[n,p,i,RAR[k][i],k,t])).filter(q=>q[1]&&SHOP.includes(q[3])).sort((a,b)=>a[3]-b[3]||a[1]-b[1]),FILTER=[['all','Alles'],...KINDS.filter(q=>SHOPL.some(x=>x[4]===q[0])).map(([k,t])=>[k,t])];
const PARTS=['e','m','i','s','r','n'],outfit=()=>Object.fromEntries(PARTS.map(k=>[k,save[k]]));
const many=id=>save.own.reduce((n,q)=>n+(q===id),0),cnt=(n,of)=>of!=null?`<span class="cnt">${n} von ${of}</span>`:n>1?`<span class="cnt">${n}x</span>`:'';
const has=(k,i,price)=>!price||save.own.includes(k+i),worn=k=>k==='c'?save.skin:save[k];
const tsd=n=>n.toLocaleString('de-DE');
const level=x=>Math.floor(Math.sqrt(x/150))+1;
/* ---------- Zufall und Level ---------- */
function rng(s){return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const hash=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
/* Schwierigkeit: 0 Leicht, 1 Normal, 2 Schwer. L.l gehört zur Strecke, alle in einem Rennen haben dieselbe.
   3, 4 und 5 sind die drei Runden in der Galaxie des Endbosses. Die kann man nicht wählen, und sie zählen nicht für Rekorde und Rangliste */
const LV=['Leicht','Normal','Schwer'],SPD=[[380,330,52],[415,375,42],[455,385,30],[470,370,48],[540,390,50],[620,400,52],[600,345,50],[640,365,47],[685,385,45],[655,355,46],[665,365,46],[695,385,45]];const MUL=[1,1.5,2,3,3,3,3,3,3,3,3,3],lvN=l=>LV[l]||'Extrem',LC=['#7ff0d2','#ffd76b','#ff6b57','#e09bff'],mulT=l=>String(MUL[l]).replace('.',',')+'x';let lvl=0;
const BI=[0,1,2,1,2,3,2,2,3,3,3,3],by=a=>a[Math.min(a.length-1,BI[L?.l||0])];
/* Ab 5.000 m wird es auf jeder Stufe deutlich schwerer: sofort ein Sprung auf 52 %, volle Härte bei 6.500 m,
   danach steigt es bis 10.000 m langsam weiter.
   In der Galaxie des Endbosses hängt es an der Runde: erst milde, dann wie auf Schwer, am Ende noch härter. 6 bis 8 sind die drei Runden gegen Sozoru im Boss Rush, 9 bis 11 die gegen Jikuryu */
const DEEP=60000,deep=x=>L?.l>2?[Math.min(.5,.2+Math.max(0,x)/140000),Math.min(.9,.4+Math.max(0,x)/156000),Math.min(1.15,.65+Math.max(0,x)/96000),Math.min(.7,.4+Math.max(0,x)/150000),Math.min(.9,.55+Math.max(0,x)/140000),Math.min(1.1,.75+Math.max(0,x)/130000),Math.min(.9,.6+Math.max(0,x)/150000),Math.min(1,.65+Math.max(0,x)/140000),Math.min(1.2,.88+Math.max(0,x)/120000)][L.l-3]:x<DEEP?0:x<78000?.52+(x-DEEP)/18000*.48:Math.min(1.1,1+(x-78000)/420000);
const baseV=x=>{const[a,b,c]=SPD[L?.l||0];return a+Math.min(b,Math.max(0,x)/c)+by([122,112,107,90])*deep(x)};
const JUMP=760,JUMP2=650,GRAV=2000,WING=1.5,WUP=620,WFALL=120;
let L;
/* Hindernisse: Name, Häufigkeit, ab welchem Dach */
const KIT=[['fass',2.4,0],['tuch',2.5,0],['glas',.9,1],['spitz',2.4,1],['rabe',2.3,2],['hoch',2.2,2],['feuer',2.4,3],['ballen',2.4,3],['reihe',2.2,4],['pendel',2.5,5],['hammer',2.3,2],['drachen',2.3,3],['dampf',2.2,4],['trommel',.8,1],['funken',.15,0]];
/* Nur in der Galaxie: Kometen schlagen kurz vor dem Läufer ein (danach liegt dort ein glühender Brocken), Sichelwellen fliegen ihm
   entgegen und treffen ihn genau bei o.x. Tiefe Wellen überspringt man, unter hohen (o.hi) rutscht man durch */
const KITX=[['fass',1.5,0],['hoch',1.7,0],['reihe',1.5,0],['tuch',2,0],['rabe',2,0],['spitz',1.6,0],['feuer',1.8,0],['drachen',1.7,0],['pendel',1.6,0],['dampf',1.5,0],['komet',3.4,0],['welle',3.6,0],['funken',.25,0]];
/* Nur gegen Sozoru: Er lässt eine Hand über das Dach sinken, unter der man lange durchrutscht, und rollt dem Läufer ganze Welten entgegen */
const KITZ=[...KITX.map(([k,w,a])=>[k,k==='fass'||k==='funken'?w*.5:w,a]),['hand',5.5,0],['kugel',4.6,0]];
/* Wenn Kagemaru im Endkampf ausrastet, schleudert er auch noch Feuersicheln */
const KITR=[...KIT,['welle',5,0]];
/* Nur gegen Jikuryu, je Runde eine Mischung. leib = sein Körper taucht aus einem Riss auf (o.hi: er hängt quer über dem Dach), jagd = er schießt selbst
   über die Strecke, echo = der eigene Schatten kommt entgegen und macht nach, was man zuletzt gemacht hat. Zeitsteine (stein) baut grow() als ganzes Feld */
const KITD=[[['leib',6.2],['jagd',5.4]],[['echo',6.4],['jagd',4.2]],[['leib',4],['jagd',3.6],['echo',3.8]]].map(l=>[...KITX.map(([k,w,a])=>[k,w*({fass:.4,funken:.6,komet:.8}[k]||.75),a]),...l.map(q=>[...q,0])]);
const eta=o=>{const p=P[0];return p?(o.x-p.x)/Math.max(300,baseV(p.x)):9},komF=o=>Math.max(0,Math.min(1,(1.25-eta(o))/.72)),welX=o=>o.x+(o.x-(P[0]?.x??0))*.45,kugX=o=>o.x+(o.x-(P[0]?.x??0))*.3,jagX=o=>o.x+(o.x-(P[0]?.x??0))*.55,echX=o=>o.x+(o.x-(P[0]?.x??0))*.35,
 /* Wie weit ein Zeitstein schon gefallen ist. Hängt nur davon ab, wo der Läufer ist */
 steF=o=>Math.max(0,Math.min(1,((P[0]?.x??0)-o.tr)/(.2*o.v)));
const roll=o=>Math.sin(time*by([1.7,2,2.4])*(o.q||1)+o.ph),swing=o=>.42*Math.sin(time*by([2.2,2.6,3.1])*(o.q||1)+o.ph),flare=o=>Math.max(0,Math.sin(time*by([2.4,2.8,3.3])*(o.q||1)+o.ph));
/* Mochi-Hammer: 1 oben, 0 unten, mit kurzer Pause an beiden Enden. Papierdrachen: zieht seine Schleife. Dampfrohr: 0 aus bis 1 voller Strahl */
const lift=o=>Math.max(0,Math.min(1,.5+.75*Math.sin(time*by([2,2.3,2.7])*(o.q||1)+o.ph))),kite=o=>time*by([1.7,2,2.4])*(o.q||1)+o.ph,zisch=o=>Math.sin(time*by([1.8,2.1,2.5])*(o.q||1)+o.ph),steam=o=>Math.max(0,Math.min(1,(zisch(o)-.1)*4));
/* In der harten Zone kommen die gemeinen Hindernisse öfter, die gemütlichen seltener */
const MEAN={hoch:1.8,rabe:1.1,reihe:1.7,feuer:1.6,ballen:1.7,pendel:1.7,hammer:1.6,drachen:1.5,dampf:1.5,spitz:1.2,fass:.7,tuch:.9,glas:.5,trommel:.5,funken:.3};
/* Trefferfläche, manche Hindernisse bewegen sich */
function box(o){if(o.t==='rabe')return{x:o.x,y:o.y+Math.sin(time*3+o.x)*6,w:o.w,h:o.h};
 if(o.t==='feuer'){const h=38+72*flare(o);return{x:o.x,y:o.y-h,w:o.w,h}}
 if(o.t==='pendel'){const a=swing(o);return{x:o.x+Math.sin(a)*170-19,y:o.y-224+Math.cos(a)*170,w:38,h:38}}
 if(o.t==='ballen')return{x:o.x+roll(o)*62-19,y:o.y-38,w:38,h:38};
 if(o.t==='hammer')return{x:o.x-28,y:o.y-46-lift(o)*108,w:56,h:44};
 if(o.t==='drachen'){const a=kite(o);return{x:o.x+Math.cos(a)*34-22,y:o.y-108+Math.sin(a)*56,w:44,h:42}}
 if(o.t==='komet'){const k=1-komF(o);return{x:o.x+k*300,y:o.y-46-k*560,w:o.w,h:46}}
 if(o.t==='welle')return o.hi?{x:welX(o)-30,y:o.y-150,w:60,h:112}:{x:welX(o)-42,y:o.y-44,w:84,h:44};
 if(o.t==='hand')return{x:o.x,y:o.y-150-(1-komF(o))*520,w:o.w,h:112};
 if(o.t==='leib')return o.hi?{x:o.x,y:o.y-150-(1-komF(o))*520,w:o.w,h:112}:{x:o.x,y:o.y-o.h2*komF(o),w:o.w,h:o.h2*komF(o)};
 if(o.t==='jagd')return{x:jagX(o)-24,y:o.y-(o.hi?150:54),w:o.w,h:o.hi?112:54};
 if(o.t==='echo')return o.hi?{x:echX(o)-20,y:o.y-150,w:40,h:112}:{x:echX(o)-26,y:o.y-36,w:52,h:36};
 if(o.t==='stein'){const k=1-steF(o)**2;return o.hi?{x:o.x,y:o.y-150-k*190,w:o.w,h:112}:{x:o.x,y:o.y-46-k*240,w:o.w,h:46}}
 if(o.t==='kugel')return{x:kugX(o)-29,y:o.y-68,w:58,h:68};
 if(o.t==='dampf'){const h=steam(o)*104;return h<12?{x:o.x-17,y:o.y+99,w:34,h:0}:{x:o.x-17,y:o.y-h,w:34,h}}
 return o}
/* Bröckeldächer sacken ab, kurz nachdem jemand darauf gelandet ist */
function crumble(d){for(const r of L.roofs)if(r.t>0){r.t+=d;const z=by([.5,.44,.36])*(1-.25*(r.q||0));if(r.t>z)r.y+=(r.t-z)*420*d}}
function newLevel(seed,l=0){L={l,r:rng(seed),roofs:[{x:-700,w:1500,y:410,n:0}],obs:[],sparks:[],plats:[],drums:[],zf:[],n:0}}
function grow(to){const r=L.r;for(let guard=0;guard<400;guard++){
 const a=L.roofs[L.roofs.length-1],end=a.x+a.w;if(end>to)return;
 if(L.safe){L.roofs.push({x:end,w:1800,y:a.y,n:++L.n,br:false,t:0,q:0});continue}
 const v=baseV(end),dp=deep(end),i=++L.n,wide=i>by([2,1,0])&&r()<by([.36,.43,.5,.64])+.25*dp;
 if(L.l>9&&i%(L.l===10?4:7)===3){zeitFeld(a,end,v,i,dp);continue}
 const gap=v*(wide?by([.74,.77,.8])+(r()*.2+.06*dp):by([.34,.38,.42])+(r()*.26+.1*dp));
 let y=a.y+(r()-.5)*(wide?70:170);y=Math.max(320,Math.min(470,Math.max(a.y-85,y)));
 const br=i>by([3,2,1])&&(!a.br||dp&&a.br<2)&&r()<by([.28,.35,.44,.5])+.14*dp,w=v*(br?.75+r()*.3:(1.7+r()*2+Math.min(1,i/20))*(1-.22*dp)),x=end+gap;L.roofs.push({x,w,y,n:i,br:br?a.br?a.br+1:1:false,t:0,q:dp});
 const top=Math.min(a.y,y)-(wide?165:110);
 for(let k=0;k<5;k++)L.sparks.push({x:end+gap*(k+.5)/5,y:top+Math.abs(k-2)*14});
 const eng=L.l>6?.07:0;let p=x+v*(.5-eng-.1*dp);const last=x+w-v*(.4-eng-.06*dp),hard=Math.min(1,i/by([13,9,5]));
 /* In der harten Zone steht auch auf bröckelnden Dächern etwas im Weg */
 if(br&&dp&&r()<.4+.5*dp){const q=x+w*.5,k=r();if(k<.4)L.obs.push({t:'fass',x:q-19,y:y-44,w:38,h:44});else if(k<.7)L.obs.push({t:'rabe',x:q-21,y:y-82,w:42,h:30});else L.obs.push({t:'tuch',x:q-23,y:y-170,w:46,h:132})}
 while(!br&&p<last){
  const opt=(L.l>8?KITD[L.l-9]:L.l>5?KITZ:L.l>2?KITX:L.rage?KITR:KIT).filter(o=>i>=o[2]-L.l*2&&o[0]!==L.prev&&(o[0]!=='trommel'||p+v*.5>(L.pe||0)));const wt=o=>o[1]*(1+((MEAN[o[0]]||1)-1)*dp)*(L.l>2&&['komet','welle','hand','kugel'].includes(o[0])?([.7,1,1.6,1,1.3,1.6][L.l-3]||1):1);let q=r()*opt.reduce((n,o)=>n+wt(o),0),k=opt[0][0];for(const o of opt){if((q-=wt(o))<0){k=o[0];break}}L.prev=k;
  if(k==='fass')L.obs.push({t:'fass',x:p,y:y-44,w:38,h:44});
  if(k==='hoch')L.obs.push({t:'fass',x:p,y:y-86,w:38,h:86});
  if(k==='reihe')for(const j of[0,40])L.obs.push({t:'fass',x:p+j,y:y-44,w:38,h:44});
  if(k==='tuch')L.obs.push({t:'tuch',x:p,y:y-170,w:46,h:132});
  if(k==='rabe')L.obs.push({t:'rabe',x:p,y:y-82,w:42,h:30});
  if(k==='spitz')L.obs.push({t:'spitz',x:p,y:y-24,w:70+r()*40,h:24});
  if(k==='feuer')L.obs.push({t:'feuer',x:p,y,w:34,h:0,q:1+.6*dp,ph:r()*6});
  if(k==='ballen')L.obs.push({t:'ballen',x:p+35,y,w:0,h:0,q:1+.6*dp,ph:r()*6});
  if(k==='pendel')L.obs.push({t:'pendel',x:p+40,y,w:0,h:0,q:1+.6*dp,ph:r()*6});
  if(k==='hammer')L.obs.push({t:'hammer',x:p+28,y,w:0,h:0,q:1+.5*dp,ph:r()*6});
  if(k==='drachen')L.obs.push({t:'drachen',x:p+40,y,w:0,h:0,q:1+.5*dp,ph:r()*6});
  if(k==='dampf')L.obs.push({t:'dampf',x:p+17,y,w:0,h:0,q:1+.4*dp,ph:r()*6});
  if(k==='glas'){const n=1+Math.floor(r()*3);for(let j=0;j<n;j++)L.obs.push({t:'glas',x:p+j*70,y:y-190,w:12,h:190,c:Math.floor(r()*3)});for(let j=0;j<3;j++)L.sparks.push({x:p+30+j*45,y:y-28})}
  if(k==='trommel'){L.drums.push({x:p,y,w:58});const px=p+v*.55,pw=v*(1+r());L.pe=px+pw;L.plats.push({x:px,w:pw,y:y-215});for(let s=px+30;s<px+pw;s+=46)L.sparks.push({x:s,y:y-250})}
  if(k==='komet')L.obs.push({t:'komet',x:p,y,w:r()<.3+.25*dp?74:44,h:0});
  if(k==='welle')L.obs.push({t:'welle',x:p+20,y,w:0,h:0,hi:r()<.5});
  if(k==='kugel')L.obs.push({t:'kugel',x:p+29,y,w:0,h:0});
  /* Die Hand braucht Platz dahinter, sonst wird es eine hohe Welle */
  let hw=0;if(k==='hand'){hw=v*(.2+r()*.13);if(p+hw<x+w-v*.42)L.obs.push({t:'hand',x:p,y,w:hw,h:0});else{hw=0;L.obs.push({t:'welle',x:p+20,y,w:0,h:0,hi:true})}}
  /* Auch der Drache braucht Platz bis zur nächsten Kante */
  if(k==='leib'||k==='jagd'){const jg=k==='jagd',hi=r()<.5,h2=r()<.4?90:62;hw=jg?v*.3:v*(hi?.2+r()*.14:h2>70?.1+r()*.05:.15+r()*.08);if(p+hw<x+w-v*.42)L.obs.push(jg?{t:'jagd',x:p+24,y,w:v*.46,h:0,hi}:{t:'leib',x:p,y,w:hw,h:0,hi,h2});else{hw=0;L.obs.push({t:'welle',x:p+20,y,w:0,h:0,hi:!hi})}}
  if(k==='echo')L.obs.push({t:'echo',x:p+20,y,w:0,h:0});
  if(k==='funken')for(let j=0;j<4;j++)L.sparks.push({x:p+j*40,y:y-28});
  p+=v*((L.l===5||L.l>6?.75-.13*hard+r()*(.17-.1*hard):by([.92-.12*hard+r()*(.3-.17*hard),.86-.13*hard+r()*(.26-.15*hard),.8-.14*hard+r()*(.2-.12*hard)]))-by([.29,.25,.2,.17])*dp)+(k==='trommel'?v*.3:k==='glas'?100:k==='ballen'||k==='drachen'?45:k==='komet'?40:0)+hw}
}}
/* Zeitfeld: Hier steht die Zeit still, die Steine hängen in der Luft. Sobald der Läufer an tr vorbei ist, fallen alle zugleich. Manche bleiben auf halber Höhe hängen (hi) */
function zeitFeld(a,end,v,i,dp){const r=L.r,x=end+v*(.42+r()*.16),y=Math.max(330,Math.min(460,a.y+(r()-.5)*90)),n=L.l===10?4:3,s=v*(.63-.05*dp),tr=x+v*1.05;L.roofs.push({x,w:v*1.95+s*(n-1),y,n:i,br:false,t:0,q:dp});L.zf.push({a:x,b:tr});let c=0;
 for(const u of[.22,.6])L.obs.push({t:'stein',x:x+v*u,y,w:44+r()*16,h:0,hi:false,tr,v});
 for(let j=0;j<n;j++){let hi=r()<.45;if(hi&&++c>2)hi=false;L.obs.push({t:'stein',x:tr+v*.5+j*s,y,w:hi?56:44+r()*26,h:0,hi,tr,v})}
 for(let j=0;j<4;j++)L.sparks.push({x:x+v*.3+j*46,y:y-28})}
/* ---------- Spieler ---------- */
let P=[],peersNow=[],mode='menu',time=0,count=0,camX=0,paused=false,round=0,fx=[],endT=0;
let deepT=0;
const newP=(c,name,i)=>({c,name,i,x:i*-74,y:410,vx:0,vy:0,h:52,jumps:0,ground:true,alive:true,dash:0,dashN:1,bell:0,bellN:1,wing:0,wingN:3,f:0,hat:0,t:0,mc:0,combo:0,ct:0,sp:0,bonus:0,got:new Set,near:new Set,min:new Map,run:0,k:{},coy:0,buf:0,why:''});
const dress=p=>Object.assign(p,{c:SKINS[save.skin][0],f:save.f,hat:save.h,t:save.t,o:outfit()});
const earn=p=>kind==='solo'||kind==='net'?Math.round(p.sp*MUL[EK?3:L.l]*(RUNEV?.x||1)):p.sp;
const mOf=p=>Math.max(0,Math.floor(p.x/12));
const score=p=>Math.max(0,Math.floor(p.x/12))+p.bonus;
function say(x,y,t,c){fx.push({x,y,t,c,l:1.1,vx:0,vy:-45})}
function puff(x,y,c,n){for(let i=0;i<n;i++)fx.push({x,y,c,l:.7,vx:(Math.random()-.5)*300,vy:-Math.random()*260})}
function press(p,k){if(mode==='play'&&k==='up'&&EK?.st==='an'){if(EK.t>1&&save.dr.n>1)drRound(0);return}if(mode==='play'&&k==='up'&&(ekT()>2&&save.bo.w[3]>1||EK?.st==='fin'&&EK.t>2&&(EK.dr?save.dr:save.br).w>1)){p.why=EK.dr?DRVB:EK.br?'Der Boss Rush ist vorbei':'Der Endkampf ist vorbei';return finish()}if(k==='up')p.buf=.12;
 if(mode!=='play'||count>0||!p.alive)return;
 const own=kind==='solo'||kind==='net',use=q=>{p.pu=1;if(own&&!hasP(q)){save[q]=Math.max(0,(+save[q]||0)-1);store()}};
 const no=own&&{dash:!p.dashN&&'w',bell:!p.bellN&&'b',wing:!p.wingN&&'l'}[k];if(no){const[,nm,,mx]=EXTRA.find(q=>q[0]===no);say(p.x,p.y-100,DU?'Im Duell ohne Powerups':hasP(no)||save[no]>0?EK?.dr?'Hier gibt es keine neuen':EK?.br?'Im Boss Rush gibt es keine neuen':'Nur '+mx+'x pro Runde':nm+' gibt es im Shop','#ffc9dd')}
 if(k==='dash'&&p.dashN>0&&p.dash<=0){use('w');p.dashN--;p.dash=.32;p.vy=0;sfx('dash');puff(p.x,p.y-25,'#7ff0d2',8)}
 if(k==='bell'&&p.bellN>0&&p.bell<=0){use('b');p.bellN--;p.bell=4;sfx('bell')}
 /* Flügelschlag: ein Schub nach oben, danach segelt man. Der Doppelsprung bleibt dabei erhalten */
 if(k==='wing'&&p.wingN>0&&p.wing<WING-.35){use('l');p.wingN--;p.wing=WING;p.dash=0;if(p.ground||p.coy>0)p.jumps=1;p.vy=-WUP;p.coy=0;p.ground=false;p.launch=false;sfx('wing');for(let i=0;i<9;i++)fx.push({x:p.x-8,y:p.y-30,c:i%3?'#fff':'#ffe9a8',l:.9,vx:(Math.random()-.7)*220,vy:-Math.random()*120+40})}}
const WHY={fass:'In die Regentonne geplumpst',tuch:'Im nassen Tuch hängen geblieben',rabe:'Vom Raben ausgepustet',spitz:'In die Bambusspitzen getreten',feuer:'Am Feuerkorb verbrannt',ballen:'Vom Strohballen überrollt',pendel:'Von der Pendelglocke erwischt',hammer:'Vom Mochi-Hammer geplättet',drachen:'Im Papierdrachen verheddert',dampf:'Vom heißen Dampf erwischt',welle:'Von der Feuersichel erwischt'};
const WHYG={fass:'In einen Sternkristall gelaufen',tuch:'Im Sternenvorhang hängen geblieben',rabe:'Vom Schattenauge erwischt',spitz:'In die Kristallspitzen getreten',feuer:'Von der Sternenflamme verbrannt',drachen:'Vom Mond gerammt',pendel:'Vom Kettenstern erwischt',dampf:'Vom Lichtgeysir erwischt',komet:'Vom Kometen getroffen',welle:'Von der Sichelwelle erwischt',hand:'Von der Hand des Schöpfers erwischt',kugel:'Von einer rollenden Welt überrannt',leib:'Vom Körper des Drachen erwischt',jagd:'Vom Drachen überrannt',echo:'In den eigenen Schatten gelaufen',stein:'Von einem Zeitstein getroffen'};
const GLASS=['#a5e3ff','#ffc9dd','#b8f5d8'];
function shatter(o,p){for(let i=0;i<30;i++)fx.push({x:o.x+6,y:o.y+Math.random()*o.h,c:i%4?GLASS[o.c]:'#fff',l:.9,vx:p.vx*(.5+Math.random()*.8),vy:-Math.random()*240+40,z:5+Math.random()*9,a:Math.random()*6})}
function die(p,why){if(!p.alive||L.safe)return;p.alive=false;p.why=why;puff(p.x,p.y-25,p.c,26);if(!p.bot)sfx('out')}
function step(p,d){
 if(!p.alive)return;
 const b=baseV(p.x),aim=b*(p.k.right?1.22:p.k.left?.9:1)*(L.safe?EK?.por?.42:EK?.st==='win'||EK?.st==='fin'||EK?.st==='an'?.34:.6:1),gr=GRAV*(1-.36*ekEnv('feder'));
 p.vx+=(aim-p.vx)*Math.min(1,d*4);
 /* Einstürzendes Dach: Wer darauf steht, sinkt mit und gilt weiter als am Boden. Fällt man davon herunter, ohne zu springen
    (p.off), bleiben beide Sprünge */
 const on=p.ground&&p.on;if(on&&on.t>0&&p.x+13>=on.x&&p.x-13<=on.x+on.w)p.y=on.y;if(p.ground)p.off=!!(on&&on.t>0);
 p.buf-=d;p.coy=p.ground||p.off&&!p.jumps?.09:p.coy-d;p.dash-=d;p.bell-=d;p.wing-=d;p.ct-=d;if(p.ct<=0)p.combo=0;
 if(p.buf>0&&(p.coy>0||p.jumps<2)){if(p.coy>0){p.vy=-JUMP;p.jumps=1}else{p.vy=-JUMP2;p.jumps=2;puff(p.x,p.y,'#fff3e2',5)}p.coy=0;p.buf=0;p.ground=false;p.ju=(p.ju||0)+1;if(!p.bot)sfx('jump')}
 if(!p.k.up&&p.vy<-330&&!p.launch&&!(p.wing>0))p.vy+=gr*1.3*d;
 p.h=p.k.down?28:52;
 p.vy+=(p.dash>0?0:gr*(p.k.down&&!p.ground?1.7:1))*d;if(p.dash>0)p.vy=0;if(p.wing>0&&!p.k.down&&p.vy>WFALL)p.vy=WFALL;if(p.vy>0)p.launch=false;
 const oy=p.y;p.x+=(p.dash>0?p.vx+420:p.vx)*d;p.y+=p.vy*d;p.ground=false;p.on=null;
 for(const r of L.roofs){if(p.x+13<r.x||p.x-13>r.x+r.w)continue;
  if(p.vy>=0&&oy<=r.y+14&&p.y>=r.y){p.y=r.y;p.vy=0;p.ground=true;p.jumps=0;p.on=r;if(r.br&&!r.t){r.t=.001;if(!p.bot)sfx('crack')}}
  else if(p.y>r.y+14&&p.x<r.x+30){p.x=r.x-13;p.vx=0;p.dash=0}}
 for(const r of L.plats)if(p.vy>=0&&p.x+10>r.x&&p.x-10<r.x+r.w&&oy<=r.y+1&&p.y>=r.y&&!(p.k.down&&p.k.drop)){p.y=r.y;p.vy=0;p.ground=true;p.jumps=0;p.on=null}
 for(const r of L.drums)if(p.vy>=0&&Math.abs(p.x-r.x-r.w/2)<r.w/2+8&&p.y>=r.y-20&&p.y<=r.y+4){p.y=r.y-20;p.vy=-1060;p.launch=true;p.tr=(p.tr||0)+1;p.jumps=1;p.ground=false;r.hit=.25;if(!p.bot)sfx('drum')}
 for(const o of L.obs){if(o.x>p.x+200||o.x<p.x-400)continue;const q=box(o),ox=p.x+12>q.x+4&&p.x-12<q.x+q.w-4;
  if(ox){const above=q.y-p.y,below=p.y-p.h-(q.y+q.h),hit=above<-4&&below<-2;
   if(o.t==='glas'){if(hit&&!o.gone){o.gone=true;p.gl=(p.gl||0)+1;p.bonus+=3;p.ct=Math.max(p.ct,1.2);shatter(o,p);if(!p.bot){sfx('glass');say(p.x+20,p.y-80,'Klirr! +3','#dffff6')}}}
   else if(hit){if(p.bell>0||p.dash>0){if(!o.gone){o.gone=true;puff(q.x+18,q.y+20,'#7ff0d2',12);p.bonus+=5}}else if(!o.gone)die(p,(L.l>2?WHYG:WHY)[o.t])}
   else p.min.set(o,Math.min(p.min.get(o)??99,Math.max(above,below)))}
  else if(p.x>q.x+q.w&&p.min.has(o)&&!p.near.has(o)){p.near.add(o);if(!o.gone&&o.t!=='glas'&&p.min.get(o)<20){p.kn=(p.kn||0)+1;p.bonus+=5;if(!p.bot)say(p.x,p.y-80,'Knapp! +5','#7ff0d2')}}}
 for(const s of L.sparks)if(!p.got.has(s)&&Math.abs(s.x-p.x)<30&&Math.abs(s.y-(p.y-p.h/2))<40){p.got.add(s);p.sp++;if(RUNEV&&!p.bot&&s.tk){p.ev=(p.ev||0)+1;sfx('bell',0);say(p.x,p.y-104,'+1 '+EVT[RUNEV.t].one,'#ffd76b')}p.combo++;p.mc=Math.max(p.mc,p.combo);p.ct=1.6;p.bonus+=1+Math.min(5,Math.floor(p.combo/5));
  if(!p.bot){sfx('spark',p.combo);if(p.combo%5===0)say(p.x,p.y-80,'Kombo '+p.combo,'#ffc9dd')}}
 if(!p.bot&&!p.deep&&p.x>=DEEP&&L.l<3&&!EK){p.deep=1;deepT=2.6;sfx('drum')}
 if(p.y>H+90){p.fell=1;die(p,L.l>8?'Aus Raum und Zeit gefallen':L.l>2?'Ins Weltall gestürzt':'Zwischen die Dächer gefallen')}
 if(p.ground)p.wing=0;p.run+=p.vx*d/26}
/* Autopilot für das Menübild */
function bot(p){const v=p.vx||330;p.k.up=true;p.k.down=false;
 const roof=L.roofs.find(r=>p.x>=r.x-14&&p.x<=r.x+r.w+14);
 if(p.ground&&roof&&p.y===roof.y&&roof.x+roof.w-p.x<v*.05)p.buf=.05;
 if(p.ground&&!roof&&!L.plats.some(r=>p.x>r.x&&p.x<r.x+r.w-v*.05))p.buf=.05;
 for(const o of L.obs){if(o.gone||o.t==='glas')continue;const q=box(o),dx=q.x-p.x;if(dx<-q.w-14||dx>v*.35)continue;
  if(o.t==='tuch'||o.t==='rabe'||(o.t==='hammer'||o.t==='drachen')&&o.y-q.y-q.h>30){if(dx<v*.13&&p.y>q.y)p.k.down=true}
  else if(p.ground&&dx>0&&dx<v*(q.h>50?.26:.2))p.buf=.05}
 if(!p.ground&&p.jumps<2&&p.vy>330){const next=L.roofs.find(r=>r.x+r.w>p.x+10);if(next&&p.x<next.x-8){const h=Math.max(0,next.y-p.y),t=(-p.vy+Math.sqrt(p.vy*p.vy+2*GRAV*h))/GRAV;if(p.x+v*t<next.x+10||p.y>next.y-24)p.buf=.05}}}
/* ---------- Ablauf ---------- */
const COL=['#ff6b57','#7ff0d2','#b9a2ff'];let kind='solo',seedNow=1;
function begin(k,seed,l=lvl,boss=null){askLv(null);bossHide();BOSS=boss;EK=null;cBack=false;leaveChill();lvl=l;kind=k;seedNow=seed;newLevel(seed,l);fx=[];deepT=0;time=0;endT=0;paused=false;count=3;mode='play';evCalc();RUNEV=l<3&&(k==='solo'||k==='net')?EV:null;chTick();RUNCH=l<3&&(k==='solo'||k==='net')&&chOk(CH)&&!chMine().got?CH:null;
 P=k==='local2'||k==='local3'?COL.slice(0,k==='local2'?2:3).map((c,i)=>newP(c,'Spieler '+(i+1),i)):[dress(newP('',save.nick||'Du',0))];
 /* Jedes Powerup geht nur einmal pro Runde. Gekaufte sind in jeder Runde wieder voll */
 if(DU)P[0].dashN=P[0].bellN=P[0].wingN=0;
 else if(k==='solo'||k==='net'){P[0].dashN=perRun('w');P[0].bellN=perRun('b');P[0].wingN=perRun('l')}
 for(const p of P)p.vx=baseV(0);camX=-W*(P.length>1?.5:.16);$('menu').hidden=$('over').hidden=true;$('sound').hidden=false;$('touch').className='on';$('sound').className='play';document.activeElement?.blur();audio()}
function scene(){newLevel(7+Math.floor(Math.random()*999));P=[Object.assign(dress(newP('','',0)),{bot:true})];count=time=endT=0;fx=[];camX=-W*.68}
function menu(){mode='menu';paused=false;bossHide();BOSS=EK=null;if(lvl>2)lvl=save.lvl||0;scene();$('menu').hidden=false;$('over').hidden=true;$('touch').className='';$('sound').className='';$('vchill').hidden=true;if(!cBack)leaveChill();drawMenu()}
let overAt=0;
function finish(){mode='over';$('oev').textContent=$('och').textContent='';$('oevb').hidden=$('ochb').hidden=true;$('touch').className='';$('sound').className='';$('over').hidden=false;const me=P[0];
 if(kind==='solo'||kind==='net'){const lv=level(save.xp),bt=bossEnd(me);const gain=earn(me);evEarn(me);chEarn(me);save.sparks+=gain;save.coins+=gain;save.runs++;save.dist+=Math.max(0,Math.floor(me.x/12))+(EK?.m||0);save.mc=Math.max(save.mc,me.mc);save.xp+=score(me);const mt=mOf(me),gal=lvl>2;if(!gal)save.top=[...save.top,[mt,lvl]].sort((a,b)=>b[0]-a[0]).slice(0,5);const nl=level(save.xp);$('olv').textContent=nl>lv?'Aufgestiegen: Du bist jetzt Stufe '+nl+'!':'';const rec=!gal&&mt>save.hs[lvl];if(rec)save.hs[lvl]=mt;save.best=Math.max(...save.hs);wkRoll();const wrec=!gal&&mt>save.wk.m[lvl];if(wrec)save.wk.m[lvl]=mt;erRun(me);store();
  $('ot').textContent=bt||(rec?'Neuer Rekord auf '+LV[lvl]+'!':wrec?'Dein bester Lauf der Woche!':'Flamme aus');if(bt&&(rec||wrec))$('olv').textContent=(rec?'Neuer Rekord auf '+LV[lvl]+'! ':'Dein bester Lauf der Woche! ')+$('olv').textContent;$('os').textContent=me.why+'. '+tsd(mt+(EK?.m||0))+' m weit'+(kind==='net'?'':', '+tsd(score(me))+' Punkte')+'. '+me.sp+' Funken gesammelt, auf '+lvN(lvl)+' zählen sie '+mulT(lvl)+(RUNEV?.x>1?', mit Event-Bonus doppelt':'')+': '+gain+' Funken für dich.'+(l=>l.length?' Noch übrig: '+l.join(', ')+'.':'')(EXTRA.filter(q=>!hasP(q[0])&&save[q[0]]>0).map(q=>save[q[0]]+'x '+q[1]))}
 else{$('obo').textContent='';const s=[...P].sort((a,b)=>mOf(b)-mOf(a));$('ot').textContent=mOf(s[0])===mOf(s[1])?'Gleich weit!':s[0].name+' gewinnt!';$('os').textContent=$('olv').textContent=''}
 $('again').firstChild.textContent=kind==='net'?'Neues Rennen für alle':'Nochmal';overAt=performance.now();rvShow();$('olvl').hidden=!!(EK?.br||EK?.dr);$('obr').hidden=!(EK?.st==='win'&&brOn()&&!save.br.n);erOver();if(kind==='net')send(false);ranks();if(DU)duFin(DU.d.m?mOf(me):score(me))}
function ranks(){const ol=$('ol');ol.textContent='';let l=[];
 if(kind==='net')l=others().filter(o=>o.r===round).map(o=>[o.n+(o.a?' (läuft noch)':''),o.s]);
 if(kind!=='solo')l.push(...P.map(p=>[p.name,mOf(p)]));
 l.sort((a,b)=>b[1]-a[1]).forEach(([n,s])=>{const li=document.createElement('li'),a=document.createElement('span'),b=document.createElement('span');a.textContent=n;b.textContent=tsd(s)+' m';li.append(a,b);ol.append(li)})}
let view='start';

let slot='h',ask=false,flt='all',all=false;
/* Symbole: jeder Gegenstand einzeln gezeichnet, auf seine Größe zugeschnitten und gemerkt */
const ART={},NONE=['h0','e0','m0','i1','s0','r0','n1','t0'];
const star=(x,y,a,b,n)=>{g.beginPath();for(let j=0;j<n*2;j++){const q=j%2?b:a,w=j*Math.PI/n-Math.PI/2;g.lineTo(x+Math.cos(w)*q,y+Math.sin(w)*q)}g.closePath()};
function sketch(k,i){const col=SKINS[save.skin][0],ink=(c='#2c0d22',w=2)=>{g.strokeStyle=c;g.lineWidth=w;g.stroke()};g.lineCap=g.lineJoin='round';
 if(NONE.includes(k+i)){g.strokeStyle='#e6d3ee';g.lineWidth=3.5;g.beginPath();g.arc(0,0,12,0,TAU);g.moveTo(-8,8);g.lineTo(8,-8);g.stroke();return}
 if(k==='f')figure({x:0,y:0,h:52,ground:true,run:.9,combo:0,c:col,f:i,hat:0,o:{i:i?0:1,n:i?0:1}});
 if(k==='c'&&[SCHC,RZC].includes(SKINS[i][0])){figure({x:0,y:0,h:52,ground:true,run:.9,combo:0,c:SKINS[i][0],f:0,hat:0,o:{i:1}});return}
 if(k==='c'){const c=SKINS[i][0];g.beginPath();g.moveTo(9,9);g.quadraticCurveTo(22,14,24,4);g.strokeStyle='#2c0d22';g.lineWidth=5;g.stroke();g.strokeStyle=c;g.lineWidth=2.5;g.stroke();g.beginPath();g.arc(0,0,14,0,TAU);fill(c===GOLDC?lin(-14,-12,14,12,['#b9720f','#ffe999','#fffdf0','#f0b52e','#a8650c','#ffd76b']):c);ink();if(c===GOLDC){wink(-10,-11,8,0);wink(12,10,5,1)}g.save();g.beginPath();g.arc(0,0,14,0,TAU);g.clip();g.lineWidth=1.6;g.strokeStyle='#0004';for(const q of[-9,-4,1,6,11]){g.beginPath();g.arc(q-12,-10,22,0,TAU);g.stroke()}g.restore()}
 if(k==='h')hat(i,0,0);if(k==='e')face(i,0,0,0);if(k==='m')face(0,i,0,0);if(k==='i'&&i)hand(i,0,0,{c:col,combo:0});
 if(k==='i'&&!i){g.beginPath();g.moveTo(-9,-16);g.quadraticCurveTo(0,-26,9,-16);g.strokeStyle='#2c0d22';g.lineWidth=2.2;g.stroke();g.beginPath();g.ellipse(0,0,14,13,0,0,TAU);fill(col);ink();g.beginPath();g.ellipse(0,0,7,13,0,0,TAU);g.lineWidth=1.3;g.strokeStyle='#0004';g.stroke();g.beginPath();g.moveTo(0,-7);g.quadraticCurveTo(7,2,0,7);g.quadraticCurveTo(-7,2,0,-7);fill('#fff0b8');rr(-8,-16,16,5,2);fill('#2c0d22');rr(-7,11,14,5,2);fill('#2c0d22')}
 if(k==='r'){back(i,0,0);if([3,4,7,8,11,13].includes(i)){g.scale(-1,1);back(i,0,0)}}
 if(k==='s'&&i===1)for(const x of[-8,8]){rr(x-6.5,-16,13,32,6);fill('#c98a6a');ink();g.beginPath();g.moveTo(x-5.5,3);g.quadraticCurveTo(x-2,-6,x,-8);g.quadraticCurveTo(x+2,-6,x+5.5,3);g.strokeStyle='#e0243a';g.lineWidth=2.6;g.stroke()}
 if(k==='s'&&i===2)for(const[x,y]of[[-3,-8],[4,7]]){g.beginPath();g.moveTo(x-13,y+4);g.lineTo(x-12,y-7);g.quadraticCurveTo(x-7,y-3,x-2,y-8);g.quadraticCurveTo(x+3,y-1,x+11,y);g.quadraticCurveTo(x+16,y+1,x+15,y+5);g.closePath();fill('#e8333f');ink();rr(x-14,y+3,30,4.5,2);fill('#fff3e2');ink();g.beginPath();for(const q of[0,3.5]){g.moveTo(x-1+q,y-5+q*.9);g.lineTo(x-4+q,y-2+q*.9)}g.strokeStyle='#fff3e2';g.lineWidth=1.6;g.stroke()}
 if(k==='s'&&i===3){shoe(i,-4,-9);shoe(i,5,4)}
 if(k==='n'&&!i){for(const[a,b]of[[-3,-.1],[-9,.3]]){g.save();g.translate(a,4);g.rotate(b);rr(-4,-2,8,20,2);fill(col);ink();g.beginPath();g.moveTo(-4,13);g.lineTo(4,13);g.strokeStyle='#fff3e2';g.lineWidth=2.4;g.stroke();g.restore()}g.beginPath();g.ellipse(0,-4,17,10,0,0,TAU);fill(col);ink();g.beginPath();g.ellipse(0,-7,10,4.5,0,0,TAU);fill('#37153f');ink();rr(-11,-1,10,9,3);fill(col);ink()}
 if(k==='s'&&i>3){shoe(i,-5,-9);shoe(i,6,8)}
 if(k==='n'&&i>2)neckwear(i,0,0);
 if(k==='n'&&i===2){g.beginPath();g.moveTo(-6,-13);g.quadraticCurveTo(-15,4,-17,16);g.quadraticCurveTo(-8,11,0,16);g.quadraticCurveTo(8,11,17,16);g.quadraticCurveTo(15,4,6,-13);g.closePath();fill(col);ink();g.beginPath();g.arc(0,-12,3.5,0,TAU);fill('#ffd76b');ink()}
 if(k==='t'&&i===1)for(const[x,y,z]of[[-7,4,1],[6,7,.8],[2,-7,1.3]]){g.beginPath();g.moveTo(x,y-9*z);g.quadraticCurveTo(x+8*z,y,x,y+6*z);g.quadraticCurveTo(x-8*z,y,x,y-9*z);fill('#ff6b57');g.beginPath();g.arc(x,y+1.5*z,2.6*z,0,TAU);fill('#fff0b8')}
 if(k==='t'&&i===2)for(const[x,y,a,c]of[[-6,5,.6,'#7ff0d2'],[7,1,-.5,'#1f8f8a'],[-1,-9,1.7,'#ffc9dd']]){g.save();g.translate(x,y);g.rotate(a);g.beginPath();g.moveTo(-9,0);g.quadraticCurveTo(0,-8,9,0);g.quadraticCurveTo(0,8,-9,0);fill(c);g.lineWidth=1.4;g.strokeStyle='#2c0d22';g.moveTo(-9,0);g.lineTo(5,0);g.stroke();g.restore()}
 if(k==='t'&&i===3)for(let j=0;j<11;j++){g.save();g.translate(Math.cos(j*2.4)*(3+j*1.1),Math.sin(j*2.4)*(3+j*1.1));g.rotate(j);g.fillStyle=TC[3][j%4];g.fillRect(-3,-2,6,4);g.restore()}
 if(k==='t'&&i===4){g.strokeStyle='#d6f1ff';g.lineWidth=2.4;g.beginPath();for(let j=0;j<6;j++){const a=j*Math.PI/3,p=(q,w)=>[Math.cos(a+w)*q,Math.sin(a+w)*q];g.moveTo(0,0);g.lineTo(...p(15,0));for(const w of[.38,-.38]){g.moveTo(...p(8.5,0));g.lineTo(...p(12.5,w))}}g.stroke()}
 if(k==='t'&&i===5){for(const[y,q]of[[-3,20],[3,16],[8,11]]){g.beginPath();g.moveTo(2,y*.6-3);g.lineTo(-q,y+9);g.strokeStyle='#ffe3a8';g.lineWidth=2;g.stroke()}star(6,-5,12,5,5);fill('#ffd76b');ink()}

 if(k==='t'&&i===6)for(const[x,y,q]of[[-6,5,10],[9,-2,7],[-1,-12,5]]){dot(x,y,q,'#bfeaff55');g.beginPath();g.arc(x,y,q,0,TAU);ink(lin(x-q,y-q,x+q,y+q,['#ffc9dd','#fff','#7ff0d2']),2.2);g.beginPath();g.arc(x,y,q*.62,3.5,4.6);ink('#fff',1.8)}
 if(k==='t'&&i===7){[['#b58cff',-7,24],['#38c8ff',-1,28],['#4dffb0',6,26]].forEach(([c,y,h],j)=>{g.beginPath();for(let x=-22;x<=22;x+=2)g.lineTo(x,y+Math.sin(x*.16+j)*5);for(let x=22;x>=-22;x-=2)g.lineTo(x,y-h+Math.sin(x*.16+j)*5+Math.sin(x*.5)*2);g.closePath();fill(lin(0,y+4,0,y-h,[c,c+'bb',c+'22']));g.beginPath();for(let x=-22;x<=22;x+=2)g.lineTo(x,y+Math.sin(x*.16+j)*5);ink('#f0fff8',1.8)});wink(-14,-22,5,0);wink(14,-27,4,0);wink(4,-14,3,0)}
 if(k==='t'&&i===8){for(const[x,y,w,h,a]of[[-4,12,26,46,-.5],[6,14,22,36,.25],[-10,14,16,28,-.8]]){g.save();g.translate(x,y);g.rotate(a);['#5a0b2e','#c1121f','#ff5a1f','#ffb52e','#fff6c8'].forEach((c,j)=>lick(0,-j,w*(1-j*.19),h*(1-j*.18),j?3:4,c));g.restore()}poly(-9,6,0,1,9,6,0,11);fill('#fffbe0');ink('#5a0b2e',2);poly(0,1.6,2.2,6,0,10.4,-2.2,6);fill('#2c0510');wink(-18,-14,5,0,'#fff3b0');wink(15,-16,5,0,'#fff3b0')}
 if(k==='t'&&i===9)for(const[x,y,q,c,d]of[[-8,-6,19,'#ffd76b','#ff5d8f'],[13,8,14,'#6fe3ff','#fff'],[-9,17,9,'#c8a2ff','#fff']]){for(let j=0;j<12;j++){const a=j*TAU/12,u=Math.cos(a),v=Math.sin(a);g.beginPath();g.moveTo(x+u*q*.35,y+v*q*.35);g.lineTo(x+u*q*.86,y+v*q*.86);ink(j%2?c:d,2.6);dot(x+u*q,y+v*q,j%2?2.2:1.7,j%2?c:d)}dot(x,y,3,'#fff')}
 if(k==='t'&&i>9)for(const[x,y,q,j]of[[-9,6,9,0],[10,3,8,1],[0,-13,10,2]])tbit(TK[i],x,y,q,TC[i][j%TC[i].length],[.3,-.4,.15][j]);
 if(k==='z')sketchSet(i);
 if(k==='v')evTok(i,0,0,1.7);
 if(k==='p'){const[,,a,b]=PROFS[i],w=i===4||i===5||i===9?'#ffe9a8':[2,3,8].includes(i)?'#2c0d22':'#fff3e2';rr(-24,-17,48,36,6);fill(i===8?lin(-24,-17,24,19,['#b9720f','#ffe999','#fffdf0','#e5b23a','#a8650c','#ffe999','#fffbe0']):lin(0,-17,0,19,[a,b]));ink();g.save();g.clip();if(i===8){poly(4,-20,12,-20,-6,22,-14,22);fill('#ffffffaa');poly(16,-20,19,-20,1,22,-2,22);fill('#ffffff88')}
  if(i===4){for(const[x,y,q,c]of[[-15,-9,7,'#ff5d8f'],[16,-10,6,'#6fe3ff'],[14,12,5,'#c8a2ff']]){g.beginPath();for(let j=0;j<8;j++){const u=Math.cos(j*TAU/8),v=Math.sin(j*TAU/8);g.moveTo(x+u*q*.4,y+v*q*.4);g.lineTo(x+u*q,y+v*q)}ink(c,1.6)}g.font='800 19px Grandstander,"Trebuchet MS",sans-serif';g.textAlign='center';g.lineJoin='round';g.lineWidth=4;g.strokeStyle=INK;g.strokeText('2027',0,8);g.fillStyle=lin(0,-6,0,9,GOLD);g.fillText('2027',0,8);g.textAlign='left'}
  else if(i===9){g.fillStyle='#c8ece0';for(let j=0;j<7;j++)dot(-24+j*8,19,7,'#c8ece0');g.beginPath();for(let j=0;j<12;j++){const u=j*TAU/12;g.moveTo(Math.cos(u)*14,-1+Math.sin(u)*14);g.lineTo(Math.cos(u)*30,-1+Math.sin(u)*30)}ink('#fff3c888',2.4);g.beginPath();g.arc(0,-1,12.5,0,TAU);ink('#5a3208',4);ink('#ffd76b',2.2);g.beginPath();g.moveTo(-9,-1);g.quadraticCurveTo(0,-11,9,-1);g.quadraticCurveTo(0,9,-9,-1);fill('#fffaf0');ink('#5a3208',1.3);dot(0,-1,3.8,'#ff9a2e');dot(0,-1,1.6,'#2a0f05')}
  else if(i===5){dot(0,-3,13,'#e0243a');g.beginPath();for(let j=0;j<12;j++){const u=j*TAU/12;g.moveTo(Math.cos(u)*15,-3+Math.sin(u)*15);g.lineTo(Math.cos(u)*30,-3+Math.sin(u)*30)}ink('#ffb52e88',2);sticks(0,-4,.42);g.font='800 9.5px Grandstander,"Trebuchet MS",sans-serif';g.textAlign='center';g.lineJoin='round';g.lineWidth=4;g.strokeStyle='#14060c';g.strokeText('TEAM',0,15);g.fillStyle=lin(0,7,0,16,GOLD);g.fillText('TEAM',0,15);g.textAlign='left'}
  else{if(i===8){rr(-22.5,-15.5,45,33,5);ink('#fffbe0',1.8)}g.beginPath();g.moveTo(-19,14);g.lineTo(-19,-4);g.arc(-12,-4,7,Math.PI,TAU);g.lineTo(-5,14);g.closePath();fill('#ffb48a');dot(-12,-3,3.6,'#120a18');g.beginPath();g.moveTo(-12,0);g.lineTo(-12,7);g.lineTo(-15.5,14);g.moveTo(-12,7);g.lineTo(-8.5,14);g.moveTo(-15.5,3);g.lineTo(-8.5,3);ink('#120a18',2.4);g.fillStyle=w;for(const[y,q]of[[-9,20],[-2,14],[5,17]])g.fillRect(0,y,q,3.6)}g.restore();if(i===8){wink(22,-16,8,0);wink(-23,17,6,2)}}
 if(k==='w'){g.strokeStyle='#7ff0d2';g.lineWidth=4;for(const[y,w,q]of[[-7,10,5],[0,14,6],[8,6,4.5]]){g.beginPath();g.moveTo(-15,y);g.lineTo(w-6,y);g.arc(w-6,y+(y>0?q:-q),q,y>0?-Math.PI/2:Math.PI/2,y>0?Math.PI*.8:-Math.PI*.8,y<=0);g.stroke()}}
 if(k==='l'){g.save();g.translate(-15,5);wing1(.12,.85);g.restore()}
 if(k==='b'){g.beginPath();g.moveTo(-12,11);g.lineTo(-12,-2);g.arc(0,-2,12,Math.PI,TAU);g.lineTo(12,11);g.closePath();fill('#c8fff0');ink();g.beginPath();g.arc(0,-16,3,0,TAU);fill('#7ff0d2');ink();rr(-15,11,30,5,2);fill('#8f5a42');ink();g.beginPath();g.arc(-2,-2,7,3.4,4.5);g.strokeStyle='#fff';g.lineWidth=2.5;g.stroke()}
 if(k==='q'){const c=POTS[i].c,d=POTS[i].d;for(const a of[-1,1]){poly(a*7,2,a*13,2,a*22,27,a*14,27);fill('#8a5a34');ink(INK,2)}rr(-25,25,50,6,2);fill('#6b4023');ink(INK,2);const oc=q=>{g.beginPath();for(let j=0;j<8;j++){const a=j*TAU/8+TAU/16;g.lineTo(Math.cos(a)*q,Math.sin(a)*q-3)}g.closePath()};oc(23);fill(d);ink(INK,2.6);oc(18.5);fill(lin(0,-22,0,16,[c,c,d]));ink('#ffe37a',1.8);g.beginPath();for(let j=0;j<8;j++){const a=j*TAU/8+TAU/16;g.moveTo(Math.cos(a)*18,Math.sin(a)*18-3);g.lineTo(Math.cos(a)*7,Math.sin(a)*7-3)}ink(d,1.6);dot(0,-3,8,INK);dot(0,-3,6.4,'#ffcf3f');g.beginPath();g.moveTo(0,-3);g.lineTo(21,-15);ink(INK,5);ink('#ffcf3f',2.6);dot(22,-16,4.2,INK);dot(22,-16,3,'#fff3e2');rr(-28,1,9,6,2);fill('#ffcf3f');ink(INK,1.6);dot(-28,16,5.4,INK);dot(-28,16,4.1,['#ffcf3f','#fff','#ffcf3f','#fff'][i]);dot(-29.4,14.6,1.2,'#fff')}
 if(k==='$'){g.beginPath();g.moveTo(0,-16);g.quadraticCurveTo(15,1,8,11);g.quadraticCurveTo(0,18,-8,11);g.quadraticCurveTo(-15,1,0,-16);fill('#ffb04a');ink();g.beginPath();g.moveTo(0,-4);g.quadraticCurveTo(8,6,0,12);g.quadraticCurveTo(-8,6,0,-4);fill('#fff0b8')}
 if(k==='x'){star(0,0,15,7,6);fill('#b9a2ff');ink();star(0,0,7,3,6);fill('#fff')}}
function art(k,i){const key=k+i+('cin'.includes(k)||k==='f'?'.'+save.skin:'');if(ART[key])return ART[key];
 const N=600,c=document.createElement('canvas'),old=g,t=time;c.width=c.height=N;g=c.getContext('2d',{willReadFrequently:true});g.setTransform(6,0,0,6,N/2+40,N/2+90);time=0;flat=true;try{sketch(k,i)}finally{flat=false}
 const d=g.getImageData(0,0,N,N).data;let a=N,b=N,x=0,y=0;for(let v=0;v<N;v+=2)for(let u=0;u<N;u+=2)if(d[(v*N+u)*4+3]>120){a=Math.min(a,u);x=Math.max(x,u);b=Math.min(b,v);y=Math.max(y,v)}
 g=old;time=t;const w=x-a+4,h=y-b+4,o=document.createElement('canvas');o.width=w;o.height=h;o.getContext('2d').drawImage(c,a-1,b-1,w,h,0,0,w,h);return ART[key]=o}
/* Je seltener, desto prächtiger der Hintergrund */
function tile(q,n){if(!n)return;const C=[0,['#6f9be8','#2f4f9a'],['#ffe07a','#9a5a14'],['#6dffb0','#0b5f45'],['#ffb46b','#a3420f'],['#ff7a3d','#4a0618']][n],e=q.createRadialGradient(76,70,4,76,76,110);e.addColorStop(0,C[0]);e.addColorStop(1,C[1]);q.fillStyle=e;q.fillRect(0,0,152,152);
 if(n<2)return;q.save();q.translate(76,76);if(n>2){q.fillStyle=n===5?'#ffd23f55':'#ffffff2e';const m=n===5?12:8;for(let j=0;j<m;j++){q.rotate(TAU/m);q.beginPath();q.moveTo(0,0);q.lineTo(120,-11);q.lineTo(120,11);q.fill()}}
 if(n===5){const h=q.createRadialGradient(0,0,0,0,0,62);h.addColorStop(0,'#fff6c8cc');h.addColorStop(1,'#ffb52e00');q.fillStyle=h;q.fillRect(-76,-76,152,152)}
 q.fillStyle='#fff';const P=[[-56,-52,8],[54,-58,6],[58,50,8],[-60,46,5],[30,-64,4],[-34,62,4]];for(const[x,y,d]of P.slice(0,n===5?6:n===2?2:4)){q.beginPath();for(let j=0;j<8;j++){const w=j*Math.PI/4,r=j%2?d*.28:d;q.lineTo(x+Math.cos(w)*r,y+Math.sin(w)*r)}q.fill()}q.restore()}
function icon(c,k,i){const q=c.getContext('2d');c.width=c.height=152;
 if(k==='g')return packPic(i,q,152,3);

 const rr0=NONE.includes(k+i)?0:+(RAR[k]?.[i]||0);tile(q,rr0);
 const o=art(k,i),z=Math.min((rr0>2?122:112)/o.width,(rr0>2?122:112)/o.height);q.shadowColor='#1d0a2799';q.shadowBlur=6;q.shadowOffsetY=5;q.drawImage(o,76-o.width*z/2,76-o.height*z/2,o.width*z,o.height*z)}
const paint=el=>el.querySelectorAll('canvas[data-k]').forEach(c=>icon(c,c.dataset.k,+c.dataset.i));
const tl=(k,i,t,q)=>`<span class="tl" ${q==null?'':`data-r="${q}"`}><canvas data-k="${k}" data-i="${i}"></canvas>${t}</span>`;
const itemTl=id=>{const e=item(id);return e?tl(id[0],+id.slice(1),e[0],RAR[id[0]][id.slice(1)]):''};
/* Alles, was in einem Geschenk steckt, als Symbole */
const gift=x=>[x.coins&&tl('$',0,(+x.coins||0)+' Funken'),x.xp&&tl('x',0,(+x.xp||0)+' XP'),x.w&&tl('w',0,(+x.w||0)+'x Windstoß'),x.b&&tl('b',0,(+x.b||0)+'x Glocke'),x.l&&tl('l',0,(+x.l||0)+'x Flügelschlag'),...(Array.isArray(x.items)?x.items:[]).map(i=>typeof i==='string'?itemTl(i):'')].filter(Boolean).join('');
const pickBtn=(id,on,off,attr,badge='')=>{const e=item(id),k=id[0],i=id.slice(1);return`<button type="button" ${attr}="${id}" data-r="${RAR[k][i]}" aria-pressed="${!!on}" ${off?'disabled':''} title="${e[0]}" aria-label="${e[0]}, ${RN[RAR[k][i]]}"><canvas data-k="${k}" data-i="${i}"></canvas>${badge}</button>`};
const ALLID=()=>KINDS.flatMap(([k,,l])=>l.map((q,i)=>k+i)).filter(item);
function drawMenu(){if(view!=='slots')settle();
 $('purse').textContent=tsd((+save.coins||0)-pend)+' Funken';
 document.querySelectorAll('nav button').forEach(b=>b.setAttribute('aria-selected',b.dataset.v===view));
 $('vslots').hidden=view!=='slots';$('vinv').hidden=view!=='inv';$('vshop').hidden=view!=='shop';$('vcode').hidden=view!=='code';$('vmod').hidden=view!=='mod';$('vfr').hidden=view!=='friends';$('vev').hidden=view!=='event';$('vrk').hidden=view!=='rank';if(view==='rank')drawRk();evHead();if(view==='event')drawEv();$('vcol').hidden=view!=='coll';drawCol();$('verf').hidden=view!=='erf';drawEr();$('vlot').hidden=view!=='lotto';if(view==='lotto'){loTick();drawLo()}$('vkey').hidden=view!=='keys';drawKeys();$('vduel').hidden=view!=='duel';drawDl();drawCh();$('evb').inert=view!=='start';if(view==='friends')drawFr();$('vtrade').hidden=view!=='trade';if(view!=='trade')queueMicrotask(closeMarket);$('sound').hidden=view!=='start';$('vstart').inert=document.querySelector('#menu nav').inert=view!=='start';
 $('pname').textContent=save.nick||'Namenlos';accHead();drawBob();$('card').dataset.p=save.p;
 const l=level(save.xp),lo=150*(l-1)**2,hi=150*l*l;$('plev').textContent='Stufe '+l+', noch '+(hi-save.xp)+' XP bis Stufe '+(l+1);$('bar').firstChild.style.width=(save.xp-lo)/(hi-lo)*100+'%';
 $('stats').innerHTML=[...LV.map((t,i)=>['Rekord '+t,save.hs[i],' m']),['Läufe',save.runs],['Beste Kombo',save.mc],['Meter',save.dist],['Funken gesamt',save.sparks],['XP',save.xp],['Trades',save.trades],['Auktionen gewonnen',save.auw],["Lotterie gewonnen",save.lowin],['Sammlung',colN()],['Erfolge',erN()]].map(([a,b,u=''])=>`<div><dt>${a}</dt><dd>${+b||0}${u}</dd></div>`).join('');
 $('top').innerHTML=save.top.length?save.top.map((v,i)=>`<li><span>Platz ${i+1} (${LV[v[1]]||LV[0]})</span><span>${tsd(+v[0]||0)} m</span></li>`).join(''):'<li>Noch kein Lauf. Der erste zählt schon!</li>';
 if(view==='slots')drawSlots();
 if(!['inv','shop'].includes(view))return;
 const el=$('v'+view),top=el.scrollTop,keep=el.querySelector('#shelf')?.scrollTop||0,act=document.activeElement?.dataset?.id;
 if(view==='inv'){
  const sb=k=>{const[,t,l]=KINDS.find(q=>q[0]===k);return`<button class="slot" data-id="s${k}" data-r="${RAR[k][worn(k)]}" data-slot="${k}" aria-pressed="${!all&&slot===k}" title="${l[worn(k)][0]}"><canvas data-k="${k}" data-i="${worn(k)}"></canvas>${t}</button>`},[,t,l]=KINDS.find(q=>q[0]===slot),zs=SETS.map((q,i)=>'z'+i).filter(many);
  el.innerHTML=`<div class="bar"><h2>Kleiderkammer</h2><button class="x" data-id="x" data-v="start" aria-label="Schließen">X</button></div>
  <div id="doll"><div class="col">${['f','c','h','e','m'].map(sb).join('')}</div><div id="gate"><canvas id="stage" width="560" height="560" aria-label="Deine Figur"></canvas>${sb('g')}${sb('p')}</div><div class="col">${['i','s','r','n','t'].map(sb).join('')}</div></div>
  <div id="drawer">${zs.length?`<h3>Deine Sets</h3><p class="small">Tippe ein Set an, um es auszupacken. Solange es zu ist, kannst du es auch tauschen.${many(SETK)?' Das Set der Leere gehört nur dir, das lässt sich nicht tauschen.':''}${many(GSET)?' Das Set des Schöpfers gehört nur dir, das lässt sich nicht tauschen.':''}${many(DSET)?' Das Set des Raumzeitdrachen gehört nur dir, das lässt sich nicht tauschen.':''}</p><div class="its" id="sets">${zs.map(z=>`<button class="it" data-r="${rarOf(z)}" title="${item(z)[0]}" aria-label="${item(z)[0]} auspacken" data-id="z${z}" data-set="${z}"><canvas data-k="z" data-i="${z.slice(1)}"></canvas>${cnt(many(z))}</button>`).join('')}</div>`:''}<div class="bar"><h3>${all?'Alle deine Sachen':t+': '+l[worn(slot)][0]}</h3><button data-id="all" data-all="1" aria-pressed="${all}">${all?'Nur eine Kategorie':'Alle Sachen zeigen'}</button></div>${(all?KINDS.filter(q=>q[0]!=='z'):KINDS.filter(q=>q[0]===slot)).map(([k,kt,kl])=>`${all?`<h3 style="margin-top:12px">${kt}: ${kl[worn(k)][0]}</h3>`:''}<div class="its">${kl.map(([n,p],i)=>has(k,i,p)?`<button class="it" data-r="${RAR[k][i]}" title="${n}" aria-label="${n}, ${RN[RAR[k][i]]}" data-id="w${k}${i}" data-wear="${k}" data-i="${i}" aria-pressed="${worn(k)===i}"><canvas data-k="${k}" data-i="${i}"></canvas>${cnt(many(k+i))}</button>`:'').join('')}</div>`).join('')}<button data-id="more" data-v="shop" style="margin-top:12px">Mehr im Shop</button>
  <h3 style="margin-top:14px">Powerups</h3><div class="tls" style="justify-content:flex-start">${EXTRA.map(([k,n])=>tl(k,0,hasP(k)?n:(+save[k]||0)+'x '+n)).join('')}</div></div>`;el.scrollTop=top}
 else{const get=Math.floor(save.xp/50);
  el.innerHTML=`<div id="stall"><div id="awn"></div><div class="bar"><h2>Marktstand</h2><b>${tsd(+save.coins||0)} Funken</b><button class="x" data-id="x" data-v="start" aria-label="Schließen">X</button></div><div id="flt">${FILTER.map(([v,n])=>`<button data-id="f${v}" data-flt="${v}" aria-pressed="${flt===v}">${n}</button>`).join('')}</div><div id="shelf" tabindex="-1">
  ${flt!=='all'?'':`<h3>Powerups</h3><p class="small" style="margin:0 0 8px">Einmal kaufen, für immer behalten: In jeder Runde sind sie wieder voll. Der Flügelschlag gibt dir in der Luft Schwung nach oben und lässt dich kurz segeln.</p><div class="items">${EXTRA.map(([k,n,p,mx])=>`<div class="item"><canvas data-k="${k}" data-i="0"></canvas><b>${n}</b><span class="small">${mx}x pro Runde</span>${hasP(k)?'<span class="got">Gehört dir</span>':`${save[k]>0?`<span class="small">Noch ${save[k]} übrig</span>`:''}<button data-id="x${k}" data-x="${k}" ${save.coins<p?'disabled':''} aria-label="${n} kaufen, ${p} Funken">${tsd(p)} Funken</button>`}</div>`).join('')}</div>`}
  <h3>${flt==='all'?'Alle Sachen':FILTER.find(q=>q[0]===flt)[1]}</h3><div class="items">${SHOPL.filter(q=>flt==='all'||q[4]===flt).map(([n,p,i,q,k,t])=>`<div class="item" data-r="${q}"><canvas data-k="${k}" data-i="${i}"></canvas><b>${n}</b><span class="rar">${t}</span>${has(k,i,p)?`<span class="got">${many(k+i)>1?'Du hast '+many(k+i):'Gehört dir'}</span>`:`<button data-id="b${k}${i}" data-buy="${k}" data-i="${i}" ${save.coins<p?'disabled':''} aria-label="${n} kaufen, ${p} Funken">${tsd(p)} Funken</button>`}</div>`).join('')}</div>
  <p class="small">Goldene Items gibt es nur noch im Auktionshaus, jede volle Stunde zwei Stück. Rare, Event und Ultra gibt es auch nicht im Shop: Event-Items bekommst du bei Events, den Rest mit Glück in der Lotterie, über Gutscheine oder beim Tauschen.</p>
  <div id="swap"><b>Wechselstube: ${+save.xp||0} XP gegen ${get} Funken</b><span>Du fängst danach wieder bei Stufe 1 an. Highscore und Sachen bleiben.</span>${ask?'<div class="row"><button data-id="yes" data-xp="yes">Ja, alles tauschen</button><button data-id="no" data-xp="no">Lieber nicht</button></div>':`<button data-id="ask" data-xp="ask" ${get?'':'disabled'}>XP tauschen</button>`}</div></div></div>`;
  $('shelf').scrollTop=keep}
paint(el);
 (el.querySelector(`[data-id="${act}"]:not(:disabled)`)||el.querySelector('.x')).focus({preventScroll:true})}
addEventListener('keydown',e=>{if(e.key==='Escape'&&mode==='menu'&&view!=='start'){if(cBack){e.stopImmediatePropagation();return openChill()}view='start';ask=false;drawMenu();document.querySelector('nav button').focus()}});
$('menu').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(['trade','chill','auk','friends','lotto'].includes(d.v)&&!save.acc)return openAcc(()=>b.click());
 if(d.v==='start'&&cBack)return openChill();if(d.v==='chill')return openChill(GARTEN);if(d.v==='auk')return openChill(HALLE);
 if(d.v){view=d.v;ask=false}
 else if(d.slot){slot=d.slot;all=false}
 else if(d.all)all=!all;
 else if(d.flt){flt=d.flt;$('shelf').scrollTop=0}
 else if(d.xp){if(d.xp==='yes'){save.coins+=Math.floor(save.xp/50);save.xp=0;audio();sfx('bell')}ask=d.xp==='ask'}
 else if(d.set)return setAsk(d.set);
 else if(d.wear)save[d.wear==='c'?'skin':d.wear]=+d.i;
 else if(d.buy){const p=KINDS.find(q=>q[0]===d.buy)[2][+d.i][1];if(save.coins<p||has(d.buy,+d.i,p)||!SHOP.includes(RAR[d.buy][+d.i]))return;save.coins-=p;save.own.push(d.buy+d.i);save[d.buy==='c'?'skin':d.buy]=+d.i;audio();sfx('bell')}
 else if(d.bet){if(spinT)return;save.bet=+d.bet}
 else if(b.id==='spin')return spin();
 else if(d.x){const[k,n,p,,v]=EXTRA.find(q=>q[0]===d.x),l=+save[k]||0;if(save.coins<p||hasP(k))return;save.coins+=l*v-p;save[k]=0;(save.pu||={})[k]=1;audio();sfx('spark');toast(n+' gehört jetzt dir und ist in jeder Runde wieder voll.'+(l?' Für deine übrigen '+l+' Stück bekommst du '+tsd(l*v)+' Funken.':''))}
 else return;
 store();dress(P[0]);drawMenu();
 if(d.v==='slots')$('spin').focus({preventScroll:true});
 if(d.v==='event'){evSee=true;evKey='';drawEv()}
 if(d.v==='event')$('vev').querySelector('.x').focus();
 if(d.v==='erf'){erNew=[...save.er.n];save.er.n=[];if(erNew.length)store();erKey='';drawMenu();$('verf').scrollTop=0;$('verf').querySelector('.x').focus()}
 if(d.v==='coll'){$('vcol').scrollTop=0;$('vcol').querySelector('.x').focus()}
 if(d.v==='lotto'){loMsg=['',''];loN=[1,1];loSw=-1;loSel=[];drawLo();$('vlot').scrollTop=0;$('vlot').querySelector('.x').focus()}
 if(d.v==='rank'){rkT=save.lvl||0;rkW=0;rkDel='';drawRk();$('vrk').querySelector('.x').focus()}
 if(d.v==='friends'){frDel='';$('frmsg').hidden=true;$('vfr').querySelector('.x').focus()}
 if(d.v==='trade')openTrade();
 if(d.v==='code'){$('cmsg').textContent='';$('cwin').textContent='';$('cin').focus()}
 if(d.v==='mod')drawMod();
 if(d.v==='keys'||d.v==='duel')$(d.v==='keys'?'vkey':'vduel').querySelector('.x').focus()});
/* ---------- Slotmaschine ----------
   Zeichen, Gewinn mal Einsatz, Chance 1 zu n, Gewicht bei Nieten. Zuerst wird das Ergebnis gezogen, genau mit den
   Chancen aus der Tabelle. Zwei Laternen bringen den Einsatz zurück. Im Schnitt kommen etwa 89 % der Einsätze zurück. */
const SLOT=[['m4',200,5000,1],['r4',100,1500,2],['m6',50,500,3],['r6',20,150,6],['m2',10,75,8],['i3',5,35,10],['i0',3,20,12]],PAIR=8,LAN=SLOT.length-1;
let pend=0,spinT=0,shown=[0,1,2],SIMG=null;
const simg=()=>SIMG||(SIMG=SLOT.map(([id])=>{const c=document.createElement('canvas');icon(c,id[0],+id.slice(1));return`background-image:url(${c.toDataURL()})`}));
function weigh(no=-1){let q=Math.random()*SLOT.reduce((n,z,i)=>n+(i===no?0:z[3]),0);for(let i=0;i<SLOT.length;i++)if(i!==no&&(q-=SLOT[i][3])<0)return i;return 3}
function pull(){let q=Math.random();for(let i=0;i<SLOT.length;i++)if((q-=1/SLOT[i][2])<0)return{f:[i,i,i],x:SLOT[i][1],n:3};
 if((q-=1/PAIR)<0){const f=[LAN,LAN,LAN];f[Math.floor(Math.random()*3)]=weigh(LAN);return{f,x:1,n:2}}
 for(;;){const f=[weigh(),weigh(),weigh()];if(f.filter(i=>i===LAN).length<2&&!(f[0]===f[1]&&f[1]===f[2]))return{f,x:0,n:0}}}
const cell=i=>`<i style="${simg()[i]}"></i>`,bet=()=>[10,25,50].includes(save.bet)?save.bet:10;
function drawSlots(){const im=simg(),row=(a,b,c)=>`<div class="pay"><span>${a}</span><b>${b}</b><small>${c}</small></div>`;
 if(!$('stab').firstChild)$('stab').innerHTML=SLOT.map(([,x,n],i)=>row(cell(i).repeat(3),x+'x Einsatz','1 von '+tsd(n))).join('')+row(cell(LAN).repeat(2)+'<i class="any"></i>','Einsatz zurück','1 von '+PAIR);
 if(!spinT)document.querySelectorAll('.reel>div').forEach((e,i)=>{if(!e.firstChild)e.innerHTML=cell(shown[i])});
 $('bets').querySelectorAll('button').forEach(b=>{b.setAttribute('aria-pressed',+b.dataset.bet===bet());b.setAttribute('aria-label',b.dataset.bet+' Funken einsetzen')});
 if(!spinT&&!$('sres').textContent)$('sres').textContent='Wähl deinen Einsatz und dreh!';
 const c=(+save.coins||0)-pend;$('scoin').textContent=tsd(c)+' Funken';$('spin').setAttribute('aria-disabled',!!spinT||c<bet())}
let after=null;
/* Beendet eine laufende Drehung sofort. Das Ergebnis ist da längst gespeichert */
function settle(){if(!spinT)return;clearTimeout(spinT);spinT=0;pend=0;document.querySelectorAll('.reel>div').forEach(e=>e.getAnimations().forEach(a=>a.cancel()));after?.()}
function spin(){if(spinT)return;const b=bet();audio();
 if(!(save.coins>=b)){$('sres').className='';$('sres').textContent='Dafür reichen deine Funken nicht.';return}
 const o=pull(),win=o.x*b;save.coins+=win-b;pend=win;store();
 $('reels').className='';$('sres').className='';$('sres').textContent='';
 const els=[...document.querySelectorAll('.reel>div')],ms=calm?[250,400,550]:[1000,1500,2100];
 els.forEach((e,i)=>{const n=calm?1:12+i*7;e.parentNode.classList.toggle('hit',o.n===3||o.n===2&&o.f[i]===LAN);
  e.innerHTML=cell(o.f[i])+Array.from({length:n},()=>cell(weigh())).join('')+cell(shown[i]);
  const a=e.animate([{transform:`translateY(${-(n+1)*100}%)`},{transform:'translateY(0)'}],{duration:ms[i],easing:'cubic-bezier(.2,.6,.3,1)'});a.onfinish=()=>{if(view==='slots')sfx('drum')}});
 shown=o.f;
 after=()=>{after=null;els.forEach((e,i)=>e.innerHTML=cell(o.f[i]));const r=$('sres'),nm=item(SLOT[o.f[0]][0])?.[0]||'Handlaterne';$('reels').className=(o.x?'win':'')+(o.x>=50?' top':'');r.className=o.x?'good':'';
  r.textContent=o.n===3?(o.x===200?'HAUPTPREIS! ':'')+'3x '+nm+': Du gewinnst '+tsd(win)+' Funken!':o.n===2?'Zwei Laternen: Du bekommst deinen Einsatz zurück.':'Leider nichts. '+b+' Funken sind weg.'};
 spinT=setTimeout(()=>{const w=o.x;settle();if(mode!=='menu')return;drawMenu();if(view==='slots'&&w)sfx(w>1?'bell':'spark',5)},ms[2]+120);
 drawMenu()}
const rs=()=>Math.floor(Math.random()*1e9);
/* ---------- Bosse ----------
   Vor einem Lauf allein taucht manchmal ein Boss auf: frühestens im 3. Lauf nach dem letzten, spätestens im 14., dazwischen
   zufällig, im Schnitt etwa alle 8 Läufe. Schwere Bosse sind am seltensten. Man läuft auf der Stufe des Bosses, und wie weit er
   kommt (d in Metern), steht vorher fest, die Ansage verrät es aber nicht: Wer weiter läuft, gewinnt. Er hält sich in der Nähe, damit man ihn sieht.
   save.bo: n Läufe seit dem letzten Boss, w Siege und f Niederlagen je Stufe.
   Der vierte ist der Endboss: Er taucht erst nach BOAB Siegen gegen den schweren auf und ist noch seltener. Mit ihm beginnt der
   Endkampf, siehe dort. In der Ansage bleibt er immer unbekannt, seinen Namen erfährt man erst in seiner Galaxie. */
const BOS=[{n:'Dachdieb Taro',p:.42,d:[900,1600],r:150,z:1.08,look:{c:'#7d8aa5',f:0,hat:0,o:{e:0,m:10,i:1,s:1,r:5,n:0}}},
 {n:'Maskenkrieger Hayato',p:.3,d:[2800,4200],r:500,z:1.4,look:{c:'#8d5cff',f:0,hat:17,o:{e:0,m:9,i:13,s:1,r:0,n:2}}},
 {n:'Nachtfürst Kagemaru',p:.28,d:[10000,11500],r:1000,z:1.85,look:{c:'#e0243a',f:0,hat:0,o:{e:0,m:0,i:9,s:6,r:8,n:1}}},
 {n:'Kuromu, Verschlinger der Galaxien',p:.08,r:10000,z:2.15,look:{c:'#e09bff'}}];
const BOAB=5,boN=l=>l<3?BOS[l].n:'Der Unbekannte';
const BTI=[[1,'Bosskämpfer'],[5,'Bossjäger'],[10,'Bossbezwinger'],[25,'Nachtlegende']],bTitle=n=>BTI.filter(q=>n>=q[0]).pop()?.[1]||'',boTit=w=>w[5]>0?'Der wahre Runner':w[4]>0?'Weltenbezwinger':w[3]>0?'Sternenbezwinger':bTitle(w[2]),boW=()=>[...save.bo.w,save.br.w,save.dr.w];
{const q=save.bo&&typeof save.bo==='object'?save.bo:{},l=a=>[0,1,2,3].map(i=>Math.max(0,Math.floor(+a?.[i]||0)));save.bo={n:Math.max(0,Math.floor(+(q.n??5)||0)),w:l(q.w),f:l(q.f),k:q.k?1:0}}
/* save.br: Boss Rush. n Versuche, b besiegte Bosse im besten Versuch, w Siege über Sozoru, t beste Zeit in Sekunden, s Set des Schöpfers schon bekommen */
{const q=save.br&&typeof save.br==='object'?save.br:{},z=(k,m)=>Math.max(0,Math.min(m,+q[k]||0));save.br={n:Math.floor(z('n',1e6)),b:Math.floor(z('b',7)),w:Math.floor(z('w',1e6)),t:Math.round(z('t',1e5)*10)/10,s:q.s?1:0}}
/* save.dr: der Drache. n Versuche, b geschaffte Runden im besten Versuch, w Siege, t beste Zeit in Sekunden, s Drachen-Set schon bekommen */
{const q=save.dr&&typeof save.dr==='object'?save.dr:{},z=(k,m)=>Math.max(0,Math.min(m,+q[k]||0));save.dr={n:Math.floor(z('n',1e6)),b:Math.floor(z('b',3)),w:Math.floor(z('w',1e6)),t:Math.round(z('t',1e5)*10)/10,s:q.s?1:0}}
let BOSS=null,boAsk=null,boNext=-1;
const bossRoll=()=>{const b=save.bo;if(boNext>=0){const l=boNext;boNext=-1;return l}if((save.runs|0)<2||self.__t&&!self.__bo)return-1;b.n++;const hit=b.n>=14||b.n>=3&&Math.random()<.13;store();if(!hit)return-1;let q=Math.random();for(let l=b.w[2]>=BOAB?3:2;l>0;l--){if(q<BOS[l].p)return l;q-=BOS[l].p}return 0};
/* Jeder Lauf allein startet hier. l ist die Stufe, die sich der Spieler ausgesucht hat */
function runSolo(l){const b=bossRoll();if(b<0)return begin('solo',rs(),l);askLv(null);save.bo.n=0;store();bossShow(b,l)}
function bossShow(l,own,meet=false){const B=BOS[l],un=l===3;boAsk={l,own,meet,at:performance.now()};$('bobox').dataset.l=un&&!meet?'x':l;$('bot').textContent=l>3?'Der Schöpfer erwacht!':meet?'Jetzt zeigt er sich!':un?'Etwas Unbekanntes erscheint!':'Ein Boss erscheint!';$('bon').textContent=l>3?'Sozoru':meet?'Kuromu':un?'???':B.n;$('bol').textContent=l>3?'Schöpfer aller Welten':meet?'Verschlinger der Galaxien':['Leichter Boss','Normaler Boss','Schwerer Boss','Unbekannter Boss'][l];
 $('bop').textContent=l>3?'Er hat jede Welt erschaffen, durch die du je gelaufen bist. Auch Kuromu. Jetzt stehst du in seinem eigenen Reich. Er hat drei Leben, und weglaufen geht nicht mehr.':meet?'Du bist in seiner Galaxie, und weglaufen geht nicht mehr. Er hat drei Leben, und mit jedem wird er stärker.':un?'Niemand weiß, wer das ist. Und er kommt nicht allein. Die Meter zählen hier nicht für Rekorde und Rangliste.':'Lauf weiter als er, dann hast du ihn besiegt. Wie weit er kommt, weiß niemand. Ihr lauft auf '+LV[l]+'.';
 $('bor').textContent=l>3?'Belohnung: '+tsd(brWon())+' Funken'+(EK?.hp===3&&!godGot()?'. Behältst du alle drei Herzen, bekommst du auch das Set des Schöpfers!':''):un&&!meet?'Belohnung: ???':'Belohnung: '+tsd(B.r)+' Funken'+(meet&&!setGot()?' und das Set der Leere':'');$('bono').hidden=meet;
 $('vboss').hidden=false;$('menu').inert=$('over').inert=true;audio();sfx(l>3?'gott':meet?'boss3':un?'raun':'boss');$('bogo').focus({preventScroll:true})}
const bossHide=()=>{if(!boAsk)return;boAsk=null;$('vboss').hidden=true;$('menu').inert=$('over').inert=false};
/* Kurz warten, damit der letzte Tipp aufs Spiel nicht schon hier zählt. Vor Kuromu kann man nicht mehr weglaufen */
const bossPick=fight=>{const a=boAsk;if(!a||performance.now()-a.at<(calm?300:1250)||a.meet&&!fight)return;bossHide();if(a.meet){paused=false;return a.l>3?brRound(4):ekRound(1)}if(!fight)return begin('solo',rs(),a.own);if(a.l===3)return ekStart(a.own);begin('solo',rs(),a.l,mkBoss(a.l,a.own,BOS[a.l].d))};
const mkBoss=(l,own,[x,y])=>({l,own,d:x+Math.floor(Math.random()*(y-x+1)),x:90,y:410,run:0,ph:Math.random()*6,out:0,won:false,st:1,end:0});
$('bogo').onclick=()=>bossPick(true);$('bono').onclick=()=>bossPick(false);
addEventListener('keydown',e=>{if(!boAsk)return;if(e.key==='Escape'){e.preventDefault();bossPick(false)}else if(e.key==='Tab'){e.preventDefault();(document.activeElement===$('bogo')&&!boAsk.meet?$('bono'):$('bogo')).focus()}else if(e.repeat)e.preventDefault();e.stopImmediatePropagation()},true);
/* Wo der Boss an der Stelle x ist: Er springt über Lücken und Hindernisse und rutscht unter allem durch, was hängt */
const BLOW=['tuch','rabe'],BUP={fass:0,spitz:24,feuer:112,ballen:44,pendel:96,hammer:112,drachen:130,dampf:112};
function bossAt(x){let i=0;while(i<L.roofs.length-1&&L.roofs[i+1].x+30<=x)i++;const a=L.roofs[i],b=L.roofs[i+1];if(!a)return{y:410,low:false,air:false,vy:0};const A=a.x+a.w-24,ay=a.y0??a.y;
 if(b&&x>A){const B=b.x+30,t=Math.min(1,(x-A)/Math.max(1,B-A));return{y:ay+((b.y0??b.y)-ay)*t-(60+(B-A)*.16)*4*t*(1-t),low:false,air:true,vy:t-.5}}
 let up=0,vy=0,low=false;for(const o of L.obs){if(o.gone||o.t==='glas'||o.x<x-330||o.x>x+330)continue;const w=o.w||0,c=o.x+w/2,e=Math.abs(x-c);if(BLOW.includes(o.t)){if(e<w/2+52)low=true;continue}const q=w/2+105,k=(BUP[o.t]||o.h)+48;if(e<q){const t=(x-c+q)/(2*q),h=k*4*t*(1-t);if(h>up){up=h;vy=t-.5}}}
 return{y:ay-up,low:low&&up<8,air:up>=8,vy}}
function bossStep(d){for(const q of L.roofs)q.y0??=q.y;if(EK)return ekStep(d);const b=BOSS,p=P[0];bossRun(b,d,p);if(p.alive&&mOf(p)>b.d)bossWin()}
/* Ein Boss läuft: Er hält sich k Bildbreiten-Anteile vor dem Spieler und stürzt, sobald seine Weite erreicht ist */
function bossRun(b,d,p,k=1){const D=b.d*12;if(b.say>0)b.say-=d;
 if(b.out){b.out+=d;b.vy+=1500*d;b.y+=b.vy*d;b.x+=120*d;return}
 const om=Math.min(560,W*.56)*k,rest=D-b.x,off=rest<4200?om*.7:om*(.76+.24*Math.sin(time*.4+b.ph)),v=baseV(b.x),to=p.alive?p.x+off:b.x+300;b.x+=(v+Math.max(-v*.3,Math.min(v*.45,(to-b.x)*.9)))*d;b.run+=v*d/26;
 if(rest<3600&&!b.weak){b.weak=true;b.say=2.4}
 const q=bossAt(b.x),u=1150*d;b.y+=Math.max(-u,Math.min(u,q.y-b.y));b.low=q.low;b.air=q.air;b.up=q.vy;
 if(b.x>=D||mOf(p)>b.d){b.out=.001;b.vy=-520;b.say=2.4;sfx('crack');sfx('drum');puff(b.x,b.y-40,BOS[b.l].look.c,30)}}
function bossWin(still){const b=BOSS;if(!b||b.won)return;b.won=true;b.say=3;const R=BOS[b.l].r,t=boTit(boW());save.bo.w[b.l]++;save.coins+=R;save.sparks+=R;b.title=boTit(boW())!==t?boTit(boW()):'';store();if(still)return;sfx('win');
 for(let i=0;i<70;i++)fx.push({x:P[0].x+(Math.random()-.3)*420,y:P[0].y-60-Math.random()*170,c:['#ffd76b','#ff6b57','#7ff0d2','#fff3e2'][i%4],l:1.6,vx:P[0].vx+(Math.random()-.5)*260,vy:-Math.random()*320})}
/* Ergebnis nach dem Lauf */
function bossEnd(me){const b=BOSS;$('obo').textContent='';$('obo').className='';if(!b)return'';if(EK)return ekEnd();if(mOf(me)>b.d)bossWin();const B=BOS[b.l];if(!b.won){save.bo.f[b.l]++;$('obo').textContent=boN(b.l)+' kam '+tsd(b.d)+' m weit, du '+tsd(mOf(me))+' m. Beim nächsten Mal schaffst du ihn!';return'Der Boss war weiter!'}
 $('obo').className='win';$('obo').textContent=B.n+' kam nur '+tsd(b.d)+' m weit. Du bekommst '+tsd(B.r)+' Funken extra!'+(b.title?' Dein neuer Titel: '+b.title+'.':b.l===2?' Schwere Bosse besiegt: '+save.bo.w[2]+'.':'');return'Boss besiegt!'}
/* ---------- Endkampf ----------
   Ein Lauf in mehreren Abschnitten (EK.st):
   trio   Auf der schweren Strecke gegen alle drei Bosse zugleich. Sind Taro und Hayato besiegt, rastet Kagemaru aus (rage).
   dark   Alle drei sind besiegt: Es wird dunkel, der Weg hat keine Lücken und Hindernisse mehr (L.safe, man kann nicht sterben).
          Der Endboss kommt von oben und öffnet ein Portal. Dahinter zeigt er sich, ab da gibt es kein Weglaufen (boAsk.meet).
   gal    Runde EK.n von 3 in seiner Galaxie (Stufe 2+n), jede beginnt bei 0 m. Wer weiter kommt als er, nimmt ihm ein Leben.
   gate   Leben verloren: sicherer Weg bis zum nächsten Portal.   win  Letztes Leben verloren, der Lauf endet von selbst.
   Wie weit die Bosse kommen, verrät das Spiel nirgends. m = Meter aus den Abschnitten davor. Nichts davon zählt für Rekorde. */
let EK=null,ekFrom=0,ekRv=0;
const EKW=[[1800,2200],[4700,5300],[9500,10000]],EKG=[[3300,3700],[6200,6800],[9500,10000]],SETK='z7',BOSSI=['z7','h23','r15','i17','t15'];
/* Das Set des Schöpfers gibt es genau einmal: für einen Boss Rush, in dem man kein Herz verliert (save.br.s) */
const GSET='z8',GODI=[GSET,...SETS[8][2]],DSET='z9',DRI=[DSET,...SETS[9][2]],NOTR=[...BOSSI,...GODI,...DRI],drGot=()=>!!save.dr.s||DRI.some(many),godGot=()=>!!save.br.s||GODI.some(many);
/* Das Set gibt es nur einmal. Wer es oder ein Teil davon schon hat, bekommt keins mehr */
const setGot=()=>!!save.bo.k||BOSSI.some(many);
const ekNew=x=>({st:'trio',t:0,n:0,m:0,bs:[],rage:0,por:null,dk:0,fl:0,ab:null,abT:5,abN:0,gh:[],say:null,...x});
function ekStart(own){const f=ekFrom;ekFrom=ekRv=0;begin('solo',rs(),3,mkBoss(2,own,EKW[2]));newLevel(seedNow,2);P[0].vx=baseV(0);EK=ekNew({bs:[mkBoss(0,own,EKW[0]),mkBoss(1,own,EKW[1]),BOSS].map((b,i)=>Object.assign(b,{x:110+Math.min(560,W*.56)*[.3,.62,.95][i]}))});
 /* Nur für den Mod: gleich an einer späteren Stelle beginnen */
 if(f===1){count=0;grow(3000);ekDark()}if(f>1){ekRound(Math.min(3,f));if(f>3)BOSS.d=200}}
/* ---------- Revanche ----------
   Nur wer Kuromu selbst unterliegt, darf ihn gegen Funken sofort noch einmal fordern. Jede weitere Revanche derselben Begegnung kostet
   1.000 mehr. Es geht im Dunkeln vor seinem Portal weiter, er hat wieder drei Leben. Wer wegläuft, muss warten, bis er wiederkommt. */
const rvP=()=>5000+1000*ekRv,rvOk=()=>mode==='over'&&!!EK?.n&&!EK.br&&!EK.dr&&EK.st!=='win';
function rvShow(){const on=rvOk(),c=rvP(),z=c-save.coins;$('orv').hidden=!on;$('orow').hidden=on;if(!on)return;
 $('orp').textContent='Er wartet noch! Du startest direkt vor seinem Portal, und er hat wieder drei Leben. Läufst du weg, ist die Chance vorbei.';
 $('orc').textContent=z>0?'Du hast '+tsd(save.coins)+' Funken. Dir fehlen noch '+tsd(z)+'.':'Du hast '+tsd(save.coins)+' Funken. Jede weitere Revanche kostet 1.000 mehr.';
 $('orgo').textContent='Revanche: '+tsd(c)+' Funken';$('orgo').disabled=z>0}
/* Kurz warten, damit der letzte Tipp aufs Spiel nichts kauft */
$('orgo').onclick=()=>{if(!rvOk()||save.coins<rvP()||performance.now()-overAt<900)return;save.coins-=rvP();ekRv++;store();const own=BOSS.own;begin('solo',rs(),3,mkBoss(2,own,EKW[2]));newLevel(seedNow,2);P[0].vx=baseV(0)*.6;EK=ekNew({rev:ekRv});count=0;grow(3000);ekDark();EK.t=4.4;EK.dk=1;EK.fl=1};
$('orno').onclick=()=>{if(performance.now()-overAt<900)return;$('orv').hidden=true;$('orow').hidden=false;$('obo').textContent='Kuromu ist in der Dunkelheit verschwunden. Irgendwann taucht er wieder auf.';$('again').focus()};
const ekSay=(a,b='',c='#fff3e2',l=2.8)=>{EK.say={a,b,c,t:l}};
/* Ab hier kann nichts mehr passieren: Hindernisse verschwinden, die Lücken schließen sich */
function ekSafe(){const p=P[0],r=L.roofs.find(q=>p.x>=q.x-13&&p.x<=q.x+q.w+13)||L.roofs.find(q=>q.x>p.x)||L.roofs[L.roofs.length-1],y=r.y0??r.y,x=Math.min(p.x-60,r.x);L.safe=true;
 for(const o of L.obs)if(!o.gone&&o.x>p.x-60){o.gone=true;if(o.x<camX+W)puff(o.x+15,y-40,'#b9a2ff',6)}
 L.plats=[];L.drums=[];L.sparks=L.sparks.filter(q=>q.x<p.x);L.roofs=L.roofs.filter(q=>q.x<x&&q!==r);for(const q of L.roofs)q.w=Math.min(q.w,x-q.x);
 L.roofs.push({x,w:p.x-x+2600,y,y0:y,n:++L.n,br:false,t:0,q:0});p.on=null;if(p.y>y){p.y=y;p.vy=Math.min(0,p.vy)}}
function ekDark(){const e=EK;ekSafe();e.st='dark';e.t=0;e.kb=null;e.por=null;for(const b of e.bs)b.won=true}
const ekGate=()=>{const p=P[0];EK.por={x:p.x+Math.max(520,W*.74),y:(L.roofs[L.roofs.length-1].y)-4,t:0};sfx('por')};
function ekStep(d){if(EK.dr)return drStep(d);if(EK.br)return brStep(d);const e=EK,p=P[0],b=BOSS;e.t+=d;if(e.say&&(e.say.t-=d)<=0)e.say=null;if(e.por)e.por.t+=d;
 if(e.st==='trio'){e.bs.forEach((q,i)=>{bossRun(q,d,p,[.36,.68,1.04][i]);if(!q.won&&p.alive&&mOf(p)>q.d){q.won=true;sfx('win');if(i<2)ekSay(['Taro ist besiegt!','Hayato ist besiegt!'][i],i?'':'Noch zwei!',BC[i])}});
  if(!e.rage&&e.bs[0].won&&e.bs[1].won){e.rage=.001;e.rageT=1.7}if(e.rageT>0&&(e.rageT-=d)<=0){L.rage=true;sfx('boss');sfx('boss3');ekSay('Kagemaru rastet aus!','Pass auf seine Feuersicheln auf',BC[2],3.2)}
  if(e.rage)e.rage+=d;if(b.won&&p.alive)ekDark();return}
 if(e.st==='dark'){for(const q of e.bs)if(q.out)bossRun(q,d,p);e.dk=Math.min(1,Math.max(0,(e.t-.9)/2.4));
  if(e.t>5&&!e.kb){e.kb={l:3,x:0,y:-260,out:0,st:1,run:0};sfx('raun');if(e.rev)ekSay(['Du schon wieder?','Du gibst nicht auf …','Wie oft denn noch?'][Math.min(2,e.rev-1)],'Komm in meine Galaxie!',BC[3],3)}
  if(e.kb){const k=Math.min(1,(e.t-5)/2.6),u=1-(1-k)**3;e.kb.y=-260+u*500+Math.sin(time*1.4)*8*u;if(!e.por)e.kb.x=p.x+Math.max(520,W*.74)*.72;else e.kb.x+=(e.por.x-e.kb.x)*Math.min(1,d*3)}
  if(e.t>8.4&&!e.por)ekGate();if(e.por&&p.x>=e.por.x-14)ekEnter();return}
 /* In der Galaxie schwebt er voraus */
 if(!b.won){const om=Math.min(560,W*.56),v=p.vx,to=e.por?e.por.x:p.x+om*(.78+.22*Math.sin(time*.4+b.ph));b.x+=(e.por?0:v*d)+(to-b.x)*Math.min(1,d*(e.por?3:.9));b.y+=(292+Math.sin(time*1.3+b.ph)*26-b.y)*Math.min(1,d*4)}
 else if(e.st==='win'){b.x+=p.vx*d+(p.x+Math.min(420,W*.4)-b.x)*Math.min(1,d*2);b.y+=(300+Math.sin(time*1.3)*8-b.y)*Math.min(1,d*3)}
 if(b.hurt>0)b.hurt-=d;
 if(e.st==='gal'){if(!p.alive){e.ab=null;return}ekAb(d);if(mOf(p)>b.d-300&&!b.weak){b.weak=true;ekSay('Er wird müde!','Halt noch durch!',BC[3],2.2)}
  if(mOf(p)>b.d){e.ab=null;e.gh=[];ekSafe();e.t=0;b.hurt=1.6;sfx('crack');sfx('drum');for(let i=0;i<46;i++)fx.push({x:b.x+(Math.random()-.5)*90,y:b.y-70+(Math.random()-.5)*110,c:['#ff6fb8','#ffe3a8','#a8f3ff','#fff'][i%4],l:1.3,vx:p.vx+(Math.random()-.5)*620,vy:-Math.random()*420});
   if(e.n<3){e.st='gate';sfx('win');ekSay(['Sein erstes Leben ist weg!','Sein zweites Leben ist weg!'][e.n-1],'Er flieht durch ein Portal. Hinterher!','#ffd76b',3.4)}else{e.st='win';ekWin()}}return}
 if(e.st==='gate'){if(e.t>2.3&&!e.por)ekGate();if(e.por&&p.x>=e.por.x-14)ekEnter();return}
 if(e.st==='win')ekFall(d);if(e.st==='win'&&e.t>WEND&&mode==='play'){p.why='Der Endkampf ist vorbei';finish()}}
function ekEnter(){sfx('dash');sfx('bell');if(EK.n||EK.rev)return ekRound(EK.n+1);EK.por=null;EK.fl=1;bossShow(3,BOSS.own,true)}
/* Eine Runde beginnt: neue Strecke ab 0 m, die Powerups sind wieder voll. Nur im Boss Rush nicht, dort müssen sie für den ganzen Lauf reichen */
function ekRound(n){const e=EK,p=P[0],own=BOSS.own,m=mOf(p);e.m+=m;p.bonus+=m;Object.assign(e,{n,st:'gal',t:0,por:null,kb:null,dk:0,ab:null,abT:n===3?4:5.5,abN:0,gh:[],say:null,fl:1});
 newLevel(rs(),2+n);BOSS={...mkBoss(3,own,EKG[n-1]),y:300,x:W*.4,st:n};ekFresh(p);if(n===3)GOD.alles(1)}
function ekFresh(p){Object.assign(p,{x:0,y:410,vx:baseV(0),vy:0,h:52,jumps:0,ground:true,on:null,off:false,launch:false,dash:0,bell:0,wing:0,buf:0,coy:0,combo:0,ct:0,got:new Set,near:new Set,min:new Map},EK?.br||EK?.dr?{}:{dashN:perRun('w'),bellN:perRun('b'),wingN:perRun('l')});
 fx=[];camX=-W*.16;time=0;count=3;endT=0}
/* Fähigkeiten: Kuromu nutzt immer nur eine zugleich, jede wird vorher angesagt. Die letzten fünf gehören Sozoru: schoepf = die Welt entsteht erst
   kurz vor dem Läufer, feder = schwerelos, puppen = Marionetten alter Bosse, die nie treffen, beben = die Welt wackelt, spiegel = alles läuft andersherum. Zwei in einer Klammer wirken zugleich. dunkel = er frisst das Licht, zeit = Zeitlupe,
   trug = Trugbilder, die sich vor dem Läufer auflösen und nie treffen, hast = die Zeit rast */
const AB={dunkel:['Finsternis',4.4],zeit:['Zeitlupe',2.6],trug:['Trugbilder',4.6],hast:['Zeitraffer',3.6],schoepf:['Schöpfung',4.4],feder:['Schwerelos',3.2],puppen:['Marionetten',4.6],beben:['Weltenbeben',3.4],spiegel:['Spiegelwelt',4.4],kippe:['Kopfüber',5]},ABR=[[],['dunkel'],['zeit','dunkel'],['zeit','trug','hast','dunkel'],['schoepf','beben','feder','dunkel'],['spiegel',['puppen','schoepf'],['dunkel','beben'],'feder','hast'],[['hast','beben'],'spiegel',['puppen','dunkel'],'schoepf',['spiegel','beben'],['hast','puppen']],['hast','dunkel','beben',['dunkel','hast']],['zeit','hast',['dunkel','zeit'],['hast','beben']],['kippe','spiegel',['kippe','beben'],['kippe','dunkel'],['kippe','spiegel'],'hast']],ABW=1;
const ekEnv=k=>{const a=EK?.ab;if(!a||a.k!==k&&a.k2!==k)return 0;const t=a.t-ABW,l=AB[k][1];return Math.max(0,Math.min(1,t/.45,(l-t)/.45))};
const ekWarp=()=>EK&&mode==='play'&&!P[0].bot?(EK.st==='win'||EK.st==='fin')&&EK.t<.7?.45:1-.45*ekEnv('zeit')+(EK.dr||EK.br&&EK.k>3?.2:.13)*ekEnv('hast')-.45*Math.max(1-Math.abs(spX()),1-Math.abs(spY()))+(EK.fu&&EK.st==='br'?.08:0):1;
/* Spiegelwelt: 1 normal, -1 gespiegelt. Beim Umklappen bleibt die Zeit fast stehen, damit man sich zurechtfindet */
const spX=()=>spU('spiegel'),spY=()=>spU('kippe');function spU(n){const a=EK?.ab;if(!a||a.k!==n&&a.k2!==n||a.t<ABW)return 1;const t=a.t-ABW,k=q=>{const u=Math.max(0,Math.min(1,q/.34));return u*u*(3-2*u)};return 1-2*Math.min(k(t),k(AB[n][1]-t))}
function ekAb(d){const e=EK,p=P[0];if(e.ab){const a=e.ab;a.t+=d;const pu=a.k==='puppen'||a.k2==='puppen';if((a.k==='trug'||pu)&&a.t>=ABW&&!a.on){a.on=1;const v=baseV(p.x);for(let i=0;i<(pu?9:5);i++){const x=p.x+v*(1.15+i*(pu?.44:.85)+Math.random()*(pu?.15:.35)),r=L.roofs.find(q=>x>q.x+60&&x<q.x+q.w-60&&!q.br);if(r&&(pu||!L.obs.some(o=>!o.gone&&Math.abs(o.x+(o.w||0)/2-x)<v*.3)))e.gh.push({x,y:r.y,h:[46,88,60][i%3],k:i%3+(pu?3:0),l:0})}}
   if(a.t>ABW+Math.max(AB[a.k][1],a.k2?AB[a.k2][1]:0)){e.ab=null;e.abT=e.fu?1.1:[0,9,5.2,3.4,4.2,3,2.1,4.4,3.2,2.2][e.n]}}
 else if((e.abT-=d)<=0){const l=ABR[e.n],[k,k2]=[l[e.abN++%l.length]].flat();e.ab={k,k2,t:0};sfx(k==='kippe'?'por':k==='spiegel'?'gott':k==='zeit'||k==='hast'||k==='feder'?'zeit':k==='beben'?'crack':'raun')}
 for(const q of e.gh)if(!q.l&&q.x-p.x<baseV(p.x)*(q.k>2?.27:.42)){q.l=.001;puff(q.x,q.y-30,'#e09bff',9)}else if(q.l)q.l+=d;e.gh=e.gh.filter(q=>q.l<.5)}
/* ---------- Kuromus Ende ----------
   Ein kleiner Film, nichts darin kann schiefgehen, die Belohnung ist beim Treffer schon gebucht. Sekunden nach dem Treffer:
   WORT letzte Worte, WIM er fällt in sich zusammen, WEX Explosion und seine Galaxie zerbricht, WDK alles wird dunkel und hinter den
   Trümmern steht jemand, der viel größer ist, WEYE dessen Auge geht auf, WEND Schluss. Danach ist der Boss Rush frei. */
const WORT=[[1.7,'Du Narr … das war ein Fehler!'],[4.3,'Weißt du überhaupt, wen du da weckst?'],[7,'Du machst den Gott nur wütend!']],WIM=9.8,WEX=11,WDK=15.6,WEYE=18.4,WEND=23.2,WGO=[[19.2,'Wer wagt es, meine Schöpfung zu zerstören?']];
const ekT=()=>EK?.st==='win'?EK.t:0;
function ekFall(d){const e=EK,b=BOSS,p=P[0],at=[[1.7,()=>sfx('wort')],[3.1,()=>ekRiss()],[4.3,()=>sfx('wort')],[5.7,()=>ekRiss()],[7,()=>sfx('wort')],[8.2,()=>ekRiss()],[9,()=>ekRiss()],[WIM,()=>sfx('implo')],[WEX,()=>{sfx('expl');e.fl=calm?.5:1;b.out=.001;
  for(let i=0;i<110;i++){const a=i*2.399,v=120+Math.random()*620;fx.push({x:b.x,y:b.y-70,c:['#ff6fb8','#ffe3a8','#a8f3ff','#fff','#b48cff'][i%5],l:1.2+Math.random()*1.4,vx:p.vx+Math.cos(a)*v,vy:Math.sin(a)*v-160})}}],[WEX+1.1,()=>sfx('win')],[WDK,()=>sfx('raun')],[WEYE,()=>{sfx('gott');e.eye=1}],[WGO[0][0],()=>sfx('gwort')],[WEND-1.1,()=>sfx('drum')]];
 b.hurt=e.t<1.2?1.2:.18+.5*Math.min(1,e.t/WIM);if(b.out)b.out+=d;while(e.ev<at.length&&e.t>=at[e.ev][0])at[e.ev++][1]()}
function ekRiss(){const b=BOSS;sfx('crack');sfx('drum');for(let i=0;i<16;i++)fx.push({x:b.x+(Math.random()-.5)*80,y:b.y-60+(Math.random()-.5)*110,c:i%2?'#fff':'#ffe3a8',l:.8,vx:P[0].vx+(Math.random()-.5)*420,vy:-Math.random()*300})}
function ekWin(){const b=BOSS;bossWin(true);EK.say=null;EK.ev=0;EK.fl=calm?.4:.9;$('touch').className='';if(!setGot()){save.own.push(SETK);b.set=1}save.bo.k=1;store()}
/* Ergebnis des Endkampfs */
function ekEnd(){const e=EK,b=BOSS,o=$('obo');if(e.dr)return drEnd();if(e.br)return brEnd();if(e.st==='win'){o.className='win';o.textContent='Du hast den Endboss besiegt! Du bekommst '+tsd(BOS[3].r)+' Funken extra!'+(b.set?' Das Set der Leere liegt jetzt in deinem Inventar!':'')+(b.title?' Dein neuer Titel: '+b.title+'.':'');return'Kuromu ist besiegt!'}
 save.bo.f[3]++;if(!e.n){o.textContent=e.rage?'Kagemaru war zu stark. Beim nächsten Mal schaffst du ihn!':'Die drei Bosse waren zu stark. Beim nächsten Mal schaffst du sie!';return'Der Endkampf ist verloren'}
 o.textContent=['Kuromu hat noch alle drei Leben. Beim nächsten Mal schaffst du ihn!','Kuromu hat noch zwei Leben. Beim nächsten Mal schaffst du ihn!','Kuromu hat nur noch ein Leben. Beim nächsten Mal schaffst du ihn!'][e.n-1];return'Kuromu war stärker!'}
/* ---------- Boss Rush ----------
   Frei, sobald Kuromu im Endkampf einmal besiegt ist. Alle Bosse hintereinander in einem Lauf (EK.br), je Abschnitt eine neue Strecke ab 0 m.
   Man hat drei Herzen: Wer stürzt, verliert eins und beginnt den Abschnitt neu. Am Ende wartet Sozoru mit drei Leben, im dritten voller Zorn.
   EK.k ist der Abschnitt (BRS: Boss, Stufe der Strecke, Weite von bis), EK.st:
   br   der Kampf.   gate  gewonnen, sicherer Weg bis zum Portal.   dark  nach Kuromu: Im Dunkeln geht ein Auge auf.   fin  Sozorus Ende.
   Wie viele Bosse es sind und wer am Ende wartet, verrät das Spiel vorher nicht. Nichts zählt für Rekorde. */
const BRS=[[0,0,700,900],[1,1,1300,1600],[2,2,2100,2500],[3,4,2900,3300],[4,6,2700,3100],[4,7,3400,3900],[4,8,4300,4800]],BRP=[25,75,200,400],BRZU='Der Boss Rush ist noch gesperrt. Besiege erst den unbekannten Boss!';
const brOn=()=>save.bo.w[3]>0,brWon=()=>save.br.w?2500:25000,brZeit=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
function brStart(f=0){save.br.n++;store();begin('solo',rs(),3,mkBoss(0,0,[800,800]));GOD.alles();EK=ekNew({br:1,hp:3,k:0,tt:0,god:0});brRound(Math.min(f,6));if(f===7)BOSS.d=200}
function brRound(k){if(k>2)REICH.bau([HIM,NAC,ZOR][k-3]??ZOR);const e=EK,p=P[0],m=mOf(p),[l,s,a,b]=BRS[k];e.m+=m;p.bonus+=m;Object.assign(e,{k,n:l===3?2:l===4?k:0,st:'br',t:0,por:null,kb:null,dk:0,ab:null,abT:k===6?2.6:k>3?3.6:5,abN:0,gh:[],say:null,fl:k?1:0,w:0,fu:0,ev:0,god:0});
 newLevel(rs(),s);if(l===2)L.rage=true;if(l===4)L.pal=k===6?ZOR:k===5?NAC:HIM;BOSS={...mkBoss(l,0,[a,b]),...(l<3?{x:110+Math.min(560,W*.56)*.75}:{y:300,x:W*.4}),st:l===3?2:1};ekFresh(p);p.alive=true;p.why=''}
/* Gestürzt: Solange noch ein Herz übrig ist, geht es am Anfang des Abschnitts weiter */
function brHerz(){const e=EK;if(!(e?.br||e?.dr)||--e.hp<1)return false;e.dr?drRound(e.k,1):brRound(e.k);return true}
function brStep(d){const e=EK,p=P[0],b=BOSS,k=e.k;e.t+=d;if(e.say&&(e.say.t-=d)<=0)e.say=null;if(e.por)e.por.t+=d;if(p.alive&&e.st!=='fin')e.tt+=d;if(b.hurt>0)b.hurt-=d;
 if(k<3)bossRun(b,d,p);
 else if(k===3){if(b.out)b.out+=d;b.x+=p.vx*d+(p.x+Math.min(560,W*.56)*(.78+.22*Math.sin(time*.4+b.ph))-b.x)*Math.min(1,d*.9);b.y+=(292+Math.sin(time*1.3+b.ph)*26-b.y)*Math.min(1,d*4)}
 else{b.x=camX+W*.92;b.y=300}
 if(e.st==='br'){if(!p.alive){e.ab=null;return}
  if(k>2){ekAb(d);if(mOf(p)>b.d-300)b.weak=true}if(b.weak&&!e.w){e.w=1;ekSay('Er wird müde!','Halt noch durch!',BC[b.l],2.2)}
  if(k===3&&e.t>.8&&e.t<1.3&&!e.say&&!e.w)ekSay('Du schon wieder?','Diesmal verschlinge ich dich!',BC[3],2.6);
  if(k===6&&e.t>.8&&e.t<1.3&&!e.say&&!e.w)ekSay('Ich habe dich erschaffen!','Und ich lösche dich wieder aus!','#ff8a4a',2.8);
  /* Letzter Zorn: ungefähr nach der Hälfte der dritten Runde, jedes Mal woanders. Danach macht er kaum noch Pause, und alles läuft etwas schneller */
  if(k===6&&!e.fu&&!e.ab&&mOf(p)>b.d*(.5+.16*b.ph/6.3)&&b.d>1500){e.fu=1;e.fl=calm?.4:.8;b.hurt=.9;e.abT=2.2;sfx('gwort');sfx('expl');sfx('boss3');ekSay('Genug gespielt!','Jetzt endet alles!','#ff5a3a',2.4)}
  if(mOf(p)>b.d)brHit();return}
 if(e.st==='gate'){if(k===5){const at=[[2.4,()=>{ekSay('Genug!','',BC[4],1.4);sfx('gwort')}],[4,()=>{L.pal=ZOR;e.fl=calm?.5:1;b.hurt=1.4;sfx('expl');sfx('boss3');ekSay('Dann zerstöre ich alles wieder!','','#ff8a4a',3)}]];while(e.ev<2&&e.t>=at[e.ev][0])at[e.ev++][1]()}
  if(e.t>(k===5?6.6:2.4)&&!e.por)ekGate();if(e.por&&p.x>=e.por.x-14){sfx('dash');sfx('bell');brRound(k+1)}return}
 if(e.st==='dark'){e.dk=Math.min(1,Math.max(0,(e.t-1)/1.6));if(e.t>.9&&!b.out)b.out=.001;
  const at=[[3.2,()=>sfx('raun')],[5.6,()=>{sfx('gott');e.fl=calm?.3:.6}],[6.4,()=>{sfx('gwort');ekSay('Du hast es also bis zu mir geschafft.','Komm näher, kleiner Läufer!',BC[4],3.4)}]];while(e.ev<3&&e.t>=at[e.ev][0])at[e.ev++][1]();
  if(e.t>9.2&&!e.por)ekGate();if(e.por&&p.x>=e.por.x-14){sfx('dash');sfx('bell');e.por=null;e.fl=1;L.pal=HIM;e.dk=0;bossShow(4,0,true)}return}
 brFin(d)}
/* Der Läufer ist weiter gekommen: ein Boss weniger oder ein Leben von Sozoru */
function brHit(){const e=EK,p=P[0],b=BOSS,k=e.k,c=BC[b.l];e.ab=null;e.gh=[];ekSafe();e.t=e.ev=0;b.won=true;b.hurt=1.6;sfx('crack');sfx('drum');
 for(let i=0;i<46;i++)fx.push({x:p.x+W*(k>2?.3+Math.random()*.4:.2+Math.random()*.5),y:120+Math.random()*220,c:[c,'#ffe3a8','#fff','#ffd76b'][i%4],l:1.3,vx:p.vx+(Math.random()-.5)*520,vy:-Math.random()*340});
 save.br.b=Math.max(save.br.b,k+1);if(k<4){e.pay=(e.pay||0)+BRP[k];save.coins+=BRP[k];save.sparks+=BRP[k]}
 if(k<3){e.st='gate';sfx('win');ekSay(['Taro ist besiegt!','Hayato ist besiegt!','Kagemaru ist besiegt!'][k],['Der Nächste wartet schon!','Jetzt wird es ernst!','Hinter dem Portal glitzern Sterne …'][k],c,3.2)}
 else if(k===3){e.st='dark';sfx('boss3');ekSay('Kuromu ist besiegt!','„Nein … jetzt sieht ER dich!“',c,3)}
 else if(k<6){e.st='gate';sfx('win');ekSay(['Sein erstes Leben ist weg!','Sein zweites Leben ist weg!'][k-4],k===4?'Er erschafft eine neue Welt. Hinterher!':'','#ffd76b',k===4?3.4:2)}
 else{const r=brWon(),t=boTit(boW()),z=Math.round(e.tt*10)/10;e.st='fin';e.say=null;e.fl=calm?.4:.9;$('touch').className='';e.win=r;e.rec=!save.br.t||z<save.br.t;if(e.rec)save.br.t=z;save.br.w++;save.coins+=r;save.sparks+=r;e.tit=boTit(boW())!==t?boTit(boW()):'';if(e.hp===3&&!godGot()){save.own.push(GSET);save.br.s=1;e.set=1}}
 store()}
/* Sozorus Ende: FWO seine Worte, bei FRU wird er wieder ruhig, FIM er löst sich in Licht auf, FEX die Welten sind frei, FEND Schluss */
const FWO=[[1.6,'Ich habe tausend Welten erschaffen …'],[5,'… und keine hat mich je besiegt.'],[8.2,'Lauf weiter, kleiner Stern. Sie gehören jetzt dir.']],FRU=3.6,FIM=11.6,FEX=13,FEND=21;
function brFin(d){const e=EK,p=P[0],b=BOSS,at=[[1.6,()=>sfx('gwort')],[2.6,()=>brRiss()],[FRU,()=>{L.pal=HIM;e.fl=calm?.5:1;sfx('bell');sfx('gott')}],[5,()=>sfx('gwort')],[8.2,()=>sfx('gwort')],[FIM,()=>sfx('implo')],[FEX,()=>{e.fl=1;sfx('expl');sfx('win');
  for(let i=0;i<90;i++){const a=i*2.399,v=120+Math.random()*560;fx.push({x:camX+W*.64,y:170,c:['#ffd76b','#fff','#ffe3a8','#a8f3ff','#ff9ad8'][i%5],l:1.4+Math.random()*1.6,vx:p.vx+Math.cos(a)*v,vy:Math.sin(a)*v-120})}}]];
 if(e.t<FRU)b.hurt=.7;while(e.ev<at.length&&e.t>=at[e.ev][0])at[e.ev++][1]();if(e.t>FEND&&mode==='play'){p.why='Der Boss Rush ist vorbei';finish()}}
function brRiss(){sfx('crack');sfx('drum');for(let i=0;i<20;i++)fx.push({x:camX+W*.64+(Math.random()-.5)*160,y:120+Math.random()*160,c:i%2?'#fff':'#ffb52e',l:.9,vx:P[0].vx+(Math.random()-.5)*460,vy:-Math.random()*300})}
/* Ergebnis */
function brEnd(){const e=EK,o=$('obo'),k=e.k;if(e.st==='fin'){o.className='win';o.textContent='Du hast den Schöpfer aller Welten besiegt, in '+brZeit(e.tt)+' Minuten'+(e.rec?', deine beste Zeit':'')+'! Du bekommst '+tsd(e.win)+' Funken extra!'+(e.tit?' Dein neuer Titel: '+e.tit+'.':'')+(e.set?' Und du hast kein einziges Herz verloren: Das Set des Schöpfers liegt jetzt in deinem Inventar!':godGot()?'':' Schaffst du es, ohne ein Herz zu verlieren, gehört dir das Set des Schöpfers.');return'Boss Rush geschafft!'}
 o.textContent=(k>3?['Sozoru hat noch alle drei Leben.','Sozoru hat noch zwei Leben.','Sozoru hat nur noch ein Leben!'][k-4]:k?(k>1?'Du hast '+k+' Bosse besiegt, dann war ':'Du hast einen Boss besiegt, dann war ')+BSN[k]+' stärker.':'Taro war stärker.')+(e.pay?' Du bekommst '+tsd(e.pay)+' Funken extra.':'');return'Boss Rush verloren'}
/* ---------- Jikuryu, der Raumzeitdrache ----------
   Der geheime letzte Boss (EK.dr). Nur wer den Boss Rush ohne verlorenes Herz geschafft hat, sieht auf der Startseite einen kleinen Riss.
   Drei Runden, drei Herzen, die Powerups müssen für alles reichen. EK.k ist die Runde: 0 sein Körper, 1 die Zeit, 2 der Raum. EK.st:
   an   Ankunft: Er spricht, nichts kann passieren.   br  der Kampf.   gate  Runde gewonnen, sicherer Weg bis zum nächsten Riss.   fin  das Ende.
   Nirgends steht, wer er ist oder dass es ihn gibt, bevor man ihm begegnet. Nichts zählt für Rekorde. */
const DRS=[[9,3800,4200],[10,4200,4600],[11,5200,5800]],DRC='#d3a8ff',DRVB='Der Kampf gegen den Drachen ist vorbei',drWon=()=>save.dr.w?10000:50000;
/* Ankunft. DAN beim ersten Mal, danach wechseln sich die kurzen Begrüßungen ab. DAE Schluss */
const DAN=[[3.2,'So lange war niemand mehr hier …'],[6.6,'Kuromu fraß die Sterne. Sozoru erschuf die Welten.'],[10.4,'Doch ich war schon da, bevor es ein Davor gab.'],[14.2,'Ich bin Jikuryu. Ich bin die Zeit. Ich bin der Raum.'],[18.2,'Ich suche den einen, der niemals stehen bleibt.'],[21.8,'Zeig mir, ob du es bist. Lauf!']],
 DAK=['Du bist wieder da. Ich wusste es, denn ich war schon hier.','Diesen Kampf habe ich tausendmal gesehen.','Du fällst, du stehst auf, du läufst. Gut so.','Noch einmal? Ich habe alle Zeit der Welt.'];
/* Sein Ende: DFW seine Worte, bei DFR wird er ruhig, DFH die Uhr heilt, DFX alles leuchtet, DFE Schluss */
const DFW=[[1.8,'Halt … es ist genug.'],[5,'Ich habe jeden gesehen, der je gelaufen ist.'],[8.6,'Und jeden, der noch laufen wird.'],[12.2,'Keiner von ihnen ist wie du.'],[15.4,'Du bist der wahre Runner!']],DFR=3.8,DFH=19,DFX=21,DFE=33;
/* Wohin die Welt in der letzten Runde springt */
const DRW=()=>[JIK,GAL,NAC,ZOR,HIM];
function drStart(f=0){save.dr.n++;store();begin('solo',rs(),3,mkBoss(5,0,[800,800]));JIKU.alles();EK=ekNew({dr:1,hp:3,k:0,tt:0,zo:0,zt:0});if(f)drRound(Math.min(f,3)-1);else drAn();if(f===4)BOSS.d=200}
function drAn(){const e=EK,p=P[0],kurz=save.dr.n>1;Object.assign(e,{st:'an',t:0,ev:0,n:0,fl:.6});e.wo=kurz?[[1.6,DAK[(save.dr.n-2)%DAK.length]],[5,'Lauf!']]:DAN;e.ae=kurz?7:25;newLevel(rs(),9);L.pal=JIK;L.safe=true;BOSS={...mkBoss(5,0,[800,800]),y:300,x:W*.7};ekFresh(p);count=0;p.vx*=.4}
function drRound(k,neu=0){const e=EK,p=P[0],m=mOf(p),[s,a,b]=DRS[k];if(e.st!=='an'){e.m+=m;p.bonus+=m}Object.assign(e,{k,n:7+k,st:'br',t:0,por:null,ab:null,abT:[4,3.4,2.2][k],abN:0,gh:[],say:null,fl:1,w:0,fu:0,ev:0,wl:0,wt:0,zs:0,zo:0,la:1,ju:0,sy:1,neu});
 newLevel(rs(),s);L.pal=JIK;BOSS={...mkBoss(5,0,[a,b]),y:300,x:W*.7};ekFresh(p);p.ju=0;p.alive=true;p.why='';if(neu)sfx('zurueck')}
function drStep(d){const e=EK,p=P[0],b=BOSS;e.t+=d;if(e.say&&(e.say.t-=d)<=0)e.say=null;if(e.por)e.por.t+=d;if(b.hurt>0)b.hurt-=d;b.x=camX+W*.7;b.y=300;
 if(e.st==='an'){while(e.ev<e.wo.length&&e.t>=e.wo[e.ev][0]){if(e.ev===e.wo.length-1){sfx('boss3');b.hurt=.5;e.fl=calm?.2:.45}else sfx(e.ev===3?'gott':'dwort');e.ev++}if(e.t>e.ae)drRound(0);return}
 if(e.st==='fin')return drFin(d);
 if(e.st==='gate'){const w=DRG[e.k];while(e.ev<w.length&&e.t>=w[e.ev][0]){const[,x,y]=w[e.ev++];ekSay(x,y,DRC,3);sfx(e.ev>1?'boss3':'dwort')}if(e.t>8.4&&!e.por)ekGate();if(e.por&&p.x>=e.por.x-14){sfx('dash');sfx('bell');drRound(e.k+1)}return}
 if(!p.alive){e.ab=null;e.zs=0;return}e.tt+=d;
 /* Zeitfeld: Der Himmel und die Musik bleiben stehen, bis die Steine fallen */
 const z=L.zf.find(q=>p.x>q.a&&p.x<q.b);if(z&&!e.zs){e.zs=1;e.zk=0;e.zt=time-e.zo;sfx('zeit')}else if(!z&&e.zs){e.zs=0;e.zo=time-e.zt;b.hurt=.4;sfx('crack');sfx('drum');if(!calm)e.wa=.35}
 if(z){const q=(p.x-z.a)/(z.b-z.a),n=Math.floor(q*4);if(n>e.zk){e.zk=n;sfx('tick')}}if(e.wa>0)e.wa-=d;
 /* Was der Schatten nachmacht: 1 zuletzt gesprungen, 2 zuletzt gerutscht */
 if(p.ju!==e.ju){e.ju=p.ju;e.la=1}else if(p.k.down&&p.ground)e.la=2;for(const o of L.obs)if(o.t==='echo'&&o.hi==null&&eta(o)<1.35)o.hi=e.la!==2;
 if(e.ab||!z)ekAb(d);
 /* Bei jedem Umklappen landet man in einer anderen Welt, ganz am Ende wechselt sie ständig */
 const sy=spY()<0?-1:1;if(sy!==e.sy){e.sy=sy;drWelt()}if(e.fu&&(e.wt-=d)<=0&&!e.ab){e.wt=2.6;drWelt()}
 if(mOf(p)>b.d-300&&!e.w&&b.d>900){e.w=1;b.weak=true;ekSay(['Er wird langsamer!','Er verliert die Zeit!','Der Raum zerbricht!'][e.k],'Halt noch durch!',DRC,2.2)}
 if(e.k===2&&!e.fu&&!e.ab&&mOf(p)>b.d*(.48+.14*b.ph/6.3)&&b.d>1500){e.fu=1;e.fl=calm?.4:.8;b.hurt=.9;e.abT=2.2;e.wt=1;sfx('expl');sfx('boss3');ekSay('Dann sollen alle Welten','zugleich auf dich fallen!','#ff8ad8',2.6)}
 if(mOf(p)>b.d)drHit()}
function drWelt(){const e=EK,w=DRW();if(e.k<2)return;L.pal=w[++e.wl%w.length];e.fl=Math.max(e.fl,calm?.15:.32);sfx('dash')}
/* Was er zwischen den Runden sagt */
const DRG=[[[2.4,'Du bist schnell, kleiner Läufer.',''],[5.4,'Aber bist du schneller als die Zeit?','']],[[2.4,'Nicht einmal die Zeit holt dich ein …',''],[5.4,'Dann nehme ich dir den Boden!','']]];
function drHit(){const e=EK,p=P[0],b=BOSS,k=e.k;e.ab=null;e.gh=[];e.zs=0;L.zf=[];ekSafe();L.pal=JIK;e.t=e.ev=0;b.won=true;b.hurt=1.6;sfx('crack');sfx('drum');
 for(let i=0;i<54;i++)fx.push({x:p.x+W*(.2+Math.random()*.5),y:110+Math.random()*230,c:[DRC,'#ffcf6a','#fff','#7fe8ff'][i%4],l:1.3,vx:p.vx+(Math.random()-.5)*520,vy:-Math.random()*340});
 save.dr.b=Math.max(save.dr.b,k+1);if(k<2){e.st='gate';sfx('win');ekSay(['Sein Körper weicht zurück!','Seine Zeit läuft wieder!'][k],'','#ffd76b',2)}
 else{const r=drWon(),t=boTit(boW()),z=Math.round(e.tt*10)/10;e.st='fin';e.say=null;e.fl=calm?.4:.9;$('touch').className='';e.win=r;e.rec=!save.dr.t||z<save.dr.t;if(e.rec)save.dr.t=z;save.dr.w++;save.coins+=r;save.sparks+=r;e.tit=boTit(boW())!==t?boTit(boW()):'';if(!drGot()){save.own.push(DSET);save.dr.s=1;e.set=1}}
 store()}
function drFin(d){const e=EK,p=P[0],b=BOSS,at=[[.9,()=>sfx('boss3')],[1.8,()=>sfx('dwort')],[DFR,()=>{e.fl=calm?.3:.6;sfx('bell');sfx('gong')}],[5,()=>sfx('dwort')],[8.6,()=>sfx('dwort')],[12.2,()=>sfx('dwort')],[15.4,()=>{sfx('gott');sfx('win')}],[DFH,()=>{sfx('zurueck');sfx('bell')}],[DFX,()=>{e.fl=1;sfx('expl');sfx('gong');sfx('win');
  for(let i=0;i<100;i++){const a=i*2.399,v=120+Math.random()*600;fx.push({x:camX+W*.62,y:190,c:['#ffcf6a','#fff','#d3a8ff','#7fe8ff','#ff8ad8'][i%5],l:1.4+Math.random()*1.8,vx:p.vx+Math.cos(a)*v,vy:Math.sin(a)*v-140})}}]];
 if(e.t<DFR)b.hurt=.5;while(e.ev<at.length&&e.t>=at[e.ev][0])at[e.ev++][1]();if(e.t>DFE&&mode==='play'){p.why=DRVB;finish()}}
function drEnd(){const e=EK,o=$('obo');if(e.st==='fin'){o.className='win';o.textContent='Du hast den Raumzeitdrachen besiegt, in '+brZeit(e.tt)+' Minuten'+(e.rec?', deine beste Zeit':'')+'! Du bekommst '+tsd(e.win)+' Funken extra!'+(e.tit?' Dein neuer Titel: '+e.tit+'.':'')+(e.set?' Das Set des Raumzeitdrachen liegt jetzt in deinem Inventar!':'');return'Du bist der wahre Runner!'}
 o.textContent=['Jikuryu: „Du hast nur meinen Schatten gestreift. Komm wieder, ich habe Zeit.“','Jikuryu: „Die Zeit hat dich eingeholt. Komm wieder, ich warte.“','Jikuryu: „So nah war noch keiner. Komm wieder, kleiner Läufer!“'][e.k];return'Der Drache war stärker'}
const drMus=()=>{const e=EK;if(e.st==='an')return'n3';if(!P[0].alive)return'q0';if(e.st==='fin')return e.t<1.3?'q0':'x3';return'jkv'[e.k]+'3'};
/* Der Riss auf der Startseite. Kein Wort dazu, was dahinter ist */
$('riss').onclick=()=>godGot()&&drStart();
/* Der große Knopf auf der Startseite. Gesperrt verrät er nur, wie man ihn freischaltet */
let brKey='';function drawBr(){STO.karte();const on=brOn(),b=save.br,key=JSON.stringify([on,b,godGot()]);if(key===brKey)return;brKey=key;const q=$('brgo');q.toggleAttribute('data-zu',!on);$('brn').hidden=!on||b.n>0;
 $('brs').textContent=!on?'Gesperrt. Wer den unbekannten Boss besiegt, schaltet ihn frei.':b.w?'Geschafft: '+b.w+'x. Deine Bestzeit: '+brZeit(b.t)+(godGot()?'':'. Verlierst du kein Herz, gibt es ein Ultra-Set!'):b.b?'So weit kamst du: '+(b.b>3?'Sozoru':BSN[b.b])+'. Drei Herzen, alle Bosse.':'Alle Bosse, drei Herzen. Verlierst du keins, gibt es ein Ultra-Set!';
 const c=q.querySelector('canvas'),x=c.getContext('2d');c.width=560;c.height=170;g=x;flat=true;try{if(on){x.save();x.translate(496,84);x.globalAlpha=.5;for(let i=0;i<14;i++){x.rotate(TAU/14);poly(0,0,300,-26,300,26);fill('#ffb52e44')}x.restore()}
  for(const[l,u,v,z]of[[3,398,156,.92],[2,316,164,1.02],[1,246,162,1.3],[0,186,160,1.45]]){x.setTransform(z,0,0,z,u,v);bossFig({l,x:0,y:0,run:.9})}x.setTransform(1,0,0,1,0,0);
  x.globalCompositeOperation='source-atop';if(!on){x.fillStyle='#4b2a5c';x.fillRect(0,0,560,170)}x.globalCompositeOperation='source-over';
  if(on)txt('?',502,128,120,'#ffe08a','center');else{x.lineCap='round';x.beginPath();x.arc(486,72,24,Math.PI,0);ink('#bda9d6',11);rr(450,72,72,62,12);fill('#bda9d6');dot(486,96,8,'#2c1338');x.fillStyle='#2c1338';x.fillRect(482,98,8,20)}}finally{g=G;flat=false}}
const brMus=()=>{const e=EK,k=e.k,w=k<3?'b'+k:['h3','s3','p3','z3'][k-3];if(!P[0].alive)return'q0';if(count>0)return k<3?'i'+k:w[0].toUpperCase()+'3';
 if(e.st==='dark')return e.t<2.2?'h3':'d3';if(e.st==='gate'&&k===5)return e.t<2.3?'p3':e.t<4?'q0':'Z3';if(e.st==='fin')return e.t<1.1||e.t>=FIM&&e.t<FEX+.7?'q0':e.t<FIM?'l3':'f3';return w};
let bobKey='';function drawBob(){drawBr();$('riss').hidden=!godGot();const w=save.bo.w,key=JSON.stringify(boW());if(key===bobKey)return;bobKey=key;const t=boTit(boW()),nx=!w[3]&&BTI.find(q=>w[2]<q[0]);
 $('bob').innerHTML=`<h3>Deine Bosse</h3><ul>${BOS.slice(0,3).map((b,l)=>`<li class="${w[l]?'on':''}" style="--c:${['#7ff0d2','#ffd76b','#ff6b57'][l]}"><canvas width="168" height="168" aria-hidden="true"></canvas><small>${b.n}</small><small>${LV[l]}</small><b>${w[l]}x</b><small>besiegt</small></li>`).join('')}<li class="un ${w[3]?'on':''}" style="--c:${LC[3]}"><canvas width="168" height="168" aria-hidden="true"></canvas><div><b>${w[3]?'Kuromu':'???'}</b><small>${w[3]?w[3]+'x besiegt':w[2]>=BOAB?'Er weiß jetzt, wer du bist. Er kann jederzeit auftauchen.':'Schwere Bosse besiegt: '+w[2]+' von '+BOAB+'. Danach kann etwas Unbekanntes auftauchen.'}</small></div></li>${save.br.w?`<li class="un go on" style="--c:#ffd76b"><canvas width="168" height="168" aria-hidden="true"></canvas><div><b>Sozoru</b><small>${save.br.w}x besiegt, Bestzeit ${brZeit(save.br.t)}</small></div></li>`:''}${save.dr.w?`<li class="un go on" style="--c:#c99bff"><canvas data-dr width="168" height="168" aria-hidden="true"></canvas><div><b>Jikuryu</b><small>${save.dr.w}x besiegt, Bestzeit ${brZeit(save.dr.t)}</small></div></li>`:''}</ul><p>${t?`Dein Titel: <b>${t}</b>. `:''}${nx?`Für den Titel „${nx[1]}“ besiege noch ${nx[0]-w[2]} ${nx[0]-w[2]===1?'schweren Boss':'schwere Bosse'}.`:'Höher geht es nicht!'}</p>`;
 $('bob').querySelectorAll('canvas').forEach((c,l)=>{const q=c.getContext('2d'),z=[2.1,1.62,1.02,.82][l];if('dr'in c.dataset){g=q;try{q.beginPath();q.arc(84,84,78,0,TAU);q.clip();q.fillStyle='#2a1066';q.fillRect(0,0,168,168);q.translate(92,92);q.scale(.3,.3);JIKU.put('kopf')}finally{g=G}return}if(l>3){g=q;try{q.beginPath();q.arc(84,84,78,0,TAU);q.clip();q.fillStyle='#4a1f7a';q.fillRect(0,0,168,168);GOD.put('kranz',84,74,.24);GOD.put('koerper',84,74,.24)}finally{g=G}return}g=q;flat=true;try{q.setTransform(z,0,0,z,l>1?84:76,l===3?150:156);bossFig({l,x:0,y:0,run:.9});if(!w[l]){q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='source-atop';q.fillStyle='#4b2a5c';q.fillRect(0,0,168,168)}}finally{g=G;flat=false}})}
/* Vor jedem Spiel wird gefragt, wie schwer es sein soll. askLv(null) schließt das Fenster */
let lvGo=null;function askLv(go){const open=!!go,was=!!lvGo;lvGo=go;$('vlvl').hidden=!open;$('menu').inert=$('over').inert=open;if(open)$('vlvl').querySelector(`[data-l="${save.lvl||0}"]`).focus();else if(was)(mode==='over'?$('again'):$('solo')).focus()}
$('vlvl').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return e.target===$('vlvl')&&askLv(null);const go=lvGo;askLv(null);if(b.dataset.l&&go){save.lvl=+b.dataset.l;store();go(save.lvl)}});
addEventListener('keydown',e=>{if(e.key==='Escape'&&lvGo)askLv(null)});
$('brgo').onclick=()=>brOn()?brStart():toast(BRZU);$('obrgo').onclick=()=>performance.now()-overAt>900&&brStart();
for(const[id,k]of[['solo','solo'],['two','local2'],['three','local3']])$(id).onclick=()=>askLv(l=>k==='solo'?runSolo(l):begin(k,rs(),l));
$('olvl').onclick=()=>askLv(l=>kind==='net'?startNet(l):kind==='solo'?runSolo(l):begin(kind,rs(),l));
$('again').onclick=()=>EK?.dr?drStart():EK?.br?brStart():kind==='net'?startNet(lvl):kind==='solo'?runSolo(BOSS?BOSS.own:lvl):begin(kind,rs(),lvl);$('back').onclick=menu;
/* ---------- Chat ----------
   Nachrichten reisen in den Anwesenheitsdaten mit, gespeichert wird nichts. Der Wortfilter läuft beim Senden und
   noch einmal beim Empfangen, damit auch eine veränderte Seite nichts durchbringt.
   Wer einen Ort betritt, fängt mit leerem Chat an (chatNew), was vorher geschrieben wurde, bleibt weg. Mit ttl verpufft
   jede Nachricht nach so vielen Millisekunden. Sie bleibt aber in log, und mit open sieht man wieder alles, was man hier miterlebt hat. */
const LOOK={'0':'o','1':'i','3':'e','4':'a','5':'s','7':'t','@':'a','$':'s','!':'i','|':'i','а':'a','е':'e','о':'o','р':'p','с':'c','х':'x','у':'y','і':'i','к':'k','ä':'ae','ö':'oe','ü':'ue'};
const rx=w=>w.replace(/ss|([a-z])\1|[a-z]/g,m=>m==='ss'?'(?:ß|[s*]{2,})':m[1]?`[${m[0]}*]{2,}`:`[${m}*]+`),any=(l,a='',b='')=>new RegExp(a+'(?:'+l.split(' ').map(rx).join('|')+')'+b);
/* überall im Wort, am Wortanfang, nur als ganzes Wort, über Wortgrenzen hinweg */
const R1=any('fick fuck fotz wichs wixx wixer schlampe nutte arschl arschg hurens missgeburt mistgeburt spast schwuchtel kanak nigger nigga scheiss verpiss pisser idiot trottel bastard hitler porno titten blowjob dildo bitch asshole dickhead motherf faggot retard whore pussy orospu siktir sikerim aminakoy kurwa blyat cyka pendejo cabron'),
R2=any('arsch hure kack nazi neger penner bumsen penis vagina sperma fcking fckn fckdich cunt','^'),
R3=any('huso hs wix mongo mongos transe muschi sex anal shit shitty bullshit slut fag amk puta putain merde kys stfu hdf rape niga fuk','^','$'),
R4=any('hurensohn arschloch motherfucker haltdiefresse haltdeinefresse haltsmaul haltdeinmaul siegheil bringdichum gehsterben killyourself'),
R5=any('fick fuck fotze wichser nutte schlampe nigger hure bitch arsch');
function rude(t){const w=String(t).toLowerCase().split(/\s+/).map(q=>/[a-zа-яäöüß]/.test(q)?[...q].map(c=>LOOK[c]||c).join('').normalize('NFD').replace(/[^a-zß*]/g,''):'').filter(q=>/[a-zß]/.test(q));
 let run='';const hit=q=>q.length>2&&(R1.test(q)||R2.test(q)||R3.test(q));
 for(const q of[...w,'xxxxx']){if(hit(q))return true;if(q.length<4)run+=q;else{if(run.length>3&&R5.test(run))return true;run=''}}
 return R4.test(w.join(''))}
const plainT=(t,n)=>String(t??'').replace(/[\p{C}\p{Zl}\p{Zp}]/gu,' ').replace(/\s+/g,' ').trim().slice(0,n),NM=new Map,nameOf=n=>{if(typeof n!=='string')return'Gast';n=n.slice(0,40);if(NM.has(n))return NM.get(n);const q=plainT(n,12),v=q&&!rude(q)?q:'Gast';if(NM.size>500)NM.clear();NM.set(n,v);return v};
const CLEN=100,mkChat=(box,hint,pub,ttl=0)=>({box,hint,pub,ttl,open:false,join:0,log:[],mine:[],seen:new Set,at:0,fresh:0});
function chatNew(c){c.log=[];c.mine=[];c.fresh=0;c.open=false;c.join=Date.now();$(c.hint).hidden=true;chatDraw(c)}
const PUFF=600;
function chatDraw(c){const el=$(c.box);const hide=c.ttl&&!c.open,log=hide?c.log.filter(m=>m.e+PUFF>Date.now()):c.log;if(c.ttl){el.hidden=hide&&!log.length;el.classList.toggle('all',c.open);$('cchat').setAttribute('aria-expanded',c.open);$('cchat').textContent=c.open?'Chat schließen':'Chat öffnen'}const end=el.scrollHeight-el.scrollTop-el.clientHeight<40;el.textContent='';
 if(!log.length){const p=document.createElement('p');p.textContent='Noch keine Nachrichten. Sag doch mal Hallo!';el.append(p)}
 for(const m of log){const p=document.createElement('p'),q=document.createElement('span'),b=document.createElement(m.by?'button':'b');p.className='bnr';p.dataset.b=m.b;if(hide){p.classList.add('puff');p.style.animationDelay=m.e-Date.now()+'ms'}b.className=m.by?'bn nm':'bn';if(m.by)p.dataset.pv=b.dataset.pv=m.by;b.textContent=m.n;q.append(b,': ');q.append(m.t);p.append(q);el.append(p)}if(end)el.scrollTop=1e6;chatHead()}
function chatAdd(c,m){if(c.ttl){m.e=Date.now()+c.ttl;setTimeout(()=>c.open||chatDraw(c),c.ttl+PUFF+30)}c.log.push(m);c.log.sort((a,b)=>a.s-b.s);c.log=c.log.slice(-100);chatDraw(c)}
function chatSend(c,inp){const t=plainT(inp.value,CLEN),h=$(c.hint),say=x=>{h.textContent=x;h.hidden=!x};if(!t)return;
 if(rude(t))return say('Nicht gesendet: Da ist ein böses Wort drin. Schreib es bitte netter.');
 if(Date.now()-c.at<1000)return say('Nicht so schnell, warte kurz.');
 say('');c.at=Date.now();const m={i:uid(),t,s:c.at};c.mine=[...c.mine,m].slice(-4);chatAdd(c,{...m,n:'Du',b:save.p});$(c.box).scrollTop=1e6;inp.value='';c.pub();return t}
/* Neue Nachrichten der anderen übernehmen. each bekommt jede frische Nachricht */
function chatHear(c,peers,each){for(const p of peers){if(!okP(p)||isBlk(p.by))continue;const l=p.presence?.m;if(!Array.isArray(l))continue;
  for(const m of l.slice(0,4)){if(!m||typeof m.t!=='string'||typeof m.i!=='string'||typeof m.s!=='number')continue;const k=p.peer+m.i.slice(0,20);if(c.seen.has(k))continue;if(c.seen.size>4000)c.seen.clear();c.seen.add(k);
   const t=plainT(m.t,CLEN),now=Date.now();if(!t||rude(t)||now-c.join<2000&&m.s<c.join)continue;const s=Math.min(now,m.s)||now;c.fresh++;chatAdd(c,{t,s,n:nameP(p),b:banP(p),by:okId(p.by)&&p.by!==uid0?p.by:null});if(now-s<8000)each?.(p.peer,t)}}}
const banP=p=>num(p?.presence?.b,0,PROFS.length-1)|0;
const TC2=mkChat('tlog','thint',()=>pub()),CC=mkChat('clog','chint',()=>{cKey=''},10000);
/* Auf dem Handy ist der Marktchat eingeklappt und zeigt, wie viel neu ist */
let tOpen=false;function chatHead(){const l=TC2.log[TC2.log.length-1];if(tOpen||innerWidth>=1000)TC2.fresh=0;$('tchat').classList.toggle('open',tOpen);$('ttog').setAttribute('aria-expanded',tOpen);$('ttog').textContent=tOpen?'Chat schließen':TC2.fresh?'Chat ('+TC2.fresh+' neu)':'Chat öffnen';$('tlast').textContent=l?l.n+': '+l.t:'Noch keine Nachrichten'}
$('ttog').onclick=()=>{tOpen=!tOpen;chatHead();$('tlog').scrollTop=1e6;if(tOpen)$('tin').focus()};
$('tform').onsubmit=e=>{e.preventDefault();if(!M){$('thint').hidden=false;$('thint').textContent='Der Chat geht erst, wenn du im Markt bist.';return}chatSend(TC2,$('tin'))};
/* ---------- Events ----------
   events/<id> kann jeder lesen, nur die Seite des Besitzers schreibt: t Thema, name, start, end, x Funken-Bonus.
   Während eines Events sind einzelne Funken Sammelstücke. Sie zählen trotzdem noch als Funke, die Strecke bleibt gleich.
   save.ev hält den eigenen Stand: id, t, n gesammelt, got abgeholte Level, dazu eine Kopie des Passes. Erreichte, aber nicht abgeholte Belohnungen
   werden nach dem Ende von selbst gutgeschrieben. */
const EVT=[{key:'neujahr',name:'Neujahrsfest',one:'Rakete',many:'Raketen',text:'Über den Dächern steigt das Feuerwerk. Sammle Raketen und feier mit!',bg:'#1b1f5e,#5b2a86 55%,#c2447a'},
 {key:'winter',name:'Winterzauber',one:'Eisstern',many:'Eissterne',text:'Schnee über dem Nachtmarkt. Sammle Eissterne, bevor sie schmelzen!',bg:'#12406b,#2b7fa8 55%,#7cc9df'},
 {key:'bluete',name:'Blütenfest',one:'Blüte',many:'Blüten',text:'Die Kirschbäume blühen. Sammle Blüten, die der Wind über die Dächer trägt!',bg:'#7a2f63,#c4548a 55%,#f0a0b8'},
 {key:'grusel',name:'Gruselnacht',one:'Kürbis',many:'Kürbisse',text:'Heute Nacht ist es unheimlich hier oben. Sammle Kürbisse, wenn du dich traust!',bg:'#2a1150,#6a2a6e 55%,#d9662a'}];
/* Battle Pass: 100 Level, jedes hat eine Belohnung {coins,xp,w,b,items}. p[0] gehört zu Level 1, g = Sammelstücke pro Level.
   passes/<Thema> ist die Vorlage des Mods, beim Start bekommt das Event seine eigene Kopie. */
const EVL=100,EVMID=[{25:'h13',40:'i14',50:'t9',75:'t3',85:'e10',100:'p4'},{25:'h2',40:'m7',50:'t4',60:'n6',75:'n4',85:'h21',100:'h5'},{25:'i2',40:'s9',50:'h6',75:'g3',85:'t10',100:'i10'},{25:'e3',40:'t11',50:'h14',75:'m2',85:'r11',100:'i11'}];
const evDef=t=>Array.from({length:EVL},(q,i)=>{const l=i+1,m=EVMID[t][l];return m?{items:[m]}:l%10===0?{coins:250}:l%20===5?{w:1}:l%20===15?{b:1}:l%4===0?{xp:100}:{coins:20+10*Math.floor(l/20)}});
const evRw=x=>{const o={},n=(v,m)=>Math.floor(num(+v||0,0,m));if(!x||typeof x!=='object')return o;for(const[k,m]of[['coins',1e6],['xp',1e6],['w',99],['b',99],['l',99]])if(n(x[k],m))o[k]=n(x[k],m);const l=Array.isArray(x.items)?[...new Set(x.items)].filter(i=>typeof i==='string'&&item(i)).slice(0,6):[];if(l.length)o.items=l;return o};
const evPs=(p,t)=>Array.isArray(p)?Array.from({length:EVL},(q,i)=>evRw(p[i])):evDef(t),evG=g=>Math.floor(num(+g||3,1,50)),evAny=x=>Object.keys(x).length>0;
let evs=[],EV=null,EVN=null,RUNEV=null,evReady=false,evKey='',evHKey='',evDel='',evF={t:0,x:1},evSee=true,passes={};
const evAmt=p=>p.ev||0;
/* Alle 275 m ein Sammelstück, auf Schwer alle 215 m. Läuft in fester Reihenfolge über die Funken, ist also für alle im Rennen gleich */
function evMark(){L.tkx??=1500;for(const s of L.sparks)if(!s.sn){s.sn=1;if(s.x>=L.tkx){s.tk=1;L.tkx=s.x+(L.l===2?2600:3300)}}}
if(!save.ev||typeof save.ev.id!=='string'||!EVT[save.ev.t]||!Array.isArray(save.ev.got))save.ev=null;else if(save.ev.v!==2)Object.assign(save.ev,{v:2,got:[]});
const evMine=()=>EV&&save.ev?.id===EV.id?save.ev:{n:0,got:[]},evLv=(v,e)=>Math.min(EVL,Math.floor(v.n/e.g)),evOpen=(v,e)=>{const l=evLv(v,e);return e.p.map((x,i)=>i+1).filter(i=>i<=l&&!v.got.includes(i)&&evAny(e.p[i-1]))};
/* Die schönsten Gegenstände eines Passes mit ihrem Level */
const evTop=(e,n=4)=>e.p.flatMap((x,i)=>(x.items||[]).map(q=>[q,i+1])).sort((a,b)=>RAR[b[0][0]][b[0].slice(1)]-RAR[a[0][0]][a[0].slice(1)]||b[1]-a[1]).slice(0,n);
const evTops=(e,n)=>evTop(e,n).map(([q,l])=>`<span class="evtp">${itemTl(q)}<small>Level ${l}</small></span>`).join('');
function evCalc(){const n=Date.now();EV=evs.find(e=>e.start<=n&&n<e.end)||null;EVN=evs.filter(e=>e.start>n).sort((a,b)=>a.start-b.start)[0]||null}
const left=(t,nom)=>{const s=Math.max(0,Math.ceil((t-Date.now())/1000)),d=Math.floor(s/86400),h=Math.floor(s/3600)%24,m=Math.floor(s/60)%60,q=(n,a,b)=>n+' '+(n===1?a:b);return d?q(d,'Tag',nom?'Tage':'Tagen')+(h?' und '+q(h,'Stunde','Stunden'):''):h?q(h,'Stunde','Stunden')+(m?' und '+q(m,'Minute','Minuten'):''):m?q(m,'Minute','Minuten'):q(s,'Sekunde','Sekunden')};
/* Mehrere Belohnungen auf einmal gutschreiben, gibt die Summe zurück */
function evPay(l){l=l.map(swapP);const x={coins:0,xp:0,w:0,b:0,l:0,items:[]};for(const y of l){for(const k of['coins','xp','w','b','l'])x[k]+=y[k]||0;x.items.push(...y.items||[])}for(const k of['coins','xp','w','b','l'])save[k]=(+save[k]||0)+x[k];for(const i of x.items)if(many(i)<999)save.own.push(i);store();if(mode==='menu')drawMenu();return x}
/* Nach dem Ende: Rest gutschreiben und Stand leeren */
function evSettle(){const v=save.ev;if(!v||!evReady||mode==='play'||EV?.id===v.id)return;const e=evs.find(e=>e.id===v.id)||{g:evG(v.g),p:evPs(v.p,v.t)},o=evOpen(v,e);save.ev=null;if(!o.length)return store();
 toast('Das Event ist vorbei. Diese Belohnungen waren noch offen und gehören jetzt dir:',evPay(o.map(l=>e.p[l-1])))}
function evTick(){const a=EV?.id;evCalc();evSettle();if(EV&&save.ev?.id===EV.id&&save.ev.k!==EV.k){Object.assign(save.ev,{g:EV.g,p:EV.p,k:EV.k});store()}if(mode==='menu'){evHead();drawEv();if(a!==EV?.id&&view==='mod')listEv()}for(const e of document.querySelectorAll('[data-cd]')){const t=left(+e.dataset.cd,e.dataset.nom);if(e.textContent!==t)e.textContent=t}}
setInterval(evTick,1000);
function evEarn(p){if(!RUNEV)return;const n=evAmt(p),T=EVT[RUNEV.t];erAdd('tk',n);if(save.ev?.id!==RUNEV.id){evSettle();save.ev={id:RUNEV.id,t:RUNEV.t,v:2,n:0,got:[],g:RUNEV.g,p:RUNEV.p,k:RUNEV.k}}const e=EV?.id===RUNEV.id?EV:RUNEV,a=evLv(save.ev,e);save.ev.n+=n;const l=evLv(save.ev,e);erMax('pass',l);const o=evOpen(save.ev,e).length;evSee=true;
 $('oev').textContent=RUNEV.name+': '+(n===1?'1 '+T.one:n?n+' '+T.many:'Keine '+T.many)+' gesammelt. '+(l>a?'Aufstieg auf Pass-Level '+l+'!':'Pass-Level '+l+' von '+EVL+'.')+(l<EVL?' Noch '+(e.g*(l+1)-save.ev.n)+' bis Level '+(l+1)+'.':'');$('oevb').hidden=!o;$('oevb').textContent=o===1?'Belohnung abholen':o+' Belohnungen abholen'}
$('oevb').onclick=()=>{view='event';evSee=true;menu();$('vev').querySelector('.x').focus()};
/* Knopf in der Leiste und Banner auf der Startseite */
function evHead(){const v=evMine(),o=EV?evOpen(v,EV).length:0,key=JSON.stringify([EV?.id,EV?.k,EV?.name,EV?.end,v.n,o,EVN?.id]);if(key===evHKey)return;evHKey=key;
 $('navev').className=EV?'live':'';$('evn').hidden=!o;$('evn').textContent=o;const c=$('navev').querySelector('canvas');c.dataset.i=(EV||EVN)?.t??0;paint($('navev'));
 const b=$('evb');b.hidden=!EV;if(!EV)return;const l=evLv(v,EV),T=EVT[EV.t];b.style.setProperty('--ev',T.bg);
 b.innerHTML=`<canvas data-k="v" data-i="${EV.t}"></canvas><span class="evt"><b>${esc(EV.name)}</b><span>Battle Pass, nur noch <span data-cd="${EV.end}" data-nom="1">${left(EV.end,1)}</span>${EV.x>1?'. Doppelte Funken!':''}</span></span><span class="evp"><span>Level ${l} von ${EVL}${o?`<br>${o===1?'1 Belohnung wartet!':o+' Belohnungen warten!'}`:''}</span><i><i style="width:${l<EVL?v.n%EV.g/EV.g*100:100}%"></i></i></span>`;paint(b)}
function drawEv(){if(view!=='event'||mode!=='menu')return;const v=evMine(),key=JSON.stringify([EV,EVN?.id,EVN?.k,v.n,v.got,evReady,!!db,evWait]);if(key===evKey&&$('vev').firstChild)return;evKey=key;const el=$('vev'),top=el.scrollTop,was=$('evtr')?.scrollLeft||0,bar=`<div class="bar"><h2>${EV?'Battle Pass':'Event'}</h2><button class="x" data-v="start" data-k2="x" aria-label="Schließen">X</button></div>`;
 el.style.setProperty('--ev',EV?EVT[EV.t].bg:'#3a2348,#4a2a55 60%,#5d3560');
 if(!EV){const load=!evReady&&evWait;patch(el,bar+`<div class="evno"><canvas data-k="v" data-i="${EVN?EVN.t:0}" class="${EVN?'':'off'}"></canvas><h3>${load?'Events werden geladen':EVN?'Bald geht es los: '+esc(EVN.name):'Gerade läuft kein Event'}</h3><p>${load?'Einen kleinen Moment.':EVN?`Das Event startet in <b data-cd="${EVN.start}">${left(EVN.start)}</b>. ${esc(EVT[EVN.t].text)}`:evReady?'Das nächste kommt bald. Schau einfach immer mal wieder hier rein!':'Die Events sind gerade nicht erreichbar. Prüf deine Internetverbindung und versuch es noch einmal.'}</p>${EVN?`<p>Das gibt es im Battle Pass:</p><div class="tls">${evTops(EVN)}</div>`:''}</div>`);paint(el);return}
 const T=EVT[EV.t],l=evLv(v,EV),o=evOpen(v,EV);patch(el,bar+`<div class="evh"><canvas data-k="v" data-i="${EV.t}"></canvas><div><h3>${esc(EV.name)}</h3><p>${T.text}</p><p class="chips"><span>Endet in <span data-cd="${EV.end}">${left(EV.end)}</span></span>${EV.x>1?'<span class="hot">Doppelte Funken</span>':''}</p></div></div>
 <div class="evs"><b>Level ${l} von ${EVL}</b><span>${l<EVL?`${v.n%EV.g} von ${EV.g} ${T.many} bis Level ${l+1}`:'Du hast den ganzen Pass geschafft!'}</span><i role="img" aria-label="Fortschritt zum nächsten Level"><i style="width:${l<EVL?v.n%EV.g/EV.g*100:100}%"></i></i></div>
 <div class="row evb2"><button class="main" id="evgo" data-k2="go">Los, ${T.many} sammeln</button>${o.length?`<button class="evbtn" id="evall" data-k2="all">${o.length===1?'Belohnung abholen':'Alle '+o.length+' abholen'}</button>`:''}</div>
 <div id="evtr" tabindex="0" role="region" aria-label="Battle Pass, Level 1 bis ${EVL}"><ol class="evl">${EV.p.map((x,i)=>{const n=i+1,got=v.got.includes(n),ok=n<=l,any=evAny(x),hot=x.items?.some(q=>RAR[q[0]][q.slice(1)]>'2');return`<li class="${got?'took':ok?'ok':''}${hot?' top':''}${ok?' in':''}"><b>${n}</b><div class="tls">${any?gift(x):'<span class="small">Nichts</span>'}</div>${!any?'<span></span>':got?'<span class="done">Abgeholt</span>':ok?`<button class="evbtn" data-claim="${n}" data-k2="c${n}" aria-label="Belohnung von Level ${n} abholen">Abholen</button>`:'<span class="lockd">Noch zu</span>'}</li>`}).join('')}</ol></div>
 <div class="row evb2"><button data-go="-1" data-k2="b">Zurück</button><button data-go="1" data-k2="f">Weiter</button><button data-go="0" data-k2="m">Zu meinem Level</button></div>
 ${evTop(EV).length?`<h3>Das Beste im Pass</h3><div class="tls evbest">${evTops(EV)}</div>`:''}<p>${T.many} liegen selten auf der Strecke, allein und im Online-Rennen. Auf Schwer liegen ein paar mehr. ${EV.g===1?'Jedes Stück ist ein Level.':EV.g+' '+T.many+' sind ein Level.'} Was du bis zum Ende erreichst, geht nicht verloren.</p>`);
 paint(el);el.scrollTop=top;$('evtr').scrollLeft=was;if(evSee){evSee=false;evTo(o[0]||l||1,1)}}
const evTo=(n,now)=>{const t=$('evtr'),c=t?.querySelectorAll('li')[n-1];if(c)t.scrollTo({left:c.offsetLeft-t.clientWidth/2+c.offsetWidth/2,behavior:now||calm?'auto':'smooth'})};
$('vev').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!EV)return;const v=evMine(),d=b.dataset;if(b.id==='evgo')return askLv(l=>{view='start';runSolo(l)});
 if(d.go){const t=$('evtr');return+d.go?t.scrollBy({left:d.go*t.clientWidth*.8,behavior:calm?'auto':'smooth'}):evTo(evLv(v,EV)||1)}
 const o=evOpen(v,EV),l=b.id==='evall'?o:o.filter(n=>n===+d.claim);if(!l.length||save.ev?.id!==EV.id)return;e.stopPropagation();v.got.push(...l);const x=evPay(l.map(n=>EV.p[n-1]));audio();sfx('bell');toast(l.length===1?'Level '+l[0]+' abgeholt!':l.length+' Belohnungen abgeholt!',x);($('vev').querySelector('[data-claim]')||$('evgo')).focus({preventScroll:true})});
let evWait=true;setTimeout(()=>{evWait=false;drawEv()},10000);
function evStart(){if(!db){evWait=false;return drawEv()}
 db.collection('events').onSnapshot(q=>{evs=q.docs.map(x=>{const d=x.data()||{};return{id:x.id,t:+d.t,name:String(d.name||'').slice(0,24)||EVT[+d.t]?.name,start:+d.start,end:+d.end,x:+d.x===2?2:1,g:evG(d.g),raw:d.p}}).filter(e=>EVT[e.t]&&e.end>e.start).sort((a,b)=>b.start-a.start);for(const e of evs){e.p=evPs(e.raw,e.t);delete e.raw;e.k=hash(JSON.stringify([e.g,e.p]))}if(!q.metadata?.fromCache)evReady=true;evTick();listEv();edList()},()=>{evWait=false;drawEv()});
 if(owner)db.collection('passes').onSnapshot(q=>{passes={};for(const x of q.docs)passes[x.id]=x.data();if($('evth')&&view==='mod')evForm();edList()},()=>{})}
const evTpl=t=>{const d=passes[EVT[t].key]||{};return{t,g:evG(d.g),p:evPs(d.p,t)}};
/* Mod: Event starten und beenden */
const evBox=()=>`<div class="box" id="evbox"><h3>Event starten</h3><span class="lab">Such dir ein Thema aus</span><div class="row" id="evth">${EVT.map((T,i)=>`<button data-th="${i}" aria-pressed="${evF.t===i}"><canvas data-k="v" data-i="${i}"></canvas>${T.name}</button>`).join('')}</div><span class="lab" id="evin"></span><div class="tls" id="evit" style="justify-content:flex-start"></div>
<div class="f"><label>Name<input id="evna" maxlength="24" autocomplete="off"></label><label>Start (leer = sofort)<input id="evst" type="datetime-local"></label><label>Dauer in Tagen<input id="evda" type="number" min="1" max="60" value="14"></label></div>
<div class="row"><button data-ex="1">Normale Funken</button><button data-ex="2">Doppelte Funken</button></div><div class="row"><button id="evhr">Musik des Events anhören</button></div><button class="main" id="evmk" style="justify-self:start">Event starten</button><p id="evmsg" role="status"></p><h3>Deine Events</h3><div id="evls"></div></div></section><section data-ms="pass"><div class="box" id="edbox"><h3>Battle Pass bearbeiten</h3><label class="lab" for="edt">Welchen Pass?</label><select id="edt"></select><p class="small" id="edhi"></p>
<div class="f"><label><span id="edgl"></span><input id="edg" type="number" min="1" max="50"></label></div><div class="row"><button id="edgs">Anzahl speichern</button></div>
<span class="lab">1. Tippe ein oder mehrere Level an</span><div class="row"><button data-es="1">Alle</button><button data-es="5">Jedes 5.</button><button data-es="10">Jedes 10.</button><button data-es="0">Auswahl leeren</button></div><div id="edgr"></div>
<b id="edh"></b><span class="lab">2. Such aus, was es dort gibt</span><div class="f"><label>Funken<input id="edc" type="number" min="0" max="1000000" value="0"></label><label>XP<input id="edx" type="number" min="0" max="1000000" value="0"></label><label>Windstoß<input id="edw" type="number" min="0" max="99" value="0"></label><label>Glasglocke<input id="edb" type="number" min="0" max="99" value="0"></label><label>Flügelschlag<input id="edl" type="number" min="0" max="99" value="0"></label></div>
<span class="lab">Gegenstände (höchstens 6)</span><div class="pick" id="edi"></div>
<div class="row"><button class="main" id="edsv">Für diese Level speichern</button><button id="edcl">Diese Level leeren</button><button id="edrs">Ganzen Pass zurücksetzen</button></div><p id="edm" role="status"></p></div>`;
function evForm(name){for(const b of $('evth').children)b.setAttribute('aria-pressed',+b.dataset.th===evF.t);for(const b of $('evbox').querySelectorAll('[data-ex]'))b.setAttribute('aria-pressed',+b.dataset.ex===evF.x);if(name)$('evna').value=EVT[evF.t].name;$('evin').textContent='Man sammelt '+EVT[evF.t].many+'. Das Beste im Battle Pass (unten kannst du ihn ändern):';$('evit').innerHTML=evTops(evTpl(evF.t));paint($('evit'))}
function listEv(){const el=$('evls');if(!el||view!=='mod')return;const n=Date.now(),f=t=>new Date(t).toLocaleString('de-DE',{dateStyle:'medium',timeStyle:'short'});
 patch(el,evs.length?evs.slice(0,20).map(e=>{const st=e.end<=n?0:e.start>n?1:2;return`<div class="fr"><i class="${st===2?'on':''}"></i><span><b>${esc(e.name)}</b><small>${['Vorbei','Geplant','Läuft gerade'][st]}. ${f(e.start)} bis ${f(e.end)}${e.x>1?'. Doppelte Funken':''}</small></span>${st?`<button data-eadd="${esc(e.id)}" data-k2="a${esc(e.id)}">7 Tage länger</button>`:''}${st===2?`<button data-eend="${esc(e.id)}" data-k2="e${esc(e.id)}">${evDel==='e'+e.id?'Wirklich beenden?':'Beenden'}</button>`:`<button data-edel="${esc(e.id)}" data-k2="d${esc(e.id)}">${evDel==='d'+e.id?'Wirklich löschen?':'Löschen'}</button>`}</div>`}).join(''):'<p>Noch keine Events. Starte oben das erste.</p>')}
async function modEv(b){const d=b.dataset,msg=t=>$('evmsg').textContent=t,clash=(s,e,id)=>evs.find(q=>q.id!==id&&q.end>Date.now()&&s<q.end&&q.start<e);
 if(d.th){const same=EVT.some(T=>T.name===$('evna').value)||!$('evna').value.trim();evF.t=+d.th;return evForm(same)}if(d.ex){evF.x=+d.ex;return evForm()}
 try{if(b.id==='evmk'){const start=$('evst').value?new Date($('evst').value).getTime():Date.now(),end=start+Math.max(1,iv('evda',60))*864e5,name=$('evna').value.trim()||EVT[evF.t].name;if(!evReady)return msg('Die Events werden noch geladen. Versuch es gleich noch einmal.');if(!(end>Date.now()))return msg('Dieses Event wäre schon vorbei.');
   const o=clash(start,end);if(o)return msg('In dieser Zeit gibt es schon „'+o.name+'“. Beende es zuerst oder wähl eine andere Zeit.');
   b.disabled=true;msg('Speichere…');const{g,p}=evTpl(evF.t);await limit(db.doc('events/e'+Date.now()).set({t:evF.t,name:name===EVT[evF.t].name?'':name,start,end,x:evF.x,g,p,made:Date.now()}));$('evst').value='';msg(start>Date.now()?'„'+name+'“ ist geplant.':'„'+name+'“ läuft! Alle sehen es sofort.')}
  if(d.eadd){const e=evs.find(q=>q.id===d.eadd);if(!e)return;const end=e.end+7*864e5,o=clash(e.start,end,e.id);if(o)return msg('Das geht nicht, dann würde es mit „'+o.name+'“ zusammenfallen.');b.disabled=true;await limit(db.doc('events/'+e.id).update({end}));toast('Das Event läuft 7 Tage länger.');listEv()}
  if(d.eend||d.edel){const k=(d.eend?'e':'d')+(d.eend||d.edel);if(evDel!==k){evDel=k;return listEv()}evDel='';if(d.eend)await limit(db.doc('events/'+d.eend).update({end:Date.now()}));else await limit(db.doc('events/'+d.edel).delete());toast(d.eend?'Das Event ist beendet.':'Event gelöscht.');listEv()}}
 catch(e){msg('Das hat nicht geklappt. Versuch es noch einmal.')}finally{if(b.id==='evmk'||d.eadd)b.disabled=false}}
/* Mod: Battle Pass bearbeiten. Ziel ist ein Event (e<id>) oder die Vorlage eines Themas (t<nr>) */
let ED={to:'',sel:new Set,it:[],sure:0},edKey='';
const edGet=()=>ED.to[0]==='t'?evTpl(+ED.to.slice(1)):evs.find(e=>'e'+e.id===ED.to);
function edList(){const s=$('edt');if(!s||view!=='mod')return;const l=evs.filter(e=>e.end>Date.now()),o=[...l.map(e=>['e'+e.id,(e.start>Date.now()?'Geplant: ':'Läuft gerade: ')+e.name]),...EVT.map((T,i)=>['t'+i,'Vorlage für neue Events: '+T.name])];
 if(!o.some(q=>q[0]===ED.to)){ED.to=o[0][0];ED.sel.clear();edKey=''}const h=o.map(([v,n])=>`<option value="${esc(v)}">${esc(n)}</option>`).join('');if(s.dataset.h!==h){s.innerHTML=h;s.dataset.h=h}s.value=ED.to;edDraw()}
function edDraw(){const e=edGet();if(!e||!$('edgr'))return;const T=EVT[e.t],key=JSON.stringify([ED.to,e.g,e.p]);
 if(key!==edKey){edKey=key;$('edhi').textContent=ED.to[0]==='e'?'Änderungen gelten sofort für alle. Wer ein Level schon abgeholt hat, behält seine Belohnung.':'Das nächste Event mit diesem Thema startet mit diesem Pass. Laufende Events ändern sich dadurch nicht.';$('edgl').textContent=T.many+' pro Level';if(document.activeElement!==$('edg'))$('edg').value=e.g;
  const g=$('edgr'),top=g.scrollTop;patch(g,e.p.map((x,i)=>{const n=i+1,q=x.items?.[0],a=q?[q[0],q.slice(1)]:x.coins?['$',0]:x.xp?['x',0]:x.w?['w',0]:x.b?['b',0]:x.l?['l',0]:null,m=[x.coins,x.xp,x.w,x.b,x.l].filter(Boolean).length+(x.items?.length||0),t=describe(x)||'Nichts';return`<button data-el="${n}" data-k2="l${n}" title="${esc(t)}" aria-label="Level ${n}: ${esc(t)}" ${q?`data-r="${RAR[q[0]][q.slice(1)]}"`:''}><b>${n}</b>${a?`<canvas data-k="${a[0]}" data-i="${a[1]}"></canvas>`:'<i></i>'}<small>${m>1?m+' Sachen':q?'':x.coins||x.xp?tsd(x.coins||x.xp):x.w||x.b||x.l?(x.w||x.b||x.l)+'x':'leer'}</small></button>`}).join(''));paint(g);g.scrollTop=top}
 for(const b of $('edgr').children)b.setAttribute('aria-pressed',ED.sel.has(+b.dataset.el));const l=[...ED.sel].sort((a,b)=>a-b);$('edh').textContent=l.length?(l.length===EVL?'Alle Level ausgewählt':'Ausgewählt: Level '+l.slice(0,12).join(', ')+(l.length>12?' und '+(l.length-12)+' weitere':'')):'Noch kein Level ausgewählt';$('edsv').disabled=$('edcl').disabled=!l.length;$('edrs').textContent=ED.sure?'Wirklich alles zurücksetzen?':'Ganzen Pass zurücksetzen'}
function edPick(){modPick('edi','data-ei',i=>ED.it.includes(i))}
function edFill(x){$('edc').value=x.coins||0;$('edx').value=x.xp||0;$('edw').value=x.w||0;$('edb').value=x.b||0;$('edl').value=x.l||0;ED.it=[...x.items||[]];edPick()}
async function edSave(x,t){const m=$('edm');m.textContent='Speichere…';ED.busy=true;try{if(ED.to[0]==='e')await limit(db.doc('events/'+ED.to.slice(1)).update(x));else{const e=edGet();await limit(db.doc('passes/'+EVT[e.t].key).set({g:e.g,p:e.p,...x}))}m.textContent=t}catch(e){m.textContent='Speichern hat nicht geklappt. Versuch es noch einmal.'}ED.busy=false;edDraw()}
function edClick(b){const d=b.dataset,e=edGet(),msg=t=>$('edm').textContent=t;if(!e)return;if(b.id!=='edrs')ED.sure=0;
 if(d.el){const n=+d.el;ED.sel.has(n)?ED.sel.delete(n):ED.sel.add(n);if(ED.sel.size===1)edFill(e.p[[...ED.sel][0]-1]);msg('');return edDraw()}
 if(d.es){ED.sel=new Set(+d.es?Array.from({length:EVL},(q,i)=>i+1).filter(n=>n%d.es===0):[]);msg('');return edDraw()}
 if(d.ei){if(ED.it.includes(d.ei))ED.it=ED.it.filter(i=>i!==d.ei);else if(ED.it.length>=6)return msg('Höchstens 6 Gegenstände pro Level.');else ED.it.push(d.ei);b.setAttribute('aria-pressed',ED.it.includes(d.ei));return}
 if(ED.busy)return;const put=x=>e.p.map((q,i)=>ED.sel.has(i+1)?x:q),n=ED.sel.size,w=n===1?'Level '+[...ED.sel][0]:n+' Level';
 if(b.id==='edgs')return edSave({g:evG(iv('edg',50))},'Gespeichert: '+evG(iv('edg',50))+' '+EVT[e.t].many+' pro Level.');
 if(b.id==='edsv'){const x=evRw({coins:iv('edc',1e6),xp:iv('edx',1e6),w:iv('edw',99),b:iv('edb',99),l:iv('edl',99),items:ED.it});if(!evAny(x))return msg('Such erst aus, was es geben soll. Zum Leeren gibt es einen eigenen Knopf.');return edSave({p:put(x)},w+' gespeichert: '+describe(x)+'.')}
 if(b.id==='edcl')return edSave({p:put({})},w+' geleert.');
 if(b.id==='edrs'){if(!ED.sure){ED.sure=1;return edDraw()}ED.sure=0;ED.sel.clear();return edSave({p:evDef(e.t),g:3},'Der Pass ist wieder wie am Anfang.')}}
/* ---------- Wöchentliche Challenge ----------
   challenges/w<Zeit> schreibt nur die Seite des Besitzers: k Art, l Stufe (-1 = egal), n Ziel, rw Belohnung, start, end.
   Es läuft immer höchstens eine. Der eigene Stand liegt in save.ch: id, g (Art und Stufe), v Bestwert oder Summe, got abgeholt,
   dazu eine Kopie von Ziel und Belohnung. Geschafft, aber nicht abgeholt: wird nach dem Ende gutgeschrieben. */
const CHK=[{n:'Meter in einem Lauf',u:' m',t:(a,n)=>`Erreiche${a} ${n} m in einem Lauf`,v:p=>mOf(p)},{n:'Punkte in einem Lauf',u:' Punkte',t:(a,n)=>`Hol${a} ${n} Punkte in einem Lauf`,v:p=>score(p)},{n:'Funken in einem Lauf',u:' Funken',t:(a,n)=>`Sammle${a} ${n} Funken in einem Lauf`,v:p=>p.sp},{n:'Kombo in einem Lauf',u:'',t:(a,n)=>`Schaff${a} eine Kombo von ${n}`,v:p=>p.mc},
 {n:'Meter insgesamt',u:' m',sum:1,t:(a,n)=>`Lauf${a} insgesamt ${n} m`,v:p=>mOf(p)},{n:'Läufe insgesamt',u:' Läufe',sum:1,t:(a,n)=>`Spiel${a} ${n} ${n==='1'?'Lauf':'Läufe'}`,v:()=>1}];
const chText=c=>CHK[c.k].t(c.l<0?'':' auf '+LV[c.l],tsd(c.n));let chs=[],CH=null,CHN=null,RUNCH=null,chReady=false,chKey='',chDel='',chF={id:'',k:0,l:2,it:[]};
const chCl=(id,d)=>{const k=+d?.k,l=+d?.l,n=Math.floor(num(+d?.n||0,0,1e8));return CHK[k]&&[-1,0,1,2].includes(l)&&n>0&&+d.end>+d.start?{id,k,l,n,rw:evRw(d.rw),start:+d.start,end:+d.end}:null},chG=c=>c.k+'/'+c.l;
if(!save.ch||typeof save.ch.id!=='string'||typeof save.ch.v!=='number'||typeof save.ch.n!=='number')save.ch=null;
const chMine=()=>CH&&save.ch?.id===CH.id?save.ch:{v:0,got:0},chDone=()=>!!CH&&!chMine().got&&chMine().v>=CH.n;
const chOk=c=>c&&(c.l<0||c.l===L.l),chVal=(c,p)=>(CHK[c.k].sum&&save.ch?.id===c.id&&save.ch.g===chG(c)?save.ch.v:0)+CHK[c.k].v(p);
function chSettle(){const v=save.ch;if(!v||!chReady||mode==='play'||CH?.id===v.id)return;save.ch=null;if(v.got||v.v<v.n||!evAny(evRw(v.rw)))return store();toast('Die Challenge ist vorbei. Du hattest sie geschafft, das gehört jetzt dir:',evPay([evRw(v.rw)]))}
function chTick(){const n=Date.now(),a=CH?.id;CH=chs.filter(c=>c.start<=n&&n<c.end).sort((a,b)=>b.start-a.start)[0]||null;CHN=chs.filter(c=>c.start>n).sort((a,b)=>a.start-b.start)[0]||null;chSettle();
 const v=save.ch;if(CH&&v?.id===CH.id&&(v.g!==chG(CH)||v.n!==CH.n||JSON.stringify(v.rw)!==JSON.stringify(CH.rw))){if(v.g!==chG(CH))v.v=0;Object.assign(v,{g:chG(CH),n:CH.n,rw:CH.rw});store()}if(mode==='menu')drawCh();if(a!==CH?.id)listCh()}
setInterval(chTick,1000);
/* Nach jedem Lauf allein oder online */
function chEarn(p){if(!RUNCH)return;const c=chs.find(q=>q.id===RUNCH.id)||RUNCH;if(!chOk(c))return;if(save.ch?.id!==c.id){chSettle();save.ch={id:c.id,g:chG(c),v:0,got:0,n:c.n,rw:c.rw}}const v=save.ch,was=v.v>=c.n,q=CHK[c.k].v(p);v.v=CHK[c.k].sum?v.v+q:Math.max(v.v,q);if(!was&&v.v>=c.n)erAdd('ch',1);if(v.got)return;
 $('och').textContent=v.v>=c.n?(was?'Deine Challenge-Belohnung wartet noch!':'Wöchentliche Challenge geschafft!'):'Challenge: '+chText(c)+'. '+(CHK[c.k].sum?'Bisher ':'Dein bester Lauf: ')+tsd(v.v)+' von '+tsd(c.n)+'.';$('ochb').hidden=!chDone()}
function chClaim(){if(!chDone()||save.ch?.id!==CH.id)return;save.ch.got=1;const x=evPay([CH.rw]);audio();sfx('bell');toast('Challenge geschafft! Du bekommst:',x);$('ochb').hidden=true;drawCh()}
$('ochb').onclick=()=>{chClaim();$('again').focus()};
function drawCh(){const el=$('chb'),v=chMine(),key=JSON.stringify([CH,CHN?.id,v.v,v.got,!!db,chReady]);if(key===chKey)return;chKey=key;el.hidden=!db||!chReady;if(el.hidden)return;
 if(!CH){el.className='off';el.innerHTML=`<div><h3>Wöchentliche Challenge</h3><p>${CHN?`Die nächste startet in <span data-cd="${CHN.start}">${left(CHN.start)}</span>.`:'Gerade läuft keine. Die nächste kommt bald!'}</p></div>`;return}
 const done=v.v>=CH.n;el.className=v.got?'got':done?'done':'';patch(el,`<div class="chr"><small>Belohnung</small><div class="tls">${evAny(CH.rw)?gift(CH.rw):'<span class="small">Ehre</span>'}</div></div><div class="cht"><h3>Wöchentliche Challenge</h3><b>${esc(chText(CH))}</b><i class="chp" role="img" aria-label="Fortschritt"><i style="width:${Math.min(100,v.v/CH.n*100)}%"></i></i><span class="small">${tsd(Math.min(v.v,CH.n))} von ${tsd(CH.n)}. Noch <span data-cd="${CH.end}" data-nom="1">${left(CH.end,1)}</span></span>${v.got?'<span class="done">Geschafft und abgeholt</span>':done?'<button class="evbtn" data-chc="1" data-k2="c">Belohnung abholen</button>':'<button data-chg="1" data-k2="g">Challenge spielen</button>'}</div>`);paint(el)}
$('chb').onclick=e=>{const d=e.target.closest('button')?.dataset;if(!d||!CH)return;if(d.chc)return chClaim();if(d.chg)CH.l<0?askLv(l=>begin('solo',rs(),l)):begin('solo',rs(),CH.l)};
function chStart(){if(!db)return;db.collection('challenges').onSnapshot(q=>{rkRead(q.docs.find(x=>x.id==='rangliste')?.data());{const d=i=>q.docs.find(x=>x.id===i)?.data();loRead(d('lotto'));erRead(d('erfolge'));if(!q.metadata?.fromCache)loAlt(d('lotterie')?.pr)}chs=q.docs.filter(x=>!['rangliste','lotterie','lotto','erfolge'].includes(x.id)).map(x=>chCl(x.id,x.data())).filter(Boolean).sort((a,b)=>b.start-a.start);if(!q.metadata?.fromCache)chReady=true;chTick();listCh();drawRk();rkPay()},()=>{})}
/* Mod: Challenge einstellen */
const chBox=()=>`<div class="box" id="chbox"><h3>Wöchentliche Challenge</h3><span class="lab">1. Was sollen die Spieler schaffen?</span><div class="row" id="chk">${CHK.map((c,i)=>`<button data-ck="${i}">${c.n}</button>`).join('')}</div><span class="lab">2. Auf welcher Stufe?</span><div class="row" id="chl">${[[-1,'Egal'],[0,'Leicht'],[1,'Normal'],[2,'Schwer']].map(([v,n])=>`<button data-cl="${v}">${n}</button>`).join('')}</div>
<div class="f"><label>3. Ziel<input id="chn" type="number" min="1" max="100000000" value="5000"></label><label>Dauer in Tagen<input id="chd" type="number" min="1" max="60" value="7"></label><label id="chsl">Start (leer = sofort)<input id="chs" type="datetime-local"></label></div><p class="small" id="chhi"></p>
<span class="lab">4. Belohnung</span><div class="f"><label>Funken<input id="chc" type="number" min="0" max="1000000" value="1000"></label><label>XP<input id="chx" type="number" min="0" max="1000000" value="0"></label><label>Windstoß<input id="chw" type="number" min="0" max="99" value="0"></label><label>Glasglocke<input id="chg" type="number" min="0" max="99" value="0"></label><label>Flügelschlag<input id="chw2" type="number" min="0" max="99" value="0"></label></div><span class="lab">Gegenstände (höchstens 6)</span><div class="pick" id="chi"></div>
<p id="chv"></p><div class="row"><button class="main" id="chgo"></button><button id="chab" hidden>Abbrechen</button></div><p id="chm" role="status"></p><h3>Deine Challenges</h3><div id="chls"></div></div>`;
const chRw=()=>evRw({coins:iv('chc',1e6),xp:iv('chx',1e6),w:iv('chw',99),b:iv('chg',99),l:iv('chw2',99),items:chF.it});
function chForm(){if(!$('chbox'))return;for(const b of $('chk').children)b.setAttribute('aria-pressed',+b.dataset.ck===chF.k);for(const b of $('chl').children)b.setAttribute('aria-pressed',+b.dataset.cl===chF.l);modPick('chi','data-ci',i=>chF.it.includes(i));
 const n=iv('chn',1e8),x=chRw();$('chv').innerHTML='So sehen es die Spieler: <b>'+(n?esc(chText({k:chF.k,l:chF.l,n})):'Gib ein Ziel ein')+'</b>. Belohnung: <b>'+esc(describe(x)||'noch keine')+'</b>';$('chgo').textContent=chF.id?'Änderung speichern':'Challenge starten';$('chab').hidden=!chF.id;$('chsl').hidden=!!chF.id;$('chhi').textContent=chF.id?'Du änderst gerade eine Challenge. Wer sie schon abgeholt hat, behält seine Belohnung. Änderst du Art oder Stufe, fangen alle wieder bei 0 an.':CH?'Es läuft schon eine. Ohne Startzeit kommt die neue danach dran.':''}
function listCh(){const el=$('chls');if(!el||view!=='mod')return;const n=Date.now(),f=t=>new Date(t).toLocaleString('de-DE',{dateStyle:'medium',timeStyle:'short'});patch(el,chs.length?chs.slice(0,20).map(c=>{const st=c.end<=n?0:c.start>n?1:2,i=esc(c.id);return`<div class="fr"><i class="${st===2?'on':''}"></i><span><b>${esc(chText(c))}</b><small>${['Vorbei','Geplant','Läuft gerade'][st]}. ${f(c.start)} bis ${f(c.end)}. ${esc(describe(c.rw)||'Keine Belohnung')}</small></span>${st?`<button data-ced="${i}" data-k2="b${i}">Ändern</button>`:''}${st===2?`<button data-cend="${i}" data-k2="e${i}">${chDel==='e'+c.id?'Wirklich beenden?':'Beenden'}</button>`:`<button data-cdel="${i}" data-k2="d${i}">${chDel==='d'+c.id?'Wirklich löschen?':'Löschen'}</button>`}</div>`}).join(''):'<p>Noch keine Challenge. Stell oben die erste ein.</p>');chForm()}
async function chClick(b){const d=b.dataset,msg=t=>$('chm').textContent=t;if(d.ck){chF.k=+d.ck;return chForm()}if(d.cl){chF.l=+d.cl;return chForm()}
 if(d.ci){if(chF.it.includes(d.ci))chF.it=chF.it.filter(i=>i!==d.ci);else if(chF.it.length>=6)return msg('Höchstens 6 Gegenstände.');else chF.it.push(d.ci);msg('');return chForm()}
 if(b.id==='chab'){chF.id='';msg('');return chForm()}
 if(d.ced){const c=chs.find(q=>q.id===d.ced);if(!c)return;chF={id:c.id,k:c.k,l:c.l,it:[...c.rw.items||[]]};$('chn').value=c.n;$('chd').value=Math.max(1,Math.round((c.end-c.start)/864e5));$('chc').value=c.rw.coins||0;$('chx').value=c.rw.xp||0;$('chw').value=c.rw.w||0;$('chg').value=c.rw.b||0;$('chw2').value=c.rw.l||0;msg('');chForm();$('chbox').scrollIntoView({block:'start'});return $('chn').focus({preventScroll:true})}
 try{if(d.cend||d.cdel){const id=d.cend||d.cdel,k=(d.cend?'e':'d')+id;if(chDel!==k){chDel=k;return listCh()}chDel='';if(chF.id===id)chF.id='';d.cend?await limit(db.doc('challenges/'+id).update({end:Date.now()})):await limit(db.doc('challenges/'+id).delete());toast(d.cend?'Die Challenge ist beendet.':'Challenge gelöscht.');return listCh()}
  if(b.id==='chgo'){const n=iv('chn',1e8),rw=chRw(),days=Math.max(1,iv('chd',60))*864e5,now=Date.now();if(!chReady)return msg('Die Challenges werden noch geladen. Versuch es gleich noch einmal.');if(!n)return msg('Gib ein Ziel ein, zum Beispiel 5000.');if(!evAny(rw))return msg('Such noch eine Belohnung aus.');
   const o=chs.find(c=>c.id===chF.id),oth=chs.filter(c=>c.id!==chF.id&&c.end>now),start=o?o.start:$('chs').value?new Date($('chs').value).getTime():Math.max(now,...(CH?oth.map(c=>c.end):[]));let end=start+days;if(chF.id&&!o){chF.id='';return chForm()}if(!(end>now))return msg('Diese Challenge wäre schon vorbei. Nimm mehr Tage.');
   const x=oth.find(c=>start<c.end&&c.start<end);if(x)return msg('In dieser Zeit gibt es schon: '+chText(x)+'. Beende sie zuerst oder wähl eine andere Zeit.');b.disabled=true;msg('Speichere…');const v={k:chF.k,l:chF.l,n,rw,start,end};await limit(db.doc('challenges/'+(o?.id||'w'+now)).set({...v,made:now}));$('chs').value='';chF.id='';msg(o?'Geändert: '+chText(v)+'.':start>now?'Geplant: '+chText(v)+'. Startet '+new Date(start).toLocaleString('de-DE',{dateStyle:'medium',timeStyle:'short'})+'.':'Läuft! '+chText(v)+'. Alle sehen es sofort.');chForm()}}
 catch(e){msg('Das hat nicht geklappt. Versuch es noch einmal.')}finally{b.disabled=false}}
/* ---------- Erfolge ----------
   50 feste Erfolge (ERL) und beliebig viele vom Mod (challenges/erfolge, Feld l). Jeder besteht aus einer Zählart (ERK), einer Stufe
   (l, -1 = egal), einem Ziel (z) und einer Schwierigkeit (s), die die Belohnung festlegt. Die Belohnung kommt sofort von selbst.
   save.er: d geschafft (Kennungen), n davon noch nicht angesehen, c eigene Zähler für alles, was sonst nirgends mitgezählt wird. */
const ERS=[['Leicht',50],['Normal',100],['Schwer',250],['Extrem',500]];
{const q=save.er&&typeof save.er==='object'?save.er:{},a=x=>Array.isArray(x)?x.filter(i=>typeof i==='string'):[];save.er={d:a(q.d),n:a(q.n),c:q.c&&typeof q.c==='object'&&!Array.isArray(q.c)?q.c:{}}}
const erC=k=>Math.max(0,+save.er.c[k]||0),erAdd=(k,n)=>{save.er.c[k]=erC(k)+(+n||0)},erMax=(k,n)=>{save.er.c[k]=Math.max(erC(k),+n||0)};
/* Zählart: n Name im Mod-Bereich, t Text (§ ist das Ziel), o Text bei Ziel 1, lv geht pro Stufe, i Symbol, v aktueller Stand */
const ERK={best:{n:'Meter in einem Lauf',t:'Lauf § m weit in einem Lauf',lv:1,i:'s7',v:l=>l<0?Math.max(...save.hs):save.hs[l]},
 dist:{n:'Meter insgesamt',t:'Lauf insgesamt § m',i:'s8',v:()=>save.dist},
 runs:{n:'Läufe insgesamt',t:'Spiel § Läufe',o:'Spiel deinen ersten Lauf',i:'s1',v:()=>save.runs},
 np:{n:'Meter ohne Powerup',t:'Lauf § m weit, ohne ein Powerup zu benutzen',i:'h17',v:()=>erC('np')},
 mc:{n:'Kombo in einem Lauf',t:'Schaff eine Kombo von §',i:'t1',v:()=>save.mc},
 sp:{n:'Funken in einem Lauf',t:'Sammle § Funken in einem Lauf',i:'$0',v:()=>erC('sp')},
 spa:{n:'Funken insgesamt',t:'Verdiene insgesamt § Funken mit Läufen',i:'t13',v:()=>save.sparks},
 kn:{n:'Knapp vorbei',t:'Komm §-mal knapp an einem Hindernis vorbei',o:'Komm knapp an einem Hindernis vorbei',i:'e7',v:()=>erC('kn')},
 gl:{n:'Glasscheiben',t:'Lauf durch § Glasscheiben',o:'Lauf durch eine Glasscheibe',i:'t6',v:()=>erC('gl')},
 tr:{n:'Trommeln',t:'Spring §-mal von einer Trommel ab',o:'Spring von einer Trommel ab',i:'r9',v:()=>erC('tr')},
 ju:{n:'Sprünge',t:'Spring insgesamt §-mal',i:'r2',v:()=>erC('ju')},
 fall:{n:'Abstürze',t:'Fall §-mal zwischen die Dächer',o:'Fall zwischen die Dächer',i:'r11',v:()=>erC('fall')},
 boss:{n:'Bosse besiegt',t:'Besiege § Bosse',o:'Besiege einen Boss',lv:1,i:'m9',v:l=>l<0?save.bo.w.reduce((a,b)=>a+b,0):save.bo.w[l]},
 br:{n:'Boss Rush geschafft',t:'Schaff den Boss Rush §-mal',o:'Schaff den Boss Rush bis zum Ende',i:'n8',v:()=>save.br.w},
 dr:{n:'Geheimer Drache besiegt',t:'Besiege den Raumzeitdrachen §-mal',o:'Besiege den Raumzeitdrachen Jikuryu',i:'h25',v:()=>save.dr.w},
 col:{n:'Items in der Sammlung',t:'Hab § verschiedene Items in deiner Sammlung',i:'r5',v:()=>colN()},
 ul:{n:'Ultra-Items',t:'Hab § verschiedene Ultra-Items',o:'Hol dir ein Ultra-Item',i:'r4',v:()=>new Set(save.own.filter(i=>COLA.includes(i)&&rarOf(i)==='5')).size},
 co:{n:'Funken auf dem Konto',t:'Hab § Funken gleichzeitig auf dem Konto',i:'i16',v:()=>+save.coins||0},
 lvl:{n:'Stufe',t:'Erreiche Stufe §',i:'n8',v:()=>level(save.xp)},
 fr:{n:'Freunde',t:'Hab § Freunde in deiner Liste',o:'Finde deinen ersten Freund',i:'i6',v:()=>save.fr.filter(f=>f.ok).length},
 tra:{n:'Trades',t:'Tausche §-mal mit anderen Spielern',o:'Tausche mit einem anderen Spieler',i:'i2',v:()=>save.trades},
 net:{n:'Online-Rennen',t:'Lauf § Online-Rennen gegen andere',o:'Lauf ein Online-Rennen gegen andere',i:'s2',v:()=>erC('net')},
 du:{n:'Duelle gewonnen',t:'Gewinne § Duelle um Funken',o:'Gewinne ein Duell um Funken',i:'i13',v:()=>+save.duw||0},
 au:{n:'Auktionen gewonnen',t:'Gewinne § Auktionen',o:'Gewinne eine Auktion',i:'n4',v:()=>save.auw},
 ch:{n:'Challenges geschafft',t:'Schaff § wöchentliche Challenges',o:'Schaff eine wöchentliche Challenge',i:'n8',v:()=>erC('ch')},
 tk:{n:'Sammelstücke im Event',t:'Sammle § Sammelstücke bei Events',o:'Sammle ein Sammelstück bei einem Event',i:'h13',v:()=>erC('tk')},
 pass:{n:'Level im Battle Pass',t:'Erreiche Level § in einem Battle Pass',i:'p4',v:()=>erC('pass')},
 days:{n:'Tage gespielt',t:'Spiel an § verschiedenen Tagen',i:'i5',v:()=>erC('days')}};
/* Gruppe, dann [Kennung, Name, Zählart, Stufe, Ziel, Schwierigkeit, Symbol] */
const ERL=[['Laufen',[['r1','Erster Schritt','runs',-1,1,0,'s7'],['r2','Warmgelaufen','runs',-1,25,0,'s1'],['r3','Abgehoben','best',-1,500,0,'r2'],['r4','Nachtschwärmer','best',-1,1000,0,'i0'],['r5','Weit gereist','dist',-1,10000,0,'r1'],
  ['r6','Dauerläufer','runs',-1,100,1,'s2'],['r7','Dachmeister','best',-1,2500,1,'h7'],['r8','Mutprobe','best',2,1000,1,'m2'],['r9','Wandervogel','dist',-1,100000,1,'r3'],
  ['r10','Nicht zu stoppen','runs',-1,500,2,'s10'],['r11','Rote Zone','best',-1,5000,2,'h10'],['r12','Harte Schule','best',2,3000,2,'h8'],
  ['r13','Über alle Berge','best',-1,10000,3,'r8'],['r14','Unsterblich','best',2,10000,3,'m6'],['r15','Tausend Kilometer','dist',-1,1000000,3,'s6']]],
 ['Geschick',[['g1','Funkenflug','mc',-1,10,0,'t1'],['g2','Taschen voll','sp',-1,25,0,'$0'],['g3','Das war knapp!','kn',-1,10,0,'e2'],['g4','Scherben bringen Glück','gl',-1,25,0,'t6'],['g5','Bodenlos','fall',-1,10,0,'r11'],
  ['g6','Kombo-König','mc',-1,20,1,'h4'],['g7','Goldregen','sp',-1,100,1,'t13'],['g8','Haarscharf','kn',-1,100,1,'e7'],['g9','Aus eigener Kraft','np',-1,2000,1,'h17'],['g10','Funkenrausch','mc',-1,30,2,'i14'],['g11','Lichtermeer','sp',-1,300,3,'n6']]],
 ['Bosse',[['b1','Herausforderer','boss',-1,1,0,'h1'],['b2','Bossschreck','boss',-1,5,1,'r9'],['b3','Licht gegen Schatten','boss',2,1,2,'m4'],['b4','Furchtlos','boss',-1,25,2,'m9'],['b5','Albtraum der Bosse','boss',2,10,3,'i9'],['b6','Bis ganz nach oben','br',-1,1,3,'n6'],['b7','Der wahre Runner','dr',-1,1,3,'h25']]],
 ['Sammeln und Aufsteigen',[['c1','Erste Schätze','col',-1,5,0,'r14'],['l1','Aufsteiger','lvl',-1,5,0,'n7'],['c2','Sammelfieber','col',-1,25,1,'r5'],['l2','Alter Hase','lvl',-1,15,1,'h18'],['c3','Schatzkammer','col',-1,60,2,'i7'],['u1','Einfach Ultra','ul',-1,1,2,'r4'],['l3','Großmeister','lvl',-1,30,2,'n8'],['c4','Museum','col',-1,100,3,'p8']]],
 ['Mit anderen',[['z1','Nicht allein','fr',-1,1,0,'i6'],['z2','Handschlag','tra',-1,1,0,'i16'],['z3','Wettläufer','net',-1,10,1,'s3'],['z4','Duellant','du',-1,1,1,'i13'],['z5','Zugeschlagen','au',-1,1,1,'n4'],['z6','Duellmeister','du',-1,10,2,'i9']]],
 ['Feste und Treue',[['f1','Feierlaune','tk',-1,10,0,'h13'],['f2','Aufgabe erledigt','ch',-1,1,1,'n8'],['f3','Stammgast','days',-1,7,1,'i5'],['f4','Treue Seele','days',-1,30,2,'t12'],['f5','Passmeister','pass',-1,100,3,'p4']]]];
const erO=([i,n,k,l,z,s,c])=>({i,n,k,l,z,s,c}),ERG=ERL.map(([t,l])=>[t,l.map(erO)]);let ERM=[],erReady=false,erNew=[],erKey='',erFl=0,erF={id:'',k:'best',l:-1,s:1},erDel='';
/* Der Erfolg gegen den Drachen bleibt unsichtbar, bis man ihn hat */
const erSee=a=>a.k!=='dr'||save.dr.w>0,erAll=()=>[...ERG.flatMap(q=>q[1]),...ERM].filter(erSee),erHas=a=>save.er.d.includes(a.i),erN=()=>erAll().filter(erHas).length,erV=a=>Math.max(0,Math.floor(+ERK[a.k].v(a.l)||0));
const erT=a=>{const q=ERK[a.k];if(a.k==='boss'&&a.l>=0)return'Besiege den Boss '+BOS[a.l].n+(a.z>1?' §-mal'.replace('§',tsd(a.z)):'');return(a.z===1&&q.o||q.t).replace('§',tsd(a.z))+(q.lv&&a.l>=0?' auf '+LV[a.l]:'')};
/* Erfolge vom Mod prüfen, bevor sie irgendwo auftauchen */
const erCl=q=>{const l=+q?.l,z=Math.floor(num(+q?.z||0,0,1e8)),n=String(q?.n||'').trim().slice(0,28);return q&&typeof q.i==='string'&&/^m\w{1,20}$/.test(q.i)&&Object.hasOwn(ERK,q.k)&&n&&z>0&&ERS[+q.s]?{i:q.i,n,k:q.k,l:ERK[q.k].lv&&[0,1,2].includes(l)?l:-1,z,s:+q.s,c:ERK[q.k].i}:null};
function erRead(d){const l=d?.l;ERM=(Array.isArray(l)?l:l&&typeof l==='object'?Object.values(l):[]).map(erCl).filter(Boolean).slice(0,100);erReady=true;erKey='';drawEr();listEr()}
/* Nach jedem Lauf allein oder online: eigene Zähler */
function erRun(p){erMax('sp',p.sp);erAdd('kn',p.kn);erAdd('gl',p.gl);erAdd('tr',p.tr);erAdd('ju',p.ju);if(p.fell)erAdd('fall',1);if(!p.pu&&L.l<3&&!EK?.br&&!EK?.dr)erMax('np',mOf(p));if(kind==='net'&&others().length)erAdd('net',1);
 const d=new Date,t=d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();if(save.er.c.day!==t){save.er.c.day=t;erAdd('days',1)}}
/* Prüft alles, was noch offen ist, schreibt die Belohnung gut und gibt die neuen Erfolge zurück */
function erCheck(){if(self.__t&&!self.__er)return[];const l=erAll().filter(a=>!erHas(a)&&erV(a)>=a.z);if(!l.length)return l;let c=0;for(const a of l){save.er.d.push(a.i);save.er.n.push(a.i);c+=ERS[a.s][1]}save.coins+=c;store();audio();sfx('win');return l}
const erSum=l=>l.reduce((n,a)=>n+ERS[a.s][1],0),erSay=l=>l.length===1?'Erfolg geschafft: '+l[0].n:l.length+' Erfolge geschafft'+(l.length<4?': '+l.map(a=>a.n).join(', '):'');
function erOver(){const l=erCheck();$('oer').textContent=l.length?erSay(l)+'. +'+tsd(erSum(l))+' Funken':''}
/* Alles, was nicht beim Laufen passiert: Tauschen, Freunde, Sammlung, Duelle */
setInterval(()=>{if(mode!=='menu'||banned||!$('toast').hidden)return;const l=erCheck();if(!l.length)return;if(view==='erf'){erNew.push(...save.er.n);save.er.n=[];store()}drawMenu();toast(erSay(l)+'!',{coins:erSum(l)})},1000);
/* Medaille: je schwerer, desto mehr Zacken. In der Mitte das Symbol */
function erIcon(c,id,s){const q=c.getContext('2d');c.width=c.height=168;q.translate(84,76);q.lineJoin='round';const C=[['#b9fff0','#3fbfa6','#1f6f68'],['#fff0a8','#f0b429','#8a5a10'],['#ffb3a0','#f0503c','#8a1c1c'],['#ffd3ff','#c04df0','#5a1690']][s],N='#1d0a27';
 for(const d of[-1,1]){q.beginPath();q.moveTo(d*8,30);q.lineTo(d*46,30);q.lineTo(d*50,86);q.lineTo(d*33,74);q.lineTo(d*18,88);q.closePath();q.fillStyle=C[2];q.fill();q.lineWidth=5;q.strokeStyle=N;q.stroke()}
 if(s===3){q.fillStyle='#ffd23f';q.beginPath();for(let i=0;i<32;i++){const w=i*TAU/32,r=i%2?56:74;q.lineTo(Math.cos(w)*r,Math.sin(w)*r)}q.closePath();q.fill();q.lineWidth=5;q.strokeStyle=N;q.stroke()}
 q.beginPath();const z=[0,12,8,0][s];if(!z)q.arc(0,0,60,0,TAU);else for(let i=0;i<=180;i++){const w=i*TAU/180,r=(s===1?60:58)+(s===1?4*Math.cos(w*z):8*Math.abs(Math.cos(w*z/2)));q.lineTo(Math.cos(w)*r,Math.sin(w)*r)}q.closePath();const g0=q.createLinearGradient(-40,-60,40,60);g0.addColorStop(0,C[0]);g0.addColorStop(1,C[1]);q.fillStyle=g0;q.fill();q.lineWidth=6;q.strokeStyle=N;q.stroke();
 q.beginPath();q.arc(0,0,45,0,TAU);const g1=q.createRadialGradient(-10,-14,4,0,0,46);g1.addColorStop(0,C[2]);g1.addColorStop(1,'#241038');q.fillStyle=g1;q.fill();q.lineWidth=3;q.strokeStyle='#ffffff55';q.stroke();
 const o=id[0]==='p'?null:art(id[0],+id.slice(1));if(o){const k=Math.min(66/o.width,66/o.height);q.shadowColor='#0009';q.shadowBlur=5;q.shadowOffsetY=3;q.drawImage(o,-o.width*k/2,-o.height*k/2,o.width*k,o.height*k)}
 else{const t=document.createElement('canvas');icon(t,'p',+id.slice(1));q.save();q.beginPath();q.arc(0,0,43,0,TAU);q.clip();q.drawImage(t,-48,-48,96,96);q.restore()}}
const erCard=a=>{const on=erHas(a),v=Math.min(erV(a),a.z),nw=erNew.includes(a.i);return`<li class="er ${on?'on':''}${nw?' nw':''}" data-s="${a.s}"><canvas data-er="${a.c}" data-s="${a.s}" aria-hidden="true"></canvas><div><b>${esc(a.n)}</b><span>${esc(erT(a))}</span>${on?`<small class="erd">Geschafft${nw?', neu!':''}</small>`:`<i class="chp" role="img" aria-label="Fortschritt"><i style="width:${v/a.z*100}%"></i></i><small>${tsd(v)} von ${tsd(a.z)}</small>`}</div><p><em>${ERS[a.s][0]}</em><b>${ERS[a.s][1]}</b><small>Funken</small></p></li>`};
function drawEr(){const o=save.er.n.length;$('ern').hidden=!o;$('ern').textContent=o;if(view!=='erf'||mode!=='menu')return;const l=erAll(),n=erN(),key=JSON.stringify([save.er.d,erNew,erFl,ERM,l.map(a=>erHas(a)?0:Math.min(erV(a),a.z))]);if(key===erKey&&$('verf').firstChild)return;erKey=key;
 const el=$('verf'),top=el.scrollTop,ok=a=>!erFl||(erFl===2)===erHas(a),gr=(t,x)=>{const y=x.filter(ok).sort((a,b)=>a.s-b.s),c=x.filter(erHas).length;return y.length?`<section class="cols"><div class="colt"><h3>${t}</h3><b>${c===x.length?'Komplett!':c+' von '+x.length}</b></div><ul class="ers">${y.map(erCard).join('')}</ul></section>`:''};
 const h=(ERM.length?gr('Besondere Erfolge',ERM.filter(erSee)):'')+ERG.map(([t,x])=>gr(t,x.filter(erSee))).join('');
 patch(el,`<div class="bar"><h2>Erfolge</h2><button class="x" data-v="start" data-k2="x" aria-label="Schließen">X</button></div><div class="colh"><b>${n} von ${l.length} geschafft</b><span>${n===l.length?'Alle geschafft, Wahnsinn!':'Bisher verdient: '+tsd(erSum(l.filter(erHas)))+' Funken. Die Belohnung bekommst du immer sofort.'}</span><i class="chp" role="img" aria-label="${n} von ${l.length}"><i style="width:${n/l.length*100}%"></i></i></div>
 <div class="row" id="erfl" role="group" aria-label="Anzeigen">${['Alle','Offen','Geschafft'].map((t,i)=>`<button data-ef="${i}" data-k2="f${i}" aria-pressed="${erFl===i}">${t}</button>`).join('')}</div>${h||`<p>${erFl===2?'Noch kein Erfolg. Der erste Lauf zählt schon!':'Hier ist nichts mehr offen.'}</p>`}`);
 for(const c of el.querySelectorAll('[data-er]'))erIcon(c,c.dataset.er,+c.dataset.s);el.scrollTop=top}
$('verf').addEventListener('click',e=>{const b=e.target.closest('button');if(b?.dataset.ef){erFl=+b.dataset.ef;drawEr()}});
/* Mod: eigene Erfolge */
const erBox=()=>`<div class="box" id="erbox"><h3>Eigener Erfolg</h3><p class="small">Alle Spieler sehen ihn sofort. Was sie vorher schon geschafft haben, zählt mit.</p><div class="f"><label>1. Name<input id="erna" maxlength="28" autocomplete="off"></label><label>2. Was wird gezählt?<select id="erk">${Object.entries(ERK).map(([k,q])=>`<option value="${k}">${q.n}</option>`).join('')}</select></label><label>3. Ziel<input id="erz" type="number" min="1" max="100000000" value="1000"></label></div>
<div id="erlw"><span class="lab">Auf welcher Stufe?</span><div class="row" id="erl">${[[-1,'Egal'],[0,'Leicht'],[1,'Normal'],[2,'Schwer']].map(([v,n])=>`<button data-el2="${v}">${n}</button>`).join('')}</div></div>
<span class="lab">4. Wie schwer ist er?</span><div class="row" id="ers">${ERS.map(([n,c],i)=>`<button data-es="${i}">${n}: ${c} Funken</button>`).join('')}</div><p id="erv"></p><div class="row"><button class="main" id="ergo"></button><button id="erab" hidden>Abbrechen</button></div><p id="erm" role="status"></p><h3>Deine Erfolge</h3><div id="erls"></div></div>`;
function erForm(){if(!$('erbox'))return;erF.k=$('erk').value;const lv=!!ERK[erF.k].lv;$('erlw').hidden=!lv;if(!lv)erF.l=-1;for(const b of $('erl').children)b.setAttribute('aria-pressed',+b.dataset.el2===erF.l);for(const b of $('ers').children)b.setAttribute('aria-pressed',+b.dataset.es===erF.s);
 const z=iv('erz',1e8),a={k:erF.k,l:erF.l,z};$('erv').innerHTML='So sehen es die Spieler: <b>'+esc($('erna').value.trim()||'Dein Name')+'</b>. '+(z?esc(erT(a)):'Gib ein Ziel ein')+'. Dein eigener Stand: '+tsd(erV(a))+'.';$('ergo').textContent=erF.id?'Änderung speichern':'Erfolg hinzufügen';$('erab').hidden=!erF.id;listEr()}
function listEr(){const el=$('erls');if(!el||view!=='mod')return;patch(el,ERM.length?ERM.map(a=>`<div class="fr"><span><b>${esc(a.n)}</b><small>${esc(erT(a))}. ${ERS[a.s][0]}, ${ERS[a.s][1]} Funken</small></span><button data-eed="${a.i}" data-k2="b${a.i}">Ändern</button><button data-edl="${a.i}" data-k2="d${a.i}">${erDel===a.i?'Wirklich löschen?':'Löschen'}</button></div>`).join(''):'<p>Noch keiner. Leg oben den ersten an.</p>')}
async function erClick(b){const d=b.dataset,msg=t=>$('erm').textContent=t;if(d.el2){erF.l=+d.el2;return erForm()}if(d.es){erF.s=+d.es;return erForm()}
 if(b.id==='erab'){erF.id='';$('erna').value='';msg('');return erForm()}
 if(d.eed){const a=ERM.find(q=>q.i===d.eed);if(!a)return;erF={id:a.i,k:a.k,l:a.l,s:a.s};$('erna').value=a.n;$('erk').value=a.k;$('erz').value=a.z;msg('');erForm();$('erbox').scrollIntoView({block:'start'});return $('erna').focus({preventScroll:true})}
 const put=l=>limit(db.doc('challenges/erfolge').set({l:l.map(({i,n,k,l,z,s})=>({i,n,k,l,z,s}))}));
 if(d.edl){if(erDel!==d.edl){erDel=d.edl;return listEr()}erDel='';if(erF.id===d.edl)erF.id='';try{await put(ERM.filter(a=>a.i!==d.edl));msg('Gelöscht. Wer ihn schon hatte, behält seine Funken.')}catch(e){msg('Das hat nicht geklappt. Versuch es noch einmal.')}return erForm()}
 if(b.id!=='ergo')return;if(!erReady)return msg('Die Erfolge werden noch geladen. Versuch es gleich noch einmal.');const n=$('erna').value.trim(),z=iv('erz',1e8);if(n.length<2)return msg('Gib dem Erfolg einen Namen.');if(!z)return msg('Gib ein Ziel ein, zum Beispiel 1000.');
 const old=ERM.find(a=>a.i===erF.id);if(!old&&ERM.length>=100)return msg('Mehr als 100 eigene Erfolge gehen nicht. Lösch zuerst einen.');const a={i:old?.i||'m'+Date.now().toString(36),n,k:erF.k,l:erF.l,z,s:erF.s};b.disabled=true;msg('Speichere…');
 try{await put(old?ERM.map(q=>q.i===a.i?a:q):[...ERM,a]);erF.id='';$('erna').value='';msg(old?'Geändert: '+n+'.':'Fertig! '+n+' ist jetzt für alle da.')}catch(e){msg('Das hat nicht geklappt. Versuch es noch einmal.')}b.disabled=false;erForm()}
/* ---------- Accounts, Sperren, Freunde ----------
   Ein Account ist ein Name, der fest an die Kennung (by) gebunden ist, die die Plattform jedem Absender aufstempelt.
   accounts/<Kennung> und bans/<Kennung> kann jeder lesen, aber nur die Seite des Besitzers schreibt. Neue Spieler melden
   ihren Wunschnamen in der Anwesenheit (acc), die Seite des Besitzers trägt ihn ein, sobald sie offen ist.
   Gesperrte werden von allen anderen Seiten ignoriert, eine veränderte Seite hilft ihnen also nicht.
   Freunde stehen im eigenen Spielstand und in der Anwesenheit (fr). Befreundet ist man, wenn beide sich gegenseitig listen. */
let uid0=null,accs={},accIdx=new Map,accReady=false,bans={},banned=false,lp=[],lKey='',accThen=null,frKey='',frDel='',plKey='',plSure='',take=false,takeAll=false,cFind=null;
save.fr=(Array.isArray(save.fr)?save.fr:[]).filter(f=>f&&typeof f.id==='string');save.no=Array.isArray(save.no)?save.no:[];if(save.acc&&typeof save.acc.n!=='string')save.acc=null;
const okId=i=>typeof i==='string'&&/^[\w\-.~:@+]{1,200}$/.test(i)&&!/^\.+$/.test(i),low=n=>n.toLowerCase(),okName=n=>typeof n==='string'&&/^[A-Za-zÄÖÜäöüß0-9_-]{3,12}$/.test(n)&&!rude(n)&&!/^(gast|namenlos|du|mod|admin|spieler)$/i.test(n);
const isBan=i=>{const b=i&&bans[i];return!!b&&(!b.until||b.until>Date.now())},okP=p=>!p.sameTab&&p.kind==='viewer'&&!isBan(p.by);
/* Wer einen Account hat, heißt immer so. Fremde Accountnamen kann niemand vortäuschen */
const nameP=p=>{const a=p.by&&accs[p.by];if(a)return nameOf(a.name);const n=nameOf(p.presence?.acc||p.presence?.n);return accIdx.has(low(n))?'Gast':n};
const nameId=i=>accs[i]?nameOf(accs[i].name):null;
function accHead(){const a=save.acc,ok=a&&uid0&&accs[uid0];$('accgo').hidden=!!a;$('accset').hidden=!WEB;$('pacc').hidden=!!WEB||!a||!uid0||!db;$('pacc').textContent=ok?'Account bestätigt':'Account wird bestätigt, sobald der Mod das Spiel offen hat'}
function openAcc(then){accThen=then||null;$('vacc').hidden=false;$('menu').inert=$('over').inert=true;$('acmsg').hidden=true;const n=String(save.nick||'').replace(/[^A-Za-zÄÖÜäöüß0-9_-]/g,'').slice(0,12);$('acin').value=n;$('acin').focus()}
function closeAcc(){$('vacc').hidden=true;$('menu').inert=$('over').inert=false;accThen=null;(save.acc?$('solo'):$('accgo')).focus({preventScroll:true})}
$('pskin').onclick=e=>{e.stopPropagation();view='inv';slot='p';all=false;drawMenu();$('vinv').scrollTop=0;($('vinv').querySelector('#drawer .it[aria-pressed=true]')||$('vinv').querySelector('.x')).focus();$('drawer').scrollIntoView({block:'nearest'})};
$('accset').onclick=()=>WEB?.account();$('accgo').onclick=()=>openAcc();$('acx').onclick=closeAcc;addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('vacc').hidden)closeAcc()});
$('acform').onsubmit=async e=>{e.preventDefault();const n=$('acin').value.trim(),say=t=>{$('acmsg').textContent=t;$('acmsg').hidden=false};
 if(n.length<3)return say('Der Name braucht mindestens 3 Zeichen.');if(!/^[A-Za-zÄÖÜäöüß0-9_-]+$/.test(n))return say('Nur Buchstaben, Zahlen, - und _ sind erlaubt.');if(!okName(n))return say('Dieser Name geht nicht. Such dir einen anderen.');
 const w=accIdx.get(low(n));if(w&&w!==uid0)return say('Diesen Namen gibt es schon.');
 if(WEB)try{await WEB.rename(n)}catch(x){return say('Diesen Namen gibt es schon. Such dir einen anderen.')}
 save.acc={n,ok:WEB?1:0};save.nick=n;store();const go=accThen;closeAcc();lobbySync();drawMenu();toast('Willkommen, '+n+'!');if(owner&&uid0)register(uid0,n);go?.()};
/* Gleicht den eigenen Account mit der Datenbank ab */
function accSync(){if(!uid0||!accReady)return;const a=accs[uid0],m=save.acc;
 if(a){if(!m||m.n!==a.name||!m.ok){save.acc={n:a.name,ok:1};save.nick=a.name;store()}}
 else if(m){const w=accIdx.get(low(m.n));if(m.ok||w){save.acc=null;save.nick='';store();toast(m.ok?'Der Mod hat deinen Namen zurückgesetzt. Such dir einen neuen aus.':'Der Name '+m.n+' ist schon vergeben. Such dir einen anderen aus.')}
  else if(owner)register(uid0,m.n)}
 if(mode==='menu')drawMenu()}
const regBusy=new Set,wiped={};let regQ=Promise.resolve();
function register(id,name){if(WEB||!owner||!accReady||!okId(id)||accs[id]||!okName(name)||wiped[id]===name||accIdx.has(low(name))||regBusy.has(id))return;regBusy.add(id);
 regQ=regQ.then(async()=>{const ref=db.doc('accounts/'+id);if(!accIdx.has(low(name))&&!(await limit(ref.get())).exists){await limit(ref.set({name,made:Date.now()}));if(!accs[id]){accs[id]={name};accIdx.set(low(name),id)}}}).catch(()=>{}).then(()=>setTimeout(()=>regBusy.delete(id),3000))}
function banCheck(){const b=!!uid0&&!owner&&isBan(uid0);if(b){const u=bans[uid0].until;$('batx').textContent=u?'Die Sperre endet am '+new Date(u).toLocaleString('de-DE',{dateStyle:'medium',timeStyle:'short'})+'.':'Die Sperre gilt für immer.'}
 if(b===banned)return;banned=b;$('vban').hidden=!b;if(b){cBack=false;view='start';$('vacc').hidden=true;askLv(null);menu();if(R)$('leave').click();$('menu').inert=true}else $('menu').inert=false}
const place=()=>DU&&!DU.end?'duell':mode==='play'?'lauf':mode==='chill'||cBack&&view!=='trade'?cR===HALLE?'halle':'garten':mode==='menu'&&view==='trade'?'markt':mode==='menu'&&view==='slots'?'slots':'menu';
/* Eigener Stand für die Lobby: Name, Ort und Freunde */
function lobbySync(){banCheck();if(!room?.presence||banned)return;const v={acc:save.acc&&(accReady||!db)?save.acc.n:null,at:place(),b:save.p,hm:scMine(),...wkMine(),pf:pfMine(),fr:[...save.fr].sort((a,b)=>!!a.ok-!!b.ok).map(f=>f.id).slice(0,40),...(WEB?{dm:duOut&&!duOut.no?{i:duOut.i,t:duOut.t,b:duOut.b,l:duOut.l}:null,dn:duNo}:{})};while(JSON.stringify(v).length>2600)v.fr.pop();
 scSelf();const k=JSON.stringify(v);if(k!==lKey){lKey=k;room.presence(v)?.catch?.(()=>{lKey=''})}}
setInterval(lobbySync,700);
/* Liegt der Tab im Hintergrund, meldet sich die Lobby nicht von selbst. So speichert der Mod trotzdem weiter */
setInterval(()=>{if(document.hidden&&room?.peers){lp=[...room.peers()];lobbyTick()}},2000);
const PLACE={duell:'Im Duell',garten:'Im Dachgarten',halle:'Im Auktionshaus',markt:'Im Tauschmarkt',lauf:'Im Lauf',slots:'An den Slots',menu:'Im Menü'},PORD=Object.keys(PLACE);
/* Orte, zu denen man einem Freund folgen kann */
const PGO={garten:'Zum Dachgarten',halle:'Zum Auktionshaus',markt:'Zum Tauschmarkt'};
const lOn=()=>lp.filter(p=>okP(p)&&okId(p.by)&&p.by!==uid0),frOf=p=>Array.isArray(p.presence?.fr)?p.presence.fr.slice(0,40):[];
/* Ort eines Spielers, bei mehreren offenen Fenstern der spannendste. null heißt offline */
const whereIs=id=>{const l=lOn().filter(p=>p.by===id).map(p=>PORD.indexOf(p.presence?.at)).map(i=>i<0?PORD.length-1:i);return l.length?PORD[Math.min(...l)]:null};
const asks=()=>uid0?[...new Set(lOn().filter(p=>frOf(p).includes(uid0)&&!save.fr.some(f=>f.id===p.by)&&!save.no.includes(p.by)&&!isBlk(p.by)).map(p=>p.by))]:[];
const nameOn=id=>{const n=nameId(id);if(n)return n;const p=lOn().find(p=>p.by===id);return p?nameP(p):save.fr.find(f=>f.id===id)?.n||'Gast'};
const told=new Set;
function lobbyTick(){if(uid0){let ch=false;for(const f of save.fr){const l=lOn().filter(p=>p.by===f.id&&Array.isArray(p.presence?.fr)),n=nameOn(f.id);if(n!=='Gast'&&n!==f.n){f.n=n;ch=true}if(l.length){const ok=l.some(p=>frOf(p).includes(uid0));if(ok!==!!f.ok){f.ok=ok;ch=true;if(ok){$('frmsg').hidden=true;toast(f.n+' und du seid jetzt Freunde!')}}}}if(ch)store();
  for(const i of asks())if(!told.has(i)&&mode!=='play'){told.add(i);toast(nameOn(i)+' möchte mit dir befreundet sein.')}}
 if(owner&&accReady)for(const p of lp)if(!p.sameTab&&p.kind==='viewer'&&p.by&&!isBan(p.by)&&typeof p.presence?.acc==='string')register(p.by,p.presence.acc);
 if(owner&&!WEB)for(const p of lOn())scPut(p.by,p.presence?.hm,banP(p),pfCl(p.presence?.pf),p.presence);seenTick();rkPay();drawRk();drawPv();drawDl();duInv();
 const n=asks().length;$('frn').hidden=!n;$('frn').textContent=n;drawFr();drawPl()}
function addFr(id,out){const say=t=>{out?.(t);$('frmsg').textContent=t;$('frmsg').hidden=false};if(id===uid0)return say('Das bist du selbst.');if(save.fr.some(f=>f.id===id))return say(nameOn(id)+' steht schon in deiner Liste.');if(save.fr.length>=40)return say('Du hast schon 40 Freunde. Entferne erst jemanden.');
 const ok=asks().includes(id);save.no=save.no.filter(i=>i!==id);save.blk=save.blk.filter(i=>i!==id);save.fr.push({id,n:nameOn(id),ok});store();say(ok?nameOn(id)+' und du seid jetzt Freunde!':'Anfrage an '+nameOn(id)+' verschickt. Sie kommt an, sobald ihr beide online seid.');lobbySync();lobbyTick()}
$('fradd').onsubmit=e=>{e.preventDefault();const n=low($('frin').value.trim());if(!n)return;const id=accIdx.get(n)||lOn().find(p=>low(nameP(p))===n&&n!=='gast')?.by;if(!id){$('frmsg').textContent=uid0?'Diesen Spieler gibt es nicht. Achte auf die genaue Schreibweise.':'Prüf deine Internetverbindung und versuch es noch einmal.';$('frmsg').hidden=false;return}$('frin').value='';addFr(id)};
const patch=(el,h)=>{const a=document.activeElement,k=a&&el.contains(a)?a.dataset.k2:'';el.innerHTML=h;if(k)(el.querySelector(`[data-k2="${CSS.escape(k)}"]`)||el.closest('[role=dialog]')?.querySelector('.x'))?.focus({preventScroll:true})};
function drawFr(){if(view!=='friends'||mode!=='menu')return;const q=asks(),l=save.fr.map(f=>({...f,w:f.ok?whereIs(f.id):null,b:isBan(f.id)})).sort((a,b)=>!!b.w-!!a.w||!!b.ok-!!a.ok||String(a.n).localeCompare(b.n)),on=[...new Set(lOn().map(p=>p.by))].filter(i=>!save.fr.some(f=>f.id===i)&&!q.includes(i)).slice(0,30),key=JSON.stringify([q.map(nameOn),l,on.map(nameOn),[...q,...on,...l.map(f=>f.id)].map(banOf),frDel,uid0]);if(key===frKey&&$('frl').firstChild)return;frKey=key;
 const row=(i,n,t,b,c='')=>`<div class="fr"><i class="${c}"></i><span><button class="bnr" data-b="${banOf(i)}" data-pv="${esc(i)}" data-k2="p${esc(i)}"><span class="bn">${esc(n)}</span></button><small>${t}</small></span>${b}</div>`,bt=(a,i,t,c='')=>`<button class="${c}" data-${a}="${esc(i)}" data-k2="${a}${esc(i)}">${t}</button>`;
 patch($('frl'),(uid0?'':'<div class="box"><p>Freunde sind gerade nicht erreichbar. Prüf deine Internetverbindung und versuch es noch einmal.</p></div>')+(q.length?`<div class="box"><h3>Anfragen</h3>${q.map(i=>row(i,nameOn(i),'möchte mit dir befreundet sein',bt('yes',i,'Annehmen','go')+bt('nope',i,'Ablehnen'),'on')).join('')}</div>`:'')+
 `<div class="box"><h3>Deine Freunde</h3>${l.length?l.map(f=>row(f.id,f.n||'Gast',f.b?'Gesperrt':!f.ok?'Anfrage offen':f.w?PLACE[f.w]:'Offline',(PGO[f.w]?bt('go',f.id,PGO[f.w],'go'):'')+bt('rem',f.id,frDel===f.id?'Wirklich entfernen?':'Entfernen'),f.b?'ban':f.w?'on':'')).join(''):'<p>Noch keine Freunde. Gib unten einen Namen ein oder such dir jemanden aus, der gerade online ist.</p>'}</div>`);
 patch($('fron'),`<div class="box"><h3>Gerade online</h3>${on.length?on.map(i=>row(i,nameOn(i),PLACE[whereIs(i)],bt('add',i,'Hinzufügen'),'on')).join(''):'<p>Sonst ist gerade niemand online.</p>'}</div>`)}
$('vfr').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.yes||d.add)return addFr(d.yes||d.add);if(d.nope){save.no=[d.nope,...save.no].slice(0,200);store();return lobbyTick()}
 if(d.rem){if(frDel!==d.rem)frDel=d.rem;else{frDel='';save.fr=save.fr.filter(f=>f.id!==d.rem);save.no=[d.rem,...save.no.filter(i=>i!==d.rem)].slice(0,200);store();lobbySync()}return lobbyTick()}
 if(d.go)goFr(d.go)});
function goFr(id){const w=whereIs(id);if(w==='garten'||w==='halle'){cFind={id,t:performance.now()};openChill(w==='halle'?HALLE:GARTEN)}else if(w==='markt'){view='trade';drawMenu();openTrade()}else{toast(nameOn(id)+' ist nicht mehr dort.');lobbyTick()}}
/* Spielerliste im Mod-Bereich */
function drawPl(){const el=$('plist');if(!el||view!=='mod'||!owner)return;const f=low($('psearch').value.trim()),ids=[...new Set([...Object.keys(accs),...lOn().map(p=>p.by),...lp.filter(p=>okId(p.by)).map(p=>p.by),...Object.keys(bans).filter(isBan)])].filter(i=>i!==uid0),
 l=ids.map(i=>({i,n:nameId(i)||(p=>p?nameP(p):bans[i]?.name||'Gast')(lp.find(p=>p.by===i)),a:!!accs[i],w:whereIs(i),b:isBan(i),u:bans[i]?.until})).filter(q=>low(q.n).includes(f)).sort((a,b)=>b.b-a.b||!!b.w-!!a.w||a.n.localeCompare(b.n)),key=JSON.stringify([l,plSure]);if(key===plKey&&el.firstChild)return;plKey=key;
 patch(el,l.length?l.slice(0,60).map(q=>{return`<div class="fr"><i class="${q.b?'ban':q.w?'on':''}"></i><span><b>${esc(q.n)}</b><small>${q.b?'Gesperrt '+(q.u?'bis '+new Date(q.u).toLocaleString('de-DE',{dateStyle:'medium',timeStyle:'short'}):'für immer'):(q.w?PLACE[q.w]:'Offline')+(q.a?'':', noch ohne Account')}</small></span>${q.b?`<button data-unban="${esc(q.i)}" data-k2="u${esc(q.i)}">Entsperren</button>`:`<button data-ban="${esc(q.i)}" data-d="1" data-k2="b1${esc(q.i)}">1 Tag sperren</button><button data-ban="${esc(q.i)}" data-d="7" data-k2="b7${esc(q.i)}">7 Tage</button><button data-ban="${esc(q.i)}" data-d="0" data-k2="b0${esc(q.i)}">${plSure==='b'+q.i?'Wirklich für immer?':'Für immer'}</button>`}${q.a?`<button data-wipe="${esc(q.i)}" data-k2="w${esc(q.i)}">${plSure==='w'+q.i?'Wirklich zurücksetzen?':'Name zurücksetzen'}</button>`:''}</div>`}).join('')+(l.length>60?'<p class="small">Es gibt noch mehr. Such oben nach einem Namen.</p>':''):'<p>'+(f?'Niemand gefunden.':'Noch keine Spieler. Sobald jemand einen Account erstellt, steht er hier.')+'</p>')}
async function modPl(d){try{if(d.ban){if(d.d==='0'&&plSure!=='b'+d.ban){plSure='b'+d.ban;return drawPl()}plSure='';const n=nameOn(d.ban);await limit(db.doc('bans/'+d.ban).set({until:+d.d?Date.now()+d.d*864e5:0,made:Date.now(),name:n}));toast(n+' ist gesperrt.')}
  if(d.unban){await limit(db.doc('bans/'+d.unban).delete());toast('Die Sperre ist aufgehoben.')}
  if(d.wipe){if(plSure!=='w'+d.wipe){plSure='w'+d.wipe;return drawPl()}plSure='';wiped[d.wipe]=accs[d.wipe]?.name;await limit(db.doc('accounts/'+d.wipe).delete());toast('Der Spieler muss sich jetzt einen neuen Namen aussuchen.')}}
 catch(e){toast('Das hat nicht geklappt. Versuch es noch einmal.')}drawPl()}
function drawCard(face,bg,p,look,n){const q=face.getContext('2d');g=q;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,240,280);g.setTransform(3.3,0,0,3.3,112,252);figure({x:0,y:0,h:52,ground:true,run:calm?.9:n/110,combo:0,...look});g=G;
 if(p===4||p===5||p>8){const w=bg.clientWidth,h=bg.clientHeight,d=Math.min(2,devicePixelRatio||1);if(w&&h){if(bg.width!==Math.round(w*d)||bg.height!==Math.round(h*d)){bg.width=Math.round(w*d);bg.height=Math.round(h*d)}const x=bg.getContext('2d');x.setTransform(d,0,0,d,0,0);(p===10?profDr:p===9?profGod:p===5?profTeam:prof27)(x,w,h,calm?2.4:n/1000)}}
 if(p===8)profGold(bg,calm?2.4:n/1000)}
/* Gold: Funkeln über dem Metall */
function profGold(bg,t){const w=bg.clientWidth,h=bg.clientHeight,d=Math.min(2,devicePixelRatio||1);if(!w||!h)return;const W1=Math.round(w*d),H1=Math.round(h*d);if(bg.width!==W1||bg.height!==H1){bg.width=W1;bg.height=H1}const x=bg.getContext('2d'),G0=g,t0=time;x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,w,h);g=x;time=t;try{for(let i=0;i<16;i++){const u=seedQ(i+1,2.1)*w,v=seedQ(i+1,4.3)*h,q=5+seedQ(i+1,1.3)*9;wink(u,v,q+2.4,i*1.7,'#8a520866');wink(u,v,q,i*1.7)}}finally{g=G0;time=t0}}
/* ---------- Bestenliste ----------
   Es zählen Meter. Die Liste läuft immer eine Woche, von Montag 0 Uhr bis Sonntag (deutsche Zeit), und fängt dann leer an.
   save.wk ist die laufende Woche {k Wochennummer, m beste Meter je Stufe}, save.lw die davor. scores/<Kennung>: s Rekorde,
   w und l dieselben zwei Wochen als [k,Leicht,Normal,Schwer], b Banner, pf Aussehen, cut (Werte) und at (Zeit) für alles,
   was der Mod entfernt hat. Im Web schreibt jeder seinen Eintrag selbst, sonst die Seite des Besitzers aus der Lobby (hm, wk, lw).
   v:2 heißt Meter, ältere Einträge waren Punkte und zählen nicht. */
const NOW=()=>WEB?.now?.()??Date.now(),WD=6048e5,W4=3456e5,BF=new Intl.DateTimeFormat('en-US',{timeZone:'Europe/Berlin',hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',second:'numeric'});
const bOff=t=>{const o={};for(const p of BF.formatToParts(t))o[p.type]=+p.value;return Date.UTC(o.year,o.month-1,o.day,o.hour,o.minute,o.second)-Math.floor(t/1000)*1000},wkAt=k=>{const l=k*WD+W4;return l-bOff(l-54e5)};
let wkC={k:0,a:0,b:0};const wkNow=()=>{const t=NOW();if(t<wkC.a||t>=wkC.b){const k=Math.floor((t+bOff(t)-W4)/WD);wkC={k,a:wkAt(k),b:wkAt(k+1)}}return wkC.k};
const wkArr=w=>[w?.k|0,...sc3(w?.m)],wkCl=a=>Array.isArray(a)?{k:Math.floor(num(a[0],0,1e6)),m:sc3(a.slice(1))}:{k:0,m:[0,0,0]};
/* Neue Woche? Dann rückt die alte eins weiter */
function wkRoll(){const k=wkNow(),w=save.wk;if(w?.k===k&&Array.isArray(w.m)){w.m=sc3(w.m);return}save.lw=w?.k===k-1?{k:k-1,m:sc3(w.m)}:save.lw?.k===k-1?save.lw:null;save.wk={k,m:[0,0,0]};store()}
const wkMine=()=>{wkRoll();return{wk:wkArr(save.wk),lw:wkArr(save.lw)}};
/* Meter der Woche k aus einem Eintrag oder aus der Lobby */
const wkOf=(o,k)=>o?.w?.k===k?o.w.m:o?.l?.k===k?o.l.m:[0,0,0],wkPr=p=>({w:wkCl(p?.wk),l:wkCl(p?.lw)});
let scores={},scReady=false,rkT=0,rkW=0,rkKey='',rkDel='';const scBusy=new Set,scAt={},scN=v=>Math.floor(num(+v||0,0,200000)),sc3=a=>[0,1,2].map(i=>scN(Array.isArray(a)?a[i]:0)),scCut=(o,i,v)=>!!o&&!!v&&o.cut[i].includes(v),scMine=()=>sc3(save.hs);
const banOf=i=>{if(i===uid0)return save.p;const p=lOn().find(p=>p.by===i);return p?banP(p):scores[i]?.b??seen[i]?.b??0};
/* Kurzprofil: Stufe, Zähler und Aussehen. Kommt aus der Lobby und wird bei den Rekorden mitgespeichert */
const pfMine=()=>({x:save.xp|0,r:save.runs|0,m:save.mc|0,d:save.dist|0,t:save.trades|0,a:save.auw|0,b:boW(),k:colN(),e:erN(),c:save.skin,f:save.f,h:save.h,o:PARTS.map(k=>save[k])});
const pfCl=q=>{if(!q||typeof q!=='object')return null;const n=(v,m)=>Math.floor(num(v,0,m));return{x:n(q.x,1e9),r:n(q.r,1e7),m:n(q.m,1e5),d:n(q.d,1e9),t:n(q.t,1e6),a:n(q.a,1e6),b:[0,1,2,3,4,5].map(i=>n(Array.isArray(q.b)?q.b[i]:0,1e5)),k:n(q.k,COLA.length),e:n(q.e,999),c:n(q.c,SKINS.length-1),f:n(q.f,1),h:n(q.h,HATS.length-1),o:PARTS.map((k,i)=>n(Array.isArray(q.o)?q.o[i]:0,RAR[k].length-1))}};
/* Was dieses Gerät schon gesehen hat, bleibt sichtbar, auch wenn der Spieler und der Mod offline sind.
   Einträge zählen nur für die eigene Anzeige und werden nie an andere weitergegeben. */
const SEEN='laternenlauf-seen2';let seen={};function seenLoad(){if(!WEB)try{const q=JSON.parse(localStorage.getItem(SEEN)||'{}');for(const i in q)if(okId(i)&&q[i]&&typeof q[i]==='object')seen[i]={n:nameOf(q[i].n),s:sc3(q[i].s),wk:wkArr(wkCl(q[i].wk)),lw:wkArr(wkCl(q[i].lw)),b:num(q[i].b,0,PROFS.length-1)|0,pf:pfCl(q[i].pf),reg:q[i].reg?1:0,at:+q[i].at||0}}catch(e){}}
/* Eine Woche aus der Lobby, aber nie weniger als schon gesehen */
const wkUp=(id,p,o,k)=>{const a=wkOf(wkPr(p),k),b=wkOf(wkPr(o),k);return[k,...a.map((v,i)=>scCut(scores[id],i,b[i])?v:Math.max(v,b[i]))]};
function seenTick(){let ch=false;for(const p of lOn()){const n=nameP(p);if(n==='Gast'||!p.presence?.acc)continue;const o=seen[p.by],v={n,s:sc3(p.presence.hm).map((q,i)=>o&&!scCut(scores[p.by],i,o.s[i])?Math.max(q,o.s[i]):q),wk:wkUp(p.by,p.presence,o,wkNow()),lw:wkUp(p.by,p.presence,o,wkNow()-1),b:banP(p),pf:pfCl(p.presence.pf),reg:accs[p.by]?1:0};if(o&&JSON.stringify({...v,at:o.at})===JSON.stringify(o))continue;seen[p.by]={...v,at:Date.now()};ch=true}
 if(ch){const k=Object.keys(seen);if(k.length>200)for(const i of k.sort((a,b)=>seen[a].at-seen[b].at).slice(0,k.length-200))delete seen[i];if(!WEB)try{localStorage.setItem(SEEN,JSON.stringify(seen))}catch(e){}}}
const seenOk=i=>{const q=seen[i];return!!q&&!isBan(i)&&(accs[i]||!q.reg&&q.n!=='Gast'&&!accIdx.has(low(q.n)))};
/* Neue Rekorde übernehmen, entfernte bleiben draußen */
const scNew=(id,h)=>{const o=scores[id];return sc3(h).map((v,i)=>scCut(o,i,v)?o.s[i]:Math.max(v,o?.s[i]||0))},wkNew=(id,p,k)=>{const o=scores[id],q=wkOf(o,k);return wkOf(p,k).map((v,i)=>scCut(o,i,v)?q[i]:Math.max(v,q[i]))};
/* Auf der Webseite trägt jeder seinen eigenen Rekord ein, sonst macht das die Seite des Besitzers */
function scPut(id,h,b,pf,pr){if(!(WEB?id===uid0:owner)||!scReady||!accs[id]||isBan(id)||scBusy.has(id)||!Array.isArray(h))return;const o=scores[id],k=wkNow(),q=wkPr(pr),s=scNew(id,h),w=[k,...wkNew(id,q,k)],l=[k-1,...wkNew(id,q,k-1)];if(!pf)pf=o?.pf||null;
 const same=o&&o.v&&o.b===b&&JSON.stringify([s,w,l])===JSON.stringify([o.s,wkArr(o.w),wkArr(o.l)]);if(!s.some(Boolean)&&!o||same&&(JSON.stringify(pf)===JSON.stringify(o.pf)||Date.now()-(scAt[id]||0)<60000))return;scBusy.add(id);scAt[id]=Date.now();
 limit(db.doc('scores/'+id).set({v:2,s,w,l,b,pf,cut:o?.cut||[[],[],[]],at:o?.at||[0,0,0]})).catch(()=>{}).then(()=>setTimeout(()=>scBusy.delete(id),2500))}
const scSelf=()=>{if((WEB||owner)&&uid0)scPut(uid0,scMine(),save.p,pfCl(pfMine()),wkMine())};
/* Hat der Mod einen eigenen Rekord entfernt, verschwindet er auch hier */
function scSync(){const o=uid0&&scores[uid0];if(!o)return;wkRoll();save.cut=sc3([]).map((q,i)=>+save.cut?.[i]||0);let ch=false;for(const i of[0,1,2])if(o.at[i]>save.cut[i]){save.cut[i]=o.at[i];ch=true;for(const m of[save.wk.m,save.lw?.m])if(m&&scCut(o,i,m[i]))m[i]=0;save.top=save.top.filter(v=>v[1]!==i||!scCut(o,i,v[0]));if(scCut(o,i,save.hs[i])){save.hs[i]=Math.max(0,...save.top.filter(v=>v[1]===i).map(v=>v[0]));save.best=Math.max(...save.hs)}}if(ch){store();if(mode==='menu')drawMenu()}}
/* Reihenfolge auf Stufe l in Woche k */
function rkRows(l,k=wkNow()){const m=new Map;for(const id in scores)if(accs[id]&&!isBan(id)){const v=wkOf(scores[id],k)[l];if(v)m.set(id,{id,n:nameId(id),v,b:scores[id].b})}
 for(const id in seen)if(id!==uid0&&seenOk(id)){const v=wkNew(id,wkPr(seen[id]),k)[l];if(v)m.set(id,{id,n:nameId(id)||seen[id].n,v,b:scores[id]?.b??seen[id].b})}
 for(const p of lOn()){const n=nameP(p);if(n==='Gast'||!p.presence?.acc)continue;const v=wkNew(p.by,wkPr(p.presence),k)[l];if(v)m.set(p.by,{id:p.by,n,v,b:banP(p)})}
 if(save.acc){const v=wkNew(uid0||'ich',wkPr(wkMine()),k)[l];if(v)m.set(uid0||'ich',{id:uid0||'ich',n:nameOf(save.acc.n),v,b:save.p,me:1})}return[...m.values()].sort((a,b)=>b.v-a.v||a.n.localeCompare(b.n))}
const wkD=k=>[wkAt(k)+432e5,wkAt(k+1)-432e5].map(t=>new Date(t).toLocaleDateString('de-DE',{day:'numeric',month:'numeric',timeZone:'Europe/Berlin'})).join(' bis ');
function drawRk(){if(view!=='rank'||mode!=='menu')return;const k=wkNow()-rkW,a=rkRows(rkT,k),z=rkPr(k)?.[rkT],top=rkW?5:50,key=JSON.stringify([a.slice(0,top+1),rkT,k,rkW,z,rkDel,owner,!!db,!!room,!!save.acc,a.findIndex(q=>q.me)]);if(key===rkKey)return;rkKey=key;for(const b of $('rkt').children)b.setAttribute('aria-pressed',+b.dataset.rk===rkT);for(const b of $('rkw').children)b.setAttribute('aria-pressed',+b.dataset.rw===rkW);
 const me=a.findIndex(q=>q.me);$('rke').innerHTML=rkW?`Die Top 5 der letzten Woche (${wkD(k)})`:`Neue Liste in <span data-cd="${wkC.b}">${left(wkC.b)}</span>`;$('rkm').textContent=!save.acc?'Erstelle auf der Startseite einen Account, dann stehst du hier auch.':me<0?rkW?'Du bist letzte Woche nicht auf '+LV[rkT]+' gelaufen.':'Du bist diese Woche noch nicht auf '+LV[rkT]+' gelaufen.':'Dein Platz auf '+LV[rkT]+': '+(me+1)+' von '+a.length;
 const any=z?.some(evAny);$('rkz').hidden=!any;$('rkz').innerHTML=any?`<h3>${rkW?'Das gab es zu gewinnen':'Das gibt es diese Woche zu gewinnen'}</h3><div>${z.map((x,i)=>`<div class="p${i+1}"><b><span class="md" aria-hidden="true">${i+1}</span>Platz ${i+1}</b><div class="tls">${evAny(x)?gift(x):'<span class="small">Kein Preis</span>'}</div></div>`).join('')}</div>`:'';paint($('rkz'));
 patch($('rkl'),a.length?a.slice(0,top).map((q,i)=>`<li class="bnr ${i<3?'p'+(i+1):''} ${q.me?'me':''}" data-b="${q.b}">${i<3?`<span class="md" aria-hidden="true">${i+1}</span>`:''}<span class="rn bn">${i+1} (${okId(q.id)&&q.id!=='ich'?`<button class="nm" data-pv="${esc(q.id)}" data-k2="p${esc(q.id)}">${esc(q.n)}</button>`:esc(q.n)})</span><span class="rs">${tsd(q.v)} m</span>${owner&&scores[q.id]?`<button data-rx="${esc(q.id)}" data-k2="x${esc(q.id)}">${rkDel===q.id?'Wirklich entfernen?':'Entfernen'}</button>`:''}</li>`).join(''):`<li class="bnr" data-b="0"><span class="rn">${rkW?'Letzte Woche ist hier niemand gelaufen.':'Noch kein Lauf diese Woche. Hol dir Platz 1!'}</span></li>`);
 $('rkh').textContent=!db||!room?'Die Rangliste ist gerade nicht erreichbar. Prüf deine Internetverbindung und versuch es noch einmal.':'Es zählen nur die Meter, und zwar der weiteste Lauf jedes Spielers. Jeden Montag um 0 Uhr geht es von vorne los.'+(any&&!rkW?' Preise bekommst du nach dem Wochenende, sobald du das Spiel öffnest. Hol sie dir in der Woche danach ab.':'')}
/* ---------- Preise für Platz 1 bis 3 ----------
   challenges/rangliste schreibt nur der Mod: on, p[Stufe][Platz] Belohnung, k Woche der letzten Änderung, last {on,p} was davor galt.
   So bekommen die Sieger der alten Woche ihren Preis auch dann, wenn der Mod inzwischen etwas geändert hat. */
let rkP=null,rkD=null,rkE={l:2,i:0},rkWin=null;
const rkCl=d=>({on:d?.on?1:0,p:[0,1,2].map(l=>[0,1,2].map(i=>evRw(d?.p?.[l]?.[i])))}),rkRead=d=>{rkP=d?{...rkCl(d),k:Math.floor(num(d.k,0,1e6)),last:d.last?rkCl(d.last):null}:null};
const rkPr=k=>{const o=rkP&&(rkP.k>k?rkP.last:rkP);return o?.on?o.p:null};
/* Wer letzte Woche auf dem Treppchen war, bekommt seinen Preis genau einmal */
function rkPay(){if(rkWin||mode!=='menu'||!popFree()||!scReady||!accReady||!chReady||!uid0||!accs[uid0])return;const k=wkNow()-1;if(save.rkGot===k||NOW()<wkC.a+12e4)return;const z=rkPr(k);if(!z)return;
 const w=[2,1,0].map(l=>[l,rkRows(l,k).findIndex(q=>q.me)]).filter(([l,i])=>i>=0&&i<3&&evAny(z[l][i]));if(!w.length)return;rkWin={k,w,x:w.map(([l,i])=>z[l][i])};
 $('wih').textContent=w.some(q=>!q[1])?'Du hast gewonnen!':'Du warst in den Top 3!';$('wit').innerHTML=w.map(([l,i])=>`<li><span class="md p${i+1}" aria-hidden="true">${i+1}</span><b>Platz ${i+1} auf ${LV[l]}</b><div class="tls">${gift(z[l][i])}</div></li>`).join('');paint($('wit'));$('vwin').hidden=false;$('menu').inert=true;audio();sfx('bell');$('wigo').focus()}
$('wigo').onclick=()=>{const q=rkWin;$('vwin').hidden=true;$('menu').inert=!!banned;rkWin=null;if(!q||save.rkGot===q.k)return;save.rkGot=q.k;const x=evPay(q.x);audio();sfx('spark',5);toast('Das gehört jetzt dir:',x);document.querySelector(view==='start'?'nav button':'#v'+view+' .x')?.focus({preventScroll:true})};
/* Mod: Preise einstellen */
const RKF=[['rpc','coins','Funken',1e6],['rpx','xp','XP',1e6],['rpw','w','Windstoß',99],['rpb','b','Glasglocke',99],['rpl','l','Flügelschlag',99]];
const rkBox=()=>`<div class="box" id="rkbox"><h3>Rangliste: Preise für Platz 1 bis 3</h3><p class="small">Die Rangliste läuft jede Woche von Montag bis Sonntag. Hier bestimmst du, was die ersten drei gewinnen. Die Preise gelten jede Woche, bis du sie änderst.</p><div class="row"><button data-ro="1">Preise an</button><button data-ro="0">Preise aus</button></div>
<span class="lab">1. Für welche Stufe?</span><div class="row">${LV.map((t,i)=>`<button data-rl="${i}">${t}</button>`).join('')}</div><span class="lab">2. Für welchen Platz?</span><div class="row">${[0,1,2].map(i=>`<button data-ri="${i}">Platz ${i+1}</button>`).join('')}</div>
<b id="rph"></b><div class="f">${RKF.map(([id,,n,m])=>`<label>${n}<input id="${id}" type="number" min="0" max="${m}" value="0"></label>`).join('')}</div><span class="lab">Gegenstände (höchstens 6)</span><div class="pick" id="rpi"></div>
<div class="row"><button id="rpcl">Diesen Platz ohne Preis</button><button id="rpal">Diese Stufe für alle Stufen übernehmen</button></div><div id="rpv"></div><button class="main" id="rpgo" style="justify-self:start">Preise speichern</button><p id="rpm" role="status"></p></div>`;
const rkIn=()=>{if(!$('rkbox')||!rkD)return;const o=rkD.p[rkE.l][rkE.i],x={items:o.items||[]};for(const[id,k,,m]of RKF)x[k]=iv(id,m);rkD.p[rkE.l][rkE.i]=evRw(x)};
function rkForm(fill){if(!$('rkbox'))return;if(!rkD)rkD=rkP?JSON.parse(JSON.stringify({on:rkP.on,p:rkP.p})):rkCl({on:1});const o=rkD.p[rkE.l][rkE.i],it=o.items||[];if(fill)for(const[id,k]of RKF)$(id).value=o[k]||0;
 for(const b of $('rkbox').querySelectorAll('[data-ro],[data-rl],[data-ri]')){const d=b.dataset;b.setAttribute('aria-pressed',d.ro?+d.ro===rkD.on:d.rl?+d.rl===rkE.l:+d.ri===rkE.i)}
 modPick('rpi','data-rg',i=>it.includes(i));
 $('rph').textContent='Platz '+(rkE.i+1)+' auf '+LV[rkE.l]+' bekommt:';$('rpv').innerHTML=rkD.on?LV.map((t,l)=>`<p><b>${t}:</b> ${rkD.p[l].map((x,i)=>(i+1)+'. '+esc(describe(x)||'kein Preis')).join(' / ')}</p>`).join(''):'<p><b>Preise sind aus.</b> Die Rangliste läuft trotzdem, es gibt nur nichts zu gewinnen.</p>'}
async function rkClick(b){const d=b.dataset,msg=t=>$('rpm').textContent=t;rkIn();
 if(d.ro)rkD.on=+d.ro;else if(d.rl)rkE.l=+d.rl;else if(d.ri)rkE.i=+d.ri;
 else if(d.rg){const o=rkD.p[rkE.l][rkE.i],l=o.items||[];if(!l.includes(d.rg)&&l.length>5)return msg('Höchstens 6 Gegenstände.');o.items=l.includes(d.rg)?l.filter(i=>i!==d.rg):[...l,d.rg]}
 else if(b.id==='rpcl')rkD.p[rkE.l][rkE.i]={};
 else if(b.id==='rpal'){rkD.p=[0,1,2].map(()=>JSON.parse(JSON.stringify(rkD.p[rkE.l])));rkForm(1);return msg('Übernommen. Vergiss nicht zu speichern.')}
 else if(b.id==='rpgo'){if(!chReady)return msg('Die Preise werden noch geladen. Versuch es gleich noch einmal.');b.disabled=true;msg('Speichere…');const k=wkNow(),v=rkCl(rkD),last=!rkP?null:rkP.k<k?{on:rkP.on,p:rkP.p}:rkP.last;try{await limit(db.doc('challenges/rangliste').set({...v,k,last}));msg(v.on?'Gespeichert. Gilt ab dieser Woche.':'Gespeichert. Preise sind aus.')}catch(e){msg('Speichern hat nicht geklappt. Versuch es noch einmal.')}b.disabled=false}
 if(b.id!=='rpgo')msg('');rkForm(1)}
$('vrk').addEventListener('click',async e=>{const b=e.target.closest('button'),d=b?.dataset;if(!d)return;if(d.rk){rkT=+d.rk;rkDel='';return drawRk()}if(d.rw){rkW=+d.rw;rkDel='';return drawRk()}if(!d.rx||!owner)return;if(rkDel!==d.rx){rkDel=d.rx;return drawRk()}
 rkDel='';const o=scores[d.rx],l=rkT,x=wkOf(o,wkNow()-rkW)[l];if(!o||!x)return drawRk();const no=a=>a.map((q,i)=>i===l&&q===x?0:q),put=(a,v)=>a.map((q,i)=>i===l?v:q);try{await limit(db.doc('scores/'+d.rx).set({v:2,s:no(o.s),w:[o.w.k,...no(o.w.m)],l:[o.l.k,...no(o.l.m)],b:o.b,pf:o.pf,cut:put(o.cut,[x,...o.cut[l]].slice(0,6)),at:put(o.at,Date.now())}));toast('Aus der Rangliste entfernt.')}catch(x){toast('Das hat nicht geklappt. Versuch es noch einmal.')}drawRk()});
function lobbyStart(){seenLoad();room?.onPeers?.(c=>{lp=c.peers;lobbyTick()},()=>{lp=[];lobbyTick()});if(!db)return;
 db.collection('accounts').onSnapshot(q=>{accs={};accIdx=new Map;for(const x of q.docs){const d=x.data();if(d&&typeof d.name==='string'){accs[x.id]=d;accIdx.set(low(d.name),x.id)}}if(!q.metadata?.fromCache)accReady=true;accSync();lobbyTick()},()=>{});
 db.collection('bans').onSnapshot(q=>{bans={};for(const x of q.docs)bans[x.id]={until:+x.data()?.until||0,name:nameOf(x.data()?.name)};banCheck();lobbyTick()},()=>{});
 db.collection('scores').onSnapshot(q=>{scores={};for(const x of q.docs){const d=x.data()||{},v=d.v===2;scores[x.id]={v,s:sc3(v?d.s:0),w:wkCl(v&&d.w),l:wkCl(v&&d.l),cut:[0,1,2].map(i=>v&&Array.isArray(d.cut?.[i])?d.cut[i].slice(0,6).map(scN):[]),at:[0,1,2].map(i=>+d.at?.[i]||0),b:num(+d.b||0,0,PROFS.length-1)|0,pf:pfCl(d.pf)}}if(!q.metadata?.fromCache)scReady=true;scSync();lobbyTick()},()=>{})}
/* ---------- Profilfenster ---------- */
const isBlk=i=>!!i&&save.blk.includes(i);let pvId=null,pvPf=null,pvKey='',pvSure=false,ovBack=null;
const ovOn=()=>!$('vpv').hidden||!$('vdm').hidden;
function ovSync(){const o=ovOn(),q=!$('vdu').hidden;$('vpv').inert=$('vdm').inert=q;for(const i of['menu','over','vchill'])$(i).inert=o||q||i==='menu'&&banned;if(o)for(const k in CK)CK[k]=0}
function ovShow(el){if(!ovOn())ovBack=document.activeElement;$('vpv').hidden=el!=='vpv';$('vdm').hidden=el!=='vdm';ovSync()}
function ovClose(){$('vpv').hidden=$('vdm').hidden=true;pvId=null;dmId=null;ovSync();if(ovBack?.isConnected)ovBack.focus({preventScroll:true});else if(mode==='menu')document.querySelector(view==='start'?'nav button':'#v'+view+' .x')?.focus({preventScroll:true});ovBack=null}
/* Solange ein Fenster offen ist, bekommt das Spiel dahinter keine Tasten */
addEventListener('keydown',e=>{if(!ovOn())return;if(mode==='play')return ovClose();e.stopImmediatePropagation();if(e.key==='Escape'){e.preventDefault();ovClose()}},true);
document.addEventListener('click',e=>{const b=e.target.closest?.('button,[data-pv]');if(!b?.dataset.pv)return;e.stopPropagation();e.preventDefault();openPv(b.dataset.pv)},true);
function openPv(id){if(!okId(id)||mode==='play')return;pvId=id;pvKey='';pvSure=false;$('pvm').hidden=true;ovShow('vpv');drawPv();$('pvx').focus()}
function drawPv(){if(!pvId||$('vpv').hidden)return;const id=pvId,me=id===uid0,l=lOn().find(p=>p.by===id&&p.presence?.pf)||lOn().find(p=>p.by===id),w=me?null:whereIs(id),q=scores[id],z=seen[id],pf=me?pfCl(pfMine()):pfCl(l?.presence?.pf)||q?.pf||z?.pf||null,hs=scNew(id,me?save.hs:l?.presence?.hm||z?.s),fr=save.fr.find(f=>f.id===id),ask=asks().includes(id),n=me?nameOf(save.nick):nameOn(id)!=='Gast'?nameOn(id):seenOk(id)?z.n:'Gast',b=banOf(id);
 pvPf=pf;const key=JSON.stringify([id,w,pf,hs,fr,ask,n,b,isBlk(id),isBan(id),pvSure,!!uid0]);if(key===pvKey)return;pvKey=key;$('pvc').dataset.p=b;$('pvn').textContent=n;$('pvw').textContent=me?'Das bist du':isBan(id)?'Gesperrt':w?'Online: '+PLACE[w]:'Offline';$('pvl').textContent=pf?'Stufe '+level(pf.x)+(boTit(pf.b)?', '+boTit(pf.b):''):'';
 $('pvs').innerHTML=[...LV.map((t,i)=>['Rekord '+t,hs[i],' m']),...(pf?[['Läufe',pf.r],['Beste Kombo',pf.m],['Meter',pf.d],['Trades',pf.t],['Auktionen gewonnen',pf.a],['Bosse besiegt',pf.b[0]+pf.b[1]+pf.b[2]+pf.b[3]],['Schwere Bosse',pf.b[2]],...(pf.b[3]?[['Unbekannter Boss',pf.b[3]]]:[]),...(pf.b[4]?[['Boss Rush geschafft',pf.b[4]]]:[]),...(pf.b[5]?[['???',pf.b[5]]]:[]),['XP',pf.x],...(pf.k?[['Sammlung',pf.k]]:[]),...(pf.e?[['Erfolge',pf.e]]:[])]:[])].map(([a,b,u=''])=>`<div><dt>${a}</dt><dd>${tsd(+b||0)}${u}</dd></div>`).join('');
 patch($('pva'),me||!uid0?'':(isBlk(id)?'':`<button class="main" data-pa="dm" data-k2="dm">Anschreiben</button>`+(fr?.ok?'<button disabled>Ihr seid Freunde</button>':fr?'<button disabled>Anfrage verschickt</button>':`<button data-pa="fr" data-k2="fr">${ask?'Freundschaft annehmen':'Freundschaft anfragen'}</button>`)+(fr?.ok&&PGO[w]&&mode==='menu'?`<button data-pa="go" data-k2="go">${PGO[w]}</button>`:''))+(WEB&&w&&mode!=='play'&&!isBlk(id)?`<button data-pa="du" data-k2="du" ${w==='duell'||duBusy()?'disabled':''}>${w==='duell'?'Ist gerade im Duell':'Zum Duell fordern'}</button>`:'')+`<button data-pa="blk" data-k2="blk">${isBlk(id)?'Nicht mehr blockieren':pvSure?'Wirklich blockieren?':'Blockieren'}</button>`)}
$('pvx').onclick=()=>ovClose();
$('pva').onclick=e=>{const a=e.target.closest('button')?.dataset.pa,id=pvId;if(!a||!id)return;const say=t=>{$('pvm').textContent=t;$('pvm').hidden=false};
 if(a==='dm')return openDm(id);if(a==='du'){ovClose();return duForm(id)}if(a==='fr')addFr(id,say);if(a==='go'){ovClose();return goFr(id)}
 if(a==='blk'){if(isBlk(id)){save.blk=save.blk.filter(i=>i!==id);say('Nicht mehr blockiert.')}else if(!pvSure){pvSure=true;say('Du siehst dann keine Nachrichten und Anfragen mehr von diesem Spieler.')}else{pvSure=false;save.blk=[id,...save.blk].slice(0,200);save.fr=save.fr.filter(f=>f.id!==id);say('Blockiert.');for(const c of[TC2,CC]){c.log=c.log.filter(m=>m.by!==id);chatDraw(c)}}store();lobbyTick()}pvKey='';drawPv()};
/* ---------- Private Nachrichten ----------
   Alle hören denselben Raum (POSTR), deshalb ist jede Nachricht Ende zu Ende verschlüsselt: jede Seite erzeugt beim Laden ein
   ECDH-Schlüsselpaar, k ist der öffentliche Teil. d = verschlüsselte Nachrichten {t Empfänger-Seite, i, v, c}, a = Quittungen.
   Eine Nachricht bleibt im eigenen Speicher und wird verschickt, bis der Empfänger sie quittiert. Der Verlauf liegt nur
   auf den Geräten der beiden. */
const POSTR='post-1',DLEN=200,b64=u=>btoa(String.fromCharCode(...new Uint8Array(u))),un64=t=>Uint8Array.from(atob(t),c=>c.charCodeAt(0)),TE=new TextEncoder,TD=new TextDecoder;
let D=null,dp=[],dJoin=false,dKey='',dKP=null,dPub='',dBusy=false,dAgain=false,dmId=null,dmDel=false,dAt=0,dmLK='';const dSec=new Map,dEnc=new Map,dBad=new Set;
const dStore=()=>'laternenlauf-post-'+uid0,dLoad=()=>{const o={};if(uid0)try{const q=JSON.parse(localStorage.getItem(dStore())||'{}');for(const i in q)if(okId(i)&&Array.isArray(q[i]?.l))o[i]={n:nameOf(q[i].n),u:+q[i].u||0,l:q[i].l.filter(m=>m&&typeof m.i==='string'&&typeof m.t==='string').slice(-60)}}catch(e){}return o};
/* Immer frisch lesen, damit zwei offene Tabs sich nichts überschreiben */
function dEdit(fn){const o=dLoad();fn(o);const k=Object.keys(o);if(k.length>60)for(const i of k.sort((a,b)=>(o[a].l.at(-1)?.s||0)-(o[b].l.at(-1)?.s||0)).slice(0,k.length-60))delete o[i];try{localStorage.setItem(dStore(),JSON.stringify(o))}catch(e){}return o}
const dSecret=async k=>{if(!dSec.has(k)){if(dSec.size>300)dSec.clear();dSec.set(k,(async()=>crypto.subtle.deriveKey({name:'ECDH',public:await crypto.subtle.importKey('raw',un64(k),{name:'ECDH',namedCurve:'P-256'},false,[])},dKP.privateKey,{name:'AES-GCM',length:256},false,['encrypt','decrypt']))())}return dSec.get(k)};
const dAad=(a,b)=>TE.encode(a+'>'+b);
async function dEnter(){if(D||dJoin||!uid0||!save.acc||banned||!room?.join||!self.crypto?.subtle)return;dJoin=true;try{if(!dKP){dKP=await crypto.subtle.generateKey({name:'ECDH',namedCurve:'P-256'},false,['deriveKey']);dPub=b64(await crypto.subtle.exportKey('raw',dKP.publicKey))}
  const m=await room.join(POSTR);D=m;dKey='';m.onPeers(c=>{if(D!==m)return;dp=c.peers;dTick()},()=>{if(D===m){D=null;dp=[]}});dTick()}catch(e){D=null}setTimeout(()=>dJoin=false,D?0:5000)}
const dOn=()=>dp.filter(p=>okP(p)&&okId(p.by)&&p.by!==uid0&&!isBlk(p.by)&&typeof p.presence?.k==='string'&&p.presence.k.length<120);
async function dTick(){if(!D||banned)return;if(dBusy){dAgain=true;return}dBusy=true;try{const on=dOn(),my=dp.find(p=>p.sameTab)?.peer,box=dLoad(),ack=[],got=[],ok=[];
  for(const p of on){const c=box[p.by],a=Array.isArray(p.presence.a)?p.presence.a.slice(0,60):[];for(const m of c?.l||[])if(m.me&&!m.ok&&a.includes(m.i))ok.push([p.by,m.i]);
   for(const e of Array.isArray(p.presence.d)?p.presence.d.slice(0,20):[]){if(!e||e.t!==my||typeof e.i!=='string'||e.i.length>20||typeof e.v!=='string'||typeof e.c!=='string'||e.c.length>1600)continue;const k=p.peer+e.i;if(dBad.has(k))continue;if(c?.l.some(m=>!m.me&&m.i===e.i)||got.some(q=>q.by===p.by&&q.i===e.i)){ack.push(e.i);continue}
    try{const o=JSON.parse(TD.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:un64(e.v),additionalData:dAad(p.by,uid0)},await dSecret(p.presence.k),un64(e.c)))),t=plainT(o.t,DLEN);if(t&&!rude(t))got.push({by:p.by,i:e.i,t,s:Math.min(Date.now(),+o.s||Date.now()),n:dName(p.by,c)});else dBad.add(k);ack.push(e.i)}catch(x){if(dBad.size>2000)dBad.clear();dBad.add(k)}}}
  if(got.length||ok.length){dEdit(o=>{for(const[id,i]of ok){const m=o[id]?.l.find(m=>m.me&&m.i===i);if(m)m.ok=1}for(const q of got){const c=o[q.by]??={n:q.n,u:0,l:[]};if(c.l.some(m=>!m.me&&m.i===q.i))continue;c.n=q.n;c.l.push({i:q.i,t:q.t,s:q.s});c.l=c.l.slice(-60);if(dmId!==q.by)c.u++}});
   const q=got.at(-1);if(q&&dmId!==q.by&&mode!=='play'){toast('Neue Nachricht von '+q.n);const b=document.createElement('button');b.textContent='Lesen';b.onclick=()=>{$('toast').hidden=true;openDm(q.by)};$('toast').append(b);audio();sfx('bell')}drawDm()}
  const out=[];let len=0;const now=dLoad();for(const p of on)for(const m of now[p.by]?.l||[]){if(!m.me||m.ok)continue;const k=m.i+p.presence.k;let e=dEnc.get(k);if(!e){const iv=crypto.getRandomValues(new Uint8Array(12));try{e={t:p.peer,i:m.i,v:b64(iv),c:b64(await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:dAad(uid0,p.by)},await dSecret(p.presence.k),TE.encode(JSON.stringify({t:m.t,s:m.s}))))}}catch(x){continue}if(dEnc.size>500)dEnc.clear();dEnc.set(k,e)}const z=JSON.stringify(e).length+1;if(len+z>2900)break;len+=z;out.push(e)}
  const v={k:dPub,d:out,a:ack.slice(0,40)},k=JSON.stringify(v);if(k!==dKey&&D){dKey=k;D.presence(v)?.catch?.(()=>{dKey=''})}}catch(e){}
 dBusy=false;if(dAgain){dAgain=false;setTimeout(dTick,30)}}
setInterval(()=>{if(banned){if(D){D.leave?.().catch?.(()=>{});D=null;dp=[]}return}if(document.hidden&&D?.peers)dp=[...D.peers()];D?dTick():dEnter();dBadge()},1200);
function dBadge(o=dLoad()){let n=0;for(const i in o)if(!isBlk(i))n+=o[i].u;$('dmn').hidden=$('cdm').hidden=!n;$('dmn').textContent=n;$('cdm').textContent='Nachrichten ('+n+' neu)'}
const dName=(id,c)=>{const n=nameOn(id);return n!=='Gast'?n:c?.n||seen[id]?.n||'Gast'};
function openDm(id){if(mode==='play')return;if(!save.acc){ovClose();return openAcc(()=>openDm(id))}dmId=id||null;pvId=null;dmDel=false;dmLK='';$('toast').hidden=true;$('dmhint').hidden=true;$('dmin').value='';ovShow('vdm');if(id)dEdit(o=>{if(o[id])o[id].u=0});drawDm();if(id){$('dmlog').scrollTop=1e6;$('dmin').focus()}else $('dmx').focus()}
function drawDm(){const o=dLoad();dBadge(o);if($('vdm').hidden)return;const id=dmId;$('dmback').hidden=!id;$('dmlist').hidden=!!id;$('dmchat').hidden=$('dmform').hidden=!id;$('dmh').textContent=id?dName(id,o[id]):'Nachrichten';
 if(!id){const l=Object.keys(o).filter(i=>o[i].l.length&&!isBlk(i)).sort((a,b)=>o[b].l.at(-1).s-o[a].l.at(-1).s),f=save.fr.filter(q=>!l.includes(q.id)),row=(i,t,u)=>`<div class="fr"><i class="${whereIs(i)?'on':''}"></i><span><button class="bnr" data-b="${banOf(i)}" data-dm="${esc(i)}" data-k2="d${esc(i)}"><span class="bn">${esc(dName(i,o[i]))}</span></button><small>${esc(t)}</small></span>${u?`<b class="un">${u} neu</b>`:''}</div>`,
   h=(!uid0?'<p>Nachrichten gehen gerade nicht. Prüf deine Internetverbindung und versuch es noch einmal.</p>':l.length?l.map(i=>{const m=o[i].l.at(-1);return row(i,(m.me?'Du: ':'')+m.t,o[i].u)}).join(''):'<p>Noch keine Nachrichten. Tippe im Chat, in der Bestenliste oder bei den Freunden auf einen Namen und dann auf „Anschreiben“.</p>')+(f.length?'<h3>Freunde anschreiben</h3>'+f.map(q=>row(q.id,whereIs(q.id)?PLACE[whereIs(q.id)]:'Offline',0)).join(''):'');
   if(h!==dmLK){dmLK=h;patch($('dmlist'),h)}return}
 const c=o[id],w=whereIs(id),el=$('dmlog'),key=JSON.stringify([id,c?.l,w,banOf(id),save.p,dmDel]);if(key===dmLK)return;dmLK=key;const end=el.scrollHeight-el.scrollTop-el.clientHeight<60;
 patch($('dmtop'),`<button data-pv="${esc(id)}" data-k2="pv">Profil ansehen</button>${c?.l.length?`<button data-dd="1" data-k2="dd">${dmDel?'Wirklich löschen?':'Verlauf löschen'}</button>`:''}`);
 el.textContent='';const p=document.createElement('p');p.textContent=(w?'Online: '+PLACE[w]+'. ':'Offline. Deine Nachricht kommt an, sobald ihr beide online seid. ')+'Nur ihr zwei könnt das hier lesen.';el.append(p);
 for(const m of c?.l||[]){const q=document.createElement('p'),t=document.createElement('span'),b=document.createElement('b');q.className='bnr'+(m.me?' my':'');q.dataset.b=m.me?save.p:banOf(id);b.className='bn';b.textContent=(m.me?'Du':dName(id,c))+': ';t.append(b,m.t);q.append(t);el.append(q);if(m.me){const k=document.createElement('small');k.textContent=m.ok?'Zugestellt':'Wartet auf Zustellung';el.append(k)}}if(end)el.scrollTop=1e6}
$('navdm').onclick=$('cdm').onclick=()=>openDm();$('dmx').onclick=()=>ovClose();$('dmback').onclick=()=>openDm();$('dmlist').onclick=e=>{const i=e.target.closest('button')?.dataset.dm;if(i)openDm(i)};
$('dmtop').onclick=e=>{if(!e.target.closest('[data-dd]'))return;if(!dmDel)dmDel=true;else{dmDel=false;const id=dmId;dEdit(o=>{delete o[id]})}drawDm()};
$('dmform').onsubmit=e=>{e.preventDefault();const id=dmId,t=plainT($('dmin').value,DLEN),say=x=>{$('dmhint').textContent=x;$('dmhint').hidden=!x};if(!id||!t)return;if(!self.crypto?.subtle)return say('Dein Browser kann keine verschlüsselten Nachrichten. Nimm bitte einen neueren.');
 if(rude(t))return say('Nicht gesendet: Da ist ein böses Wort drin. Schreib es bitte netter.');if(Date.now()-dAt<1000)return say('Nicht so schnell, warte kurz.');if((dLoad()[id]?.l||[]).filter(m=>m.me&&!m.ok).length>=20)return say('Es warten schon 20 Nachrichten. Warte, bis der Spieler online war.');
 say('');dAt=Date.now();dEdit(o=>{const c=o[id]??={n:dName(id),u:0,l:[]};c.l.push({i:uid(),t,s:dAt,me:1});c.l=c.l.slice(-60)});$('dmin').value='';drawDm();$('dmlog').scrollTop=1e6;dTick()};
/* ---------- Online ---------- */
let room=null,R=null,code='',netT=0,off=null;const net=t=>$('net').textContent=t;
const num=(v,a,b)=>typeof v==='number'&&isFinite(v)?Math.max(a,Math.min(b,v)):0;
const others=()=>peersNow.filter(okP).map(p=>{const q=p.presence||{};return{id:p.peer,n:nameP(p),c:SKINS[num(q.c,0,SKINS.length-1)|0][0],x:num(q.x,-1e3,1e7),y:num(q.y,-1e3,2e3),f:num(q.f,0,1)|0,hat:num(q.h,0,HATS.length-1)|0,o:Object.fromEntries(PARTS.map((k,i)=>[k,num(Array.isArray(q.o)?q.o[i]:0,0,RAR[k].length-1)|0])),h:q.d?28:52,wing:q.g===1?1:0,s:mOf({x:num(q.x,0,1e7)}),a:!!q.a,r:num(q.r,0,1e6)|0}});
const ghosts={};
$('join').onclick=async()=>{if(!save.acc)return openAcc(()=>$('join').click());const c=$('code').value.trim().toLowerCase().replace(/[^a-z0-9]/g,'');if(!c)return net('Denk dir einen Raumcode aus, zum Beispiel dach42.');
 $('join').disabled=true;net('Verbinde…');
 try{room=room||await cap('room');if(!room)throw 0;
  if(R)await R.leave();R=await room.join(c);code=c;round=0;
  await R.presence({n:nameOf(save.nick),c:save.skin,f:save.f,h:save.h,o:PARTS.map(k=>save[k]),a:false,r:0,s:0});
  R.onPeers(ch=>{peersNow=ch.peers;const o=others();
   if(R)net('Raum „'+code+'“: du'+(o.length?' und '+o.map(p=>p.n).join(', '):'. Warte auf Freunde')+'.');
   const top=Math.max(0,...o.filter(p=>p.a).map(p=>p.r));if(top>round&&(mode==='menu'&&view!=='trade'||mode==='over')){round=top;goNet()}
   if(mode==='over'&&kind==='net')ranks()},()=>{R=null;peersNow=[];$('lobby').hidden=true;net('Verbindung verloren.')});
  $('lobby').hidden=false}
 catch(e){net('Online geht hier gerade nicht. Prüf deine Internetverbindung und versuch es noch einmal.')}
 $('join').disabled=false};
$('leave').onclick=async()=>{const r=R;R=null;peersNow=[];$('lobby').hidden=true;net('Raum verlassen.');try{await r?.leave()}catch(e){}};
function goNet(){begin('net',hash(code+':'+round),round%3);send(true)}
/* Die Schwierigkeit steckt in der Rundennummer (Rest durch 3), so haben alle dieselbe Strecke */
function startNet(l){if(!R)return menu();round=(Math.floor(Math.max(round,...others().map(p=>p.r))/3)+1)*3+l;goNet()}
$('start').onclick=()=>askLv(startNet);
function send(a){const p=P[0];R?.presence({n:nameOf(save.nick),c:save.skin,f:save.f,h:save.h,o:PARTS.map(k=>save[k]),x:Math.floor(p.x),y:Math.round(p.y),d:p.h<40,g:p.wing>0?1:0,s:mOf(p),a,r:round})?.catch?.(()=>{})}
/* ---------- Gutscheine und Mod-Bereich ----------
   codes/<Prüfsumme>: für alle lesbar, nur der Besitzer schreibt. Der Klartext steht nur in secret/, das sieht nur der Besitzer.
   who zählt bei Codes mit Gesamtlimit, wer wie oft eingelöst hat. Nur die Seite des Besitzers trägt dort ein. */
const cap=async n=>{try{return WEB?WEB.use(n):self.claude?.use?await claude.use(n):null}catch(e){return null}};
let db=null,owner=false,codes=[],plain={},form={items:[]},del='';
save.red??={};save.wait??=[];if(!save.pid){save.pid=Array.from(crypto.getRandomValues(new Uint8Array(12)),b=>'abcdefghijklmnopqrstuvwxyz234567'[b&31]).join('');store()}
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const norm=t=>t.toUpperCase().replace(/[^A-Z0-9]/g,'');
const digest=async t=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('hashi-dash:'+norm(t)))),b=>b.toString(16).padStart(2,'0')).join('');
const total=d=>Object.values(d.who||{}).reduce((a,b)=>a+(+b||0),0);
const limit=(p,ms=10000)=>Promise.race([p,new Promise((_,no)=>setTimeout(()=>no(Error('zeit')),ms))]);
let toastT;function toast(t,x){$('toast').textContent=t;if(x){const d=document.createElement('div');d.className='tls';d.innerHTML=gift(x);$('toast').append(d);paint(d)}$('toast').hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>$('toast').hidden=true,5000)}
const item=id=>{const k=KINDS.find(q=>q[0]===id[0]),e=k?.[2][+id.slice(1)];return e&&e[1]?e:null};
const describe=x=>[x.coins&&x.coins+' Funken',x.xp&&x.xp+' XP',x.w&&x.w+'x Windstoß',x.b&&x.b+'x Glasglocke',x.l&&x.l+'x Flügelschlag',...(x.items||[]).map(i=>item(i)?.[0])].filter(Boolean).join(', ');
function grant(x){x=swapP(x);const n=(v,m)=>Math.floor(num(v,0,m));save.coins+=n(x.coins,1e6);save.xp+=n(x.xp,1e6);save.w+=n(x.w,99);save.b+=n(x.b,99);save.l+=n(x.l,99);
 for(const i of Array.isArray(x.items)?x.items:[])if(typeof i==='string'&&item(i)&&many(i)<999)save.own.push(i);store();if(mode==='menu')drawMenu()}
/* Warum ein Code nicht geht, oder leer */
function barred(d){if(d.off)return'Dieser Code ist gerade gestoppt.';if(d.until&&Date.now()>d.until)return'Dieser Code ist abgelaufen.';return''}
const keyOf=(h,d)=>h.slice(0,16)+'.'+d.made;
function pay(h,d){const k=keyOf(h,d);save.red[k]=(save.red[k]||0)+1;save.wait=save.wait.filter(w=>w.h!==h);won=swapP(d.r||{});grant(won);claims();return'Eingelöst! Du bekommst: '+describe(won)+'.'}
/* Offene Anfragen stehen in der eigenen Anwesenheit, die Seite des Besitzers liest sie */
const claims=()=>WEB?0:room?.presence?.({claims:save.wait.slice(0,8).map(w=>({p:save.pid,h:w.h,m:w.m,n:w.n}))})?.catch?.(()=>{});
let queue=Promise.resolve(),won=null;
function approve(c){return queue=queue.then(async()=>{const ref=db.doc('codes/'+c.h),sn=await limit(ref.get()),d=sn.exists&&structuredClone(sn.data());
 if(!d||d.made!==c.m||!d.max||barred(d))return d;d.who??={};const had=+d.who[c.p]||0;
 if(c.n!==had+1||c.n>d.per||total(d)>=d.max)return d;d.who[c.p]=c.n;await limit(ref.set(d));return d}).catch(()=>null)}
const busy=new Set;
function onClaims(peers){if(WEB||!owner)return;for(const p of peers){const l=p.presence?.claims;if(p.sameTab||isBan(p.by)||!Array.isArray(l))continue;
 for(const c of l.slice(0,8)){if(!c||!/^[0-9a-f]{64}$/.test(c.h)||!/^[a-z2-7]{12}$/.test(c.p)||!Number.isInteger(c.n))continue;const k=c.h+c.p+c.n;if(busy.has(k))continue;busy.add(k);approve(c).then(()=>setTimeout(()=>busy.delete(k),4000))}}}
const watching={};
function watch(h){if(watching[h]||!db)return;const stop=(t,x)=>{watching[h]?.();delete watching[h];save.wait=save.wait.filter(w=>w.h!==h);store();claims();if(t){toast(t,x);$('cmsg').textContent=t}};
 watching[h]=db.doc('codes/'+h).onSnapshot(sn=>{if(!save.wait.some(w=>w.h===h))return setTimeout(()=>{watching[h]?.();delete watching[h]});
  const d=sn.exists?sn.data():null;if(d&&(+d.who?.[save.pid]||0)>(save.red[keyOf(h,d)]||0)){const t=pay(h,d),x=won;return setTimeout(()=>stop(t,x))}
  if(sn.metadata?.fromCache)return;const bad=!d?'Den vorgemerkten Code gibt es nicht mehr.':barred(d)||(total(d)>=d.max?'Der Code wurde schon zu oft eingelöst.':'');if(bad)setTimeout(()=>stop(bad))},()=>{delete watching[h]})}
async function redeem(t){if(norm(t).length<4)return'Gib einen Code ein.';if(!db)return'Codes sind hier gerade nicht erreichbar. Prüf deine Internetverbindung und versuch es noch einmal.';
 try{const h=await digest(t),sn=await limit(db.doc('codes/'+h).get());if(!sn.exists)return'Diesen Code gibt es nicht.';
  let d=sn.data();const red=()=>save.red[keyOf(h,d)]||0;
  if(!WEB&&d.max&&(+d.who?.[save.pid]||0)>red())return pay(h,d);
  const bad=barred(d);if(bad)return bad;if(red()>=d.per)return'Du hast diesen Code schon eingelöst.';
  if(d.max&&total(d)>=d.max)return'Der Code wurde schon zu oft eingelöst.';
  /* Auf der Webseite zählt der Server mit und lehnt zu viele ab */
  if(WEB){if((+d.who?.[uid0]||0)<=red())try{await limit(WEB.claim(h))}catch(x){return'Der Code geht gerade nicht. Vielleicht war jemand schneller. Versuch es noch einmal.'}return pay(h,d)}
  if(!d.max)return pay(h,d);
  const c={p:save.pid,h,m:d.made,n:red()+1};
  if(owner){d=await approve(c);return d&&(+d.who?.[save.pid]||0)>red()?pay(h,d):'Das hat nicht geklappt. Versuch es noch einmal.'}
  if(!save.wait.some(w=>w.h===h)){save.wait.push({h,m:d.made,n:c.n});store()}claims();watch(h);
  return'Vorgemerkt! Dieser Code ist begrenzt und wird bestätigt, sobald der Mod das Spiel offen hat. Du bekommst dann: '+describe(d.r||{})+'.'}
 catch(e){return'Die Codes sind gerade nicht erreichbar. Versuch es gleich noch einmal.'}}
$('cform').onsubmit=async e=>{e.preventDefault();$('cgo').disabled=true;$('cmsg').textContent='Prüfe…';$('cwin').textContent='';won=null;const t=await redeem($('cin').value);$('cgo').disabled=false;if($('cmsg').textContent==='Prüfe…')$('cmsg').textContent=t;if(t.startsWith('Eingelöst')){$('cwin').innerHTML=gift(won||{});paint($('cwin'));$('cin').value='';audio();sfx('bell')}};
/* Mod-Bereich */

function drawMod(){if(!owner)return;$('vmod').innerHTML=`<div class="bar"><h2>Mod-Bereich</h2><button class="x" data-v="start" aria-label="Schließen">X</button></div><div id="mwrap"><div id="mnav" role="group" aria-label="Bereiche">${MODS.map(([t,l])=>`<b>${t}</b>`+l.map(([i,n,[k,j]])=>`<button data-mg="${i}"><canvas data-k="${k}" data-i="${j}"></canvas>${n}</button>`).join('')).join('')}</div><div>
<section data-ms="rang">${rkBox()}</section><section data-ms="los">${loBox()}</section><section data-ms="chal">${chBox()}</section><section data-ms="erf">${erBox()}</section><section data-ms="event">${evBox()}</section>
<section data-ms="geben"><div class="box"><h3>Mir selbst geben</h3><div class="f"><label>Funken<input id="gc" type="number" min="0" max="1000000" value="1000"></label><label>XP<input id="gx" type="number" min="0" max="1000000" value="0"></label><label>Windstoß extra<input id="gw" type="number" min="0" max="99" value="0"></label><label>Glasglocke extra<input id="gb" type="number" min="0" max="99" value="0"></label><label>Flügelschlag extra<input id="gl" type="number" min="0" max="99" value="0"></label></div><div class="row"><button id="gcgo">Mir geben</button></div><span class="lab">Boss testen: Er kommt bei deinem nächsten Lauf</span><div class="row"><button data-bot="0">Leichter Boss</button><button data-bot="1">Normaler Boss</button><button data-bot="2">Schwerer Boss</button><button data-bot="3">Unbekannter Boss</button></div><span class="lab">Endkampf testen: Dein nächster Lauf beginnt mitten im Kampf</span><div class="row"><button data-bek="1">Dunkelheit und Portal</button><button data-bek="2">2. Leben</button><button data-bek="3">3. Leben (Rage)</button><button data-bek="4">Kurz vor dem Sieg</button></div><span class="lab">Boss Rush testen: Er startet sofort</span><div class="row"><button data-bbr="0">Von vorn</button><button data-bbr="3">Ab Kuromu</button><button data-bbr="4">Sozoru</button><button data-bbr="6">Sozorus Zorn</button><button data-bbr="7">Kurz vor dem Ende</button></div><span class="lab">Geheimer Drache testen: Er startet sofort</span><div class="row"><button data-bdr="0">Mit Geschichte</button><button data-bdr="1">Körper</button><button data-bdr="2">Zeit</button><button data-bdr="3">Raum</button><button data-bdr="4">Kurz vor dem Sieg</button></div>
</div><div class="box"><h3>Gegenstände</h3><div class="row"><button id="tgive" aria-pressed="true">Mir geben</button><button id="ttake" aria-pressed="false">Mir wegnehmen</button></div><span class="lab" id="gtx"></span><div class="pick" id="gi"></div><div class="row"><button id="gall"></button></div></div>
</section><section data-ms="spieler"><div class="box"><h3>Spieler</h3><p class="small">Gesperrte können nicht mehr spielen, und alle anderen sehen sie nicht mehr.</p><input id="psearch" maxlength="12" autocomplete="off" aria-label="Spieler suchen" placeholder="Spieler suchen"><div id="plist"></div></div>
</section><section data-ms="code"><div class="box"><h3>Gutschein erstellen</h3><div class="f"><label>Code (leer = zufällig)<input id="nc" maxlength="40" autocomplete="off" spellcheck="false"></label><label>Funken<input id="nf" type="number" min="0" max="1000000" value="100"></label><label>XP<input id="nx" type="number" min="0" max="1000000" value="0"></label><label>Windstoß extra<input id="nw" type="number" min="0" max="99" value="0"></label><label>Glasglocke extra<input id="nb" type="number" min="0" max="99" value="0"></label><label>Flügelschlag extra<input id="nl" type="number" min="0" max="99" value="0"></label></div>
<span class="lab">Gegenstände im Gutschein (antippen zum Auswählen)</span><div class="pick" id="ni"></div>
<div class="f"><label>Einlösbar pro Spieler<input id="np" type="number" min="1" max="1000" value="1"></label><label>Einlösbar insgesamt (leer = unbegrenzt)<input id="nm" type="number" min="1" max="100000"></label><label>Gültig bis (leer = für immer)<input id="nu" type="datetime-local"></label></div>
<div class="row"><button data-days="1">1 Tag</button><button data-days="7">7 Tage</button><button data-days="30">30 Tage</button></div>
<button class="main" id="ngo" style="justify-self:start">Gutschein erstellen</button><p id="nmsg" role="status"></p></div>
<div class="box"><h3>Deine Gutscheine</h3><p class="small">Alle Codes gehen sofort, auch wenn du offline bist.</p><div id="mlist"></div></div></section></div></div>`;paint($('mnav'));modGo(MS);chDel='';chF.id='';listCh();$('chbox').oninput=chForm;erF.id='';erDel='';erForm();$('erbox').oninput=erForm;evDel='';paint($('evth'));evForm(1);listEv();ED.sel.clear();ED.it=[];ED.sure=0;edKey='';edPick();edList();$('edt').onchange=e=>{ED.to=e.target.value;ED.sel.clear();ED.sure=0;$('edm').textContent='';edDraw()};take=takeAll=false;plSure='';$('psearch').oninput=drawPl;chips();listCodes();drawPl();loD=null;loForm(1);$('lobox').oninput=()=>{loIn();loForm()};rkD=null;rkForm(1);$('rkbox').oninput=()=>{rkIn();rkForm()};$('vmod').querySelector('.x').focus()}
/* Seitenleiste: Gruppe, dann [Kennung, Name, Symbol] */
const MODS=[['Spieler',[['geben','Mir selbst geben',['$',0]],['spieler','Spieler',['f',0]]]],['Verschenken',[['code','Gutscheine',['z',5]]]],['Gewinne',[['rang','Rangliste',['h',4]],['chal','Challenge',['n',8]],['erf','Erfolge',['p',8]],['los','Lotterie',['q',0]]]],['Events',[['event','Event starten',['v',0]],['pass','Battle Pass',['v',2]]]]];
let MS='geben';function modGo(i){MS=i;for(const x of $('vmod').querySelectorAll('section[data-ms]'))x.hidden=x.dataset.ms!==i;for(const b of $('mnav').querySelectorAll('button')){const on=b.dataset.mg===i;b.setAttribute('aria-current',on);if(on)$('mnav').scrollTo({left:b.offsetLeft-60,top:$('mnav').scrollTop})}$('vmod').scrollTop=0}
/* Alle Auswahlen im Mod-Bereich: nach Seltenheit geordnet, mit Filter. on sagt, was schon ausgewählt ist, badge zeigt eine Zahl */
const PFR=[['','Alle'],['01','Gewöhnlich'],['2','Gold'],['3','Rare'],['4','Event'],['5','Ultra']],PF={};
function modPick(id,attr,on,list=ALLID(),badge){const el=$(id),f=PF[id]||={r:'',k:'',q:''},key=attr+list.join();let h=el.previousElementSibling;
 if(!h?.classList.contains('pf')){h=document.createElement('div');h.className='pf';h.dataset.pf=id;h.innerHTML=`<div class="row" role="group" aria-label="Nach Seltenheit filtern">${PFR.map(([v,n])=>`<button type="button" data-pr="${v}" ${v?`data-r="${v[v.length-1]}"`:''}>${n}</button>`).join('')}</div><div class="pf2"><select aria-label="Art">${[['','Alle Arten'],...KINDS].map(([k,n])=>`<option value="${k}">${n}</option>`).join('')}</select><input type="search" maxlength="20" autocomplete="off" placeholder="Name suchen" aria-label="Name suchen"></div>`;h.querySelector('select').value=f.k;h.querySelector('input').value=f.q;el.before(h);el.dataset.h=''}
 if(el.dataset.h!==key){el.dataset.h=key;el.innerHTML=PFR.slice(1).map(([v,n])=>{const l=list.filter(i=>v.includes(rarOf(i)));return l.length?`<b class="ph" data-ph="${v}"></b>`+l.map(i=>pickBtn(i,0,0,attr,badge?`<span class="cnt"></span>`:'')).join(''):''}).join('')||'<p>Du hast keine Gegenstände.</p>';paint(el)}
 for(const b of el.querySelectorAll('button')){const i=b.getAttribute(attr);b.setAttribute('aria-pressed',on(i));if(badge)b.querySelector('.cnt').textContent=badge(i)}pfRun(id)}
function pfRun(id){const el=$(id),f=PF[id],h=el.previousElementSibling,q=low(f.q.trim());for(const b of h.querySelectorAll('[data-pr]'))b.setAttribute('aria-pressed',b.dataset.pr===f.r);const n={};let all=0;
 for(const b of el.querySelectorAll('button')){const k=b.querySelector('canvas').dataset.k,v=b.dataset.r,ok=(!f.r||f.r.includes(v))&&(!f.k||f.k===k)&&(!q||low(b.title).includes(q));b.hidden=!ok;if(ok){all++;const g=PFR.findIndex(x=>x[0].includes(v)&&x[0]);n[PFR[g][0]]=(n[PFR[g][0]]||0)+1}}
 for(const b of el.querySelectorAll('.ph')){const c=n[b.dataset.ph];b.hidden=!c;b.textContent=PFR.find(x=>x[0]===b.dataset.ph)[1]+' ('+(c||0)+')'}
 let p=el.querySelector('.none');if(!all&&el.querySelector('button')){if(!p){p=document.createElement('p');p.className='none';p.textContent='Dazu passt nichts. Ändere den Filter.';el.append(p)}}else p?.remove()}
$('vmod').addEventListener('input',e=>{const h=e.target.closest('.pf');if(!h)return;const f=PF[h.dataset.pf];if(e.target.tagName==='SELECT')f.k=e.target.value;else f.q=e.target.value;pfRun(h.dataset.pf)});
function chips(){if(!$('ni'))return;const gl=take?mineIds():ALLID();modPick('gi',take?'data-take':'data-give',()=>false,gl,i=>many(i)+'x');$('tgive').setAttribute('aria-pressed',!take);$('ttake').setAttribute('aria-pressed',take);$('gtx').textContent=take?'Tippe einen Gegenstand an, um eins davon zu entfernen.':'Tippe einen Gegenstand an, um ihn dir zu geben.';$('gall').textContent=take?takeAll?'Wirklich alles entfernen?':'Alle Gegenstände entfernen':'Alle Gegenstände einmal geben';$('gall').disabled=take&&!gl.length;modPick('ni','data-put',i=>form.items.includes(i))}
function listCodes(){const el=$('mlist');if(!el)return;el.innerHTML=codes.length?codes.map(({h,d})=>{const st=d.off?'Gestoppt':d.until&&Date.now()>d.until?'Abgelaufen':d.max&&total(d)>=d.max?'Aufgebraucht':'Aktiv';
 return`<div class="code"><b>${esc(plain[h]||'(Code wird geladen)')}</b><div class="tls" style="justify-content:flex-start">${gift(d.r||{})}</div><span class="small">${st}. Pro Spieler ${+d.per}x. ${d.max?`Insgesamt ${total(d)} von ${+d.max} eingelöst.`:'Insgesamt unbegrenzt.'} ${d.until?'Gültig bis '+new Date(+d.until).toLocaleString('de-DE',{dateStyle:'medium',timeStyle:'short'})+'.':'Läuft nicht ab.'}</span><div class="row"><button data-copy="${h}">Kopieren</button><button data-off="${h}">${d.off?'Wieder aktivieren':'Stoppen'}</button><button data-del="${h}">${del===h?'Wirklich löschen?':'Löschen'}</button></div></div>`}).join(''):'<p>Noch keine Gutscheine. Erstelle oben den ersten.</p>';paint(el)}
const iv=(id,m)=>Math.floor(num(+$(id).value,0,m));
const rand=()=>'HASHI-'+Array.from(crypto.getRandomValues(new Uint8Array(8)),b=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[b&31]).join('').replace(/(.{4})/,'$1-');
async function create(){const msg=t=>$('nmsg').textContent=t,code=($('nc').value.trim()||rand()).toUpperCase();if(norm(code).length<4)return msg('Der Code braucht mindestens 4 Buchstaben oder Zahlen.');
 const x={coins:iv('nf',1e6),xp:iv('nx',1e6),w:iv('nw',99),b:iv('nb',99),l:iv('nl',99),items:[...form.items]};if(!describe(x))return msg('Such aus, was man bekommen soll.');
 const until=$('nu').value?new Date($('nu').value).getTime():0;if(until&&!(until>Date.now()))return msg('Das Enddatum liegt in der Vergangenheit.');
 $('ngo').disabled=true;msg('Speichere…');
 try{const h=await digest(code),ref=db.doc('codes/'+h);if((await limit(ref.get())).exists)msg('Diesen Code gibt es schon.');
  else{await limit(db.doc('secret/'+h).set({code}));await limit(ref.set({r:x,per:Math.max(1,iv('np',1000)),max:iv('nm',1e5),until,made:Date.now(),off:false,who:{}}));form.items=[];$('nc').value='';chips();msg('Fertig! Dein Code: '+code)}}
 catch(e){msg('Speichern hat nicht geklappt. Versuch es noch einmal.')}
 $('ngo').disabled=false}
$('vmod').addEventListener('click',async e=>{const b=e.target.closest('button');if(!b||!owner)return;const d=b.dataset;if(d.mg)return modGo(d.mg);if(d.pr!=null){const i=b.closest('.pf').dataset.pf;PF[i].r=d.pr;return pfRun(i)}
 if(b.id==='gcgo'){const x=swapP({coins:iv('gc',1e6),xp:iv('gx',1e6),w:iv('gw',99),b:iv('gb',99),l:iv('gl',99)});if(describe(x)){grant(x);toast('Du bekommst: '+describe(x))}}
 if(d.bbr)return brStart(+d.bbr);if(d.bdr)return drStart(+d.bdr);
 if(d.bek){boNext=3;ekFrom=+d.bek;toast('Der Endkampf wartet auf dich. Starte einen Lauf allein.')}
 if(d.bot){boNext=+d.bot;ekFrom=0;toast(boN(boNext)+' wartet auf dich. Starte einen Lauf allein.')}
 if(d.give){grant({items:[d.give]});chips();toast(item(d.give)[0]+': Du hast jetzt '+many(d.give)+'.',{items:[d.give]})}
 if(b.id==='tgive'||b.id==='ttake'){take=b.id==='ttake';takeAll=false;chips()}
 if(d.take&&many(d.take)){lose([d.take]);store();takeAll=false;chips();($('gi').querySelector(`[data-take="${d.take}"]`)||$('ttake')).focus({preventScroll:true});toast(item(d.take)[0]+' entfernt. Du hast noch '+many(d.take)+'.')}
 if(d.ban||d.unban||d.wipe)return modPl(d);
 if(b.id==='evhr'){audio();evPv=evPv?null:{t:evF.t,end:Date.now()+3e4};return evHr()}if(d.th&&evPv)evPv={t:+d.th,end:Date.now()+3e4};
 if(d.th||d.ex||d.eend||d.edel||d.eadd||b.id==='evmk')return modEv(b);
 if(b.closest('#edbox'))return edClick(b);if(b.closest('#chbox'))return chClick(b);if(b.closest('#erbox'))return erClick(b);if(b.closest('#rkbox'))return rkClick(b);if(b.closest('#lobox'))return loClick(b);
 if(b.id==='gall'&&take){if(!takeAll)takeAll=true;else{takeAll=false;lose([...save.own]);store();toast('Alle Gegenstände sind entfernt.')}chips()}
 else if(b.id==='gall'){grant({items:ALLID()});chips();toast('Du hast jeden Gegenstand einmal dazubekommen.')}
 if(d.put){form.items=form.items.includes(d.put)?form.items.filter(i=>i!==d.put):[...form.items,d.put];chips()}

 if(d.days){const t=new Date(Date.now()+d.days*864e5);$('nu').value=new Date(t-t.getTimezoneOffset()*6e4).toISOString().slice(0,16)}
 if(b.id==='ngo')create();
 const c=codes.find(q=>q.h===(d.copy||d.off||d.del));if(!c)return;
 try{if(d.copy){await navigator.clipboard.writeText(plain[c.h]);toast('Code kopiert.')}
  if(d.off)await(queue=queue.catch(()=>{}).then(()=>limit(db.doc('codes/'+c.h).update({off:!c.d.off}))));
  if(d.del){if(del!==c.h){del=c.h;listCodes()}else{del='';await limit(db.doc('codes/'+c.h).delete());await limit(db.doc('secret/'+c.h).delete());toast('Gutschein gelöscht.')}}}
 catch(x){toast(d.copy?'Kopieren geht hier nicht. Markiere den Code von Hand.':'Das hat nicht geklappt. Versuch es noch einmal.')}});
(async()=>{let u;[room,db,u]=await Promise.all([cap('room'),cap('db'),cap('user')]);uid0=await u?.id?.().catch(()=>null)||null;
 owner=!!db&&((await u?.isOwner?.().catch(()=>false))??false);$('navmod').hidden=!owner;STO.karte();lobbyStart();evStart();chStart();accHead();
 if(owner){db.collection('codes').onSnapshot(q=>{codes=q.docs.map(x=>({h:x.id,d:x.data()})).sort((a,b)=>b.d.made-a.d.made);listCodes()},()=>toast('Gutscheine sind gerade nicht erreichbar.'));
  db.collection('secret').onSnapshot(q=>{for(const x of q.docs)plain[x.id]=x.data().code;listCodes()},()=>{});
  room?.onPeers?.(c=>onClaims(c.peers),()=>{})}
 else if(!WEB&&db&&save.wait.length){for(const w of save.wait)watch(w.h);claims()}})();
/* ---------- Tauschmarkt ----------
   Alle treffen sich im selben Raum (MARKT), ganz ohne Code. Es läuft nur über die Anwesenheit (Feld tr).
   Anbieter: legt genau eine Sache aus (of). Der erste Interessent wird angenommen (b = seine Anfrage rq), bis dahin und
   danach entscheidet nur der Anbieter, wer dran ist. Solange b gesetzt ist, ist das Angebot für alle anderen gesperrt
   und der Anbieter kann es weder ändern noch schließen, nur ablehnen (no).
   Interessent: fragt mit w (wer), it (was), rq (Anfrage) an, legt Sachen und Funken hin und legt sich fest (ok).
   Nimmt der Anbieter an, hinterlegen beide (cm) und erst danach wird übergeben. n ändert sich bei jeder Änderung, eine
   Zusage gilt also nur für genau diesen Stand. Ein hinterlegter Tausch liegt in save.deal und geht nach einem Abbruch
   weiter, sobald beide wieder im Markt sind. */
const MARKT='hashi-tauschmarkt',SAY=['','Hallo!','Leg noch was drauf','Lieber etwas anderes','Zu viel für mich','Passt!','Danke!'];
save.done??=[];save.deal??=null;save.blk=Array.isArray(save.blk)?save.blk.filter(i=>typeof i==='string').slice(0,200):[];
const uid=()=>Date.now().toString(36)+Math.floor(Math.random()*46656).toString(36);
const T={of:null,b:null,bp:null,no:[],w:null,it:null,rq:null,in:false,g:[],c:0,ok:0,n:save.deal?.my||uid(),e:0,drop:0,gone:0};
let M=null,mp=[],mJoin=false,mErr='',mLeave=Promise.resolve(),mTimer=0,tSeen='';
const wanted=()=>view==='trade'&&mode==='menu'||!!save.deal;
const cleanIds=a=>(Array.isArray(a)?a:[]).slice(0,6).filter(i=>typeof i==='string'&&i.length<5&&item(i)&&!NOTR.includes(i));
const str=v=>typeof v==='string'?v.slice(0,40):null;
const seat=p=>{const t=p?.presence?.tr;return t&&typeof t==='object'&&typeof t.p==='string'?{id:p.peer,name:nameP(p),bn:banP(p),by:okId(p.by)?p.by:'',p:t.p.slice(0,20),of:cleanIds([t.of])[0]||null,b:str(t.b),no:Array.isArray(t.no)?t.no.slice(0,6):[],w:str(t.w),it:str(t.it),rq:str(t.rq),g:cleanIds(t.g),c:Math.floor(num(t.c,0,1e6)),ok:t.ok,cm:t.cm,n:String(t.n).slice(0,20),e:num(t.e,0,6)|0,d:Array.isArray(t.d)?t.d.slice(0,5):[]}:null};
const seats=()=>mp.filter(okP).map(seat).filter(q=>q&&q.p!==save.pid),myPeer=()=>mp.find(p=>p.sameTab)?.peer;
const mate=()=>T.of?T.b?seats().find(q=>q.id===T.bp&&q.rq===T.b&&q.w===myPeer()):null:T.w?seats().find(q=>q.id===T.w):null;
const seated=q=>!!q&&(T.of?q.rq===T.b:q.b===T.rq&&q.of===T.it);
const mineIds=()=>ALLID().filter(i=>save.own.includes(i)),tradeIds=()=>mineIds().filter(i=>!NOTR.includes(i));
const sigOf=q=>[[save.pid,T.n,[...T.g].sort().join('+'),T.c].join(':'),[q.p,q.n,[...q.g].sort().join('+'),q.c].join(':')].sort().join('|');
const tr=()=>({p:save.pid,of:T.of,b:T.b,no:T.no,w:T.w,it:T.it,rq:T.rq,g:T.g,c:T.c,ok:T.ok,cm:save.deal?.sig||0,n:T.n,e:T.e,d:save.done.slice(0,5)});
const pub=()=>{M?.presence({n:nameOf(save.nick),b:save.p,tr:tr(),m:TC2.mine})?.catch?.(()=>{})};
const touch=()=>{T.ok=0;T.n=uid()};
const reset=()=>{Object.assign(T,{of:null,b:null,bp:null,w:null,it:null,rq:null,in:false,g:[],c:0,e:0,drop:0,gone:0});touch()};
/* Interessent weg oder abgelehnt: das Angebot ist wieder für alle offen */
const free=()=>{T.b=T.bp=null;T.e=0;T.gone=0;touch()};
function lose(ids){for(const id of ids){const k=id[0],i=+id.slice(1);const at=save.own.indexOf(id);if(at>=0)save.own.splice(at,1);if(worn(k)===i&&!save.own.includes(id))save[k==='c'?'skin':k]=0}if(mode==='menu')dress(P[0])}
/* Warum gerade nicht getauscht werden kann, oder leer */
function snag(){if(T.c>save.coins)return'So viele Funken hast du nicht.';return T.g.some(i=>T.g.filter(q=>q===i).length>many(i))?'Du hast nicht genug davon.':''}
async function market(){if(M||mJoin||banned)return;mJoin=true;mErr='';drawTrade();
 try{await mLeave;room=room||await cap('room');if(!room)throw 0;const m=await room.join(MARKT);M=m;TC2.join=Date.now();pub();
  m.onPeers(c=>{if(M===m){mp=c.peers;chatHear(TC2,mp);tradeTick()}},()=>{if(M!==m)return;M=null;mp=[];clearInterval(mTimer);if(!save.deal)reset();if(wanted())setTimeout(()=>wanted()&&market(),2500);drawTrade()});
  clearInterval(mTimer);mTimer=setInterval(tradeTick,1000)}
 catch(e){M=null;mErr='Der Tauschmarkt geht hier gerade nicht. Prüf deine Internetverbindung und versuch es noch einmal.'}
 mJoin=false;closeMarket();drawTrade()}
/* Wer das Fenster schließt, zieht sein Angebot zurück und verlässt den Markt */
function closeMarket(){if(!M||wanted())return;reset();pub();const m=M;M=null;mp=[];clearInterval(mTimer);mLeave=new Promise(r=>setTimeout(async()=>{try{await m.leave()}catch(e){}r()},250))}
function tradeTick(){if(!M)return;let ch=false;const me=myPeer(),end=t=>{reset();toast(t);ch=true};
 /* kurze Verbindungslücken überbrücken, erst nach 5 Sekunden gilt jemand als weg */
 const away=()=>{T.gone||=Date.now();return Date.now()-T.gone>5000};
 if(save.deal){const d=save.deal,q=seats().find(x=>x.p===d.p);
  if(q){if(q.cm===d.sig||q.d.includes(d.sig)){const got={items:d.get,coins:d.gc};save.done=[d.sig,...save.done].slice(0,8);save.trades=(+save.trades||0)+1;save.deal=null;reset();grant(got);if(mode==='menu'){audio();sfx('bell')}toast(d.get.length||d.gc?'Tausch fertig! Du bekommst:':'Tausch fertig!',got);ch=true}
   else if(q.n!==d.n){save.deal=null;reset();grant({items:d.give,coins:d.c});toast('Der Tausch wurde abgebrochen. Du hast alles zurück.');ch=true}}}
 else if(me){let q=mate();
  if(T.of){
   if(T.b&&!q){const there=seats().some(x=>x.id===T.bp);if(there||away()){free();toast('Der Tausch wurde abgebrochen. Dein Angebot ist wieder offen.');ch=true}}else T.gone=0;
   if(!T.b){const x=seats().find(x=>x.w===me&&x.it===T.of&&x.rq&&!x.of&&!T.no.includes(x.rq));if(x){T.b=x.rq;T.bp=x.id;touch();q=mate();toast(x.name+' interessiert sich für dein Angebot.');sfx('go');ch=true}}}
  else if(T.w){
   if(!q){if(away())end('Dein Tauschpartner ist gegangen.')}
   else{T.gone=0;if(q.no.includes(T.rq))end(q.name+' hat abgelehnt.');
    else if(q.of!==T.it)end('Dieses Angebot gibt es nicht mehr.');
    else if(q.b===T.rq){if(!T.in){T.in=true;ch=true}}
    else if(T.in)end('Der Tausch wurde beendet.');
    else if(q.b)end('Jemand war schneller. Das Angebot ist gerade gesperrt.')}
   q=mate()}
  if(q){const sig=sigOf(q);if(T.ok&&(T.ok!==sig||!seated(q))){T.ok=0;ch=true}
   if(T.ok&&q.ok===sig&&!snag(q)){save.deal={sig,p:q.p,name:q.name,n:q.n,my:T.n,give:[...T.g],c:T.c,get:q.g,gc:q.c};lose(T.g);save.coins-=T.c;store();if(mode==='menu')drawMenu();pub();return tradeTick()}}}
 if(ch){pub();if(mode==='menu')drawMenu()}closeMarket();drawTrade()}
function openTrade(){tSeen='';chatNew(TC2);market();drawTrade();$('vtrade').querySelector('.x')?.focus()}
const LOCK='<svg class="lock" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11V8a5 5 0 0 1 10 0v3" fill="none" stroke="currentColor" stroke-width="2.6"/><rect x="4" y="10.5" width="16" height="11" rx="3" fill="currentColor"/></svg>';
function drawTrade(){if(view!=='trade'||mode!=='menu')return;const l=seats(),q=mate(),key=JSON.stringify([!!M,mJoin,mErr,l,T,save.deal,save.own,save.coins]);if(key===tSeen)return;tSeen=key;
 const el=$('mkt'),act=document.activeElement,keep=act&&el.contains(act)?act.id||act.dataset.tid:'',top=$('vtrade').scrollTop;
 const head='<div class="bar"><h2>Tauschmarkt</h2><button class="x" data-tid="x" data-v="start" aria-label="Schließen">X</button></div>';let h;
 const here=`<div class="box"><h3>Gerade im Markt</h3><div class="row"><span class="who bnr" data-b="${save.p}"><span class="bn">${esc(save.nick||'Gast')} (du)</span></span>${l.map(p=>`<${p.by?'button':'span'} class="who bnr" data-b="${p.bn}" ${p.by?`data-pv="${esc(p.by)}" data-tid="v${esc(p.id)}"`:''}><span class="bn">${esc(p.name)}</span></${p.by?'button':'span'}>`).join('')}</div></div>`;
 const says=`<div class="row">${SAY.map((t,i)=>i?`<button data-tid="e${i}" data-say="${i}" style="font-size:14px">${t}</button>`:'').join('')}</div>`;
 const side=(n,g,e,lock,mine)=>`<b>${n}</b><span class="bub">${SAY[e]||'…'}</span><div class="tray">${g.map((i,j)=>mine?`<button data-tid="u${j}" data-un="${i}" aria-label="${item(i)[0]} wieder wegnehmen">${itemTl(i)}</button>`:itemTl(i)).join('')||'<span>Noch nichts</span>'}</div>${lock?`<span class="fix">${LOCK}Festgelegt</span>`:''}`;
 if(save.deal)h=`<div class="box"><h3>Tausch mit ${esc(save.deal.name)} läuft</h3><p>Deine Sachen sind hinterlegt. Sobald ihr beide im Markt seid, wird übergeben.</p><p>Du bekommst:</p><div class="tls">${gift({items:save.deal.get,coins:save.deal.gc})||'Nichts'}</div><button data-tid="drop" data-t="drop">${T.drop?'Wirklich aufgeben und alles zurückholen?':'Tausch aufgeben'}</button></div>`;
 else if(!M)h=`<div class="box"><p role="status">${mErr||'Du betrittst den Markt…'}</p>${mErr?'<button data-tid="retry" data-t="retry">Noch einmal versuchen</button>':''}</div>`;
 else if(T.of&&!q)h=`<div class="box mid"><h3>Dein Angebot</h3><div class="tls big">${itemTl(T.of)}</div><p role="status">Warte auf jemanden, der tauschen möchte…</p><p class="small">Bleib hier im Markt. Wenn du das Fenster schließt, ist das Angebot weg.</p><button data-tid="shut" data-t="shut" ${T.b?'disabled':''}>Angebot zurückziehen</button></div>${here}`;
 else if(T.of){const sig=sigOf(q),ready=q.ok===sig,bad=snag(q),none=!q.g.length&&!q.c;
  h=`<div id="table"><div class="side ok">${side('Du gibst',T.g,T.e,1)}</div><div class="side ${ready?'ok':''}">${side(esc(q.name)+' gibt',q.g,q.e,ready)}<b>${q.c} Funken</b></div></div>
  <div class="box"><p role="status">${bad||(ready?none?esc(q.name)+' möchte es geschenkt haben.':esc(q.name)+' hat sich festgelegt. Nimmst du an?':esc(q.name)+' sucht noch aus…')}</p><div class="row"><button class="main" data-tid="ok" data-t="ok" ${!ready||bad?'disabled':''}>${ready&&none?'Verschenken':'Annehmen'}</button><button data-tid="no" data-t="no">Ablehnen</button></div><p class="small">Dein Angebot ist für alle anderen gesperrt und lässt sich nicht ändern, solange ${esc(q.name)} am Tisch sitzt.</p>${says}</div>`}
 else if(T.w&&!T.in)h=`<div class="box mid"><p role="status">Du setzt dich an den Tisch…</p><button data-tid="out" data-t="out">Abbrechen</button></div>`;
 else if(T.w&&q){const bad=snag(q);
  h=`<div id="table"><div class="side ${T.ok?'ok':''}">${side('Du gibst',T.g,T.e,T.ok,!T.ok)}<label class="lab">Funken (du hast ${+save.coins||0})<input id="tc" inputmode="numeric" maxlength="7" value="${T.c||''}" placeholder="0" ${T.ok?'disabled':''}></label></div><div class="side ok">${side(esc(q.name)+' gibt',q.g,q.e,1)}</div></div>
  <div class="box"><p role="status">${bad||(T.ok?'Festgelegt. Warte, ob '+esc(q.name)+' annimmt…':'Such aus, was du dafür gibst, und leg dich dann fest.')}</p><div class="row">${T.ok?'<button data-tid="undo" data-t="undo">Doch etwas ändern</button>':`<button class="main" data-tid="ok" data-t="ok" ${bad?'disabled':''}>${T.g.length||T.c?'Festlegen':'Als Geschenk anfragen'}</button>`}<button data-tid="out" data-t="out">Abbrechen</button></div>${says}
  <h3>Deine Sachen (bis zu 6)</h3><div class="pick">${tradeIds().map(i=>{const u=T.g.filter(x=>x===i).length,n=many(i);return pickBtn(i,u,T.ok||(!u&&T.g.length>5),`data-tid="p${i}" data-lay`,n>1?cnt(u,n):'')}).join('')||'<p>Du hast noch nichts zum Tauschen, aber Funken gehen auch.</p>'}</div><p class="small">Hast du etwas mehrfach, tippe öfter, um mehr davon hinzulegen. Tippe oben auf dem Tisch darauf, um es wieder wegzunehmen.</p></div>`}
 else{const of=l.filter(p=>p.of);
  h=`<div class="box"><h3>Angebote</h3>${of.length?`<div id="folk">${of.map(p=>{const had=many(p.of),e=item(p.of);return`<div class="guest ${p.b?'shut':''}">${p.by?`<button class="nm" data-pv="${esc(p.by)}" data-tid="n${esc(p.id)}">${esc(p.name)}</button>`:`<b>${esc(p.name)}</b>`}<div class="tls">${itemTl(p.of)}</div>${p.b?`<span class="fix">${LOCK}Gesperrt, tauscht gerade</span>`:`<button data-tid="s${esc(p.id)}" data-sit="${esc(p.id)}" data-it="${p.of}" aria-label="${e[0]} von ${esc(p.name)} eintauschen" >Eintauschen</button>${had?`<span class="have">Du hast schon ${had}</span>`:''}`}</div>`}).join('')}</div>`:'<p>Gerade bietet niemand etwas an. Mach du den Anfang!</p>'}</div>
  <div class="box"><h3>Selbst etwas anbieten</h3><p class="small">Tippe einen Gegenstand an. Er erscheint dann bei allen im Markt.</p><div class="pick">${tradeIds().map(i=>pickBtn(i,0,0,`data-tid="o${i}" data-offer`,cnt(many(i)))).join('')||'<p>Du hast noch nichts zum Anbieten. Kauf dir etwas im Shop oder löse einen Gutschein ein.</p>'}</div></div>${here}`}
 el.innerHTML=head+h;paint(el);$('vtrade').scrollTop=top;if(keep){const n=[...el.querySelectorAll('[data-tid],#tc')].find(x=>x.id===keep||x.dataset.tid===keep);if(n&&!n.disabled){n.focus({preventScroll:true});if(n.id==='tc')n.setSelectionRange(9,9)}else el.querySelector('.x').focus({preventScroll:true})}}
$('vtrade').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,q=mate();
 if(d.t==='retry')return market();
 if(d.t==='drop'&&save.deal){if(!T.drop)T.drop=1;else{const x=save.deal;save.deal=null;reset();grant({items:x.give,coins:x.c});toast('Du hast deine Sachen zurück.')}}
 else if(save.deal||!M)return;
 else if(d.offer&&!T.of&&!T.w&&tradeIds().includes(d.offer)){reset();T.of=d.offer;T.g=[d.offer]}
 else if(d.t==='shut'&&T.of&&!T.b)reset();
 else if(d.t==='no'&&T.b){T.no=[T.b,...T.no].slice(0,6);free()}
 else if(d.sit&&!T.of&&!T.w){const o=seats().find(p=>p.id===d.sit);if(!o||o.of!==d.it||o.b)return;reset();T.w=o.id;T.it=o.of;T.rq=uid()}
 else if(d.lay&&T.in&&!T.ok){const u=T.g.filter(i=>i===d.lay).length;if(u&&(u>=many(d.lay)||T.g.length>5))T.g=T.g.filter(i=>i!==d.lay);else if(u<many(d.lay)&&T.g.length<6)T.g=[...T.g,d.lay];touch()}
 else if(d.un&&T.in&&!T.ok){const a=T.g.indexOf(d.un);if(a>=0)T.g=T.g.filter((_,j)=>j!==a);touch()}
 else if(d.say&&q)T.e=+d.say;
 else if(d.t==='ok'&&seated(q)&&!snag(q)&&(!T.of||q.ok===sigOf(q)))T.ok=sigOf(q);
 else if(d.t==='undo'&&T.w)touch();
 else if(d.t==='out'&&T.w)reset();
 else return;
 pub();tradeTick()});
$('vtrade').addEventListener('input',e=>{if(e.target.id!=='tc'||T.ok||!T.in||save.deal)return;T.c=Math.min(save.coins,Math.floor(num(+e.target.value.replace(/\D/g,''),0,1e6)));touch();pub();tradeTick()});
if(save.deal)market();
/* ---------- Dachgarten: gemeinsamer Raum zum Herumlaufen und Reden ---------- */
/* Zwei Räume, gleiche Steuerung: der Dachgarten und das Auktionshaus. w Breite, off Hindernisse, spots Orte mit Knopf, at Startplatz */
const CW=2920,Y0=352,Y1=520,POND=[2060,445,165,42],FIRE=[2430,428,50,16];
const GARTEN={n:'Dachgarten',room:'hashi-dachgarten',w:CW,at:[150,430],off:[POND,FIRE],seats:[[330,478],[460,500],[590,478],[2300,440],[2350,494],[2500,494],[2560,440]],spots:[[1080,'slots','Slots spielen'],[1420,'trade','Zum Tauschmarkt'],[1760,'shop','Zum Shop'],[2100,'rank','Rangliste ansehen'],[2720,'halle','Zum Auktionshaus']]},
 HALLE={n:'Auktionshaus',room:'hashi-auktionshaus',w:1500,at:[650,440],off:[],seats:[[500,430],[600,430],[900,430],[1000,430],[460,490],[570,490],[930,490],[1040,490]],spots:[[120,'garten','Zum Dachgarten']]};
let cR=GARTEN;
/* Podest: x Mitte, dann je Platz x und Höhe der Oberkante */
const PODX=2100,POD=[[2100,266],[2006,284],[2194,298]];let podL=[],podW=0,podT=-1e9;
let C=null,cPeers=[],cJoin=false,cBack=false,cLeave=Promise.resolve(),cKey='',cSent=0,cCam=0,cS=1,cNear=null,cErr=false,cSeenT=0,cTry=0;
const me={x:150,y:430,d:1,run:0,pose:0,go:null,wave:0,stuck:0},CK={},cg={},bub={};
const cIn=()=>mode==='chill'||cBack;
function openChill(to=cR,at=to.at){if(to!==cR){leaveChill();cR=to;[me.x,me.y]=at;if(at===HALLE.at){me.x+=Math.random()*160-80;me.y+=Math.random()*70-20}/* nicht alle auf demselben Fleck */me.pose=0;cCam=-1e4;akSig='';$('ctop').querySelector('h2').textContent=to.n;$('vchill').setAttribute('aria-label',to.n);$('cx').setAttribute('aria-label',to.n+' verlassen');$('cmsgin').setAttribute('aria-label','Nachricht an alle hier')}$('ahp').hidden=to!==HALLE;cBack=false;view='start';mode='chill';paused=false;$('menu').hidden=$('over').hidden=true;$('vchill').hidden=false;$('sound').hidden=false;$('sound').className='chill';$('touch').className='';for(const k in CK)CK[k]=0;me.go=null;document.activeElement?.blur();audio();chatNew(CC);cKey='';for(const k in bub)delete bub[k];cWho();cEnter()}
async function cEnter(){if(C||cJoin||banned)return;cJoin=true;cErr=false;cWho();const to=cR;
 try{await cLeave;room=room||await cap('room');if(!room)throw 0;const m=await room.join(to.room);if(cR!==to){m.leave().catch(()=>{});cJoin=false;return cEnter()}C=m;cKey='';CC.join=Date.now();
  m.onPeers(c=>{if(C!==m)return;cPeers=c.peers;chatHear(CC,cPeers,(id,t)=>bub[id]={t,u:performance.now()+7000});cWho()},()=>{if(C!==m)return;C=null;cPeers=[];cWho();if(cIn())setTimeout(()=>cIn()&&cEnter(),2500)})}
 catch(e){C=null;if(cR!==to){cJoin=false;return cEnter()}cErr=true}
 cJoin=false;if(!cIn())leaveChill();cWho()}
function leaveChill(){if(!C)return;const m=C;C=null;cPeers=[];for(const k in cg)delete cg[k];cLeave=(async()=>{try{await m.leave()}catch(e){}})()}
const cOther=()=>cPeers.filter(p=>okP(p)&&p.presence&&typeof p.presence.x==='number').slice(0,40).map(p=>{const q=p.presence;return{id:p.peer,by:p.by,n:nameP(p),c:SKINS[num(q.c,0,SKINS.length-1)|0][0],f:num(q.f,0,1)|0,hat:num(q.h,0,HATS.length-1)|0,o:Object.fromEntries(PARTS.map((k,i)=>[k,num(Array.isArray(q.o)?q.o[i]:0,0,RAR[k].length-1)|0])),x:num(q.x,0,cR.w),y:num(q.y,Y0,Y1),d:q.d===-1?-1:1,pose:num(q.p,0,2)|0}});
let cwKey='';function cWho(){const o=cOther(),l=o.map(p=>p.n),nm=p=>okId(p.by)&&p.by!==uid0?`<button class="nm" data-pv="${esc(p.by)}">${esc(p.n)}</button>`:esc(p.n),h=cErr?'Du bist allein hier. Prüf deine Internetverbindung und versuch es noch einmal.':!C?'Verbinde…':l.length?'Hier: du, '+o.slice(0,6).map(nm).join(', ')+(l.length>6?' und '+(l.length-6)+' mehr':''):'Noch ist niemand sonst da. Lauf mit Klick oder Pfeiltasten herum.';if(h!==cwKey){cwKey=h;$('cwho').innerHTML=h}}
const cOff=([x,y,a,b],p)=>{const u=(p.x-x)/a,v=(p.y-y)/b,q=Math.hypot(u,v);if(q>=1)return false;const k=q<.01?[0,1]:[u/q,v/q];p.x=x+k[0]*a;p.y=y+k[1]*b;return true};
const cClamp=p=>{p.x=Math.max(40,Math.min(cR.w-40,p.x));p.y=Math.max(Y0,Math.min(Y1,p.y))};
function cTap(e){const x=e.clientX/cS+cCam,y=(e.clientY-cTop)/cS,t={x,y,sit:0};document.activeElement?.blur();const w=cOther().find(o=>okId(o.by)&&o.by!==uid0&&Math.abs(o.x-x)<32&&y>o.y-125&&y<o.y+6);if(w)return openPv(w.by);
 const pd=cR===GARTEN&&podL.find((q,i)=>Math.abs(POD[i][0]-x)<42&&y>POD[i][1]-112&&y<340);if(pd&&okId(pd.id))return openPv(pd.id);
 const s=cR.seats.find(q=>Math.abs(q[0]-x)<38&&Math.abs(q[1]-y)<24);if(s){t.x=s[0];t.y=s[1];t.sit=1}cClamp(t);for(const q of cR.off)cOff(q,t);me.go=t;me.stuck=0}
function cStep(d,n){if(cFind){const o=cOther().find(o=>o.by===cFind.id);if(o){me.x=o.x+(o.x>cR.w-140?-60:60);me.y=o.y;cClamp(me);for(const q of cR.off)cOff(q,me);me.go=null;me.pose=0;cFind=null}else if(n-cFind.t>8000)cFind=null}let vx=(CK.right|0)-(CK.left|0),vy=(CK.down|0)-(CK.up|0);if(vx||vy)me.go=null;
 if(me.go){const dx=me.go.x-me.x,dy=me.go.y-me.y,q=Math.hypot(dx,dy*1.4);if(q<5||me.stuck>.5){if(me.go.sit&&q<40)me.pose=1,me.x=me.go.x,me.y=me.go.y;me.go=null}else{vx=dx/q;vy=dy*1.4/q}}
 if(vx||vy){const ox=me.x,oy=me.y,q=Math.max(1,Math.hypot(vx,vy));me.pose=0;me.wave=0;me.x+=vx/q*250*d;me.y+=vy/q*180*d;for(const o of cR.off)if(cOff(o,me))me.y+=(me.y<o[1]?-1:1)*90*d;cClamp(me);if(Math.abs(vx)>.05)me.d=vx<0?-1:1;me.run+=11*d;me.w=1;me.stuck=Math.hypot(me.x-ox,me.y-oy)<20*d?me.stuck+d:0}else me.w=0;
 if(me.wave>0&&(me.wave-=d)<=0&&me.pose===2)me.pose=0;
 const near=me.y<400&&cR.spots.find(q=>Math.abs(q[0]-me.x)<105)||null;if(near!==cNear){cNear=near;$('cgoto').hidden=!near;if(near)$('cgoto').textContent=near[2]}
 if($('csit').getAttribute('aria-pressed')!==String(me.pose===1))$('csit').setAttribute('aria-pressed',me.pose===1);
 if(C&&n-cSent>90){const v={n:nameOf(save.nick),b:save.p,c:save.skin,f:save.f,h:save.h,o:PARTS.map(k=>save[k]),x:Math.round(me.x),y:Math.round(me.y),d:me.d,p:me.pose,m:CC.mine},k=JSON.stringify(v);if(k!==cKey){cKey=k;cSent=n;C.presence(v)?.catch?.(()=>{})}}}
const cChat=v=>{CC.open=v;chatDraw(CC);$('clog').scrollTop=1e6};$('cchat').onclick=()=>cChat(!CC.open);
$('cx').onclick=()=>menu();$('cgoto').onclick=()=>{if(!cNear)return;const v=cNear[1];if(v==='halle')return openChill(HALLE,[190,400]);if(v==='garten')return openChill(GARTEN,[2720,385]);cBack=true;view=v;menu();if(v==='trade')openTrade();if(v==='rank'){rkT=2;rkW=podW;rkDel='';drawRk();$('vrk').querySelector('.x').focus({preventScroll:true})}if(v==='slots')$('spin').focus({preventScroll:true})};
$('cwave').onclick=()=>{me.go=null;me.pose=2;me.wave=2};$('csit').onclick=()=>{me.go=null;me.pose=me.pose===1?0:1};
$('cbar').onsubmit=e=>{e.preventDefault();const bv=cR===HALLE&&akNow().ph==='bieten'?akChat($('cmsgin').value):0;if(bv){$('cmsgin').value='';$('cmsgin').blur();return akBid(bv)}const t=chatSend(CC,$('cmsgin'));if(t){bub.me={t,u:performance.now()+7000};$('cmsgin').blur()}};
const CKEY={ArrowUp:'up',KeyW:'up',ArrowDown:'down',KeyS:'down',ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right'};
addEventListener('keydown',e=>{if(mode!=='chill')return;const inp=e.target.matches?.('input');if(e.key==='Escape'){if(inp)e.target.blur();else if(CC.open)cChat(false);else menu();return}if(inp||e.ctrlKey||e.metaKey)return;
 if(e.key==='Enter'&&!e.target.matches?.('button')){e.preventDefault();$('cmsgin').focus();return}const k=CKEY[e.code];if(k&&!e.target.matches?.('.clog')){CK[k]=1;e.preventDefault()}});
addEventListener('keyup',e=>{const k=CKEY[e.code];if(k)CK[k]=0});addEventListener('blur',()=>{for(const k in CK)CK[k]=0});$('cmsgin').onfocus=()=>{for(const k in CK)CK[k]=0};
let cTop=0;
function cLamp(x,y,c='#ff6b57',k=1){glow(x,y,46*k,'#ffb52e','55');g.beginPath();g.ellipse(x,y,12*k,15*k,0,0,TAU);fill(c);g.fillStyle='#fff0b8aa';g.beginPath();g.ellipse(x,y+2,5*k,8*k,0,0,TAU);g.fill();rr(x-7*k,y-17*k,14*k,4*k,2);fill('#2c0d22');rr(x-7*k,y+13*k,14*k,4*k,2);fill('#2c0d22')}
function cStall(x,c1,c2,t){rr(x-92,214,10,126,3);fill('#4a2c2a');rr(x+82,214,10,126,3);fill('#4a2c2a');rr(x-88,232,176,60,4);fill('#2c1338');rr(x-100,288,200,52,8);fill('#8f5a42');rr(x-104,282,208,12,6);fill('#c98a6a');
 for(let i=0;i<8;i++){g.beginPath();g.moveTo(x-108+i*27,196);g.lineTo(x-81+i*27,196);g.lineTo(x-81+i*27,226);g.arc(x-94.5+i*27,226,13.5,0,Math.PI);g.closePath();fill(i%2?c1:c2)}txt(t,x,186,24,'#fff0b8','center')}
const cArt=(k,i,x,y,z)=>{const a=art(k,i),q=z/Math.max(a.width,a.height);g.drawImage(a,x-a.width*q/2,y-a.height*q/2,a.width*q,a.height*q)};
/* Die Top 3 auf Schwer. Solange diese Woche noch niemand gelaufen ist, stehen die Sieger der letzten Woche da */
function podTick(){const n=performance.now();if(n-podT<1000)return;podT=n;const k=wkNow();podL=rkRows(2,k).slice(0,3);podW=0;if(!podL.length){const l=rkRows(2,k-1).slice(0,3);if(l.length){podL=l;podW=1}}for(const q of podL){const p=q.me?null:lOn().find(p=>p.by===q.id&&p.presence?.pf);q.pf=q.me?pfCl(pfMine()):pfCl(p?.presence.pf)||scores[q.id]?.pf||seen[q.id]?.pf||null}}
function cPod(){podTick();const x=PODX;if(x<cCam-260||x>cCam+W+260)return;
 rr(x-156,92,312,232,10);fill('#4a2c2a');rr(x-148,100,296,224,6);g.fillStyle=lin(0,100,0,324,['#5b2a86','#8a2f6b']);g.fill();g.fillStyle='#ffffff14';for(let i=0;i<8;i++)g.fillRect(x-140+i*37,100,12,224);
 for(let i=0;i<8;i++){g.beginPath();g.moveTo(x-148+i*37,100);g.lineTo(x-111+i*37,100);g.arc(x-129.5+i*37,100,18.5,0,Math.PI);g.closePath();fill(i%2?'#ffd76b':'#ff6b57')}
 txt('Top 3 auf Schwer',x,142,23,'#fff0b8','center');txt(podL.length?podW?'Sieger der letzten Woche':'Diese Woche':'Noch niemand gelaufen',x,159,13,'#ffd76b','center');
 for(const i of[2,1,0]){const[u,v]=POD[i],q=podL[i],c=['#ffcf3f','#d5dbe8','#e39a5f'][i],e=['#c9801a','#8d97ad','#9a5426'][i];rr(u-46,v,92,342-v,6);fill(e);rr(u-46,v,92,9,5);fill(c);g.fillStyle='#ffffff22';g.fillRect(u-40,v+9,8,333-v);txt(String(i+1),u,v+(q?27:32),20,'#fff3e2','center');if(q)txt(tsd(q.v)+' m',u,v+42,13,'#fff3e2','center')}
 podL.forEach((q,i)=>{const[u,v]=POD[i],f=q.pf,up=!i&&!calm&&time%6<2.2;g.beginPath();g.ellipse(u,v+3,20,5,0,0,TAU);fill('#2c0d2255');g.save();g.translate(u,v+2);g.scale(i===2?-1.1:1.1,1.1);figure({x:0,y:0,h:52,ground:true,run:.01,pose:up?2:0,combo:0,c:SKINS[f?.c||0][0],f:f?.f||0,hat:f?.h||0,o:Object.fromEntries(PARTS.map((k,j)=>[k,f?.o[j]||0]))});g.restore()});
 podL.forEach((q,i)=>txt(q.n,POD[i][0],POD[i][1]-88,14,q.me?'#7ff0d2':['#ffd76b','#e3e8f2','#ffc49a'][i],'center'))}
function cScene(){
 /* Geländer und Boden */
 g.fillStyle='#5b3140';g.fillRect(0,296,CW,20);g.fillStyle='#8f5a42';g.fillRect(-60,250,CW+120,10);for(let x=-50;x<CW+60;x+=42){if(x<cCam-60||x>cCam+W+60)continue;g.fillRect(x,256,7,46)}
 g.fillStyle=lin(0,302,0,H,['#7a4a4a','#a3685a','#8c5650']);g.fillRect(-400,302,CW+800,H+300);g.strokeStyle='#5b314077';g.lineWidth=2;for(let i=0,y=302;y<H+160;i++,y+=16+i*4){g.beginPath();g.moveTo(-400,y);g.lineTo(CW+400,y);g.stroke();for(let x=-300+i%2*110;x<CW+300;x+=220)if(x>cCam-40&&x<cCam+W+40){g.beginPath();g.moveTo(x,y);g.lineTo(x,y+16+i*4);g.stroke()}}
 g.fillStyle='#1d0a27';g.fillRect(-900,-400,900,H+900);g.fillRect(CW,-400,900,H+900);
 /* Lichterkette */
 for(let i=0,x=20;x<CW;i++,x+=260){g.fillStyle='#4a2c2a';g.fillRect(x-5,96,10,210);g.strokeStyle='#2c0d22';g.lineWidth=3;g.beginPath();g.moveTo(x,104);g.quadraticCurveTo(x+130,168,x+260,104);g.stroke();if(x>cCam-300&&x<cCam+W+60)for(const u of[.25,.5,.75])cLamp(x+260*u,104+128*u*(1-u)+18+Math.sin(time*1.3+i+u*9)*2,['#ff6b57','#ffd76b','#7ff0d2'][(i+u*4|0)%3],.85)}
 /* Treppe */
 rr(70,186,120,118,[60,60,0,0]);fill('#2c0d22');rr(82,198,96,106,[48,48,0,0]);fill('#ffb48a');for(let i=0;i<4;i++){g.fillStyle=i%2?'#c98a6a':'#e0a080';g.fillRect(82,304-26+i*7,96,7)}txt('Treppe',130,178,20,'#fff0b8','center');
 /* Teehaus */
 g.fillStyle='#4a2c2a';g.fillRect(320,176,280,130);g.fillStyle='#ffcf8a';g.fillRect(334,190,252,74);for(let i=0;i<11;i++){g.fillStyle=['#7ff0d2','#ff6b57','#b9a2ff','#fff3e2'][i%4];rr(344+i*22,204,14,20,3);g.fill();rr(350+i*20,238,12,14,3);g.fill()}g.fillStyle='#4a2c2a';g.fillRect(334,226,252,5);
 rr(300,268,320,72,8);fill('#8e1f3f');rr(294,260,332,14,7);fill('#c98a6a');g.beginPath();g.moveTo(270,184);g.quadraticCurveTo(340,168,372,128);g.lineTo(548,128);g.quadraticCurveTo(580,168,650,184);g.closePath();fill('#1f8f8a');txt('Teehaus',460,164,24,'#fff0b8','center');for(const x of[350,430,520]){cArt('i',5,x,248,30);g.strokeStyle='#fff3e288';g.lineWidth=2;g.beginPath();g.moveTo(x-2,230);g.quadraticCurveTo(x+4+Math.sin(time*2+x)*3,222,x,212);g.stroke()}
 /* Kirschbaum */
 g.strokeStyle='#4a2c2a';g.lineCap='round';g.lineWidth=20;g.beginPath();g.moveTo(820,330);g.quadraticCurveTo(806,250,832,196);g.stroke();g.lineWidth=10;g.beginPath();g.moveTo(818,250);g.lineTo(770,196);g.moveTo(824,220);g.lineTo(882,176);g.stroke();for(const[x,y,q]of[[766,176,44],[826,146,56],[888,164,46],[800,196,36],[862,200,34]])dot(x,y,q,'#f2a7c3');for(const[x,y,q]of[[760,164,24],[820,130,32],[884,150,26],[852,180,18]])dot(x,y,q,'#ffd0e0');
 for(let i=0;i<9;i++){const y=(i*37+time*(26+i%3*8))%190,x=760+(i*47)%150+Math.sin(time+i)*16;g.beginPath();g.ellipse(x,170+y,4.5,2.5,time+i,0,TAU);fill('#ffd0e0')}
 /* Automaten */
 for(const x of[1010,1080,1150]){rr(x-30,206,60,134,10);fill('#8e1f3f');g.strokeStyle='#2c0d22';g.lineWidth=3;g.stroke();rr(x-23,222,46,40,6);fill('#2c0d22');cArt(...[['m',4],['r',4],['m',6]][(Math.floor(time*1.6)+x)%3],x,242,32);rr(x-23,272,46,8,4);fill('#ffd76b');dot(x+34,250,6,'#ffd76b');g.fillStyle='#c98a6a';g.fillRect(x+31,254,5,22);rr(x-20,294,40,26,5);fill('#5e1230')}txt('Drachenglück',1080,194,24,'#fff0b8','center');
 cStall(1420,'#b9a2ff','#fff3e2','Tauschmarkt');cArt('h',4,1370,264,34);cArt('r',4,1420,262,40);cArt('m',2,1470,264,34);
 cStall(1760,'#ff6b57','#7ff0d2','Marktstand');cArt('h',7,1708,266,38);cArt('i',6,1760,260,40);cArt('s',4,1812,264,36);
 cPod();
 /* Auktionshaus */
 {const x=2720;rr(x-130,140,260,166,6);fill('#7a1f3f');for(const u of[-118,-6,106])rr(x+u,140,12,166,0),fill('#4a2c2a');rr(x-46,196,92,110,[46,46,0,0]);fill('#2c0d22');rr(x-36,206,72,100,[36,36,0,0]);g.fillStyle=lin(0,206,0,306,['#ffcf3f','#c9801a']);g.fill();g.beginPath();g.moveTo(x-175,152);g.quadraticCurveTo(x-120,140,x-86,96);g.lineTo(x+86,96);g.quadraticCurveTo(x+120,140,x+175,152);g.closePath();fill('#c9801a');g.fillStyle='#ffcf3f';g.fillRect(x-90,92,180,8);txt('Auktionshaus',x,134,24,'#fff0b8','center');cLamp(x-86,190,'#ffd76b',.9);cLamp(x+86,190,'#ffd76b',.9)}
 /* Teich */
 {const[x,y,a,b]=POND;g.beginPath();g.ellipse(x,y,a-6,b-4,0,0,TAU);fill('#5a6a78');g.beginPath();g.ellipse(x,y-2,a-18,b-11,0,0,TAU);fill('#2f8fa0');g.save();g.clip();g.beginPath();g.ellipse(x-30,y-14,a*.6,b*.35,0,0,TAU);fill('#7fd8d855');for(let i=0;i<4;i++){const w=time*(.35+i*.07)+i*1.7,u=x+Math.cos(w)*(60+i*18),v=y+Math.sin(w)*(12+i*3),q=-Math.sin(w)<0?-1:1;g.save();g.translate(u,v);g.scale(q,1);g.beginPath();g.ellipse(0,0,13,5,0,0,TAU);fill(i%2?'#fff3e2':'#ff7a3d');poly(-11,0,-20,-6+Math.sin(time*8+i)*2,-20,6);fill(i%2?'#ffc9dd':'#ff7a3d');dot(-1,-1,3,i%2?'#ff6b57':'#fff3e2');g.restore()}g.restore();for(const[u,v]of[[-90,8],[70,-16],[100,10]]){g.beginPath();g.ellipse(x+u,y+v,15,6,0,.4,TAU);g.lineTo(x+u,y+v);fill('#3fae7a')}dot(x+72,y-20,4,'#ffc9dd')}
 for(const[x,y]of cR.seats){g.beginPath();g.ellipse(x,y+3,34,12,0,0,TAU);fill('#2c0d2255');g.beginPath();g.ellipse(x,y,32,11,0,0,TAU);fill('#5e1230');g.beginPath();g.ellipse(x,y-3,30,9,0,0,TAU);fill(x%3?'#ff6b57':'#b9a2ff')}
 if(me.go){g.strokeStyle='#7ff0d2';g.lineWidth=3;g.beginPath();g.ellipse(me.go.x,me.go.y,14+Math.sin(time*7)*3,6,0,0,TAU);g.stroke()}}
function cFire(){const[x,y]=FIRE;g.beginPath();g.ellipse(x,y+2,46,14,0,0,TAU);fill('#5a6a78');g.beginPath();g.ellipse(x,y-2,36,10,0,0,TAU);fill('#2c0d22');glow(x,y-30,130,'#ff7a1f','44');const w=Math.sin(time*9)*4;lick(x,y,46,64+w,w,'#e0243a');lick(x+3,y,32,46-w,-w,'#ff7a1f');lick(x-2,y,18,28+w,w/2,'#ffd23f')}
function cBubble(b,x,y,dx=0){g.font='700 15px Grandstander,"Trebuchet MS",sans-serif';const ln=[''];for(let w of b.t.split(' ')){while(g.measureText(w).width>190){let k=w.length;while(k>1&&g.measureText(w.slice(0,k)).width>190)k--;if(ln[ln.length-1])ln.push('');ln[ln.length-1]=w.slice(0,k);ln.push('');w=w.slice(k)}const q=ln[ln.length-1],t=q?q+' '+w:w;if(g.measureText(t).width>190)ln.push(w);else ln[ln.length-1]=t}
 const l=ln.filter(Boolean).slice(0,6),w=Math.max(...l.map(t=>g.measureText(t).width))+20,h=l.length*18+12,u=Math.max(cCam+w/2+6,Math.min(cCam+W-w/2-6,x+dx)),v=Math.max(h+8,y);rr(u-w/2,v-h,w,h,12);fill('#fff3e2');poly(x-7,v-1,x+7,v-1,x,v+9);fill('#fff3e2');g.fillStyle='#2c0d22';g.textAlign='center';l.forEach((t,i)=>g.fillText(t,u,v-h+20+i*18))}
function cDraw(){const w0=W,x0=camX,now=performance.now(),dp=cv.width/innerWidth,dock=$('cbar');if(now-cSeenT>250){cSeenT=now;cDock=dock.offsetHeight+(innerWidth<=620?cR===HALLE?$('ahp').offsetHeight+54:88:0)}
 const av=Math.max(120,innerHeight-cDock);cS=Math.max(av/H,innerWidth/cR.w);cTop=av-H*cS;
 try{W=innerWidth/cS;const aim=Math.max(0,Math.min(cR.w-W,me.x-W/2));cCam=Math.abs(aim-cCam)>1500?aim:cCam+(aim-cCam)*.12;cCam=Math.max(0,Math.min(Math.max(0,cR.w-W),cCam));camX=cCam*.6;
  g.setTransform(1,0,0,1,0,0);g.fillStyle=PAL[save.g][0];g.fillRect(0,0,cv.width,cv.height);g.setTransform(cS*dp,0,0,cS*dp,0,cTop*dp);sky();g.save();g.translate(-cCam,0);cR===HALLE?hScene():cScene();
  const l=cOther(),on=new Set(l.map(o=>o.id));for(const k in cg)if(!on.has(k)){delete cg[k];delete bub[k]}
  const all=[...cR===GARTEN?[{y:FIRE[1],fire:1}]:[],{...me,id:'me',n:nameOf(save.nick),mine:1,c:SKINS[save.skin][0],f:save.f,hat:save.h,o:outfit()}];
  for(const o of l){const q=cg[o.id]||={x:o.x,y:o.y,run:0,w:0},dx=o.x-q.x,dy=o.y-q.y;if(Math.hypot(dx,dy)>500){q.x=o.x;q.y=o.y}else{q.x+=dx*.14;q.y+=dy*.14}q.w=Math.hypot(dx,dy)>4;if(q.w)q.run+=.18;all.push({...o,x:q.x,y:q.y,w:q.w,run:q.run})}
  all.sort((a,b)=>a.y-b.y);const pose=[];
  for(const a of all){if(a.fire){cFire();continue}const k=1.2+(a.y-Y0)/(Y1-Y0)*.4;if(a.x<cCam-90||a.x>cCam+W+90)continue;g.beginPath();g.ellipse(a.x,a.y+1,20*k,6*k,0,0,TAU);fill('#2c0d2255');g.save();g.translate(a.x,a.y);g.scale(a.d*k,k);
   figure({x:0,y:a.f===1&&a.pose===2?-Math.abs(Math.sin(time*8))*8:0,h:52,ground:true,run:a.w?a.run:.01,pose:a.w?null:a.pose,combo:0,c:a.c,f:a.f,hat:a.hat,o:a.o});g.restore();pose.push([a,k])}
  for(const[a,k]of pose){const y=a.y-(a.pose===1&&!a.w?52:76)*k;txt(a.mine?a.n+' (du)':a.n,a.x,y,15,a.mine?'#7ff0d2':a.c,'center')}
  for(const[a,k]of pose){const b=bub[a.id];if(b&&b.u>now)cBubble(b,a.x,a.y-(a.pose===1&&!a.w?52:76)*k-22);else if(b)delete bub[a.id]}if(cR===HALLE&&hScene.say)cBubble({t:hScene.say[0]},hScene.say[1],hScene.say[2],-55);
  g.restore()}finally{W=w0;camX=x0}}
let cDock=64;
/* ---------- Auktionshaus ----------
   Jede volle Stunde kommen zwei goldene Stücke unter den Hammer. Niemand leitet die Auktion: Welche Stücke es sind und wo der
   Händler gerade ist, rechnet jede Seite aus der Uhr des Servers und den Geboten aus, also sehen alle dasselbe.
   Gebote: jeder schreibt nur seine eigenen {b:[[Betrag, Zeit], …]} an dieselbe Stelle wie beim Duell (WEB.duel), sie bleiben also
   liegen, wenn jemand die Seite schließt. akRun spielt alle Gebote der Reihe nach durch: Es zählt nur, was mindestens AKSTEP
   über dem letzten liegt und vor dem dritten Zählen kam.
   Wer bietet, legt die Funken sofort hin (save.auk). Überboten: gleich zurück. Kurz nach dem Hammer liest jeder Bieter frisch vom
   Server und entscheidet für sich. Der Gewinner schreibt w dazu, damit ein verspätetes Gebot nichts mehr ändert. */
const AH=36e5,AKWEG=1080,AKALT=960,AKMIN=3000,AKSTEP=100,AKT={gruss:1e4,zeig:9e3,still:3e4,ruhe:9e3,zahl:3e3,max:6e5,weg:9e3,frist:3e3,ende:9e3};
const AKL=KINDS.filter(q=>q[0]!=='z').flatMap(([k,,l])=>l.map((q,i)=>k+i)).filter(i=>RAR[i[0]][i.slice(1)]==='2');
/* Gemischt wie ein Kartenstapel: Erst wenn alle dran waren, wird neu gemischt */
function akItems(h){const n=Math.floor(AKL.length/2),r=rng(hash('auktion'+Math.floor(h/n))),l=[...AKL];for(let i=l.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[l[i],l[j]]=[l[j],l[i]]}return l.slice(h%n*2,h%n*2+2)}
let AK=null,akBusy=false,akSig='',akKey='',akTold=0,akWin=null,akPut=0;
save.auw=Math.max(0,+save.auw||0);save.akw=Array.isArray(save.akw)?save.akw.filter(q=>q&&item(q.i)):[];save.akd=Array.isArray(save.akd)?save.akd:[];if(save.auk&&!(typeof save.auk.id==='string'&&item(save.auk.i)&&Array.isArray(save.auk.b)))save.auk=null;
const akMe=()=>uid0||(WEB?null:'ich'),akName=u=>u===akMe()?nameOf(save.nick):nameOn(u);
/* Ohne Webseite (Testversion) bleiben die Gebote im Speicher der Seite */
const akMem={},akRec=id=>{if(WEB)return WEB.duel(id);const o=akMem[id]??={};let f=null;return{put:async v=>{Object.assign(o[akMe()]??={},structuredClone(v));f?.(o)},read:async()=>o,on:q=>{f=q;q(o)},close:()=>{f=null},drop:()=>{delete akMem[id]}}};
function akRun(q,o,now){const l=[];for(const u in q||{})if(okId(u)&&Array.isArray(q[u]?.b))for(const x of q[u].b.slice(0,200))if(Array.isArray(x)&&Number.isInteger(x[0])&&x[0]>=AKMIN&&x[0]<=1e8&&typeof x[1]==='number'&&x[1]>=o&&x[1]<=now+2000)l.push({u,a:x[0],t:x[1]});
 l.sort((a,b)=>a.t-b.t||b.a-a.a||(a.u<b.u?-1:1));let cur=null,end=o+AKT.still+3*AKT.zahl;const all=[];
 for(const b of l){if(b.t>=end)break;if(cur&&(b.u===cur.u||b.a<cur.a+AKSTEP))continue;cur=b;all.push(b);end=Math.min(b.t+AKT.ruhe+3*AKT.zahl,o+AKT.max)}
 const w=all.filter(b=>q[b.u].w).pop();return{cur:w||cur,end,n:all.length}}
/* Wo steht die Auktion gerade? */
function akNow(now=NOW()){const h=Math.floor(now/AH),t0=h*AH,left=t0+AH-now;if(!AK||AK.h!==h)return{ph:'warte',left};let s=t0+AKT.gruss;if(now<s)return{ph:'gruss',s:now-t0,left};
 for(let k=0;k<2;k++){if(!AK.ok[k])return{ph:'lade',left};const o=s+AKT.zeig,r=akRun(AK.q[k],o,now),x={k,i:AK.it[k],o,left,...r};if(now<o)return{ph:'zeig',s:now-s,...x};
  if(now<r.end)return{ph:'bieten',...x,c:Math.max(0,Math.floor((now-r.end)/AKT.zahl)+4)};s=r.end+AKT.weg;if(now<s)return{ph:'weg',s:now-r.end,...x}}
 return now<s+AKT.ende?{ph:'ende',s:now-s,left}:{ph:'warte',left}}
function akClose(){if(!AK)return;for(const r of AK.rec)r.close();AK=null}
function akOpen(h){akClose();const it=akItems(h),A=AK={h,it,id:it.map((i,k)=>`auk-${h}-${k}-${i}`),q:[{},{}],ok:[false,false]};A.rec=A.id.map(akRec);A.rec.forEach((r,k)=>r.on(q=>{A.q[k]=q;A.ok[k]=true;if(AK===A)queueMicrotask(akTick)}))}
/* Funken zurück, wenn jemand mehr geboten hat */
function akBack(){const a=save.auk;if(!a?.a)return;save.coins+=a.a;a.a=0;store();if(mode==='menu')drawMenu()}
/* Der Hammer ist gefallen: frisch nachsehen, wer das Stück bekommt */
async function akSettle(){const a=save.auk,u=akMe();if(!a||akBusy||!u||WEB&&!WEB.online()||performance.now()-akPut<2500)return;akBusy=true;akPut=performance.now();const own=AK&&AK.id[a.k]===a.id,rec=own?AK.rec[a.k]:akRec(a.id);
 try{if(a.h<Math.floor(NOW()/AH)-AKALT){save.coins+=a.a;save.auk=null;return store()}const q=await limit(rec.read()),now=NOW(),r=akRun(q,a.o,now);if(save.auk!==a||now<r.end+AKT.frist)return;
  if(r.cur?.u===u&&save.coins+a.a>=r.cur.a){await limit(rec.put({w:1}));if(save.auk!==a)return;save.coins+=a.a-r.cur.a;save.own.push(a.i);save.auw++;save.akw.push({i:a.i,p:r.cur.a})}else save.coins+=a.a;
  save.akd=[...save.akd,[a.h,a.id]].slice(-300);save.auk=null;store();lobbySync();if(mode==='menu')drawMenu()}catch(e){}finally{akBusy=false;if(!own)rec.close()}}
const akSay=t=>{$('ahm').textContent=t;$('ahm').hidden=!t;clearTimeout(akSay.t);if(t)akSay.t=setTimeout(()=>akSay(''),5000)};
async function akBid(v){const u=akMe(),now=NOW(),s=akNow(now);if(s.ph!=='bieten')return akSay('Gerade kann man nicht bieten.');if(akBusy)return;if(!u||WEB&&!WEB.online())return akSay('Keine Verbindung. Versuch es gleich noch einmal.');
 const min=s.cur?s.cur.a+AKSTEP:AKMIN,id=AK.id[s.k];if(s.cur?.u===u)return akSay('Du liegst schon vorn.');if(!Number.isInteger(v)||v<min)return akSay('Das nächste Gebot muss mindestens '+tsd(min)+' Funken sein.');
 if(save.auk&&save.auk.id!==id)return akSay('Dein letztes Gebot wird noch geprüft. Einen Moment.');if(save.coins+(save.auk?.a||0)<v)return akSay('So viele Funken hast du nicht. Du hast '+tsd(save.coins)+'.');if(now>s.end-200)return akSay('Zu spät, der Hammer ist gefallen.');
 const a=save.auk||={h:AK.h,k:s.k,id,i:s.i,o:s.o,a:0,b:[]};if(a.b.length>=180)return akSay('Mehr Gebote gehen nicht.');const rec=AK.rec[s.k];save.coins+=a.a-v;a.a=v;a.b.push([v,Math.max(now,(s.cur?.t||0)+1)]);store();akBusy=true;akSay('');audio();
 try{await limit(rec.put({b:a.b}),6000)}catch(e){/* Nur bei einem klaren Nein zurücknehmen. Nach einer Zeitüberschreitung kann das Gebot noch ankommen, dann entscheidet der Server */if(!/zeit/.test(e?.message)&&save.auk===a){a.b.pop();akBack();if(!a.b.length)save.auk=null;store();akSay('Das Gebot kam nicht an. Versuch es noch einmal.')}}
 finally{akBusy=false;akTick()}}
/* Was der Händler sagt */
function akTalk(s){const n=s.i&&item(s.i)[0],b=s.cur&&tsd(s.cur.a)+' Funken';
 if(s.ph==='gruss')return s.s<4000?'':s.s<7000?'Hallo und willkommen im Auktionshaus!':'Ich habe zwei goldene Stücke dabei.';
 if(s.ph==='zeig')return s.s<1500?'':s.s<5000?(s.k?'Und hier kommt das zweite Stück: ':'Hier ist das erste Stück: ')+n+'!':'Das Startgebot liegt bei '+tsd(AKMIN)+' Funken.';
 if(s.ph==='bieten')return s.c?['Zum Ersten …','Zum Zweiten …','Und zum Dritten …'][s.c-1]:s.cur?akName(s.cur.u)+' bietet '+b+'! Wer bietet mehr?':'Wer bietet '+tsd(AKMIN)+' Funken für: '+n+'?';
 if(s.ph==='weg')return s.s<AKT.frist?s.cur?'Verkauft!':'Schade, das wollte heute niemand.':s.cur?n+' für '+b+' an '+akName(s.cur.u)+'. Glückwunsch!':s.k?'':'Dann schauen wir uns das nächste Stück an.';
 return s.ph==='ende'?'Das war’s! Bis zur nächsten vollen Stunde.':''}
const akClock=t=>{t=Math.max(0,Math.ceil(t/1000));return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')},inHall=()=>mode==='chill'&&cR===HALLE;
function akTick(){const now=NOW(),h=Math.floor(now/AH),a=save.auk,hall=cIn()&&cR===HALLE;
 if(hall||a?.h===h){if(AK?.h!==h)akOpen(h)}else akClose();
 const s=akNow(now);if(a&&!akBusy){const r=AK&&AK.id[a.k]===a.id&&AK.ok[a.k]?akRun(AK.q[a.k],a.o,now):null;if(r&&a.a&&r.cur?.u!==akMe()&&now<r.end){akBack();if(!inHall()&&mode!=='play')toast('Du wurdest bei der Auktion überboten: '+item(a.i)[0]+'. Deine Funken sind wieder da.')}if(r?now>r.end+AKT.frist:a.h!==h)akSettle()}
 /* Eigene Gebote erst nach langer Zeit aufräumen: Wer später nachsieht, muss noch alle finden, sonst rechnet er falsch */
 if(save.akd.some(q=>q[0]<h-AKWEG)&&(!WEB||WEB.online())){for(const q of save.akd)if(q[0]<h-AKWEG)akRec(q[1]).drop();save.akd=save.akd.filter(q=>q[0]>=h-AKWEG);store()}
 const soon=s.left<6e4&&s.left>4e4;if(soon&&akTold!==h&&!hall&&(mode==='menu'||mode==='chill')&&save.acc){akTold=h;toast('In 1 Minute startet die Auktion! Komm ins Auktionshaus.')}
 const nb=AH-s.left<12e4?'Live':s.left<3e5?'in '+Math.ceil(s.left/6e4)+' Min':'';if($('akn').textContent!==nb){$('akn').textContent=nb;$('akn').hidden=!nb}
 if(inHall()){const sg=[h,s.ph,s.k,s.c,s.n,s.ph==='weg'&&s.s<AKT.frist].join();if(sg!==akSig){const o=akSig.split(',');akSig=sg;if(A){if(s.ph==='bieten'&&s.c)sfx('tick');else if(s.ph==='bieten'&&s.cur)sfx('bell');if(s.ph==='weg'&&o[1]==='bieten')sfx('drum');if(s.ph==='zeig')sfx('glass')}
   if(s.ph==='bieten'&&s.cur&&o[1]==='bieten'&&+o[4]!==s.n){const t=tsd(s.cur.a)+' Funken!',u=performance.now()+4000,me0=s.cur.u===akMe();if(me0)bub.me={t,u};else{const p=cOther().find(p=>p.by===s.cur.u);if(p)bub[p.id]={t,u}}chatAdd(CC,{t:'bietet '+tsd(s.cur.a)+' Funken für '+item(s.i)[0],s:Date.now(),n:me0?'Du':akName(s.cur.u),b:0,by:null})}}akDraw(s)}
 akPop()}
/* Kasten mit dem Stück, dem höchsten Gebot und den Knöpfen */
function akDraw(s){const e=s.i&&item(s.i),bid=s.ph==='bieten',min=s.cur?s.cur.a+AKSTEP:AKMIN,mine=s.cur&&s.cur.u===akMe(),cash=save.coins+(save.auk&&save.auk.id===AK?.id[s.k]?save.auk.a:0),l=!s.i?`<p><b>${s.ph==='lade'?'Einen Moment…':s.ph==='gruss'?'Gleich geht es los!':'Nächste Auktion in '+akClock(s.left)}</b></p>${s.ph==='warte'?'<p class="small">Jede volle Stunde gibt es hier zwei goldene Stücke. Startgebot: '+tsd(AKMIN)+' Funken.</p>':''}`:
  `<div class="aht"><span class="tl" data-r="2"><canvas data-k="${s.i[0]}" data-i="${s.i.slice(1)}"></canvas></span><div><b>${e[0]}</b><small>Stück ${s.k+1} von 2${many(s.i)&&s.ph!=='weg'?', hast du schon':''}</small><strong class="${mine?'my':''}">${s.cur?(s.ph==='weg'?'Verkauft: ':'')+tsd(s.cur.a)+' Funken, '+(mine?'du':esc(akName(s.cur.u))):s.ph==='weg'?'Nicht verkauft':'Startgebot '+tsd(AKMIN)+' Funken'}</strong></div></div>`+
  (bid?`<div class="ahb">${[min,min+400,min+900].map((v,i)=>`<button data-ab="${v}" data-k2="ab${i}" class="${i?'':'main'}" ${mine||cash<v?'disabled':''}>${tsd(v)}</button>`).join('')}</div><p class="small">${mine?'Du liegst vorn.':cash<min?'Dafür reichen deine '+tsd(cash)+' Funken nicht.':'Tippe auf einen Betrag oder schreib deine Zahl in den Chat.'}</p>`:'');
 if(l!==akKey||!$('aho').firstChild){akKey=l;patch($('aho'),l);paint($('aho'))}}
$('aho').onclick=e=>{const v=+e.target.closest('button')?.dataset.ab;if(v)akBid(v)};
/* Eine Zahl im Chat ist ein Gebot, solange geboten wird */
const akChat=t=>{const m=/^(?:ich )?(?:biete )?(\d{1,3}(?:\.\d{3})+|\d{3,8})(?: funken)?\s*!*$/i.exec(t.trim());return m?+m[1].replace(/\./g,''):0};
/* Gewonnen! */
function akPop(){if(akWin||!save.akw.length||mode==='play'||banned||!popFree())return;const q=akWin=save.akw[0];$('akh').textContent='Du hast gewonnen!';$('akt').innerHTML=itemTl(q.i);$('akp').textContent='Du hast mit '+tsd(q.p)+' Funken am meisten geboten. Das Stück liegt jetzt in deinem Inventar. Das ist deine '+save.auw+'. gewonnene Auktion.';paint($('akt'));$('vakw').hidden=false;for(const i of['menu','over','vchill'])$(i).inert=true;for(const k in CK)CK[k]=0;audio();sfx('bell');sfx('go');$('vakw').querySelector('h2').focus()}
function akGone(on){const q=akWin;if(!q)return;akWin=null;save.akw=save.akw.slice(1);if(on)save[q.i[0]==='c'?'skin':q.i[0]]=+q.i.slice(1);store();$('vakw').hidden=true;ovSync();dress(P[0]);if(mode==='menu')drawMenu();if(on)toast('Angezogen: '+item(q.i)[0]+'.');if(mode==='chill')document.activeElement?.blur()}
$('akon').onclick=()=>akGone(true);$('akok').onclick=()=>akGone(false);addEventListener('keydown',e=>{if($('vakw').hidden)return;if(e.key==='Escape'){e.preventDefault();akGone(false)}e.stopImmediatePropagation()},true);
setInterval(akTick,250);
/* ---------- Sets auspacken ---------- */
let zSel='';const POPS=['vdu','vwin','vacc','vakw','vset','vlow'],popFree=()=>!banned&&!ovOn()&&POPS.every(i=>$(i).hidden);
const setIds=id=>SETS[+id.slice(1)][2];
function setAsk(id){if(!many(id)||!popFree())return;zSel=id;const s=item(id);$('zeh').textContent=s[0]+' auspacken?';$('zet').innerHTML=setIds(id).map(itemTl).join('');$('zep').innerHTML='Du bekommst diese '+setIds(id).length+' Sachen einzeln, und das Set verschwindet aus deinem Inventar. <b>Das kannst du nicht rückgängig machen.</b>';$('zeb').innerHTML='<button class="main" id="zey">Ja, auspacken</button><button id="zen">Nein, als Set behalten</button>';paint($('zet'));$('vset').hidden=false;$('menu').inert=true;$('zeh').focus()}
function setDone(){$('vset').hidden=true;const id=zSel;zSel='';ovSync();if(mode==='menu')drawMenu();document.querySelector(`#vinv [data-set="${id}"]`)?.focus({preventScroll:true})}
$('vset').onclick=e=>{const b=e.target.closest('button');if(!b||!zSel)return;if(b.id==='zen')return setDone();const l=setIds(zSel);
 if(b.id==='zey'){if(!many(zSel))return setDone();save.own.splice(save.own.indexOf(zSel),1);save.own.push(...l);store();audio();sfx('bell');sfx('spark',5);$('zeh').textContent='Ausgepackt!';$('zep').textContent='Die Sachen liegen jetzt einzeln in deinem Inventar.';$('zeb').innerHTML='<button class="main" id="zew">Alles anziehen</button><button id="zen">Fertig</button>';$('zeh').focus();return}
 if(b.id==='zew'){for(const i of l)save[i[0]==='c'?'skin':i[0]]=+i.slice(1);store();dress(P[0]);setDone()}};
/* ---------- Lotterie ----------
   Zwei Lostöpfe: einer wird jede Woche gezogen, einer jeden Monat. Was es zu gewinnen gibt, bestimmt allein der Mod. Ohne Preis ist
   ein Topf zu. Jeder schreibt nur seine eigenen Lose {n, t} unter topf-<Nr>-<Woche oder Monat> (dieselbe Stelle wie beim Duell).
   Im Topf liegen so viele Kugeln, wie der Mod einstellt. Jedes Los ist eine davon, der Rest ist weiß. Eine Kugel wird gezogen.
   Die Ziehung rechnet jede Seite selbst aus, nach festen Regeln aus allen Losen, und kommt so auf dieselbe Kugel.
   challenges/lotto (schreibt nur der Mod): h[Topf] Änderungen [{k ab welcher Woche oder welchem Monat, on, x Preis, m Kugeln, pr Preis
   pro Los, z Lose pro Spieler}]. Alte Änderungen bleiben stehen, damit eine Ziehung auch später noch genauso ausgeht. */
const POTS=[{n:'Wochen-Lostopf',t:'jede Woche',m:200,c:'#38b6c9',d:'#155a70'},{n:'Monats-Lostopf',t:'jeden Monat',m:1000,c:'#a878f0',d:'#4a2a86',mon:1}];
const LOCAP=100,LOMIN=5000,LOZU=6e4,LODAY=864e5,LOALT=40*LODAY,LOWEG=60*LODAY,isTopf=i=>/^topf-/.test(i);
save.lowin=Math.max(0,+save.lowin||0);save.lo=save.lo&&typeof save.lo==='object'&&!Array.isArray(save.lo)?save.lo:{};save.lod=Array.isArray(save.lod)?save.lod:[];save.low=Array.isArray(save.low)?save.low.filter(q=>q?.v===2):[];
for(const i in save.lo){const e=save.lo[i];if(!e||!(e.n>0)||isTopf(i)&&(!POTS[e.p]||!Number.isInteger(e.k)))delete save.lo[i];else if(isTopf(i)){e.c=Math.max(0,+e.c||0);e.i=Array.isArray(e.i)?e.i.filter(item):[]}}
let LO=null,LR=[],loBusy=false,loGet=0,loN=[1,1],loSw=-1,loSel=[],loSure=false,loMsg=['',''],loPrev={},loOld={},loWin=null,loKey='';
let moC={k:0,a:0,b:0};const moAt=k=>{const l=Date.UTC(Math.floor(k/12),k%12,1);return l-bOff(l-54e5)},moNow=()=>{const t=NOW();if(t<moC.a||t>=moC.b){const d=new Date(t+bOff(t)),k=d.getUTCFullYear()*12+d.getUTCMonth();moC={k,a:moAt(k),b:moAt(k+1)}}return moC.k};
const loPer=p=>POTS[p].mon?moNow():wkNow(),loEnd=(p,k)=>POTS[p].mon?moAt(k+1):wkAt(k+1),loId=(p,k)=>`topf-${p}-${k}`,loName=u=>u===akMe()?nameOf(save.nick):nameOn(u);
const loE=(e,p)=>({k:Math.floor(num(+e?.k||0,0,1e6)),on:e?.on?1:0,x:evRw(e?.x),m:Math.floor(num(+e?.m||POTS[p].m,1,1e6)),pr:Math.floor(num(+e?.pr||LOMIN,LOMIN,1e6)),z:Math.floor(num(+e?.z||10,1,LOCAP))});
const loRead=d=>{LO={h:POTS.map((q,p)=>(Array.isArray(d?.h?.[p])?d.h[p]:Object.values(d?.h?.[p]||{})).slice(-12).map(e=>loE(e,p)).sort((a,b)=>a.k-b.k))};if(view==='lotto')drawLo()};
const loCfg=(p,k)=>LO?.h[p].filter(e=>e.k<=k).pop()||loE({},p),loAuf=c=>!!c.on&&evAny(c.x);
/* Die erste Lotterie hatte vier Trommeln und Lose auf Vorrat. Wer davon noch welche hat, bekommt die Funken zurück */
function loAlt(pr){let n=Math.max(0,Math.floor(+save.los||0));const w=save.los!=null;delete save.los;for(const i in save.lo)if(!isTopf(i)){n+=Math.floor(save.lo[i].n);delete save.lo[i];if(akMe())akRec(i).drop()}if(!n)return w&&store();const c=n*Math.floor(num(+pr||1000,1,1e6));save.coins+=c;store();if(mode==='menu')drawMenu();toast('Die Lotterie ist neu. Für deine '+n+' alten Lose bekommst du '+tsd(c)+' Funken zurück.')}
/* Alle Lose der Reihe nach, dann weiße Kugeln. Gezogen wird eine */
function loDraw(id,q,m){const l=Object.keys(q||{}).filter(u=>okId(u)&&Number.isInteger(q[u]?.n)&&q[u].n>0).sort().map(u=>[u,Math.min(LOCAP,q[u].n)]),sum=l.reduce((n,e)=>n+e[1],0),T=Math.max(m,sum),z=Math.floor(rng(hash(id+JSON.stringify(l)))()*T);let w=null,a=z;for(const[u,n]of l){if(a<n){w=u;break}a-=n}
 const f=l.find(e=>q[e[0]].w);return{sum,T,z:z+1,w:f?f[0]:w}}
const loMine=(p,k=loPer(p))=>save.lo[loId(p,k)]?.n||0,loOpen=p=>loEnd(p,loPer(p))-NOW()>LOZU,loTell=(p,t)=>{loMsg[p]=t;if(view==='lotto')drawLo()},loS=n=>n+(n===1?' Los':' Lose');
const loRare=i=>i[0]!=='z'&&rarOf(i)==='3';
/* n Lose zurückgeben: erst eingetauschte Items, dann Funken */
function loBack(e,n){n=Math.min(n,e.n);if(n<1)return;const a=e.i.splice(Math.max(0,e.i.length-n)),r=n-a.length,c=r?Math.round(e.c*r/Math.max(1,e.n-a.length-e.i.length)):0;save.own.push(...a);save.coins+=c;e.c-=c;e.n-=n}
/* Lose kaufen, mit Funken oder mit Rare-Items: erst im eigenen Stand, dann beim Server. Bei einem klaren Nein gibt es alles zurück */
async function loPut(p,n,its){const k=loPer(p),id=loId(p,k),u=akMe(),c=loCfg(p,k),cost=its?0:n*c.pr;if(n<1||loBusy)return;if(!loAuf(c))return loTell(p,'Dieser Lostopf ist gerade zu.');if(!loOpen(p))return loTell(p,'Gleich wird gezogen. Danach geht es weiter.');if(!u||WEB&&!WEB.online())return loTell(p,'Keine Verbindung. Versuch es gleich noch einmal.');
 if(loMine(p,k)+n>c.z)return loTell(p,'Mehr als '+loS(c.z)+' pro Spieler gehen nicht.');if(save.coins<cost)return loTell(p,'Dafür reichen deine Funken nicht.');
 const e=save.lo[id]||={p,k,n:0,c:0,i:[]};if(its){lose(its);e.i.push(...its)}else{save.coins-=cost;e.c+=cost}e.n+=n;store();loN[p]=1;loBusy=true;audio();sfx('glass');const own=LR[p]?.id===id,rec=own?LR[p].rec:akRec(id);loTell(p,(n===1?'1 Los ist':n+' Lose sind')+' im Topf. Viel Glück!');
 try{await limit(rec.put({n:e.n,t:NOW()}),6000)}catch(x){if(!/zeit/.test(x?.message)){loBack(e,n);if(!e.n)delete save.lo[id];store();loTell(p,'Das hat nicht geklappt, du hast alles zurück. Versuch es noch einmal.')}}finally{loBusy=false;if(!own)rec.close();if(view==='lotto')drawLo()}}
/* Eigener Stand und Server gleich halten, falls eine Übertragung hängen blieb */
function loSync(p){const r=LR[p],u=akMe();if(!r?.ok||loBusy||!u||!loOpen(p)||!LO&&db||WEB&&!WEB.online())return;const a=Math.min(LOCAP,Math.floor(+r.q[u]?.n||0)),b=loMine(p);if(a===b)return;
 if(a>b){const e=save.lo[r.id]||={p,k:r.k,n:0,c:0,i:[]},c=Math.min(save.coins,(a-b)*loCfg(p,r.k).pr);save.coins-=c;e.c+=c;e.n=a;return store()}loBusy=true;limit(r.rec.put({n:b,t:NOW()}),6000).catch(()=>{}).finally(()=>loBusy=false)}
/* Nach der Ziehung nachsehen, ob die eigene Kugel dabei war */
async function loSettle(id){const e=save.lo[id],u=akMe(),end=loEnd(e.p,e.k),c=loCfg(e.p,e.k);loBusy=true;loGet=performance.now();const rec=akRec(id);
 try{const done=()=>{delete save.lo[id];save.lod=[...save.lod,[end,id]].slice(-60);store()};
  if(!loAuf(c)||NOW()-end>LOALT){const n=e.n;loBack(e,n);done();if(mode==='menu')drawMenu();return toast('Der '+POTS[e.p].n+' war zu. Du hast alles für '+loS(n)+' zurück.')}
  const q=await limit(rec.read()),mine=Math.min(LOCAP,Math.floor(+q?.[u]?.n||0)),r=loDraw(id,q,c.m);if(save.lo[id]!==e)return;
  /* Lose, die nie ankamen, gibt es zurück */
  if(mine<e.n)loBack(e,e.n-mine);if(!mine)return done();
  const res={v:2,p:e.p,z:r.z,T:r.T,n:mine};if(r.w===u){await limit(rec.put({w:1}));if(save.lo[id]!==e)return;save.lowin++;res.x=c.x;save.low=[...save.low,res].slice(-8);done();evPay([c.x]);lobbySync()}else{if(r.w)res.w=loName(r.w);save.low=[...save.low,res].slice(-8);done()}}
 catch(x){}finally{loBusy=false;rec.close();if(view==='lotto')drawLo()}}
function loPop(){if(loWin||!save.low.length||mode==='play'||!popFree())return;const q=loWin=save.low[0],P0=POTS[q.p]||POTS[0],win=!!q.x;$('vlow').dataset.w=win?1:0;$('lob').textContent=tsd(q.z);$('loh').textContent=win?'Du hast gewonnen!':q.w?'Leider nicht deine Kugel':'Leider eine Niete';$('lot').innerHTML=win?gift(q.x):'';$('lot').hidden=!win;
 $('lop').textContent='Aus dem '+P0.n+' kam Kugel '+tsd(q.z)+' von '+tsd(q.T)+'. '+(win?'Sie gehört dir! Der Preis liegt schon in deinem Inventar.':(q.w?'Sie gehört '+q.w+'.':'Sie war weiß, also hat diesmal niemand gewonnen.')+' Du warst mit '+(q.n===1?'einem Los':q.n+' Losen')+' dabei.');
 $('loy').textContent=win?'Super!':'Nächstes Mal';paint($('lot'));$('vlow').hidden=false;for(const i of['menu','over','vchill'])$(i).inert=true;for(const k in CK)CK[k]=0;audio();sfx(win?'bell':'drum');if(win)sfx('go');$('loh').focus()}
$('loy').onclick=()=>{if(!loWin)return;loWin=null;save.low=save.low.slice(1);store();$('vlow').hidden=true;ovSync();if(mode==='menu')drawMenu();if(mode==='chill')document.activeElement?.blur()};
addEventListener('keydown',e=>{const s=!$('vset').hidden,l=!$('vlow').hidden;if(!s&&!l)return;if(e.key==='Escape'){e.preventDefault();s?setDone():$('loy').click()}e.stopImmediatePropagation()},true);
const loClose=()=>{for(const r of LR)r?.rec.close();LR=[]};
function loTick(){const on=view==='lotto'&&mode==='menu',net=!WEB||WEB.online(),now=NOW();
 if(!on)loClose();else POTS.forEach((q,p)=>{const k=loPer(p),id=loId(p,k);if(LR[p]?.id!==id&&akMe()){LR[p]?.rec.close();const r=LR[p]={id,k,rec:akRec(id),q:{},ok:false};r.rec.on(v=>{if(LR[p]!==r)return;r.q=v||{};r.ok=true;queueMicrotask(()=>{if(LR[p]===r&&view==='lotto')drawLo()})})}loSync(p);
  /* Was kam bei der letzten Ziehung heraus? */
  const o=loId(p,k-1);if(loPrev[p]!==o&&net&&(!db||chReady)&&now-loEnd(p,k-1)>LOZU*1.5){loPrev[p]=o;const rec=akRec(o);limit(rec.read()).then(v=>{const c=loCfg(p,k-1);loOld[p]=loAuf(c)?loDraw(o,v,c.m):null;drawLo()},()=>{delete loPrev[p]}).finally(()=>rec.close())}});
 if(!loBusy&&net&&akMe()&&(!db||chReady&&accReady)&&performance.now()-loGet>2500){const id=Object.keys(save.lo).find(i=>isTopf(i)&&now-loEnd(save.lo[i].p,save.lo[i].k)>LOZU);if(id)loSettle(id)}
 if(net&&save.lod.some(q=>now-q[0]>LOWEG)){for(const q of save.lod)if(now-q[0]>LOWEG)akRec(q[1]).drop();save.lod=save.lod.filter(q=>now-q[0]<=LOWEG);store()}
 if(on&&loKey!==loSig())drawLo();loPop()}
const loLeft=t=>left(t-NOW()+Date.now());
const loSig=()=>POTS.map((q,p)=>[loPer(p),loOpen(p),loLeft(loEnd(p,loPer(p)))]).join('|');
const loPct=v=>!v?'0 %':v<.01?'unter 0,01 %':String(+v.toFixed(v<1?2:1)).replace('.',',')+' %',loDay=t=>new Intl.DateTimeFormat('de-DE',{timeZone:'Europe/Berlin',weekday:'long',day:'numeric',month:'long'}).format(t);
const loSt=p=>{const k=loPer(p),c=loCfg(p,k),n=loMine(p,k),r=LR[p],u=akMe(),d=r?.ok?loDraw('x',{...r.q,...(u?{[u]:n?{n}:{}}:{})},c.m):{sum:n,T:Math.max(c.m,n)};return{k,c,n,ok:!!r?.ok,sum:d.sum,T:d.T,end:loEnd(p,k),free:c.z-n,op:loOpen(p),auf:loAuf(c)}};
function drawLo(){if(view!=='lotto')return;const el=$('vlot'),top=el.scrollTop,ptop=el.querySelector('.losw .pick')?.scrollTop||0,sw=[...new Set(save.own)].filter(i=>item(i)&&loRare(i));loKey=loSig();loSel=loSel.filter(many);
 patch(el,`<div class="bar"><h2>Lotterie</h2><b class="loc">${tsd(save.coins)} Funken</b><button class="x" data-v="start" data-k2="x" aria-label="Schließen">X</button></div>
 <div class="pots">${POTS.map((q,p)=>{const s=loSt(p),{c,n}=s,old=loOld[p],mx=Math.max(1,s.free),w=loN[p]=Math.max(1,Math.min(loN[p],mx)),cost=w*c.pr;
  return`<section class="pot ${s.auf?'':'zu'}" style="--c:${q.c};--d:${q.d}" aria-label="${q.n}"><div class="poh"><h3>${q.n}</h3><span>${s.auf?s.op?'Ziehung in '+loLeft(s.end):'Gleich wird gezogen!':'Ziehung '+q.t}</span></div>
  <canvas data-dome="${p}" width="640" height="400" role="img" aria-label="Lostopf mit ${tsd(s.T)} Kugeln, ${n} davon gehören dir"></canvas>
  ${!s.auf?`<div class="pop"><b>Gerade zu</b><p>${n?'Deine Lose bekommst du nach der Ziehung zurück.':'Hier gibt es im Moment nichts zu gewinnen. Schau bald wieder vorbei!'}</p></div>`:
  `<div class="pop"><b>Das kannst du gewinnen</b><div class="tls big2">${gift(c.x)}</div></div>
  <div class="pon"><div><b>${s.ok?tsd(s.T):'…'}</b><span>Kugeln im Topf</span></div><div class="mine"><b>${n}</b><span>davon gehören dir</span></div><div><b class="poc">${s.ok?loPct(n/s.T*100):'…'}</b><span>deine Chance</span></div></div>
  ${s.free<1?`<b class="ful">Du hast alle ${loS(c.z)}. Mehr gehen nicht, viel Glück!</b>`:`<div class="buy"><div class="stp" role="group" aria-label="Anzahl Lose"><button data-lm="${p}" data-k2="m${p}" aria-label="Ein Los weniger" ${w>1?'':'disabled'}>−</button><b>${loS(w)}</b><button data-lq="${p}" data-k2="q${p}" aria-label="Ein Los mehr" ${w<mx?'':'disabled'}>+</button></div><button class="main" data-lp="${p}" data-k2="p${p}" ${s.op&&save.coins>=cost?'':'disabled'}>Für ${tsd(cost)} Funken kaufen</button></div>
  <button class="alt" data-ls="${p}" data-k2="s${p}" aria-expanded="${loSw===p}">${loSw===p?'Tauschen schließen':'Mit Rare-Item bezahlen'}</button>
  ${loSw===p?`<div class="losw"><p class="small">1 Rare-Item ist 1 Los. Such bis zu ${Math.min(6,mx)} aus.</p>${sw.length?`<div class="pick">${sw.map(i=>pickBtn(i,loSel.includes(i),0,`data-k2="i${i}" data-li`,cnt(many(i)))).join('')}</div><button class="main" data-lx="${p}" data-k2="lx" ${loSel.length&&s.op?'':'disabled'}>${!loSel.length?'Nichts ausgewählt':loSure?'Wirklich? Die Items sind dann weg':'Gegen '+loS(loSel.length)+' tauschen'}</button>`:'<p>Du hast gerade kein Rare-Item.</p>'}</div>`:''}`}
  <p role="status" class="lom" ${loMsg[p]?'':'hidden'}>${esc(loMsg[p])}</p>
  <p class="small">${loDay(s.end)}, 0 Uhr. Ein Los kostet ${tsd(c.pr)} Funken und ist eine Kugel. Jeder kann höchstens ${loS(c.z)} kaufen.${s.sum>=c.m?' Es sind nur Lose von Spielern drin.':''}</p>`}
  ${old&&old.sum?`<p class="old">Letzte Ziehung: ${old.w?`<b>${esc(loName(old.w))}</b> hat gewonnen!`:'Eine weiße Kugel, niemand hat gewonnen.'}</p>`:''}</section>`}).join('')}</div>
 <p class="small">Bei der Ziehung kommt eine einzige Kugel heraus. Gehört sie dir, gewinnst du alles, was oben steht. Ist sie weiß, gewinnt niemand. Gekaufte Lose kann man nicht zurückgeben. Lose gibt es nur für Funken und Items aus dem Spiel, nie für echtes Geld.</p>`);paint(el);el.scrollTop=top;const pk=el.querySelector('.losw .pick');if(pk)pk.scrollTop=ptop;loDome(0)}
/* Die Lostöpfe haben ein eigenes, bewegtes Bild */
function loDome(n){const t=calm?2:n/1000||time;for(const cv of $('vlot').querySelectorAll('[data-dome]')){const p=+cv.dataset.dome,s=loSt(p),q=POTS[p],G0=g,x=cv.getContext('2d'),N=38,mine=s.n?Math.max(1,Math.round(N*s.n/s.T)):0,oth=s.sum>s.n?Math.max(1,Math.round(N*(s.sum-s.n)/s.T)):0;g=x;try{
  g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,640,400);g.setTransform(2,0,0,2,320,0);
  /* Sockel */
  poly(-62,150,62,150,84,194,-84,194);fill(lin(-84,0,84,0,[q.d,q.c,q.d]));ink(INK,3);rr(-92,188,184,10,4);fill(lin(-92,0,92,0,GOLD));ink(INK,2.4);rr(-26,160,52,24,8);fill('#1d0a27');ink('#ffcf3f',2);dot(0,172,7.5,s.auf?'#ffcf3f':'#7a6a86');dot(-2.4,169.6,2,'#fff');
  /* Kugeln */
  g.save();g.beginPath();g.arc(0,86,71,0,TAU);fill(lin(0,15,0,157,['#2b3a78','#141a45']));g.clip();const L=[];for(let i=0;i<N;i++){const f=seedQ(i+1,1.7),h=seedQ(i+1,3.1);let u,v;if(s.auf){const w=t*(1.1+f*1.3)+i*2.4,r=58*Math.sqrt(.12+.88*h);u=Math.cos(w)*r;v=86+Math.sin(w*1.27+i)*r*.86}else{const row=Math.floor(i/9);u=(i%9-4)*13+(row%2?6:0);v=146-row*11-u*u*.006}L.push([u,v,i])}
  for(const[u,v,i]of L){const k=(i*7)%N,me=k<mine,o=!me&&k<mine+oth,c=me?'#ffcf3f':o?['#ff7a5c','#5fd0e0','#b58cff','#7fd45a'][i%4]:'#f4f0ff';dot(u,v,8,INK);dot(u,v,6.9,c);if(me){star(u,v,4,1.7,5);fill('#9a5a14')}dot(u-2.2,v-2.4,1.8,'#ffffffcc')}g.restore();
  /* Glas */
  g.beginPath();g.arc(0,86,71,0,TAU);ink(INK,7);ink('#ffcf3f',3.4);g.beginPath();g.arc(0,86,60,3.5,4.35);ink('#ffffffaa',5);g.beginPath();g.arc(0,86,60,4.5,4.62);ink('#ffffffaa',5);rr(-14,6,28,12,5);fill(lin(-14,0,14,0,GOLD));ink(INK,2.4);
  if(s.auf){wink(-86,40,8,0);wink(88,58,6,2);wink(78,120,7,4);wink(-92,122,5,6)}else{rr(-60,72,120,30,8);fill('#1d0a27ee');ink('#ffcf3f',2);g.font='800 19px Grandstander,"Trebuchet MS",sans-serif';g.textAlign='center';g.fillStyle='#ffe37a';g.fillText('Gerade zu',0,94);g.textAlign='left'}
 }finally{g=G0}}}
$('vlot').addEventListener('click',e=>{const b=e.target.closest('button'),d=b?.dataset;if(!d)return;if(!d.lx)loSure=false;
 if(d.lm){loN[+d.lm]--;loMsg[+d.lm]='';return drawLo()}if(d.lq){loN[+d.lq]++;loMsg[+d.lq]='';return drawLo()}if(d.lp)return loPut(+d.lp,loN[+d.lp]);
 if(d.ls){loSw=loSw===+d.ls?-1:+d.ls;loSel=[];loMsg[+d.ls]='';return drawLo()}
 if(d.li){const p=loSw,m=Math.min(6,loSt(p).free);loMsg[p]='';if(loSel.includes(d.li))loSel=loSel.filter(i=>i!==d.li);else if(loSel.length<m)loSel.push(d.li);else loMsg[p]='Mehr als '+m+' gehen nicht.';return drawLo()}
 if(d.lx){const l=loSel.filter(i=>many(i)&&loRare(i));if(!l.length)return;if(!loSure){loSure=true;return drawLo()}loSure=false;loSel=[];loSw=-1;loPut(+d.lx,l.length,l)}});
/* Mod: Preis, Kugeln und Kosten der beiden Töpfe */
let loD=null,loP=0;const LBF=[['lbc','coins','Funken',1e6],['lbx','xp','XP',1e6],['lbw','w','Windstoß',99],['lbb','b','Glasglocke',99],['lbl','l','Flügelschlag',99]],LBM=[['Leicht',50],['Mittel',200],['Schwer',1000],['Sehr schwer',5000],['Fast unmöglich',50000]];
const loBox=()=>`<div class="box" id="lobox"><h3>Lotterie</h3><p class="small">Es gibt zwei Lostöpfe. Ohne Preis von dir bleibt ein Topf zu. Bei jeder Ziehung kommt genau eine Kugel heraus.</p>
<span class="lab">1. Welcher Topf?</span><div class="row">${POTS.map((q,i)=>`<button data-lt="${i}">${q.mon?'Monatlich':'Wöchentlich'}</button>`).join('')}</div><div class="row"><button data-lo="1">Topf an</button><button data-lo="0">Topf aus</button></div>
<span class="lab">2. Wie viele Kugeln sind drin? Je mehr, desto kleiner die Chance.</span><div class="row">${LBM.map(([n,m])=>`<button data-lk="${m}">${n}: ${tsd(m)}</button>`).join('')}</div>
<div class="f"><label>Kugeln im Topf<input id="lbm" type="number" min="1" max="1000000"></label><label>Preis für 1 Los (mindestens ${tsd(LOMIN)})<input id="lbp" type="number" min="${LOMIN}" max="1000000" step="500"></label><label>Lose pro Spieler (höchstens ${LOCAP})<input id="lbz" type="number" min="1" max="${LOCAP}"></label></div><p id="lbch"></p>
<span class="lab">3. Was gibt es zu gewinnen?</span><div class="f">${LBF.map(([id,,n,m])=>`<label>${n}<input id="${id}" type="number" min="0" max="${m}" value="0"></label>`).join('')}</div><span class="lab">Gegenstände und Sets (höchstens 6)</span><div class="pick" id="lbi"></div>
<div id="lbv"></div><button class="main" id="lbgo" style="justify-self:start">Lotterie speichern</button><p id="lbmsg" role="status"></p></div>`;
const loIn=()=>{if(!$('lobox')||!loD)return;const o=loD[loP],x={items:o.x.items||[]};for(const[id,k,,m]of LBF)x[k]=iv(id,m);loD[loP]=loE({k:o.k,on:o.on,x,m:Math.max(1,iv('lbm',1e6)),pr:iv('lbp',1e6),z:Math.max(1,iv('lbz',LOCAP))},loP)};
function loForm(fill){if(!$('lobox'))return;if(!loD)loD=POTS.map((q,p)=>JSON.parse(JSON.stringify(loCfg(p,loPer(p)))));const o=loD[loP],it=o.x.items||[];if(fill){for(const[id,k]of LBF)$(id).value=o.x[k]||0;$('lbm').value=o.m;$('lbp').value=o.pr;$('lbz').value=o.z}
 for(const b of $('lobox').querySelectorAll('[data-lt],[data-lo],[data-lk]')){const d=b.dataset;b.setAttribute('aria-pressed',d.lo?+d.lo===o.on:d.lk?+d.lk===o.m:+d.lt===loP)}
 modPick('lbi','data-lg',i=>it.includes(i));
 $('lbch').innerHTML=`<b>1 Los: 1 von ${tsd(o.m)} Kugeln, also ${loPct(100/o.m)} Chance.</b> Wer alle ${loS(o.z)} kauft, zahlt ${tsd(o.z*o.pr)} Funken und hat ${loPct(100*o.z/Math.max(o.z,o.m))}.`;
 $('lbv').innerHTML=loD.map((e,p)=>`<p><b>${POTS[p].n}:</b> ${!e.on?'aus':evAny(e.x)?esc(describe(e.x))+`. ${tsd(e.m)} Kugeln, 1 Los kostet ${tsd(e.pr)} Funken`:'noch kein Preis'}</p>`).join('')}
async function loClick(b){const d=b.dataset,msg=t=>$('lbmsg').textContent=t,low=iv('lbp',1e6)<LOMIN;loIn();const o=loD[loP];
 if(low&&(d.lt||b.id==='lbgo')){msg('Ein Los kostet mindestens '+tsd(LOMIN)+' Funken. Ich habe den Preis angepasst, schau kurz drüber.');return loForm(1)}
 if(d.lt)loP=+d.lt;else if(d.lo)o.on=+d.lo;else if(d.lk)o.m=+d.lk;else if(d.lg){const l=o.x.items||[];if(!l.includes(d.lg)&&l.length>5)return msg('Höchstens 6 Gegenstände.');o.x.items=l.includes(d.lg)?l.filter(i=>i!==d.lg):[...l,d.lg];if(!l.length)o.on=1}
 else if(b.id==='lbgo'){if(!chReady)return msg('Die Lotterie wird noch geladen. Versuch es gleich noch einmal.');const no=loD.findIndex(e=>e.on&&!evAny(e.x));if(no>=0)return msg('Such für den '+POTS[no].n+' erst einen Preis aus oder schalte ihn aus.');b.disabled=true;msg('Speichere…');
  const h=POTS.map((q,p)=>{const k=loPer(p),l=LO?.h[p]||[],s=v=>JSON.stringify({...v,k:0,x:evRw(v.x)});return s(loCfg(p,k))===s(loD[p])?l:[...l.filter(x=>x.k<k),{...loD[p],k}].slice(-12)});
  try{await limit(db.doc('challenges/lotto').set({h}));msg('Gespeichert. Gilt ab sofort, auch für die Ziehung, die gerade läuft.')}catch(e){msg('Speichern hat nicht geklappt. Versuch es noch einmal.')}b.disabled=false}
 if(b.id!=='lbgo')msg('');loForm(1)}
if(!db&&!WEB)setTimeout(()=>db||loAlt(1000),800);
setInterval(loTick,1000);
/* Die Halle: Bühne mit Leinwand, Händler, Gong */
let akM=1010;const akPic={};
function hScene(){const s=akNow(),x=750,cw=cR.w;g.fillStyle='#1d0a27';g.fillRect(-900,-400,cw+1800,H+900);g.fillStyle=lin(0,0,0,302,['#3a0f2b','#7a1f3f']);g.fillRect(0,-300,cw,602);for(let u=40;u<cw;u+=140)if(u>cCam-60&&u<cCam+W+60){g.fillStyle='#ffffff0a';g.fillRect(u,-300,60,602)}
 g.fillStyle='#4a2c2a';for(let u=0;u<=cw;u+=250)g.fillRect(u-9,-300,18,602);g.fillRect(0,30,cw,12);g.fillRect(0,288,cw,16);g.fillStyle=lin(0,302,0,H,['#8a4a35','#b56a48','#96553c']);g.fillRect(0,302,cw,H+300);g.strokeStyle='#5b314077';g.lineWidth=2;for(let i=0,y=302;y<H+160;i++,y+=16+i*4){g.beginPath();g.moveTo(0,y);g.lineTo(cw,y);g.stroke()}
 /* Läufer bis zur Bühne */
 g.fillStyle='#a3243f';g.beginPath();g.moveTo(x-90,342);g.lineTo(x+90,342);g.lineTo(x+170,H+200);g.lineTo(x-170,H+200);g.fill();
 /* Tür */
 rr(60,170,120,134,[60,60,0,0]);fill('#2c0d22');rr(72,182,96,122,[48,48,0,0]);g.fillStyle=lin(0,182,0,304,['#3a1748','#ffa07a']);g.fill();txt('Dachgarten',120,160,20,'#fff0b8','center');
 for(const u of[250,1250])cLamp(u,96+Math.sin(time*1.2+u)*2,'#ffd76b',1.3);
 /* Bühne und Vorhang */
 rr(x-300,46,600,250,8);fill('#2c0d22');for(let i=0;i<12;i++){g.fillStyle=i%2?'#8e1f3f':'#a8284a';g.fillRect(x-292+i*48.7,54,48.7,240)}
 for(let i=0;i<12;i++){g.beginPath();g.moveTo(x-300+i*50,40);g.lineTo(x-250+i*50,40);g.arc(x-275+i*50,66,25,0,Math.PI);g.closePath();fill(i%2?'#ffd76b':'#e0a52e')}
 rr(x-330,292,660,50,6);fill('#6a3a2c');rr(x-336,288,672,12,6);fill('#e0a52e');for(let i=0;i<9;i++){g.fillStyle='#8f5a42';g.fillRect(x-312+i*72,306,48,28)}
 /* Leinwand */
 const L0=x-105,T=92,w=230,h=176;rr(L0-9,T-9,w+18,h+18,8);fill('#c9801a');rr(L0-5,T-5,w+10,h+10,6);fill('#ffcf3f');rr(L0,T,w,h,3);fill('#fff6e0');const mx=L0+w/2;
 if(s.i){const up=s.ph==='zeig'?Math.max(0,Math.min(1,(s.s-1200)/900)):1;if(up>0){g.save();g.beginPath();g.rect(L0,T,w,h);g.clip();g.globalAlpha=up;for(let i=0;i<12;i++){const a=i*TAU/12+(calm?0:time*.25);g.beginPath();g.moveTo(mx,T+72);g.lineTo(mx+Math.cos(a)*190,T+72+Math.sin(a)*190);g.lineTo(mx+Math.cos(a+.26)*190,T+72+Math.sin(a+.26)*190);g.fillStyle='#ffd76b55';g.fill()}if(s.i[0]==='g'){const q=akPic[s.i]||=document.createElement('canvas');if(!q.dataset.ok){q.dataset.ok=1;icon(q,'g',+s.i.slice(1))}const z=104*up;g.fillStyle='#c9801a';g.fillRect(mx-z/2-4,T+70-z/2-4,z+8,z+8);g.drawImage(q,mx-z/2,T+70-z/2,z,z)}else cArt(s.i[0],+s.i.slice(1),mx,T+70,104*up);g.globalAlpha=1;g.restore();
   txt(item(s.i)[0],mx,T+h-32,20,'#ffe37a','center');txt(s.cur?tsd(s.cur.a)+' Funken':'Start: '+tsd(AKMIN),mx,T+h-10,17,'#fff3e2','center');if(s.ph==='bieten'&&s.c){const q=(NOW()-s.end+3*AKT.zahl)%AKT.zahl/AKT.zahl;txt(String(s.c),L0+w-34,T+58,calm?56:56+Math.max(0,.25-q)*120,'#ff6b57','center')}
   if(s.ph==='weg'&&s.cur){g.save();g.translate(mx,T+70);g.rotate(-.22);rr(-84,-22,168,42,8);fill('#e0243a');txt('VERKAUFT',0,10,28,'#fff','center');g.restore()}}}
 else if(s.ph==='warte'||s.ph==='lade'){txt('Nächste Auktion',mx,T+58,21,'#ffe37a','center');txt(s.ph==='lade'?'…':akClock(s.left),mx,T+112,46,'#fff3e2','center');txt('2 goldene Stücke',mx,T+146,16,'#ffd76b','center')}
 else txt(s.ph==='gruss'?'Willkommen!':'Bis bald!',mx,T+98,30,'#ffe37a','center');
 /* Gong */
 {const u=1080,sw=s.ph==='weg'&&s.s<1600?Math.sin(time*40)*3*(1-s.s/1600):0;g.fillStyle='#4a2433';g.fillRect(u-46,196,8,146);g.fillRect(u+38,196,8,146);g.fillStyle='#c23a56';g.fillRect(u-56,190,112,10);g.strokeStyle='#2c0d22';g.lineWidth=2;g.beginPath();g.moveTo(u-18,200);g.lineTo(u-18+sw,228);g.moveTo(u+18,200);g.lineTo(u+18+sw,228);g.stroke();dot(u+sw,252,32,'#c9801a');dot(u+sw,252,28,'#ffcf3f');dot(u+sw,252,10,'#e0a52e')}
 /* Händler: kommt zur Begrüßung auf die Bühne und geht am Ende wieder */
 const on=s.ph!=='warte'&&s.ph!=='lade',aim=on&&!(s.ph==='ende'&&s.s>5000)?x-160:1010,dx=aim-akM;const dt=Math.min(.05,Math.max(0,time-(hScene.t||time)));hScene.t=time;if(s.ph==='warte')akM=1010;else if(on&&s.ph!=='gruss'&&s.ph!=='ende'&&Math.abs(dx)>200)akM=aim;else akM+=Math.sign(dx)*Math.min(Math.abs(dx),130*dt);
 if(akM<1005){const walk=Math.abs(dx)>2,k=1.15,hit=s.ph==='weg'&&s.s<900;g.save();g.beginPath();g.rect(x-300,0,600,H);g.clip();g.beginPath();g.ellipse(akM,291,20,5,0,0,TAU);fill('#2c0d2255');g.save();g.translate(akM,290);g.scale(walk&&dx<0?-k:k,k);figure({x:0,y:0,h:52,ground:true,run:walk?time*11:.01,pose:walk?null:s.ph==='gruss'&&s.s>3500&&s.s<7000?2:0,combo:0,c:'#ffd76b',f:0,hat:0,o:{e:1,m:3,i:1,s:0,r:0,n:3}});
   /* Zylinder und Hammer */
   g.restore();const hy=290-76*k;g.fillStyle='#2c0d22';rr(akM-19,hy+4,38,5,2);g.fill();rr(akM-12,hy-18,24,24,2);g.fill();g.fillStyle='#ffd76b';g.fillRect(akM-12,hy-2,24,5);if(!walk){g.save();g.translate(akM+20,250);g.rotate(hit?1.1:s.c?-.4+Math.sin(time*5)*.1:-.2);g.fillStyle='#c99a62';g.fillRect(-2,-26,4,28);rr(-11,-36,22,13,3);fill('#8f5a22');g.fillStyle='#ffd76b';g.fillRect(-11,-32,22,3);g.restore()}g.restore();
  const t=akTalk(s);if(t&&!walk)hScene.say=[t,akM,hy-26];else hScene.say=null}else hScene.say=null;
 for(const[u,y]of cR.seats){g.beginPath();g.ellipse(u,y+3,34,12,0,0,TAU);fill('#2c0d2255');g.beginPath();g.ellipse(u,y,32,11,0,0,TAU);fill('#5e1230');g.beginPath();g.ellipse(u,y-3,30,9,0,0,TAU);fill(u%4?'#ffd76b':'#ff6b57')}
 if(me.go){g.strokeStyle='#7ff0d2';g.lineWidth=3;g.beginPath();g.ellipse(me.go.x,me.go.y,14+Math.sin(time*7)*3,6,0,0,TAU);g.stroke()}}
/* ---------- Eingabe ---------- */
/* Belegung: 0 allein und online, 1 bis 3 für mehrere Spieler an einer Tastatur. Bis zu drei Tasten je Aktion.
   save.keys gibt es erst, wenn jemand etwas geändert hat. KM ist umgedreht: Taste zu Aktion */
const KACT=[['up','Springen'],['down','Rutschen'],['left','Bremsen'],['right','Gas geben'],['dash','Windstoß'],['bell','Glasglocke'],['wing','Flügelschlag'],['pause','Pause']],TACT={down:'Rutschen',dash:'Wind',bell:'Glocke',up:'Sprung',wing:'Flügel'};
const KDEF=()=>[{up:['ArrowUp','KeyW','Space'],down:['ArrowDown','KeyS'],left:['ArrowLeft','KeyA'],right:['ArrowRight','KeyD'],dash:['KeyE','Enter'],bell:['KeyQ','Period'],wing:['KeyF','Comma'],pause:['KeyP']},{up:['ArrowUp','Space'],down:['ArrowDown'],left:['ArrowLeft'],right:['ArrowRight'],dash:['Enter'],bell:['Period'],wing:['Comma']},{up:['KeyW'],down:['KeyS'],left:['KeyA'],right:['KeyD'],dash:['KeyE'],bell:['KeyQ'],wing:['KeyF']},{up:['KeyI'],down:['KeyK'],left:['KeyJ'],right:['KeyL'],dash:['KeyO'],bell:['KeyU'],wing:['KeyH']}];
const kOk=c=>typeof c==='string'&&/^[A-Za-z0-9]{1,20}$/.test(c),kActs=t=>KACT.filter(([a])=>!t||a!=='pause');
let KEYS=KDEF(),KM=[];if(Array.isArray(save.keys))KEYS=KEYS.map((d,t)=>{const o=save.keys[t];if(!o||typeof o!=='object')return d;return Object.fromEntries(kActs(t).map(([a])=>[a,Array.isArray(o[a])?o[a].filter(kOk).slice(0,3):/* neue Aktion: Standardtaste nur, wenn sie noch frei ist */d[a].filter(c=>!Object.values(o).some(l=>Array.isArray(l)&&l.includes(c)))]))});
const kMap=()=>{KM=KEYS.map(k=>{const m={};for(const a in k)for(const c of k[a])m[c]??=a;return m})};kMap();
if(!save.klab||typeof save.klab!=='object')save.klab={};
function key(e,on){if(mode!=='play'||e.target.matches?.('input')||on&&(e.ctrlKey&&!e.code.startsWith('Control')||e.metaKey))return;
 const ms=P.length===1?[KM[0]]:KM.slice(1,P.length+1),hits=ms.map(m=>m[e.code]),hit=hits.some(k=>k&&k!=='pause'),stop=!hit&&KM[0][e.code]==='pause';
 if(on&&paused&&!stop&&!e.repeat&&(e.code==='Space'||hit)){paused=false;e.preventDefault();return}
 if(stop){e.preventDefault();if(on&&!e.repeat&&kind!=='net')paused=!paused;return}
 hits.forEach((k,i)=>{const p=P[i];if(p&&k){if(on&&!e.repeat)press(p,k);p.k[k]=on}});
 if(hit)e.preventDefault()}
addEventListener('keydown',e=>key(e,true));addEventListener('keyup',e=>key(e,false));
/* Nach dem Lauf startet die Leertaste sofort neu. Kurz warten, damit der letzte Sprung nicht schon zählt. Im Online-Raum erst, wenn alle fertig sind */
addEventListener('keydown',e=>{if(e.code!=='Space'||mode!=='over'||$('over').hidden||$('over').inert||lvGo||!$('orv').hidden)return;const a=document.activeElement;if(a&&a!==document.body&&a!==$('again')&&$('over').contains(a))return;e.preventDefault();
 if(e.repeat||performance.now()-overAt<350)return;if(kind==='net'&&others().some(o=>o.a&&o.r===round))return toast('Es laufen noch nicht alle ins Ziel. Warte kurz.');$('again').click()});
addEventListener('blur',()=>{for(const p of P)if(!p.bot)p.k={};if(mode==='play'&&kind!=='net')paused=true});
$('touch').querySelectorAll('button').forEach(b=>{b.onpointerdown=e=>{const k=b.dataset.k;e.preventDefault();if(paused){paused=false;return}press(P[0],k);P[0].k[k]=true};b.onpointerup=b.onpointercancel=b.onpointerleave=()=>{P[0].k[b.dataset.k]=false}});
cv.onpointerdown=e=>{if(mode==='story')return STO.tipp();if(mode==='chill')return cTap(e);if(paused){paused=false;return}if(mode==='play'){press(P[0],'up');P[0].k.up=true}};cv.onpointerup=cv.onpointercancel=()=>{if(!P[0].bot)P[0].k.up=false};
/* ---------- Ton: eigene Musik aus dem Synthesizer ---------- */
let A=null,out,beat=0,nextT=0,noise;
/* dmp dämpft alles, wenn im Endkampf das Licht ausgeht oder die Zeit langsam läuft */
let dmp=null;const ekMuf=()=>{const e=EK;if(!e||mode!=='play'||boAsk)return 2e4;if(e.dr)return e.st==='gate'?e.por?1400:4200:2e4;if(e.br&&e.st!=='br')return e.st==='dark'&&e.t<2.2?Math.max(300,2e4*(.015)**(e.t/2.2)):e.st==='gate'&&!e.por&&e.k!==5?4200:e.por?1400:2e4;if(e.st==='dark')return e.t<3.2?2e4*(.012)**Math.min(1,e.t/2.4):Math.min(5200,240+(e.t-3.2)*1500);if(e.st==='gate')return e.por?1100:4200;return ekEnv('zeit')>.05?1500:2e4};
function audio(){if(!A){try{A=new(self.AudioContext||self.webkitAudioContext)}catch(e){return}out=A.createGain();out.gain.value=save.mute?0:.5;const c=A.createDynamicsCompressor();dmp=A.createBiquadFilter();dmp.type='lowpass';dmp.frequency.value=2e4;dmp.Q.value=.4;out.connect(dmp);dmp.connect(c);c.connect(A.destination);
  noise=A.createBuffer(1,A.sampleRate*.3,A.sampleRate);const n=noise.getChannelData(0);for(let i=0;i<n.length;i++)n[i]=Math.random()*2-1;nextT=A.currentTime+.05}
 A.resume?.()}
function tone(t,f,l,v,type='triangle',to){const o=A.createOscillator(),a=A.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+l);a.gain.setValueAtTime(v,t);a.gain.exponentialRampToValueAtTime(.001,t+l);o.connect(a);a.connect(out);o.start(t);o.stop(t+l)}
function hiss(t,l,v,f){const s=A.createBufferSource(),q=A.createBiquadFilter(),a=A.createGain();s.buffer=noise;q.type='highpass';q.frequency.value=f;a.gain.setValueAtTime(v,t);a.gain.exponentialRampToValueAtTime(.001,t+l);s.connect(q);q.connect(a);a.connect(out);s.start(t);s.stop(t+l)}
const mid=n=>440*2**((n-69)/12);
const BASS=[38,38,45,38,34,34,41,34,31,31,38,43,33,33,40,45];
const TUNE=[74,0,0,77,0,81,79,0,77,0,74,0,72,74,0,0, 70,0,74,0,77,0,0,76,74,0,72,0,70,0,69,0, 67,0,70,0,74,0,77,0,79,0,0,77,76,0,74,0, 73,0,76,0,79,0,81,0,0,82,81,0,79,76,73,0];
/* ---------- Kampfmusik ----------
   Jeder Boss hat ein eigenes Stück aus acht Takten: der Dieb frech und schleichend, der Krieger mit Taiko-Trommeln in einer
   japanischen Tonleiter, der Nachtfürst schnell, tief und bedrohlich. ro = Bass je halber Takt, me = Melodie als [Ton, Länge in 16teln],
   0 ist Pause. Im Countdown spielen nur Bass und Trommeln, bei "Los!" setzt die Melodie ein. */
const BMUS=[{b:148,ro:[38,38,33,33,34,34,33,33,34,31,36,33,31,38,33,33],me:[74,2,0,1,74,1,77,2,74,2,81,3,80,1,79,2,77,2, 76,2,77,2,74,4,0,2,69,2,72,2,73,2, 74,2,0,1,74,1,77,2,79,2,82,3,81,1,79,2,77,2, 81,6,79,2,76,4,73,4, 86,3,84,1,82,2,81,2,82,3,81,1,79,2,77,2, 79,3,77,1,76,2,74,2,76,4,69,4, 70,2,74,2,79,2,82,2,81,2,77,2,74,2,77,2, 76,2,73,2,76,2,79,2,81,8]},
 {b:156,ro:[38,38,31,33,38,39,38,38,31,33,39,38,31,39,39,33],me:[74,4,75,2,74,2,70,4,69,4, 67,2,69,2,70,2,74,2,69,8, 74,4,75,2,79,2,81,4,79,2,75,2, 74,6,75,1,74,1,70,2,69,2,74,4, 82,4,81,2,79,2,81,4,75,2,79,2, 82,2,81,2,79,2,75,2,74,4,70,4, 67,2,70,2,74,2,75,2,79,2,81,2,82,2,86,2, 87,4,86,2,82,2,81,8]},
 {b:172,ro:[38,38,34,33,38,34,32,33,38,31,39,34,39,39,33,33],me:[74,6,77,2,80,4,79,4, 77,6,76,2,74,4,73,4, 74,6,77,2,82,4,81,4, 80,4,81,4,85,8, 86,3,85,1,86,2,81,2,82,3,81,1,79,2,77,2, 79,3,77,1,79,2,75,2,77,4,74,4, 75,2,79,2,82,2,87,2,86,2,82,2,79,2,75,2, 76,2,79,2,82,2,85,2,88,4,85,4]}];
for(const m of BMUS){m.at=[];let s=0;for(let i=0;i<m.me.length;i+=2){if(m.me[i])m.at[s]=[m.me[i],m.me[i+1]];s+=m.me[i+1]}}
/* Gehaltener Ton mit weichem Filter, klingt voller als tone() */
function brass(t,f,l,v,cut,type='sawtooth'){const q=A.createBiquadFilter(),a=A.createGain();q.type='lowpass';q.frequency.setValueAtTime(cut*1.6,t);q.frequency.exponentialRampToValueAtTime(cut,t+l);a.gain.setValueAtTime(.001,t);a.gain.linearRampToValueAtTime(v,t+.012);a.gain.setValueAtTime(v*.8,t+l*.7);a.gain.exponentialRampToValueAtTime(.001,t+l);q.connect(a);a.connect(out);for(const d of[-5,5]){const o=A.createOscillator();o.type=type;o.frequency.value=f;o.detune.value=d;o.connect(q);o.start(t);o.stop(t+l)}}
const taiko=(t,v=.55,f=118)=>{tone(t,f,.34,v,'sine',44);hiss(t,.05,v*.25,900)},TAI='x..x..x.x..x.xxx',CLV='..x..x..x...x.x.';
/* Ein Sechzehntel der Kampfmusik. l Boss, n Zähler, intro ohne Melodie, wild wenn er müde wird. Vier Runden wechseln sich ab, damit es nicht eintönig wird */
function battle(t,l,n,intro,wild){const m=BMUS[l],e=60/m.b/4,s=n%128,q=s%16,z=(n>>7)%4,ro=m.ro[s>>3],fillIn=s>=120,low=l===2&&z===2&&!intro;
 if(l===0){if(q%4===0)tone(t,150,.14,.36,'sine',45);if(q===4||q===12)hiss(t,.12,.16,1800);if(CLV[q]==='x')tone(t,1250,.05,.06,'square');if(q%2)hiss(t,.03,.06,7000)
  if(q%4===0||q%8===6)brass(t,mid(ro+(q%8===6?12:0)),e*1.7,.09,800)}
 if(l===1){if(TAI[q]==='x')taiko(t,q%8?.24:.38,q%8?140:112);if(q===4||q===12){hiss(t,.13,.17,1700);tone(t,820,.06,.06,'square',500)}if(q%2)hiss(t,.03,.06,7500)
  if(q%2===0)brass(t,mid(ro+(q%8===6?12:0)),e*1.8,.075,760)}
 if(l===2){if(q%2===0||q%8===7)tone(t,150,.1,.3,'sine',42);if(q===4||q===12){hiss(t,.16,.24,1500);tone(t,230,.1,.2,'triangle',120)}if(q%2===0)hiss(t,.03,.06,7800)
  brass(t,mid(ro+[0,0,12,0,0,0,12,0,0,0,12,0,1,0,3,1][q]),e*.95,.075,760);if(q%8===0){brass(t,mid(ro+24),e*7.6,.06,900);brass(t,mid(ro+31),e*7.6,.045,900)}}
 if(s===0&&!intro){hiss(t,.3,.3,3500);if(l)taiko(t,.45,95)}
 if(fillIn||intro&&q>11)(l?taiko(t,.14+.025*(q%8),150+q*6):q%2===0&&hiss(t,.08,.14,1500));if(wild&&q%4===2)hiss(t,.09,.14,1700);
 if(intro)return e;
 const k=m.at[s];if(k){const f=mid(k[0]-(low?12:0)),d=k[1]*e;
  if(l===0){tone(t,f,Math.min(.34,d*1.1),.17,'square');tone(t,f*2,.12,.05);if(z%2)tone(t+e/2,f/2,.2,.07)}
  if(l===1){tone(t,f,Math.max(.3,d*1.1),.24);tone(t,f*2,.1,.07,'square');tone(t+.004,f*3,.05,.04,'sine');if(z%2)brass(t,f/2,d*.95,.075,1300)}
  if(l===2){brass(t,f,d*.98,.13,low?1300:2400);if(z===3)brass(t,f*2,d*.98,.04,3200);if(z%2)tone(t,f/2,d,.09,'triangle')}}
 if(z%2&&q%2===0)tone(t,mid(ro+[24,36,48,36][q/2%4]+(l===2&&q%8===4?1:0)),.1,.045,'square');
 return e*(wild?.94:1)}
function choir(t,f,l,v){const a=A.createGain(),q=A.createBiquadFilter(),w=A.createBiquadFilter();q.type='bandpass';q.frequency.value=760;q.Q.value=1.1;w.type='bandpass';w.frequency.value=1150;w.Q.value=1.4;a.gain.setValueAtTime(.001,t);a.gain.linearRampToValueAtTime(v,t+Math.min(.12,l*.3));a.gain.setValueAtTime(v,t+l*.75);a.gain.linearRampToValueAtTime(.001,t+l);q.connect(a);w.connect(a);a.connect(out);
 for(const d of[-9,0,9]){const o=A.createOscillator();o.type='sawtooth';o.frequency.value=f;o.detune.value=d;o.connect(q);o.connect(w);o.start(t);o.stop(t+l+.02)}}
/* ---------- Musik zum Endkampf ----------
   Eigene Stücke aus je 16 Takten. c = Akkord je Takt [Grundton, Terz], me = Melodie wie oben.
   T Rennen gegen die drei: treibender Bass, Bläser, Handtrommeln (w: Kagemaru rastet aus, höher, schneller, mit Chor).
   G Runde 1: rätselhaft, kreisende Glocken und Streicher (h: Runde 2, höher und mit vollem Schlagzeug).
   R Rage: Orgel, Chor, Klavierläufe und Pauken.
   S Sozoru: Orgel, Harfe und Chor, feierlich (p: Runde 2, mit vollem Schlagzeug).   Z Sein Zorn: rasend schnell, Amboss und Doppelschläge. */
const EMU={T:{b:176,c:[[36,3],[36,3],[32,4],[34,4],[36,3],[39,4],[29,3],[31,4],[32,4],[34,4],[31,3],[36,3],[29,3],[37,4],[31,4],[31,4]],
  me:[0,2,67,2,72,2,75,2,74,3,72,3,70,2, 72,6,67,2,63,2,67,2,72,4, 0,2,68,2,72,2,75,2,77,3,75,3,72,2, 74,6,70,2,74,2,77,2,79,4, 80,3,79,3,75,2,72,4,75,4, 79,6,77,2,75,2,74,2,70,4, 77,3,75,3,72,2,68,2,72,2,77,4, 79,8,71,2,74,2,77,2,79,2,
   84,6,82,2,80,4,75,4, 82,6,80,2,77,4,74,4, 79,3,77,3,74,2,70,4,74,4, 75,8,72,4,67,4, 80,3,79,3,77,2,72,4,77,4, 80,6,77,2,73,4,80,4, 79,4,83,4,86,4,83,4, 79,8,74,2,77,2,79,2,83,2]},
 G:{b:164,c:[[30,3],[30,3],[38,4],[38,4],[31,4],[31,4],[37,4],[37,4],[35,3],[33,4],[31,4],[30,3],[38,4],[40,4],[29,3],[37,4]],
  me:[73,6,74,2,73,4,69,4, 66,12,0,4, 74,6,76,2,74,4,69,4, 78,8,76,4,74,4, 79,6,78,2,74,4,71,4, 74,8,71,4,67,4, 73,4,77,4,80,4,77,4, 85,8,0,2,80,2,77,2,73,2,
   78,3,76,3,74,2,71,4,74,4, 76,3,74,3,73,2,69,4,73,4, 74,3,73,3,71,2,67,4,71,4, 73,8,66,2,69,2,73,2,78,2, 81,6,78,2,74,4,78,4, 80,6,76,2,71,4,80,4, 83,4,80,4,77,4,74,4, 77,4,80,4,85,8]},
 R:{b:186,c:[[38,3],[34,4],[31,3],[33,4],[38,3],[39,4],[36,4],[33,4],[34,4],[36,4],[41,4],[38,3],[31,3],[39,4],[33,4],[33,4]],
  me:[74,8,69,4,74,4, 77,6,76,2,74,8, 79,6,77,2,74,4,70,4, 73,4,76,4,81,8, 86,8,81,4,77,4, 87,6,86,2,82,4,79,4, 84,6,82,2,79,4,76,4, 81,8,85,8,
   82,4,86,4,89,6,86,2, 88,4,84,4,79,8, 81,3,84,3,89,2,88,4,84,4, 86,12,81,4, 82,3,81,3,79,2,74,4,79,4, 87,3,86,3,82,2,79,4,82,4, 81,2,85,2,88,2,85,2,81,4,88,4, 93,8,85,4,81,4]},
/* Sozoru: S = sein Thema in e-Moll, schnell und heldenhaft, der Mittelteil in g-Moll singt, der Schluss steigt immer höher. Z = dasselbe Thema im Zorn, einen Ton tiefer und härter */
 S:{b:184,c:[[40,3],[36,4],[38,4],[35,3],[40,3],[36,4],[33,3],[35,4],[31,3],[39,4],[34,4],[29,4],[31,3],[39,4],[36,3],[38,4],[36,3],[32,4],[34,4],[39,4],[37,3],[33,4],[30,4],[35,4]],
  me:[76,6,79,2,83,8, 84,3,83,3,79,2,76,8, 78,6,81,2,86,6,84,2, 83,12,78,2,79,2, 76,4,83,4,88,6,86,2, 84,3,86,3,84,2,83,4,79,4, 81,6,84,2,88,4,84,4, 87,12,83,4,
   82,8,81,4,79,4, 79,6,82,2,87,8, 86,8,82,4,77,4, 84,12,81,4, 82,4,86,4,91,6,89,2, 87,4,86,4,82,4,79,4, 84,3,87,3,91,2,87,4,84,4, 90,8,86,4,81,4,
   79,2,84,2,87,4,86,2,84,2,79,4, 80,2,84,2,87,4,84,8, 82,2,86,2,89,4,87,2,86,2,82,4, 91,12,87,4, 80,2,85,2,88,4,87,2,85,2,80,4, 81,2,85,2,88,4,93,8, 94,6,92,2,90,4,85,4, 83,4,87,4,90,4,95,4]},
 Z:{b:198,c:[[38,3],[34,4],[36,4],[33,3],[38,3],[34,4],[31,3],[33,4],[38,3],[41,4],[32,4],[31,3],[34,4],[31,3],[39,4],[33,4]],
  me:[74,6,77,2,81,8, 82,3,81,3,77,2,74,8, 76,6,79,2,84,6,82,2, 81,12,75,2,77,2, 74,4,81,4,86,6,84,2, 82,3,84,3,82,2,81,4,77,4, 79,6,82,2,86,4,82,4, 85,12,81,4,
   93,8,89,4,86,4, 93,3,91,3,89,2,84,4,81,4, 92,6,91,2,87,4,84,4, 91,4,86,4,82,4,79,4, 94,6,93,2,89,4,86,4, 91,3,89,3,87,2,82,4,79,4, 87,2,91,2,94,2,91,2,87,4,82,4, 88,4,85,4,81,4,85,4]}};
for(const m of Object.values(EMU)){m.at=[];let s=0;for(let i=0;i<m.me.length;i+=2){if(m.me[i])m.at[s]=[m.me[i],m.me[i+1]];s+=m.me[i+1]}m.len=s}
/* Orgel: Grundton, Oktave und Quinte darüber */
const organ=(t,f,l,v)=>{for(const[u,w]of[[1,1],[2,.55],[3,.28],[4,.2]]){const o=A.createOscillator(),a=A.createGain();o.frequency.value=f*u;a.gain.setValueAtTime(.001,t);a.gain.linearRampToValueAtTime(v*w,t+.02);a.gain.setValueAtTime(v*w,t+l*.85);a.gain.linearRampToValueAtTime(.001,t+l);o.connect(a);a.connect(out);o.start(t);o.stop(t+l+.02)}};
const WHOLE=[0,2,4,6,8,10,12,14],RUF=[0,6,3,8,1,7,4,10];
/* ---------- Jikuryus Musik ----------
   Eigene Stücke mit eigenen Instrumenten: Koto, Shamisen, Bambusflöte, Taiko, Gong, Chor, Bläser und Streicher, mit etwas Hall.
   j Drachentanz (Runde 1), k Zeitbruch (Runde 2, steht still, solange die Zeit steht), v Drachenzorn (Runde 3), n Ankunft, x sein Abschied.
   Jedes Stück wird einmal ausgerechnet: Auftakt vier Takte, danach laufen sechzehn Takte im Kreis. RZT[k][Sechzehntel] sind die Klänge dazu */
let RZ=null;const RZT={},rzAt=m=>{const r={};let s=0;for(let i=0;i<m.length;i+=2){if(m[i])r[s]=[m[i],m[i+1]];s+=m[i+1]}return r},rzTri=([r,k])=>k===3?[r,r+3,r+7]:k===4?[r,r+4,r+7]:[r,r+5,r+7];
function rzMk(){const R=A.sampleRate,D=A.createGain(),W=A.createGain(),cv=A.createConvolver(),wg=A.createGain(),sh=A.createBiquadFilter(),hs=A.createBiquadFilter(),ma=A.createGain(),NZ=A.createBuffer(1,R*2,R),nd=NZ.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
 const ir=A.createBuffer(2,R*1.7,R);for(const ch of[0,1]){const d=ir.getChannelData(ch);let y=0;for(let i=0;i<d.length;i++){const u=i/R;y+=(Math.random()*2-1-y)*(.75-.5*Math.min(1,u/1.4));d[i]=(i<R*.012?0:y)*Math.exp(-u*3.2)}}cv.buffer=ir;wg.gain.value=.5;W.connect(cv);cv.connect(wg);wg.connect(sh);D.connect(sh);sh.type='lowshelf';sh.frequency.value=170;sh.gain.value=-7;hs.type='highshelf';hs.frequency.value=1500;hs.gain.value=4;sh.connect(hs);hs.connect(ma);ma.gain.value=RZV;ma.connect(out);
 const P=(p,w)=>{const x=A.createStereoPanner(),h=A.createGain();x.pan.value=p;h.gain.value=w;x.connect(D);x.connect(h);h.connect(W);return x},B={mi:P(0,.18),pi:P(-.18,.3),st:P(.38,.4),sl:P(-.42,.4),co:P(.05,.7),br:P(-.1,.4),bl:P(.3,.8),dr:P(0,.14),pk:P(.12,.4)};
 const osc=(ty,f,t,l,to,det=0)=>{const o=A.createOscillator();o.type=ty;o.frequency.setValueAtTime(f,t);o.detune.value=det;o.connect(to);o.start(t);o.stop(t+l);return o};
 const env=(t,a,v,l,r,to)=>{const h=A.createGain();h.gain.setValueAtTime(0,t);h.gain.linearRampToValueAtTime(v,t+a);h.gain.setValueAtTime(v,t+Math.max(a,l));h.gain.linearRampToValueAtTime(0,t+Math.max(a,l)+r);h.connect(to);return h};
 const dec=(t,v,l,to)=>{const h=A.createGain();h.gain.setValueAtTime(0,t);h.gain.linearRampToValueAtTime(v,t+.004);h.gain.exponentialRampToValueAtTime(.0004,t+l);h.connect(to);return h};
 const fil=(ty,f,q,to)=>{const x=A.createBiquadFilter();x.type=ty;x.frequency.value=f;x.Q.value=q;x.connect(to);return x},nz=(t,l,v,ty,f,q,to)=>{const s=A.createBufferSource();s.buffer=NZ;s.loop=true;s.connect(fil(ty,f,q,dec(t,v,l,to)));s.start(t,(t*7.3)%1);s.stop(t+l)};
 return{ma,
 piano(t,n,v=.2){const f=mid(n),l=1.6,q=fil('lowpass',f*6+900,.3,dec(t,v,l,B.pi));osc('triangle',f,t,l,q);osc('sawtooth',f*1.001,t,l*.5,q)},
 str(t,n,l,v=.05,cut=2600,at=.05,bus='st'){const q=fil('lowpass',cut,.4,env(t,at,v*1.35,l-.03,.09,B[bus]));for(const d of[-8,8])osc('sawtooth',mid(n),t,l+.12,q,d)},
 choir(t,n,l,v=.05,vo='a'){const e=env(t,Math.min(.12,l*.3),v*1.3,l-.05,.22,B.co),m=A.createGain();for(const[f,w]of vo==='a'?[[720,1],[1150,.7]]:[[430,1],[820,.6]]){const x=A.createGain();x.gain.value=w*2.4;x.connect(e);m.connect(fil('bandpass',f,3.6,x))}const lo=A.createGain();lo.gain.value=.2;lo.connect(e);m.connect(lo);for(const d of[-9,9])osc('sawtooth',mid(n),t,l+.25,m,d)},
 horn(t,n,l,v=.09,cut=1900){const q=fil('lowpass',cut,.8,env(t,.025,v*1.25,l-.05,.08,B.br));q.frequency.setValueAtTime(400,t);q.frequency.linearRampToValueAtTime(cut*1.5,t+.05);q.frequency.linearRampToValueAtTime(cut,t+Math.max(.1,l*.6));for(const d of[-6,6])osc('sawtooth',mid(n),t,l+.1,q,d)},
 bell(t,n,v=.06,l=2.4){for(const[u,w,k]of[[1,1,1],[2.01,.5,.7],[2.76,.4,.5]])osc('sine',mid(n)*u,t,l*k,dec(t,v*w,l*k,B.bl))},
 glass(t,n,v=.05,l=.5){osc('sine',mid(n),t,l,dec(t,v,l,B.bl))},
 bass(t,n,l,v=.2){const q=fil('lowpass',620,.8,env(t,.006,v,l*.8,.04,B.mi));osc('sawtooth',mid(n),t,l+.06,q);osc('sine',mid(n),t,l+.06,q)},
 kick(t,v=.5){const o=osc('sine',170,t,.22,dec(t,v,.22,B.dr));o.frequency.exponentialRampToValueAtTime(44,t+.09)},
 sn(t,v=.25){nz(t,.2,v,'bandpass',2100,.5,B.pk);osc('triangle',230,t,.12,dec(t,v*.7,.12,B.dr)).frequency.exponentialRampToValueAtTime(150,t+.1)},
 hat(t,v=.05,l=.04){nz(t,l,v,'highpass',8000,.5,B.st)},cym(t,v=.2,l=2.2){nz(t,l,v,'highpass',4200,.4,B.st)},
 swell(t,l,v=.16){const s=A.createBufferSource(),h=A.createGain();s.buffer=NZ;s.loop=true;h.gain.setValueAtTime(.001,t);h.gain.exponentialRampToValueAtTime(v,t+l);h.gain.linearRampToValueAtTime(0,t+l+.03);s.connect(fil('highpass',3500,.5,h));h.connect(B.st);s.start(t);s.stop(t+l+.05)},
 koto(t,n,v=.14,l=1.1){const f=mid(n),q=fil('lowpass',f*6+800,1.2,dec(t,v,l,B.pi));q.frequency.exponentialRampToValueAtTime(f*1.6+200,t+l*.5);for(const[ty,d]of[['sawtooth',-3],['triangle',4]])osc(ty,f*1.012,t,l*(d>0?1:.6),q,d).frequency.exponentialRampToValueAtTime(f,t+.05)},
 sham(t,n,v=.13,l=.3){const f=mid(n),q=fil('bandpass',Math.min(5200,f*3.2),.7,dec(t,v*2,l,B.sl));osc('sawtooth',f,t,l,q,-4);osc('square',f*1.002,t,l*.7,q,3);nz(t,.03,v*1.3,'bandpass',1500,.9,B.dr)},
 shaku(t,n,l,v=.1){const f=mid(n),e=env(t,Math.min(.07,l*.3),v,l-.05,.1,B.co),vb=A.createOscillator(),vg=A.createGain();vb.frequency.value=5.3;vg.gain.setValueAtTime(0,t);vg.gain.setValueAtTime(0,t+Math.min(.18,l*.5));vg.gain.linearRampToValueAtTime(22,t+Math.max(.3,l));vb.connect(vg);vb.start(t);vb.stop(t+l+.15);for(const[u,w,ty]of[[1,1,'triangle'],[2,.22,'sine']]){const x=A.createGain();x.gain.value=w;x.connect(e);const o=osc(ty,f*u*.955,t,l+.15,x);o.frequency.exponentialRampToValueAtTime(f*u,t+.055);vg.connect(o.detune)}nz(t,Math.min(.6,l),v*.6,'bandpass',f*2,2,B.co)},
 taiko(t,v=.55,f=86){osc('sine',f*1.9,t,.6,dec(t,v,.6,B.pk)).frequency.exponentialRampToValueAtTime(f*.62,t+.09);nz(t,.07,v*.55,'lowpass',1300,.6,B.pk)},
 shime(t,v=.12){nz(t,.05,v*1.4,'bandpass',2900,1,B.sl)},holz(t,v=.1){osc('sine',1480,t,.09,dec(t,v,.09,B.st))},
 gong(t,v=.2){for(const[u,w,k]of[[1,1,5],[1.48,.6,4],[2.1,.5,3.2],[2.67,.4,2.6],[3.9,.25,1.8]])osc('sine',98*u,t,k,dec(t,v*w,k,B.bl),u*3);nz(t,1.6,v*.35,'bandpass',900,.6,B.bl)},
 rueck(t,ns,l,v=.05){for(const n of ns){const e=A.createGain();e.gain.setValueAtTime(.0005,t);e.gain.exponentialRampToValueAtTime(v,t+l);e.gain.linearRampToValueAtTime(0,t+l+.02);const q=fil('lowpass',500,.5,e);q.frequency.exponentialRampToValueAtTime(5200,t+l);e.connect(B.co);osc('sawtooth',mid(n),t,l+.04,q)}},
 low(t,n,l,v=.25){osc('sine',mid(n),t,l+.3,env(t,.02,v,l*.7,l*.3,B.mi))}}}
/* Tempo je Stück */
const RZV=.8,RZB={j:160,k:156,v:184,n:56,x:84},RZS={
 j(I){const e=60/160/4,bar=16*e,c=[[38,3],[38,3],[34,4],[36,4],[38,3],[31,3],[34,4],[33,5], [34,4],[36,4],[38,3],[41,4],[31,3],[34,4],[33,5],[33,4]];
  const me=rzAt([69,2,74,6,77,3,76,3,74,2, 81,10,82,2,81,4, 77,6,74,2,70,8, 72,4,76,4,79,6,77,2, 81,6,86,2,84,2,82,2,81,4, 82,6,79,2,74,8, 77,3,79,3,82,2,86,8, 88,4,86,4,81,8,
   86,6,89,2,86,4,82,4, 84,6,88,2,91,8, 89,3,88,3,86,2,81,4,86,4, 84,4,89,4,93,6,91,2, 91,6,89,2,86,4,82,4, 89,3,91,3,89,2,86,4,82,4, 81,4,86,4,88,8, 85,4,88,4,93,8]);
  let t=0;const TK='x..x..x.x..x.xxx',LK=[62,64,65,69,70,74,76,77,81,82,86];
  for(let b=0;b<4;b++,t+=bar){if(!b){I.gong(t,.34);I.low(t,26,bar*2,.24)}
   if(b<2){if(!b){I.shaku(t+4*e,69,3*e,.13);I.shaku(t+7*e,74,8*e,.15)}else{I.shaku(t,77,3*e,.14);I.shaku(t+3*e,76,3*e,.14);I.shaku(t+6*e,70,2*e,.12);I.shaku(t+8*e,69,8*e,.14)}for(let s=0;s<11;s++)if(b)I.koto(t+bar*.45+s*e*.55,LK[s],.09)}
   for(let s=0;s<16;s++){const x=t+s*e;if(b>0&&TK[s]==='x')I.taiko(x,b>1?.55:.3);if(b>1){if(s%2)I.shime(x,.08);I.koto(x,[50,57,62,57,63,62,57,50,50,57,62,65,64,62,57,51][s],.13);if(s%8===0)I.holz(x,.09)}}if(b>1)for(const n of[50,57,62])I.choir(t,n+(b===3&&n===62?1:0),bar*.97,.05,'o');if(b===3){I.swell(t,bar);for(let s=8;s<16;s++)I.taiko(t+s*e+e/2,.15+.04*(s-8),120)}}
  for(let b=0;b<16;b++,t+=bar){const h=b>7,ch=c[b],[r]=ch,T=rzTri(ch),A=[...T,T[0]+12,T[1]+12,T[2]+12];if(b%8===0){I.cym(t,.26);I.gong(t,.24)}if(h)for(const n of T)I.choir(t,n+(r>36?12:24),bar*.98,.05);else for(const n of T)I.str(t,n+(r>36?12:24),bar*.97,.018,1500,.12);
   for(let s=0;s<16;s++){const x=t+s*e,m=me[b*16+s];if(TK[s]==='x')I.taiko(x,s%8?.36:.55,s%8?104:80);if(s===4||s===12)I.sn(x,.17);if(s%2)I.shime(x,s%4===3?.09:.05);if(s===6||s===14)I.holz(x,.08);if('x..x..x...x.x...'[s]==='x')I.kick(x,.32);
    I.koto(x,A[[0,2,3,2,4,3,2,1,0,2,3,4,5,4,3,2][s]]+(r>36?12:24),s%4?.1:.15,.8);if(s%2===0)I.bass(x,r-(r>35?12:0)+[0,0,12,0,0,7,12,0][s>>1],e*1.7,.16);
    if(h&&'x..x..x.....x...'[s]==='x')for(const n of T)I.horn(x,n+12+(r<36?12:0),e*2,.032,2400);
    if(m){const l=m[1]*e;I.shaku(x,m[0],l,h?.1:.15);I.str(x,m[0]-12,l,.035,2800,.04);if(h){I.horn(x,m[0]-12,l,.1,2200);I.str(x,m[0],l,.05,4600,.03);I.choir(x,m[0],l,.05)}}
    if(b%8===7&&s>7){I.taiko(x,.14+.05*(s-8),84+s*3);if(s===8)I.swell(x,8*e)}}}},
 k(I){const e=60/156/4,bar=16*e,c=[[40,3],[36,4],[38,4],[35,3],[40,3],[31,4],[33,3],[35,5], [36,4],[38,4],[35,3],[40,3],[33,3],[38,4],[35,5],[35,4]];
  const me=rzAt([71,4,76,4,79,6,78,2, 79,6,76,2,72,8, 74,4,78,4,81,6,79,2, 78,8,74,4,71,4, 83,6,81,2,79,4,76,4, 74,4,79,4,83,8, 84,6,83,2,81,4,76,4, 83,16,
   84,8,88,8, 86,12,84,2,83,2, 83,8,78,8, 79,4,83,4,88,8, 88,6,86,2,84,4,81,4, 86,6,84,2,81,4,90,4, 88,8,90,8, 87,4,90,4,95,8]);
  let t=0;const tick=(x,q,v=.12)=>I.holz(x,q?v:v*1.5);
  for(let b=0;b<4;b++,t+=bar){for(let s=0;s<16;s+=4)tick(t+s*e,s%8,.1+.02*b);if(b%2===0){I.gong(t,.22);I.bell(t,b?83:76,.13,3.6);for(const n of b?[48,55,64]:[52,55,59])I.choir(t,n,bar*1.96,.05,'o');I.low(t,b?24:28,bar*2,.22)}else I.bell(t+8*e,b>2?78:79,.08,2.5);
   if(b>1)for(let s=0;s<16;s++)I.glass(t+s*e,[76,83,88,83,79,83,90,83,76,83,91,88,79,88,83,78][s],.04+.01*(b-2),.5);if(b===3)I.rueck(t,[52,59,64,71],bar,.08)}
  for(let b=0;b<16;b++,t+=bar){const h=b>7,ht=b>7&&b<12,ch=c[b],[r]=ch,T=rzTri(ch),A=[...T,T[0]+12,T[1]+12,T[2]+12],stop=b===7;if(b%8===0||b===12){I.cym(t,.3,2.6);I.gong(t,.26);I.taiko(t,.7,72)}
   if(stop){/* die Zeit steht */I.bell(t,83,.14,3.2);I.cym(t,.14,1.2);for(const n of[59,64,66])I.choir(t,n,bar*.98,.05,'o');for(let s=0;s<16;s+=4)tick(t+s*e,s%8,.2);I.rueck(t+2*e,[47,59,66,71,78],14*e,.09);continue}
   for(const n of T)I.choir(t,n+(r>36?12:24),bar*.98,h?.055:.034,h?'a':'o');I.low(t,r-(r>35?12:0),bar*.8,.14);
   for(let s=0;s<16;s++){const x=t+s*e,m=me[b*16+s];if(s%4===0)tick(x,s%8,.08);
    if(ht){if(s===0||s===6)I.taiko(x,s?.4:.62,76);if(s===8){I.sn(x,.28);I.taiko(x,.4,110)}if(s%4===0)I.piano(x,A[s>>2]+24,.16);I.glass(x,A[[0,2,4,5,4,2,1,3,5,3,1,2,4,5,4,3][s]]+36,.04,.6)}
    else{if('x..x..x...x.x...'[s]==='x')I.kick(x,.42);if(s===4||s===12)I.sn(x,.22);if('x.....x..x....x.'[s]==='x')I.taiko(x,.4,90);I.hat(x,s%4===2?.05:.02);I.str(x,A[[0,2,3,2,4,3,5,3,0,2,3,4,5,4,3,2][s]]+(r<36?36:24),e*.85,.036,3600,.006,'sl');I.koto(x,A[[3,2,4,2,3,1,4,2,3,2,5,4,3,2,1,0][s]]+24,.09,.7);if(s%2===0)I.bass(x,r-(r>35?12:0)+[0,12,0,12,0,12,7,12][s>>1],e*1.7,.17)}
    if(m){const l=m[1]*e;I.str(x,m[0],l,.06,4200,.04);I.str(x,m[0]-12,l,.04,2600,.04,'sl');if(h){I.horn(x,m[0]-12,l,.11,2200);I.choir(x,m[0],l,.055)}else{I.shaku(x,m[0],l,.07);I.bell(x,m[0],.035,1.2)}}
    if(b===15&&s>7||b===11&&s>11){I.taiko(x,.14+.05*(s-8),84+s*3);if(s===8)I.swell(x,8*e)}}}},
 v(I){const e=60/184/4,bar=16*e,c=[[41,3],[41,3],[42,4],[42,4],[37,4],[39,4],[36,5],[36,4], [37,4],[39,4],[41,3],[32,4],[34,3],[30,4],[36,5],[36,4]],H='x..x..x..x..x.x.';
  const me=rzAt([65,3,68,3,72,10, 77,6,75,2,72,4,68,4, 73,3,78,3,82,10, 85,6,82,2,78,8, 80,4,85,4,89,6,87,2, 87,6,85,2,82,4,79,4, 84,3,82,3,84,2,77,4,79,4, 84,6,88,2,91,8,
   89,6,92,2,89,4,85,4, 87,6,91,2,94,8, 92,6,91,2,89,4,84,4, 92,4,87,4,84,8, 85,6,89,2,94,4,89,4, 90,6,89,2,85,4,82,4, 84,4,89,4,91,8, 88,4,91,4,96,8]);
  let t=0;const SH=[0,0,12,0,1,0,12,0,0,7,0,12,1,0,8,7];
  for(let b=0;b<4;b++,t+=bar){if(!b)I.gong(t,.38);for(let s=0;s<16;s++){const x=t+s*e;if(H[s]==='x'){I.taiko(x,.66,74);if(b>0)for(const n of[29,41,48])I.horn(x,n+(b===3?1:0),e*1.5,.09,1300);if(b>1)for(const n of[53,56,60])I.choir(x,n+(b===3?n===56?2:1:0),e*1.7,.075)}if(b>0)I.sham(x,53+SH[s]+(b===3?1:0),s%4?.1:.16);if(b>1&&s%2)I.shime(x,.09);if(b===3&&s>7)I.taiko(x+e/2,.12+.05*(s-8),120)}if(b===3)I.swell(t,bar,.22)}
  for(let b=0;b<16;b++,t+=bar){const h=b>7,ch=c[b],[r]=ch,T=rzTri(ch),A=[...T,T[0]+12,T[1]+12,T[2]+12];if(b%8===0){I.cym(t,.3,2.6);I.gong(t,.3)}for(const n of T)I.choir(t,n+(r>36?12:24),bar*.98,h?.055:.03);I.low(t,r-(r>35?12:0),bar*.7,.13);
   for(let s=0;s<16;s++){const x=t+s*e,m=me[b*16+s];if(H[s]==='x'){I.taiko(x,s%6?.42:.6,s%6?100:76);I.kick(x,.34);I.bass(x,r-(r>35?12:0),e*1.8,.2);for(const n of T)h?I.horn(x,n+(r<36?24:12),e*1.6,.034,2600):I.choir(x,n+(r<36?24:12),e*1.8,.045)}
    if(s===4||s===12)I.sn(x,.23);if(s%2)I.shime(x,.07);I.sham(x,(h?A[[0,2,3,2,4,3,2,1,3,2,4,3,5,4,3,2][s]]:r+(r>36?0:12)+[0,0,12,0,T[1]-r,0,12,0,0,7,0,12,T[1]-r,0,7,12][s])+(h?(r<36?24:12):12),s%4?.1:.16);if(h)I.str(x,A[[5,4,3,4,3,2,3,2,5,4,3,2,1,2,3,4][s]]+(r<36?36:24),e*.85,.032,4200,.006,'sl');
    if(m){const l=m[1]*e;I.horn(x,m[0]-12,l,.12,2100);if(!h)I.horn(x,m[0]-(m[0]>79?24:0),l,.07,1800);else{I.shaku(x,m[0],l,.07);I.choir(x,m[0],l,.06);I.str(x,m[0],l,.05,4600,.03)}}
    if(b%8===7&&s>7){I.taiko(x,.16+.05*(s-8),84+s*3);if(s===8)I.swell(x,8*e)}}}},
 /* Ankunft: ein Gong, tiefe Stimmen und eine einsame Flöte */
 n(I){const e=60/56/4,bar=16*e;for(let b=0;b<8;b++){const t=b*bar;if(b%2===0){I.gong(t,.2);I.low(t,b%4?25:26,bar*1.8,.22);for(const n of b%4?[49,56,61]:[50,57,62])I.choir(t,n,bar*1.9,.026,'o')}
   for(const[s,n,l]of[[[4,69,3],[7,74,8]],[[2,77,3],[5,76,3],[8,70,8]],[[4,69,2],[6,70,2],[8,74,7]],[[0,73,12]],[[4,74,3],[7,81,8]],[[2,82,3],[5,81,3],[8,77,8]],[[4,76,2],[6,74,2],[8,70,7]],[[0,69,14]]][b])I.shaku(t+s*e,n,l*e,.1);if(b>1)for(let s=0;s<16;s+=4)I.holz(t+s*e,s%8?.025:.04);if(b%2)for(const[i,n]of[62,65,69,70,74].entries())I.koto(t+11*e+i*e*.5,n,.06);if(b>3){I.taiko(t,.22,70);I.taiko(t+3*e,.12,70)}}},
 /* Abschied: der Drachentanz, langsam und feierlich, am Ende in Dur */
 x(I){const e=60/84/4,bar=16*e,c=[[38,3],[38,3],[34,4],[36,4],[38,3],[31,3],[34,4],[36,4],[38,4],[43,4],[38,4],[38,4]],me=rzAt([69,2,74,6,77,3,76,3,74,2, 81,10,82,2,81,4, 77,6,74,2,70,8, 72,4,76,4,79,6,77,2, 81,6,86,2,84,2,82,2,81,4, 82,6,79,2,74,8, 77,3,79,3,82,2,86,8, 88,4,86,4,84,8, 86,6,81,2,90,8, 91,6,90,2,86,8, 85,4,88,4,90,8, 86,16]);
  for(let b=0;b<12;b++){const t=b*bar,h=b>5,[r]=c[b],T=rzTri(c[b]),V=[...T,T[0]+12,T[1]+12,T[2]+12];I.low(t,r-(r>35?12:0),bar*.9,.2);for(const n of T){I.choir(t,n+12,bar*.98,h?.05:.032,h?'a':'o');I.str(t,n+24,bar*.98,h?.03:.018,h?2600:1500,.3)}if(b%4===0)I.gong(t,.2);if(b===7)I.swell(t,bar);if(b===8)I.cym(t,.28,3);
   for(let s=0;s<16;s++){const x=t+s*e,m=me[b*16+s];if(s%2===0&&b<11)I.koto(x,V[[0,2,3,4,5,4,3,2][s/2]]+(r>36?12:24),.09,1.4);if(h&&b<11&&'x.....x.x...x...'[s]==='x')I.taiko(x,s?.28:.45,s?100:76);if(m){const l=m[1]*e;I.shaku(x,m[0],l,h?.09:.12);if(h){I.horn(x,m[0]-12,l,.09,2000);I.str(x,m[0],l,.05,4200,.05);I.choir(x,m[0]-12,l,.05)}else I.str(x,m[0]-12,l,.03,2000,.08)}}}}};
/* Ein Sechzehntel davon */
function drPlay(t,k,n){const e=60/RZB[k]/4;if(RZ?.A!==A)RZ={...rzMk(),A};if(!RZT[k]){const l=RZT[k]=[];RZS[k](new Proxy({},{get:(_,f)=>(...a)=>{const i=Math.floor(a[0]/e+1e-6);(l[i]||=[]).push([f,a[0]-i*e,a.slice(1)])}}))}
 /* Die Zeit steht: nur noch das Ticken, danach geht das Stück an derselben Stelle weiter */
 if(k==='k'&&EK?.zs){RZ.ma.gain.setTargetAtTime(.0001,t,.03);beat=n;const q=Math.round(t/e);if(q%3===0)tone(t,q%2?1250:1000,.05,.16,'square');return e}
 RZ.ma.gain.setTargetAtTime(RZV,t,.01);const i=k==='n'?n%128:k==='x'?n:n<320?n:64+(n-64)%256;for(const[f,u,a]of RZT[k][i]||[])RZ[f](t+u,...a);return e}
/* Ein Sechzehntel, k ist der Buchstabe aus musNow() */
function ekPlay(t,k,n){if('jkvnx'.includes(k))return drPlay(t,k,n);
 /* y: Niemand weiß, wer da kommt. Tiefer Klang, einzelne Glocken in Ganztönen, ferne Stimmen, sehr viel Stille */
 if(k==='y'){const e=60/60/4,q=n%16,z=n%64;if(z===0){tone(t,mid(26),6,.3,'sine');brass(t,mid(38),e*30,.05,240)}if(z===32){tone(t,mid(25),6,.28,'sine');brass(t,mid(37),e*30,.05,240)}
  if(z%32===4)for(const u of[50,56,61])choir(t,mid(u+(z>31?-1:0)),e*20,.055);if([0,3,6,11].includes(q)&&(n*7>>4)%3!==1){const f=mid(74+WHOLE[(RUF[(n>>2)%8])%8]);tone(t,f,2.2,.075,'sine');tone(t,f*2.76,.8,.018,'sine');tone(t+e*3,f,1.4,.022,'sine')}
  if(q===8||q===9)tone(t,62,.3,q===8?.26:.16,'sine',40);if(z===52)tone(t,2100,2,.02,'sine',300);return e}
 /* m: Er zeigt sich. Schwere Schläge, der Chor steigt an */
 if(k==='m'){const e=60/88/4,q=n%16,z=(n>>4)%4,ro=[26,27,29,33][z],th=[3,4,3,4][z];if(q===0||q===6){taiko(t,q?.3:.6,74);tone(t,mid(ro),1.4,.24,'sine')}if(q===0){for(const u of[24,24+th,31,36])choir(t,mid(ro+12+u),e*15,.07);organ(t,mid(ro+12),e*15,.07)}if(q===12||q===14)taiko(t,.25,110);if(q%2===0)tone(t,mid(ro+48+[0,th,7,12,7,th,0,-1][q/2]),.4,.045,'sine');return e}
 /* u: seine letzten Worte. Seine Melodie aus der Rage, ganz langsam, mit Orgel und Chor, bis die Trommeln ihn überrollen */
 if(k==='u'){const e=60/66/4,q=n%8,z=n>>3,[ro,th]=[[38,3],[34,4],[31,3],[33,4],[26,3]][Math.min(4,z)],m={0:[74,6],6:[69,2],8:[70,4],12:[74,4],16:[79,5],21:[77,3],24:[76,4],28:[81,4],32:[86,8]}[n];
  if(q===0){for(const u of[24,24+th,31])choir(t,mid(ro+u),e*7.6,.05+.008*z);organ(t,mid(ro),e*7.6,.09);tone(t,mid(ro-(ro>34?12:0)),e*7,.3,'sine');taiko(t,.4+.08*z,70)}if(q===4)taiko(t,.2+.06*z,86);
  if(q%2===0)tone(t,mid(ro+36+[0,th,7,12][q/2]),.5,.05,'triangle');if(m){brass(t,mid(m[0]),m[1]*e*.97,.075,2200);choir(t,mid(m[0]),m[1]*e,.07)}if(n>23)taiko(t,.1+.028*(n-23),110+(n-23)*7);return e}
 /* f: Triumph in Dur. Bläser, Chor, Glocken und Pauken, der letzte Akkord klingt aus */
 if(k==='f'){const e=60/126/4,q=n%16,z=n>>4;if(z>3)return e;const[ro,th]=[[38,4],[43,4],[33,4],[38,4]][z],m=[{0:[74,4],4:[78,2],6:[81,6],12:[86,4]},{0:[83,6],6:[81,2],8:[79,4],12:[83,4]},{0:[81,4],4:[85,4],8:[88,8]},{0:[90,20]}][z][q];
  if(q===0){for(const u of[24,24+th,31])for(const h of[choir,brass])h(t,mid(ro+u),e*(z>2?24:15),h===choir?.06:.03,2400);organ(t,mid(ro),e*(z>2?24:15),.09);taiko(t,.55,72);hiss(t,.3,.28,3000)}
  if(m){brass(t,mid(m[0]),m[1]*e*.97,.1,3200);brass(t,mid(m[0]-12),m[1]*e*.97,.06,2000);tone(t,mid(m[0]+12),Math.min(1.2,m[1]*e*1.5),.05,'sine')}
  if(z<3){if('x..x..x.x.x.xxxx'[q]==='x')taiko(t,q%8?.22:.36,q%8?130:96);if(q%4===0)tone(t,150,.12,.3,'sine',44);if(q===4||q===12)hiss(t,.15,.18,1600)}
  if(q%2===0)tone(t,mid(ro+36+[0,th,7,12,th+12,12,7,th][q/2]),.4,z>2?.035:.05,'sine');return e}
 /* d: Etwas Uraltes erwacht im Dunkeln. Tiefer Klang, eine große Glocke, langsam steigende Bläser */
 if(k==='d'){const e=60/72/4,q=n%16,z=(n>>4)%4,ro=[26,27,24,33][z],m={0:[50,10],12:[53,4],16:[51,10],28:[55,4],32:[55,8],40:[60,8],48:[57,6],54:[61,10]}[n%64];
  if(q===0){tone(t,mid(ro),4,.34,'sine');for(const u of[12,19,24])choir(t,mid(ro+u),e*15.6,.06);organ(t,mid(ro+12),e*15.6,.05);tone(t,mid(74),3.2,.07,'sine');tone(t,mid(74)*2.76,1.4,.025,'sine')}
  if(q===0||q===3)taiko(t,q?.24:.6,64);if(q===8||q===11)taiko(t,q===8?.36:.16,72);if(m){brass(t,mid(m[0]),m[1]*e*.97,.09,900);choir(t,mid(m[0]+12),m[1]*e*.97,.05)}
  if(q>11)taiko(t,.07+.03*(q-11),100+q*4);return e}
 /* l: Sozorus Abschied. Sein Thema ganz ruhig, Harfe und Chor, ohne Trommeln */
 if(k==='l'){const e=60/76/4,q=n%16,z=(n>>4)%4,[ro,th]=[[31,4],[36,4],[40,3],[38,4]][z],m={0:[74,6],6:[79,2],8:[83,8],16:[84,3],19:[83,3],22:[79,2],24:[76,8],32:[74,4],36:[83,4],40:[86,6],46:[84,2],48:[81,8],56:[86,8]}[n%64];
  if(q===0){for(const u of[24,24+th,31])choir(t,mid(ro+u),e*15.6,.05);organ(t,mid(ro+12),e*15.6,.05);tone(t,mid(ro),3,.2,'sine')}
  if(q%2===0)tone(t,mid(ro+36+[0,th,7,12,12+th,12,7,th][q/2]),1.1,.06,'triangle');if(m){tone(t,mid(m[0]),m[1]*e*1.2,.13,'triangle');brass(t,mid(m[0]-12),m[1]*e*.97,.035,1500);tone(t,mid(m[0]+12),1.2,.03,'sine')}return e}
 if('spz'.includes(k.toLowerCase())){const intro=k<'a',v=k.toLowerCase(),zo=v==='z',hot=v==='p',m=EMU[zo?'Z':'S'],e=60/(m.b*(hot?1.06:1))/4,s=n%m.len,q=s%16,z=Math.floor(n/m.len)%2,[ro,th]=m.c[s>>4],half=s>=128,hit=m.at[s],f=hit&&mid(hit[0]),d=hit&&hit[1]*e;
  if(q===0){for(const u of[24,24+th,31])choir(t,mid(ro+u),e*15.5,zo?.065:.05);organ(t,mid(ro+(ro<34?12:0)),e*15.5,zo?.09:.075)}
  if(zo){/* Doppelschläge, Amboss, tiefe Bläser in Sechzehnteln */
   if('xx.xxx.xxx.xxxxx'[q]==='x')tone(t,160,.07,.27,'sine',40);if(q===4||q===12){hiss(t,.2,.26,1100);tone(t,210,.14,.22,'triangle',95)}if(q===2||q===10){tone(t,1660,.16,.06,'square',1500);tone(t,2490,.1,.03,'sine')}if(q%8===0)taiko(t,.32,70);
   brass(t,mid(ro+[0,0,1,0,0,12,0,0,13,0,12,0,7,6,3,1][q]),e*.9,.055,780);if('x...x..x........'[q]==='x')for(const u of[24,24+th,31])brass(t,mid(ro+u),e*1.4,.04,2600);
   if(intro){if(q>3)taiko(t,.1+.02*q,100+q*8);return e}
   {const l=[0,th,6,7,12,12+th,18,19];tone(t,mid(ro+36+l[(s>>3)%2?7-s%8:s%8]),.16,.04,'square')}
   if(f){brass(t,f/2,d*.97,.1,2000);brass(t,f,d*.97,.09,3200);if(half||z)choir(t,f,d*.98,.08)}
   if(s%128===0){hiss(t,.3,.34,2200);tone(t,mid(26),2,.28,'sine')}if(s>=m.len-8)taiko(t,.22+.03*(q%8),120+q*7);return e}
  /* Champion-Tempo: Auftakt mit fallenden Läufen und Glocke, dann springender Bass, treibendes Schlagzeug, rennende Streicher, darüber Bläser */
  const wd=hot?1.12:1;
  if(intro){const u=n%64;if(u%16===0){hiss(t,.35,.3,2600);taiko(t,.5,70);tone(t,mid(u<32?88:91),1.6,.07,'sine');for(const w of[40,47,52])brass(t,mid(w+(u<32?0:3)),e*3,.07,2400)}
   const w=(u<32?88:91)-[0,1,4,5,7,8,11,12,12,13,16,17,19,20,23,24][q];brass(t,mid(w),e*1.1,.05,3400,'square');tone(t,mid(w-12),e*1.6,.06,'triangle');if(q%4===0)tone(t,150,.1,.3,'sine',42);if(u>47)taiko(t,.1+.02*q,110+q*8);return e}
  {const b=ro+(ro<34?12:0),l=[0,0,12,0,0,12,0,7,0,0,12,0,12,7,th,0][q];brass(t,mid(b+l),e*1.15,.085,760);if(q%2===0)tone(t,mid(b+l),e*1.8,.17,'sine')}
  if('x..x..x...x.x...'[q]==='x')tone(t,155,.1,.36*wd,'sine',42);if(q===4||q===12){hiss(t,.15,.24*wd,1500);tone(t,225,.1,.19,'triangle',110)}if(q===7||q===9||hot&&q===15)hiss(t,.05,.09,1900);hiss(t,.025,q%4===2?.075:.035,8200);
  if(hot&&'x..x..x.x..x..x.'[q]==='x')taiko(t,.2,96);
  {const a=[0,th,7,12,7,th,12,7,12+th,12,7,12,19,12+th,12,7][(q+(s>>4)%2*4)%16],w=ro+(ro<34?48:36)+a;brass(t,mid(w),e*.95,.032,3000);if(z||hot)tone(t,mid(w+12),e*1.1,.022,'square')}
  if(q===0||q===6||q===12&&s%32>15)for(const u of[24,24+th,31])brass(t,mid(ro+u),e*(q?1.6:2.6),.042,2600);
  if(f){brass(t,f,d*.97,.1,hot?3400:2900);brass(t,f/2,d*.97,.06,1900);tone(t,f,Math.max(.25,d*1.1),.07,'triangle');if(half)choir(t,f,d*.98,.075);if(s>=128&&s<256)tone(t,f*2,Math.max(.3,d),.028,'sine')}
  if(s%128===0){hiss(t,.4,.3,3000);tone(t,mid(86),1.8,.05,'sine')}if(s>=m.len-8||s%128>123)taiko(t,.15+.028*(q%8),130+q*6);return e}
 const intro=k<'a',v=k.toLowerCase(),race=v==='t'||v==='w',rage=v==='r',m=EMU[race?'T':rage?'R':'G'],hot=v==='w'||v==='h',up=v==='w'?2:v==='h'?3:0,e=60/(m.b*(v==='w'?1.05:v==='h'?1.05:1))/4,s=n%m.len,q=s%16,z=Math.floor(n/m.len)%2,[r0,th]=m.c[s>>4],ro=r0+up,half=s>=128,hit=m.at[s],f=hit&&mid(hit[0]+up),d=hit&&hit[1]*e;
 if(race){/* Rennen */
  if('x..x..x...x.x...'[q]==='x')tone(t,150,.11,.32,'sine',42);if(q===4||q===12){hiss(t,.15,.2,1500);tone(t,225,.1,.16,'triangle',110)}if(q%2===0)hiss(t,.03,.055,7600);if('..x..x.x..x..xx.'[q]==='x')tone(t,q%4===2?330:250,.07,.1,'sine',190);
  brass(t,mid(ro+[0,0,12,0,0,12,0,10,0,0,12,0,7,0,10,12][q]),e*.92,.07,820);
  if('x..x..x.........'[q]==='x')for(const u of[24,24+th,31])brass(t,mid(ro+u),e*1.6,.042,2300);
  if(intro){if(q>7)taiko(t,.12+.02*(q%8),130+q*7);return e}
  if(f){brass(t,f,d*.96,.11,3000);tone(t,f,Math.max(.2,d),.07,'triangle');if(half||hot)brass(t,f/2,d*.96,.055,1700)}
  if(z&&q%2===1)tone(t,mid(ro+36+[0,th,7,12][(q>>1)%4]),.09,.04,'square');
  if(hot){if(q%4!==0)tone(t,140,.07,.16,'sine',44);if(q===0)for(const u of[24,24+th,31])choir(t,mid(ro+u),e*15,.05);if(q===10)hiss(t,.12,.14,1700)}
  if(s>=m.len-8)taiko(t,.16+.03*(q%8),150+q*5);if(s===0)hiss(t,.3,.28,3200);return e}
 if(!rage){/* Runde 1 und 2: kreisende Glocken in 3+3+2 */
  const a=[0,7,12,12+th,7,12,14,12+th][q%8];tone(t,mid(ro+36+a),.2,'x..x..x.'[q%8]==='x'?.075:.038,'triangle');if(q%2===0)tone(t+e/2,mid(ro+48+a),.12,.016,'sine');
  if(q%8===0||q%8===3||q%8===6)brass(t,mid(ro+(ro<32?12:0)),e*2.4,.075,600);if(q===0)for(const u of[24,24+th,31])brass(t,mid(ro+u),e*15.5,.026,1100);
  if(hot){if('x.x...x.x..x..x.'[q]==='x')tone(t,150,.11,.32,'sine',42);if(q===4||q===12){hiss(t,.16,.22,1400);tone(t,220,.11,.17,'triangle',108)}if(q%2===0)hiss(t,.03,.055,7800)}
  else{if(q===0||q===6||q===10)taiko(t,q?.2:.36,92);if(q===4||q===12)hiss(t,.1,.12,2200);if(q%4===2)hiss(t,.025,.04,8200)}
  if(intro){if(q>7)taiko(t,.1+.018*(q%8),120+q*6);return e}
  if(f){if(hot){brass(t,f,d*.97,.095,2600);tone(t,f*2,Math.max(.16,d*.8),.03,'sine')}else{tone(t,f,Math.max(.35,d*1.15),.15,'triangle');tone(t+.012,f*1.005,Math.max(.35,d),.06,'sine')}if(half)choir(t,f/2,d,hot?.07:.085)}
  if(q===8&&(s>>4)%2)tone(t,mid(ro+61),1.2,.035,'sine');if(s>=m.len-8)taiko(t,.14+.025*(q%8),140+q*5);return e}
 /* Rage */
 if(q===0){for(const u of[24,24+th,31,36])choir(t,mid(ro+u),e*15.4,intro?.045:.062);organ(t,mid(ro-(ro>36?12:0)),e*15.4,.085)}if(q===8)organ(t,mid(ro+7-12),e*7.4,.06);
 if('x.xx..x.x.xx..xx'[q]==='x')tone(t,155,.09,.3,'sine',40);if(q===4||q===12){hiss(t,.19,.25,1200);tone(t,215,.13,.2,'triangle',100)}if(q%4===2)hiss(t,.04,.07,7400);if(q===0||q===6)taiko(t,.3,74);
 brass(t,mid(ro+[0,0,12,0,0,7,0,12,0,0,13,0,12,0,7,0][q]),e*.92,.05,760);
 if(intro){if(q>5)taiko(t,.12+.02*(q%8),115+q*8);return e}
 /* Klavierläufe hinauf und wieder hinunter */
 {const l=[0,th,7,12,12+th,19,24,24+th],u=l[(s>>3)%2?7-s%8:s%8],p=mid(ro+36+u);tone(t,p,.22,z||half?.05:.036,'triangle');tone(t,p*2,.07,.014,'square')}
 if(f){brass(t,f/2,d*.97,.1,1800);brass(t,f,d*.97,.085,2900);choir(t,f,d*.98,.075);if(half||z)organ(t,f,d*.95,.03)}
 if(s===0||s===128){hiss(t,.3,.3,2400);tone(t,mid(26),2,.24,'sine')}if(s>=m.len-8)taiko(t,.2+.03*(q%8),130+q*6);return e}
/* Vor dem Kampf, solange die Ansage zu sehen ist: Herzschlag und ein lauernder Bass */
function lurk(t,l,n){const e=60/[112,118,126][l]/4,q=n%16;if(q===0||q===3)taiko(t,q?.3:.5,90);if(q===8)brass(t,mid([38,38,26][l]+(n>>4)%2),e*7,.14,420);if(q%4===2)tone(t,mid(62+[0,1,3,1][(n>>2)%4]),.12,.06,'triangle');if(q%2)hiss(t,.02,.03,8000);return e}
/* Welches Stück im Endkampf läuft. Großbuchstabe heißt Countdown, dann spielt nur der Auftakt */
const ekMus=()=>{if(EK.dr)return drMus();if(EK.br)return brMus();const e=EK,w=e.n===3?'r':e.n===2?'h':'g';if(!P[0].alive)return'q0';if(count>0)return(e.st==='trio'?'T':w.toUpperCase())+'3';
 if(e.st==='trio')return e.rage?'w3':'t3';if(e.st==='dark')return e.t<3.2?'w3':'y3';if(e.st==='win')return e.t<1.1||e.t>=WIM&&e.t<WEX+1?'q0':e.t<WIM?'u3':e.t<WDK?'f3':'d3';return w+'3'};
const musNow=()=>mode==='story'?STO.mus():boAsk?boAsk.l>3?'S3':boAsk.l===3?boAsk.meet?'m3':'y3':'a'+boAsk.l:EK&&mode==='play'?ekMus():mode==='play'&&BOSS&&!BOSS.won?P[0].alive?(count>0?'i':'b')+BOSS.l:'q0':'';let musAt='';
/* ---------- Event-Musik ----------
   Während eines Events spielt die normale Melodie in einem neuen Gewand: eigene Tonart, eigenes Tempo, eigene Instrumente.
   b Tempo [im Lauf, im Menü], m tauscht Töne aus (Halbton in der Oktave: Verschiebung), me zweite Melodie für jede dritte Runde.
   0 Neujahr: Dur, Festtrommeln, Glöckchen, Feuerwerk. 1 Winter: Spieluhr und Schellen. 2 Blüte: Koto in fünf Tönen. 3 Grusel: schräg, mit Glockenschlag */
const EMUS=[{b:[146,112],m:{5:1,0:1,10:1},me:[86,0,0,83,0,0,81,0,78,0,81,0,83,0,0,0, 83,0,0,81,0,0,78,0,74,0,78,0,81,0,0,0, 79,0,0,83,0,0,86,0,83,0,81,0,79,0,78,0, 76,0,79,0,81,0,0,85,0,0,83,0,81,0,0,0]},
 {b:[126,92],m:{},me:[81,0,0,0,77,0,0,0,74,0,77,0,76,0,0,0, 77,0,0,0,74,0,0,0,70,0,74,0,72,0,0,0, 74,0,0,0,70,0,0,0,67,0,70,0,69,0,0,0, 73,0,0,0,76,0,0,0,79,0,76,0,81,0,0,0]},
 {b:[132,98],m:{4:1,10:-1,1:-1},me:[81,0,84,81,0,79,0,0,77,0,79,77,0,74,0,0, 77,0,79,77,0,74,0,0,72,0,74,72,0,69,0,0, 74,0,77,74,0,79,0,0,77,0,79,81,0,79,0,0, 81,0,79,77,0,79,0,0,76,0,72,74,0,69,0,0]},
 {b:[134,96],m:{9:-1,4:-1},me:[62,0,0,0,65,0,68,0,67,0,0,0,63,0,0,0, 62,0,0,0,58,0,62,0,65,0,0,0,63,0,0,0, 67,0,0,0,70,0,74,0,73,0,0,0,70,0,0,0, 68,0,0,0,73,0,76,0,79,0,0,0,80,0,0,0]}];
let evPv=null;const evMu=()=>{if(evPv){if(mode==='menu'&&view==='mod'&&Date.now()<evPv.end)return evPv.t;evPv=null}return(mode!=='play'||P.length>1?EV:RUNEV)?.t??-1};
const evHr=()=>{const b=$('evhr');if(b){const t=evPv?'Musik stoppen':'Musik des Events anhören';if(b.textContent!==t)b.textContent=t}};setInterval(()=>{evMu();evHr()},500);
const evNo=(n,m)=>n&&n+(m[n%12]||0);
/* Ein Sechzehntel der Event-Musik, gibt seine Länge zurück */
function fest(t,k,n,play){const M=EMUS[k],e=60/M.b[play?0:1]/4,s=n%64,q=n%16,z=(n>>6)%6,two=z%3===2,ro=evNo(BASS[s>>2],M.m),mel=play||n%128<64?evNo(two?M.me[s]:TUNE[s],two?{}:M.m):0,f=mid(mel||69);
 if(k===0){if(q%4===0)tone(t,150,.16,play?.42:.3,'sine',45);if(play){if('x..x..x.x..x.xx.'[q]==='x')taiko(t,q%8?.15:.24,q%8?150:112);if(q%8===4){hiss(t,.11,.15,1700);hiss(t+.012,.09,.08,2400)}if(q%2)hiss(t,.03,.06,7500)}
  if(s%2===0)tone(t,mid(ro+(s%4?12:0)),.17,.15,'sawtooth');if(mel){tone(t,f,.3,.14);tone(t+.004,f*2,.55,.07,'sine');tone(t+.008,f*4,.35,.022,'sine')}
  if(play&&z%2&&s%2===0)tone(t,mid([62,59,55,57][s>>4]+[0,s>>4===1?3:4,7,12][[0,1,2,3,2,1,2,1][s/2%8]]),.14,.045,'sine');
  if(s===22||s===54){tone(t,520,e*6,.035,'sine',1700)}if(s===28||s===60){tone(t,120,.4,.24,'sine',38);hiss(t,.26,.13,1100);for(let i=0;i<7;i++)hiss(t+.13+i*.055,.03,.075*(1-i/9),6200)}}
 if(k===1){if(q%8===0)tone(t,130,.2,play?.34:.22,'sine',46);if(q%2===0)for(const u of[0,.018])hiss(t+u,.045,(q%4?.045:.085)*(play?1:.7),8800);if(play&&q===12)hiss(t,.14,.1,2600);
  if(q%8===0||q%8===6)tone(t,mid(ro+(q%8===6?12:0)),e*5,.2);if(s%16===0)for(const u of[24,31])brass(t,mid(ro+u),e*15,.028,900,'triangle');
  if(mel){tone(t,f*2,.8,.13,'sine');tone(t,f*4,.4,.035,'sine');tone(t,f,.25,.07);tone(t+e*3,f*2,.5,.035,'sine')}}
 if(k===2){if(play&&(q===0||q===10))taiko(t,.3,120);if(q%4===2)tone(t,1150,.04,.045,'square');if(play&&q===8)tone(t,820,.05,.06,'square',560);if(play&&q%2)hiss(t,.025,.045,8000);
  if(q%4===0)tone(t,mid(ro+(q%8?12:0)),e*3.4,.2);if(q===0)for(const[i,u]of[24,31,36,43].entries())tone(t+i*.035,mid(ro+u),.6,.06);
  if(mel){tone(t,f,.42,.2);tone(t,f*2,.09,.06,'square');tone(t+.003,f*3,.05,.035,'sawtooth');if(q%8===0)tone(t-.0,f*.944,.05,.09,'triangle',f);if(z%2)tone(t,f/2,e*3,.06,'sine')}}
 if(k===3){if(q===0||q===3)taiko(t,(q?.2:.34)*(play?1:.7),88);if(play&&q===8)hiss(t,.16,.13,1300);if(play&&q%4===2)hiss(t,.025,.05,8000);
  if(q%2===0)tone(t,mid(ro+(q%8===6?13:q%4?12:0)),.19,.1,'sawtooth');if(q===0){brass(t,mid(ro+24),e*15,.025,700);brass(t,mid(ro+30),e*15,.02,700)}
  if(mel){brass(t,f/(two?1:2),e*2.2,.048,1100,'square');tone(t,f*.97,.34,.1,'sine',f);tone(t+e*2,f*2,.3,.03,'sine',f*1.94)}
  if(s===0){tone(t,196,2.4,.16,'sine');tone(t,196*2.76,1.1,.045,'sine')}if(s===40)hiss(t,.29,.06,500)}
 return e}
/* Ein Sechzehntel der normalen Musik */
function norm0(t,n,play){const s=n%64;if(play||s%4===0){if(s%4===0)tone(t,150,.16,.5,'sine',45);if(play&&s%8===4)hiss(t,.12,.16,1800);if(play&&s%2)hiss(t,.03,.07,7000)}
 if(s%2===0)tone(t,mid(BASS[s>>2]+(s%4?12:0)),.17,.17,'sawtooth');const q=TUNE[s];if(q&&(play||n%128<64)){tone(t,mid(q),.3,.15);tone(t+.004,mid(q+12),.12,.04,'square')}return 60/(play?142:104)/4}
function music(){if(!A||A.state!=='running')return;dmp?.frequency.setTargetAtTime(ekMuf(),A.currentTime,.12);if(nextT<A.currentTime-.3)nextT=A.currentTime+.05;
 const mu=musNow(),em=mu?-1:evMu(),st=mu||(em<0?'':'e'+em);if(st!==musAt){if(st||musAt)beat=0;musAt=st}
 if(mu){while(nextT<A.currentTime+.15){const l=+mu[1],k=mu[0];nextT+=k==='T'&&mode==='story'?STO.ton(nextT,mu[1],beat++):l===3?paused?.1:ekPlay(nextT,k,beat++)/ekWarp():k==='q'||paused?.1:k==='a'?lurk(nextT,l,beat++):battle(nextT,l,beat++,k==='i',!!BOSS?.weak)}return}
 while(nextT<A.currentTime+.15){const play=mode==='play'&&!paused||!!evPv;nextT+=em<0?norm0(nextT,beat++,play):fest(nextT,em,beat++,play)}}
function sfx(k,n=1){if(!A)return;const t=A.currentTime;
 if(k==='gott'){tone(t,82,3.4,.8,'sine',26);tone(t+.02,55,3,.4,'triangle',30);hiss(t,.3,.4,300);for(const[i,u]of[38,45,50,57,62].entries())choir(t+.05+i*.05,mid(u),2.6,.07);for(const[u,w]of[[1,.14],[2.76,.05],[5.4,.02]])tone(t+.1,mid(62)*u,3/u+.6,w,'sine')}
 if(k==='dwort'){for(const[i,u]of[41,48,46].entries()){choir(t+i*.2,mid(u),.8,.11);tone(t+i*.2,mid(u),.8,.13,'triangle',mid(u)*.94);tone(t+i*.2,mid(u-12),.8,.26,'sine')}tone(t,1480,1.4,.03,'sine',1470)}
 if(k==='gong')for(const[u,w,l]of[[1,.24,4],[1.48,.13,3.2],[2.1,.1,2.6],[2.67,.08,2],[3.9,.05,1.4]])tone(t,98*u,l,w,'sine');
 if(k==='zurueck'){for(let i=0;i<9;i++)tone(t+i*.07,1500-i*130,.08,.1,'square');tone(t,900,.8,.12,'sawtooth',90)}
 if(k==='leib'){tone(t,150,.4,.4,'sine',46);hiss(t,.26,.24,420)}if(k==='jagd'){tone(t,170,.7,.16,'sawtooth',70);hiss(t,.29,.26,700);hiss(t+.2,.29,.2,480)}
 if(k==='gwort')for(const[i,u]of[38,45,41].entries()){choir(t+i*.22,mid(u),.7,.12);tone(t+i*.22,mid(u),.6,.16,'triangle',mid(u)*.97);tone(t+i*.22,mid(u-12),.7,.26,'sine')}
 if(k==='jump')tone(t,320,.14,.18,'sine',640);if(k==='drum'){tone(t,190,.35,.5,'sine',70);tone(t,300,.3,.15,'sine',900)}
 if(k==='spark')tone(t,mid(74+[0,3,5,7,10,12][n%6]+(n>11?12:0)),.16,.14,'sine');
 if(k==='glass'){hiss(t,.25,.3,4200);for(const[i,f]of[2100,2800,3500,2450].entries())tone(t+i*.035,f,.22,.07,'sine')}if(k==='crack')hiss(t,.2,.25,500);
 if(k==='dash')hiss(t,.28,.35,900);if(k==='wing'){hiss(t,.16,.3,500);hiss(t+.13,.2,.18,700);tone(t,380,.3,.12,'sine',820)}if(k==='bell'){tone(t,1180,.9,.16,'sine');tone(t,1770,.6,.08,'sine')}
 if(k==='out'){tone(t,420,.6,.28,'triangle',60);hiss(t,.28,.3,500)}if(k==='wort')for(const[i,f]of[74,66,70,58].entries()){tone(t+i*.16,f,.42,.2,'sawtooth',f*.8);tone(t+i*.16,f*1.5,.4,.09,'square',f*1.2);tone(t+i*.16,f/2,.5,.3,'sine')}
 if(k==='implo'){tone(t,60,1.15,.3,'sine',1400);tone(t,90,1.15,.12,'sawtooth',1900);for(let i=0;i<14;i++)hiss(t+i*.08,.09,.02+.014*i,900+i*320)}
 if(k==='expl'){tone(t,110,2.8,.9,'sine',20);tone(t+.03,70,2.2,.4,'triangle',24);for(let i=0;i<16;i++)hiss(t+i*.11,.29,.42*(1-i/17)**1.6,i?260+i*40:120);for(const[i,f]of[2100,2800,3500,1700,2450].entries())tone(t+.12+i*.07,f,.7,.05,'sine',f*.6)}
 if(k==='boss')for(const[i,f]of[196,185,196,185,147,110].entries()){tone(t+i*.13,f,.16+.5*(i===5),.2,'sawtooth',f*.94);if(i%2===0)tone(t+i*.13,90,.25,.4,'sine',45)}if(k==='boss3'){for(const[i,f]of[110,104,98,73].entries())tone(t+i*.3,f,.5+.9*(i===3),.22,'sawtooth',f*.9);tone(t,55,2,.4,'sine',30);tone(t+.2,1500,1.6,.05,'sine',180);hiss(t+.9,.3,.3,400)}if(k==='raun'){for(const[i,f]of[98,103.8,146.8].entries())choir(t+i*.12,f,1.9,.09);tone(t,1900,1.8,.03,'sine',240);tone(t,49,2,.3,'sine',36)}if(k==='por'){tone(t,70,1.6,.4,'sine',210);tone(t,240,1.3,.12,'sawtooth',960);for(let i=0;i<7;i++)tone(t+.15+i*.09,mid(62+[0,3,7,10,12,15,19][i]),.5,.07,'sine');hiss(t+.1,.3,.2,1200)}if(k==='zeit'){for(let i=0;i<4;i++)tone(t+i*.16,i%2?900:1200,.06,.13,'square');tone(t+.6,700,.7,.12,'sine',160)}if(k==='win')for(const[i,n]of[62,67,71,74,79].entries()){tone(t+i*.09,mid(n),.3+.4*(i===4),.18,'triangle');tone(t+i*.09,mid(n+12),.2,.06,'square')}
 if(k==='tick')tone(t,520,.12,.2);if(k==='go')tone(t,1040,.3,.2)}
const mt=()=>$('sound').textContent=save.mute?'Ton aus':'Ton an';mt();
$('sound').onclick=()=>{save.mute=!save.mute;store();mt();audio();if(A)out.gain.value=save.mute?0:.5};
/* ---------- Zeichnen ---------- */
const rr=(x,y,w,h,r)=>{g.beginPath();g.roundRect(x,y,w,h,r)};
const fill=c=>{g.fillStyle=c;g.fill()};
function sky(){const s=g.createLinearGradient(0,0,0,H);const pal=PAL[gNow()]||PAL[0],T=tex();s.addColorStop(0,pal[0]);s.addColorStop(.55,pal[1]);s.addColorStop(1,pal[2]);g.fillStyle=s;g.fillRect(0,0,W,H);
 if(!skyDeco(T.s)){g.beginPath();g.arc(W*.76,130,74,0,TAU);fill(pal[3]);g.beginPath();g.arc(W*.76+26,116,62,0,TAU);fill(pal[4])}
 for(const [f,b,h,c,seed] of[[.08,400,130,pal[5],3],[.2,450,170,pal[6],9],[.38,500,170,pal[7],5]]){const o=camX*f,w=130;if(T.s){farSky(T.s,f,b,h,c,seed,o);continue}g.fillStyle=c;
  for(let i=Math.floor(o/w)-1;i<(o+W)/w+1;i++){const q=Math.abs(Math.sin(i*seed*12.9)*999)%1,x=i*w-o,t=b-h*q;g.fillRect(x,t,w*.86,H);
   g.beginPath();if(i%3)g.ellipse(x+w*.43,t+1,w*.43,34+30*q,0,Math.PI,TAU);else{g.moveTo(x-14,t+2);g.quadraticCurveTo(x+w*.4,t-14,x+w*.43,t-74);g.quadraticCurveTo(x+w*.46,t-14,x+w+2,t+2)}g.fill();
   if(f>.15){g.fillStyle='#ffb48a';for(let k=0;k<3;k++)if((q*97+k*31|0)%3)g.fillRect(x+20+k*28,t+34+(q*50|0),9,14);g.fillStyle=c}}}
 if(T.s==='bambus'){g.fillStyle='#eaf6cc66';g.fillRect(0,0,W,H)}
 g.fillStyle=T.fog;for(let i=0;i<9;i++){const x=((i*210-camX*.5)%(W+400)+W+400)%(W+400)-200;g.beginPath();g.ellipse(x,H-6,190,34+i%3*9,0,0,TAU);g.fill()}}
/* Profilkarte des Schöpfers: seine Welt am Morgen, darüber das Auge im Strahlenkranz */
function profGod(q,w,h,t){g=q;try{g.fillStyle=lin(0,0,0,150,['#0f4a78','#3aa6b0','#a8e0c8']);g.fillRect(0,0,w,h);const b=REICH.bau(HIM),z=.44,o=(t*6)%(1500*z);for(const x of[-o,1500*z-o])g.drawImage(b.f,x,-8,1500*z,470*z);
 const x=w/2,y=70;g.save();g.beginPath();g.rect(0,0,w,152);g.clip();g.translate(x,y);g.rotate(t*.08);for(let j=0;j<14;j++){g.rotate(TAU/14);poly(0,0,w,-w*.06,w,w*.06);fill('#fff3c82e')}g.restore();glow(x,y,96,'#fff3c8','cc');
 g.save();g.translate(x,y);g.rotate(-t*.12);g.beginPath();g.arc(0,0,46,0,TAU);ink('#7a4a12',6);g.beginPath();g.arc(0,0,46,0,TAU);ink('#ffd76b',3.4);for(let j=0;j<16;j++){g.rotate(TAU/16);poly(-3,-50,0,j%2?-57:-63,3,-50);fill('#ffcf3f');ink('#7a4a12',1.1)}for(const[a,c,r]of[[0,'#5fc8e0',7],[1.9,'#ff8a6b',5.6],[3.9,'#b58cff',6.4]]){const u=Math.cos(a)*46,v=Math.sin(a)*46;dot(u,v,r+1.6,'#4a2a10');dot(u,v,r,c);dot(u-r*.3,v-r*.3,r*.3,'#ffffffaa')}g.restore();
 const l=Math.sin(t*.9)>.985?.15:1;g.save();g.translate(x,y);g.scale(1,l);g.beginPath();g.moveTo(-31,0);g.quadraticCurveTo(0,-32,31,0);g.quadraticCurveTo(0,32,-31,0);g.closePath();fill('#fffaf0');ink('#7a4a12',3);dot(0,0,14,'#7a4a12');dot(0,0,12.4,'#ffb52e');dot(0,0,7.6,'#ff7a2e');g.beginPath();g.ellipse(0,0,2.8,8.6,0,0,TAU);fill('#2a0f05');dot(-4,-5,2.6,'#fff');g.restore();
 g.drawImage(b.w[1],-((t*9)%(1000*z)),104,1000*z,190*z);g.drawImage(b.w[1],1000*z-(t*9)%(1000*z),104,1000*z,190*z);g.fillStyle=lin(0,140,0,h,['#1c6f8a','#12406e','#1a2458']);g.fillRect(0,146,w,h);g.fillStyle='#ffd76b';g.fillRect(0,145,w,3);for(let i=0;i<22;i++){const u=(t*(.05+i%4*.02)+i*.31)%1;g.globalAlpha=Math.sin(u*Math.PI)*.7;dot(i*71.3%w,h-u*(h-150),1+i%3*.7,'#ffe9a8')}g.globalAlpha=1;wink(x+52,30,6,0,'#fff');wink(x-56,96,5,2,'#fff')}finally{g=G}}
/* Profilkarte Raum und Zeit: Jikuryu um seine Uhr */
function profDr(q,w,h,t){g=q;try{g.fillStyle=lin(0,0,0,h,['#0a0428','#2a1066','#7a2a8a','#1c0e46']);g.fillRect(0,0,w,h);if(!jikBg){const s=W;jikHimmel();W=s}const o=(t*5)%600;for(let x=-o;x<w;x+=600)g.drawImage(jikBg,x,0,600,300);const x=w*.6,y=78;g.save();g.translate(x,y);g.rotate(t*.05);for(let j=0;j<12;j++){g.rotate(TAU/12);poly(0,0,w,-w*.05,w,w*.05);fill('#b58aff1c')}g.restore();JIKU.ganz(x,y,Math.min(.2,w/1500),t,{});for(let i=0;i<22;i++){const u=(t*(.05+i%4*.02)+i*.31)%1;g.globalAlpha=Math.sin(u*Math.PI)*.7;dot(i*71.3%w,h-u*(h-120),1+i%3*.7,i%2?'#7fe8ff':'#ffcf6a')}g.globalAlpha=1}finally{g=G}}
/* Profilkarte 2027: Feuerwerk über der nächtlichen Stadt */
function prof27(q,w,h,t){g=q;const s=g.createLinearGradient(0,0,0,h);s.addColorStop(0,'#070b2e');s.addColorStop(.42,'#2a1a66');s.addColorStop(1,'#4a1f63');g.fillStyle=s;g.fillRect(0,0,w,h);
 for(let i=0;i<34;i++){g.globalAlpha=.35+.5*Math.abs(Math.sin(t*1.3+i*2));dot(i*97.3%w,i*41.7%130,i%3?1:1.7,'#fff')}g.globalAlpha=1;
 for(let j=0;j<6;j++){const q=t*.36+j*.29+5,n=Math.floor(q),l=q-n,rnd=v=>Math.abs(Math.sin(n*5.1+j*11.3+v)*997)%1,x=w*(.06+rnd(1)*.88),y=24+rnd(2)*78,k=Math.max(0,(l-.12)/.88),R=(16+rnd(4)*32)*(1-(1-k)**3);if(l<.12){dot(x,y+(1-l/.12)*70,1.8,'#fff0b8');continue}g.globalAlpha=Math.min(1,(1-k)*1.6);g.beginPath();for(let a=0;a<14;a++){const u=Math.cos(a*TAU/14),v=Math.sin(a*TAU/14);g.moveTo(x+u*R*.5,y+v*R*.5+k*k*8);g.lineTo(x+u*R,y+v*R+k*k*14)}g.lineCap='round';ink(['#ffd76b','#ff5d8f','#6fe3ff','#c8a2ff','#8dffb0'][Math.floor(rnd(3)*5)],2.2);g.globalAlpha=1}
 g.fillStyle='#150c3a';for(let i=0,x=-6;x<w;i++){const b=26+i*37%22,z=16+i*53%34;g.fillRect(x,142-z,b,h);if(i%3===1){g.beginPath();g.moveTo(x-4,142-z);g.lineTo(x+b/2,126-z);g.lineTo(x+b+4,142-z);g.fill()}x+=b+3}g.fillStyle='#ffcf6b';for(let i=0;i<26;i++)if(Math.sin(t*.4+i*7)>-.6)g.fillRect(8+i*61.7%(w-16),124+i*17%14,3,4);
 const m=g.createLinearGradient(0,140,0,h);m.addColorStop(0,'#150c3a');m.addColorStop(1,'#3b1a5c');g.fillStyle=m;g.fillRect(0,141,w,h);
 const z=Math.min(92,w*.25);g.font=`800 ${z}px Grandstander,"Trebuchet MS",sans-serif`;g.textAlign='center';g.lineJoin='round';glow(w/2,70,w*.36,'#ffb52e','55');g.lineWidth=z*.17;g.strokeStyle='#1a0a30';g.strokeText('2027',w/2,102);const o=g.createLinearGradient(0,102-z*.7,0,106);['#fffbe0','#ffd23f','#ff9a2e'].forEach((c,i)=>o.addColorStop(i/2,c));g.fillStyle=o;g.fillText('2027',w/2,102);
 wink(w/2-z*.95,102-z*.62,7,0,'#fff');wink(w/2+z*.9,102-z*.2,6,2,'#fff');wink(w/2+z*.2,102-z*.72,5,4,'#fff');g.textAlign='left';g=G}
/* Zwei gekreuzte Essstäbchen (Hashi) mit Flamme, das Zeichen des Teams */
function sticks(x,y,z){g.save();g.translate(x,y);g.scale(z,z);g.lineCap=g.lineJoin='round';for(const d of[-1,1]){g.save();g.rotate(d*.72);poly(-4.5,-34,4.5,-34,1.6,34,-1.6,34);fill(lin(-5,0,5,0,['#7a0f1f','#ff4a4f','#8c1626']));ink('#14060c',3);g.fillStyle=lin(-5,0,5,0,GOLD);g.fillRect(-4.6,-33.5,9.2,7);g.fillRect(-4,-23,8,3);g.restore()}lick(0,17,22,36,3,'#ff5a1f');lick(0,15,15,25,1,'#ffb52e');lick(0,13,8,14,0,'#fff6c8');g.restore()}
/* Profilkarte des Teams: schwarzer Lack, goldene Schuppen, rote Sonne und Funkenflug */
function profTeam(q,w,h,t){g=q;const s=g.createLinearGradient(0,0,w*.4,h);s.addColorStop(0,'#1a0610');s.addColorStop(.4,'#5c0c1e');s.addColorStop(.75,'#2a0712');s.addColorStop(1,'#12040a');g.fillStyle=s;g.fillRect(0,0,w,h);
 g.lineWidth=1.3;for(let y=h,n=0;y>150;y-=17,n++)for(let x=(n%2)*17-17;x<w+34;x+=34){g.globalAlpha=.1+.16*Math.max(0,Math.sin(t*1.2+x*.018+y*.02));g.strokeStyle='#ffcf3f';g.beginPath();for(const u of[17,11.5,6]){g.moveTo(x-u,y);g.arc(x,y,u,Math.PI,TAU)}g.stroke()}g.globalAlpha=1;
 const cx=w/2,cy=66;g.save();g.beginPath();g.rect(0,0,w,146);g.clip();glow(cx,cy,w*.5,'#ff5a1f','66');g.translate(cx,cy);g.rotate(t*.09);for(let j=0;j<16;j++){g.rotate(TAU/16);poly(0,0,w,-w*.085,w,w*.085);g.fillStyle=j%2?'#ffb52e1f':'#ff3a2f2b';g.fill()}g.restore();
 dot(cx,cy,55,'#ffcf3f');dot(cx,cy,51.5,'#7a0a1c');dot(cx,cy,49,'#d81f36');sticks(cx,cy-13,1.02);
 g.textAlign='center';g.lineJoin='round';const z=Math.min(50,w*.115),k=(t*.28%1.5)-.25,o=g.createLinearGradient(cx-z*3.2,0,cx+z*3.2,0);o.addColorStop(0,'#ffb52e');for(const[d,c]of[[-.12,'#ffcf3f'],[0,'#fffdf0'],[.12,'#ffcf3f']])o.addColorStop(Math.min(1,Math.max(0,k+d)),c);o.addColorStop(1,'#ffb52e');
 g.font=`800 ${z}px Grandstander,"Trebuchet MS",sans-serif`;g.lineWidth=z*.3;g.strokeStyle='#14060c';g.strokeText('HASHI DASH',cx,102);g.lineWidth=z*.12;g.strokeStyle='#8c1626';g.strokeText('HASHI DASH',cx,102);g.fillStyle=o;g.fillText('HASHI DASH',cx,102);
 for(const d of[-1,1]){poly(cx+d*44,113,cx+d*84,117,cx+d*72,127,cx+d*84,137,cx+d*44,135);fill('#9a5a14');ink('#14060c',2)}rr(cx-54,109,108,27,6);fill(lin(0,109,0,136,GOLD));ink('#14060c',2.4);g.font='800 20px Grandstander,"Trebuchet MS",sans-serif';g.fillStyle='#4a0a18';g.fillText('T E A M',cx,130);
 for(let i=0;i<26;i++){const l=(t*(.13+i%4*.04)+i*.377)%1,x=(i*83.7%w)+Math.sin(t*1.7+i)*9,y=h*(1-l);g.globalAlpha=Math.sin(l*Math.PI)*.9;dot(x,y,1.2+i%3*.7,i%3?'#ffb52e':'#ff5a3f')}g.globalAlpha=1;
 wink(cx-z*2.9,72,7,0,'#fff6c8');wink(cx+z*2.8,96,6,2,'#fff6c8');wink(cx+44,24,6,4,'#fff6c8');g.textAlign='left';g=G}
/* Sammelstück des Events, je Thema ein eigenes */
function evTok(t,x,y,z){g.save();g.translate(x,y);g.scale(z,z);g.lineCap=g.lineJoin='round';
 if(t===0){g.rotate(.5);if(!flat){glow(0,0,20,'#ffd76b','77');blaze(0,11,7,11,x,['#ff5a1f','#ffd23f','#fff6c8'])}else lick(0,11,7,-11,0,'#ffb52e');poly(-4.5,4,-9,11,-3,9);fill('#6fe3ff');ink(INK,1.4);poly(4.5,4,9,11,3,9);fill('#6fe3ff');ink(INK,1.4);rr(-4.6,-6,9.2,16,2);fill(lin(-5,0,5,0,['#ff5d8f','#ff9dbd','#c22f63']));ink(INK,1.6);poly(-6,-5.5,0,-15,6,-5.5);fill('#ffd76b');ink(INK,1.6);g.fillStyle='#fff3e2';g.fillRect(-3.8,-1.5,7.6,3);g.fillRect(-3.8,4,7.6,2)}
 if(t===1){glow(0,0,20,'#9fe8ff','88');g.rotate(flat?0:time*.8);star(0,0,13,6.4,6);fill(lin(-10,-10,10,10,['#fff','#bfeeff','#5fb8ea']));ink(INK,1.7);star(0,0,7,2.6,6);fill('#fff');dot(0,0,1.8,'#5fb8ea')}
 if(t===2){glow(0,0,20,'#ff9fc6','88');bloom(0,0,13.5,flat?0:Math.sin(time*2+x)*.4)}
 if(t===3)pump(0,1,12);
 g.restore()}
/* Himmel während eines Events */
function evSky(t){if(t===0)for(let j=0;j<5;j++){const q=time*.42+j*.37+10,n=Math.floor(q),l=q-n,rnd=v=>Math.abs(Math.sin(n*7.3+j*13.7+v)*997)%1,x=W*(.08+rnd(1)*.84),y=40+rnd(2)*150,c=['#ffd76b','#ff5d8f','#6fe3ff','#c8a2ff','#8dffb0'][Math.floor(rnd(3)*5)];
  if(l<.25){g.globalAlpha=.8;dot(x,y+(1-l*4)*150,2.6,'#fff0b8');g.globalAlpha=1;continue}const k=(l-.25)/.75,R=(26+rnd(4)*46)*(1-(1-k)**3);g.globalAlpha=Math.min(1,(1-k)*1.5);g.strokeStyle=c;g.lineWidth=3;g.beginPath();for(let a=0;a<14;a++){const u=Math.cos(a*TAU/14),v=Math.sin(a*TAU/14),d=k*k*22;g.moveTo(x+u*R*.62,y+v*R*.62+d*.6);g.lineTo(x+u*R,y+v*R+d)}g.stroke();g.globalAlpha=1}
 if(t===1){g.fillStyle='#ffffffcc';for(let i=0;i<54;i++){const x=((i*113-camX*(.3+i%3*.2)+Math.sin(time+i)*18)%W+W)%W,y=(i*67+time*(34+i%4*14))%(H+20)-10;g.beginPath();g.arc(x,y,1.6+i%4*.8,0,TAU);g.fill()}}
 if(t===2)for(let i=0;i<34;i++){const x=((i*131-camX*.5-time*(24+i%3*12))%W+W)%W,y=(i*71+time*(34+i%5*9))%(H+20)-10;g.save();g.translate(x,y);g.rotate(time*(1+i%3*.4)+i);g.beginPath();g.ellipse(0,0,6.5,3.4,0,0,TAU);fill(i%3?'#ffb3d1':'#ffe3ee');g.restore()}
 if(t===3){for(let i=0;i<9;i++){const x=((i*187+time*(38+i%4*13)-camX*.25)%(W+120)+W+120)%(W+120)-60,y=50+i*41%190+Math.sin(time*1.6+i*2)*16,f=Math.sin(time*11+i*1.7)*7,z=.7+i%3*.28;g.save();g.translate(x,y);g.scale(z,z);g.beginPath();g.moveTo(0,-2);g.lineTo(2.5,-7);g.lineTo(4.5,-2);g.quadraticCurveTo(12,-9-f,24,-4-f);g.quadraticCurveTo(17,-1-f*.4,16,5-f*.3);g.quadraticCurveTo(9,1,2,8);g.lineTo(0,8);g.quadraticCurveTo(-7,1,-14,5-f*.3);g.quadraticCurveTo(-15,-1-f*.4,-22,-4-f);g.quadraticCurveTo(-10,-9-f,-3,-2);g.lineTo(-1.5,-7);g.closePath();fill('#1d0a27');g.restore()}}}
function weather(){const p=gNow();if(p>3)return packWeather();if(p===2){g.strokeStyle='#cfd8f588';g.lineWidth=2;g.beginPath();for(let i=0;i<60;i++){const x=((i*97-camX*.6)%W+W)%W,y=(i*53+time*620)%(H+40)-20;g.moveTo(x,y);g.lineTo(x-5,y+18)}g.stroke()}
 if(p===3)for(let i=0;i<26;i++){const x=((i*131-camX*.6-time*30)%W+W)%W,y=(i*71+time*(40+i%5*9))%(H+20);g.beginPath();g.ellipse(x,y,6,3,time+i,0,TAU);fill('#fff3e2')}}
function world(){
 for(const r of L.roofs){if(r.x>camX+W+60||r.x+r.w<camX-60)continue;
  roofDraw(r)}
 for(const p of L.plats){g.fillStyle='#ffc9dd';g.fillRect(p.x,p.y,p.w,6);for(let x=p.x,k=0;x<p.x+p.w-12;x+=26,k++){g.beginPath();g.moveTo(x,p.y+6);g.lineTo(x+26,p.y+6);g.lineTo(x+13,p.y+26);fill(k%2?'#ff6b57':'#b9a2ff')}}
 for(const d of L.drums){const q=d.hit>0?6:0;rr(d.x+4,d.y-18+q,d.w-8,18-q,8);fill('#c23a56');g.beginPath();g.ellipse(d.x+d.w/2,d.y-18+q,d.w/2,7,0,0,TAU);fill('#fff3e2')}
 for(const o of L.obs){if(o.gone||o.x>camX+W+(o.t==='hand'||o.t==='kugel'||o.t==='jagd'?900:60)||o.x+(o.w||0)<camX-160)continue;
  if((L.l>2||o.t==='welle')&&galObs(o))continue;
  if(o.t==='fass'){rr(o.x,o.y,o.w,o.h,9);fill('#4769b8');g.fillStyle='#31498c';g.fillRect(o.x+1,o.y+12,o.w-2,5);g.fillRect(o.x+1,o.y+o.h-14,o.w-2,5);g.beginPath();g.ellipse(o.x+o.w/2,o.y+4,o.w/2,6,0,0,TAU);fill('#a5e3ff')}
  if(o.t==='tuch'){g.fillStyle='#37153f';g.fillRect(o.x-34,o.y,o.w+68,4);g.beginPath();g.moveTo(o.x,o.y);g.lineTo(o.x+o.w,o.y);const s=Math.sin(time*3+o.x)*4;g.quadraticCurveTo(o.x+o.w+s,o.y+70,o.x+o.w,o.y+o.h-6);g.quadraticCurveTo(o.x+o.w/2,o.y+o.h+6,o.x,o.y+o.h-6);g.quadraticCurveTo(o.x+s,o.y+70,o.x,o.y);fill('#a5c8ff');g.fillStyle='#6f93dd';g.fillRect(o.x+8,o.y+4,7,o.h-14);g.fillRect(o.x+30,o.y+4,7,o.h-14)}
  if(o.t==='glas'){g.globalAlpha=.5;g.fillStyle=GLASS[o.c];g.fillRect(o.x,o.y,o.w,o.h);g.globalAlpha=1;g.fillStyle='#fff';g.fillRect(o.x+2,o.y+6,2.5,o.h-12);g.strokeStyle='#fff3e2';g.lineWidth=2;g.strokeRect(o.x,o.y,o.w,o.h);g.fillStyle='#37153f';g.fillRect(o.x-5,o.y-7,o.w+10,7);g.fillRect(o.x-5,o.y+o.h-5,o.w+10,5)}
  if(o.t==='spitz'){for(let x=o.x,k=0;x<o.x+o.w-6;x+=13,k++){g.beginPath();g.moveTo(x,o.y+24);g.lineTo(x+(k%2?4:9),o.y-2);g.lineTo(x+13,o.y+24);g.closePath();fill(k%2?'#a9dba0':'#d8f0b8')}g.fillStyle='#4a7a4c';g.fillRect(o.x-2,o.y+19,o.w+4,5)}
  if(o.t==='feuer'){const q=box(o),c=o.x+17,b=o.y-18,t=q.y-4,w=Math.sin(time*16+o.ph)*3;for(const[m,h,k]of[[17,1,'#ff5a3c'],[11,.7,'#ffb04a'],[6,.42,'#fff0b8']]){const u=b-(b-t)*h;g.beginPath();g.moveTo(c+w,u);g.quadraticCurveTo(c+m*1.5,b-8,c+m*.6,b+4);g.lineTo(c-m*.6,b+4);g.quadraticCurveTo(c-m*1.5,b-8,c+w,u);fill(k)}
   g.beginPath();g.moveTo(o.x-2,b);g.lineTo(o.x+36,b);g.lineTo(o.x+29,o.y-5);g.lineTo(o.x+5,o.y-5);g.closePath();fill('#2c0d22');g.fillStyle='#2c0d22';g.fillRect(o.x+6,o.y-6,4,6);g.fillRect(o.x+24,o.y-6,4,6)}
  if(o.t==='ballen'){const q=box(o);g.save();g.translate(q.x+19,q.y+19);g.rotate(roll(o)*62/19);g.beginPath();g.arc(0,0,20,0,TAU);fill('#e8b84f');g.strokeStyle='#8f5a22';g.lineWidth=2.5;g.stroke();g.lineWidth=2;g.beginPath();for(const w of[14,8.5,3.5]){g.moveTo(w,0);g.arc(0,0,w,0,5.2)}g.stroke();g.fillStyle='#fff0b8';for(let j=0;j<5;j++){g.save();g.rotate(j*1.26);g.fillRect(17,-1.5,7,3);g.restore()}g.restore()}
  if(o.t==='pendel'){const q=box(o),cx=q.x+19,cy=q.y+19;g.fillStyle='#37153f';g.fillRect(o.x-52,o.y-212,104,7);g.fillRect(o.x-52,o.y-212,6,212);g.fillRect(o.x+46,o.y-212,6,212);g.strokeStyle='#ffe3cf';g.lineWidth=3;g.beginPath();g.moveTo(o.x,o.y-205);g.lineTo(cx,cy-16);g.stroke();
   g.beginPath();g.moveTo(cx-19,cy+15);g.quadraticCurveTo(cx-15,cy-19,cx,cy-19);g.quadraticCurveTo(cx+15,cy-19,cx+19,cy+15);g.closePath();fill('#d99a3c');g.fillStyle='#8f5a22';g.fillRect(cx-20,cy+11,40,6);g.beginPath();g.arc(cx,cy+18,4,0,TAU);g.fill()}
  if(o.t==='hammer'){const q=box(o),u=lift(o),x=o.x,y=q.y,e=(1-u)*9;g.fillStyle='#4a2433';g.fillRect(x-46,o.y-218,7,218);g.fillRect(x+39,o.y-218,7,218);g.fillStyle='#c23a56';g.fillRect(x-56,o.y-222,112,9);g.fillRect(x-48,o.y-206,96,5);
   g.beginPath();g.ellipse(x,o.y-3,27+e,5,0,0,TAU);fill('#fff3e2');g.fillStyle='#c99a62';g.fillRect(x-5,o.y-213,10,y-o.y+215);g.fillStyle='#8f5a22';g.fillRect(x+2,o.y-213,3,y-o.y+215);
   rr(q.x,y,56,44,7);fill('#e0b071');g.fillStyle='#8f5a22';g.fillRect(q.x+1,y+7,54,4);g.fillRect(q.x+1,y+29,54,4);g.fillStyle='#fff3e2';g.beginPath();g.ellipse(x,y+42,23,4,0,0,TAU);g.fill()}
  if(o.t==='drachen'){const q=box(o),cx=q.x+22,cy=q.y+21,a=kite(o);g.strokeStyle='#fff3e2aa';g.lineWidth=1.5;g.beginPath();g.moveTo(cx,cy+18);g.quadraticCurveTo(o.x+30,(cy+o.y)/2+20,o.x+52,o.y-14);g.stroke();g.fillStyle='#4a2433';g.fillRect(o.x+50,o.y-18,5,18);
   g.save();g.translate(cx,cy);g.rotate(Math.cos(a)*.22);g.strokeStyle='#ffd76b';g.lineWidth=3.5;for(const t of[-8,8]){g.beginPath();g.moveTo(t,16);g.quadraticCurveTo(t+Math.sin(time*7+t)*8,28,t+Math.cos(time*6+t)*7,40);g.stroke()}
   g.beginPath();g.moveTo(0,-24);g.lineTo(25,-3);g.lineTo(0,22);g.lineTo(-25,-3);g.closePath();fill('#7a4fc4');g.beginPath();g.moveTo(0,-24);g.lineTo(25,-3);g.lineTo(0,-3);g.closePath();fill('#ff6b57');g.beginPath();g.moveTo(0,22);g.lineTo(-25,-3);g.lineTo(0,-3);g.closePath();fill('#ff6b57');g.strokeStyle='#2c0d22';g.lineWidth=2;g.beginPath();g.moveTo(0,-24);g.lineTo(25,-3);g.lineTo(0,22);g.lineTo(-25,-3);g.closePath();g.moveTo(0,-24);g.lineTo(0,22);g.moveTo(-25,-3);g.lineTo(25,-3);g.stroke();
   for(const x of[-8,8]){g.beginPath();g.arc(x,-4,4.6,0,TAU);fill('#fff');g.beginPath();g.arc(x-1.4,-3.4,2,0,TAU);fill('#2c0d22')}g.restore()}
  if(o.t==='dampf'){const u=steam(o),w=zisch(o),x=o.x;if(u*104>=12){const h=u*104;g.globalAlpha=.55;g.beginPath();g.moveTo(x-9,o.y-6);g.quadraticCurveTo(x-20,o.y-h*.6,x-17,o.y-h+8);g.quadraticCurveTo(x,o.y-h-8,x+17,o.y-h+8);g.quadraticCurveTo(x+20,o.y-h*.6,x+9,o.y-6);g.closePath();fill('#dff4ff');g.globalAlpha=.85;for(let j=0;j<6;j++){const k=(time*1.9+j/6)%1;g.beginPath();g.arc(x+Math.sin(j*2.4+time*5)*9,o.y-8-k*(h-14),6+k*7,0,TAU);fill(j%2?'#fff':'#bfe6f7')}g.globalAlpha=1}
   /* Vorwarnung: erst zischt es nur leise */
   else if(w>-.55&&Math.cos(time*by([1.8,2.1,2.5])*(o.q||1)+o.ph)>0){g.globalAlpha=.8;for(let j=0;j<3;j++){const k=(time*2.2+j/3)%1;g.beginPath();g.arc(x+(j-1)*6,o.y-8-k*20,2+k*3.5,0,TAU);fill('#fff')}g.globalAlpha=1}
   rr(x-19,o.y-8,38,9,3);fill('#8a5a34');g.fillStyle='#2c0d22';for(const j of[-12,-4,4,12])g.fillRect(x+j-2,o.y-6,4,5);g.fillStyle='#e0995a';g.fillRect(x-19,o.y-8,38,2)}
  if(o.t==='rabe'){const y=o.y+Math.sin(time*3+o.x)*6+15,f=Math.sin(time*13)*17;g.fillStyle='#1d0a27';g.beginPath();g.ellipse(o.x+22,y,20,10,0,0,TAU);g.fill();g.beginPath();g.arc(o.x+6,y-5,9,0,TAU);g.fill();g.beginPath();g.moveTo(o.x+12,y-3);g.lineTo(o.x+34,y-f-4);g.lineTo(o.x+34,y);g.fill();g.beginPath();g.moveTo(o.x-2,y-7);g.lineTo(o.x-13,y-2);g.lineTo(o.x-1,y);fill('#ff6b57');g.fillStyle='#fff';g.fillRect(o.x+2,y-9,3,3)}}
 const me=P[0],hell=['sand','zucker','bambus','schnee'].includes(tex().s);for(const s of L.sparks){if(s.x<camX-20||s.x>camX+W+20||(P.length>1?P.some(p=>p.got.has(s)):me.got.has(s)))continue;const y=s.y+Math.sin(time*4+s.x)*3;if(RUNEV&&mode!=='menu'&&s.tk){evTok(RUNEV.t,s.x,y,1.25);continue}if(L.l>2){dot(s.x,y,11,'#ffe3a855');star(s.x,y,9,4,5);fill('#fff0b8');continue}g.beginPath();g.arc(s.x,y,11,0,TAU);fill(hell?'#a8334a88':'#ffe3a855');g.beginPath();g.moveTo(s.x,y-9);g.quadraticCurveTo(s.x+9,y+2,s.x,y+7);g.quadraticCurveTo(s.x-9,y+2,s.x,y-9);fill('#fff0b8');if(hell)ink('#7a1f3f',1.6)}}
/* Aussehen der Spurteilchen je Spur */
const TK=[0,0,0,0,'schnee','stern','blase','licht','feuer','knall','bluete','geist','herz','muenze','note','leere','welt','riss'];
const TC=[[],['#ff6b57','#fff0b8','#ffb48a'],['#7ff0d2','#1f8f8a','#ffc9dd'],['#ff6b57','#7ff0d2','#b9a2ff','#fff0b8'],['#fff','#d6f1ff','#a5e3ff'],['#ffd76b','#fff','#ff6b57','#ffe3a8'],['#bfeaff','#ffc9dd','#7ff0d2'],['#4dffb0','#38c8ff','#b58cff','#4dffb0'],['#fff6c8','#ffb52e','#ff5a1f','#e0243a'],['#ffd76b','#ff5d8f','#6fe3ff','#c8a2ff'],['#ffb3d1','#ffe3ee','#ff8fb8'],['#fff','#e0d4ff'],['#ff5d8f','#ff9dbd','#e0243a'],['#ffcf3f'],['#7ff0d2','#ffd76b','#ffc9dd'],['#c88bff','#a8f3ff','#ff6fb8','#ffe3a8'],['#5fc8e0','#ffd76b','#ff9fc6','#8fe0a8'],['#c46bff','#7fe8ff','#ff8ad8','#ffcf6a']];
function bit(f){const x=f.x,y=f.y,l=f.l/f.m;if(TK.indexOf(f.k)>9)return tbit(f.k,x,y,5.5+(f.s||0)*3.5,f.c,f.l*6+(f.s||0)*9);
 if(f.k==='schnee')dot(x,y,3.4,f.c);
 if(f.k==='knall'){const q=(1-l)*20+4;g.strokeStyle=f.c;g.lineWidth=2.6;g.lineCap='round';g.beginPath();for(let j=0;j<8;j++){const a=j*TAU/8+f.s*3,u=Math.cos(a),v=Math.sin(a);g.moveTo(x+u*q*.55,y+v*q*.55);g.lineTo(x+u*q,y+v*q)}g.stroke();dot(x,y,2.6*l,'#fff')}
 if(f.k==='stern'){g.save();g.translate(x,y);g.rotate(f.l*9);glow(0,0,14,'#ffd76b','77');star(0,0,8,3.4,5);fill(f.c);g.restore()}
 if(f.k==='blase'){const q=4+(f.s||0)*7;g.beginPath();g.arc(x,y,q,0,TAU);fill('#ffffff22');ink(f.c,1.8);dot(x-q*.35,y-q*.35,q*.2,'#fff')}
 if(f.k==='licht'){const h=44+f.s*26,w=Math.sin(time*5+x*.03)*7;g.globalAlpha=l*.75;g.fillStyle=lin(0,y+w,0,y+w-h,[f.c+'00',f.c,f.c+'66',f.c+'00']);g.fillRect(x-8,y+w-h,17,h)}
 if(f.k==='feuer'){const q=5+l*(9+f.s*6);glow(x-q,y,q*2.4,'#ff4a1f','77');g.save();g.translate(x,y);g.rotate(-Math.PI/2+(f.s-.5)*.7);const c=['#7a0f3a','#e0243a','#ff7a1f','#ffd23f','#fff6c8'].slice(0,l>.7?5:l>.45?4:l>.2?3:2);c.forEach((k,j)=>lick(0,-j*q*.1,q*1.5*(1-j*.19),q*3*(1-j*.2),Math.sin(time*14+f.s*9)*3,k));g.restore()}}
/* Helfer für die edleren Stücke. flat: für Symbole ohne Leuchthof zeichnen */
let flat=false;const INK='#2c0d22',GOLD=['#fff3b0','#ffcf3f','#c9801a'];
let dim=false;const glow=(x,y,q,c,a='cc')=>{if(flat||dim)return;const e=g.createRadialGradient(x,y,0,x,y,q);e.addColorStop(0,c+a);e.addColorStop(1,c+'00');g.fillStyle=e;g.beginPath();g.arc(x,y,q,0,TAU);g.fill()};
const lin=(x,y,u,v,c)=>{const e=g.createLinearGradient(x,y,u,v);c.forEach((k,i)=>e.addColorStop(i/(c.length-1),k));return e};
const poly=(...p)=>{g.beginPath();for(let i=0;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.closePath()};
const ink=(c=INK,w=2)=>{g.strokeStyle=c;g.lineWidth=w;g.stroke()};
const dot=(x,y,q,c)=>{g.beginPath();g.arc(x,y,q,0,TAU);fill(c)};
/* Flamme mit Fuß bei x,y, Breite w, Höhe h, Spitze um b versetzt */
const lick=(x,y,w,h,b,c)=>{g.beginPath();g.moveTo(x-w/2,y);g.quadraticCurveTo(x-w*.8,y-h*.45,x+b,y-h);g.quadraticCurveTo(x+w*.8,y-h*.45,x+w/2,y);g.quadraticCurveTo(x,y+w*.35,x-w/2,y);fill(c)};
const blaze=(x,y,w,h,k,cs=['#e0243a','#ff8a2d','#ffe37a'])=>{const b=Math.sin(time*11+k)*w*.25,q=h*(1+Math.sin(time*17+k*2)*.12);cs.forEach((c,j)=>lick(x,y,w*(1-j*.3),q*(1-j*.28),b*(1-j*.2),c))};
const zap=(x,y,u,v,k,c='#fff6a8',w=2)=>{const t=Math.floor(time*14)+k,n=4;g.beginPath();g.moveTo(x,y);for(let i=1;i<n;i++){const q=(Math.abs(Math.sin((t+i)*78.2)*999)%1-.5)*9;g.lineTo(x+(u-x)*i/n+q*(v===y?0:.6)+(i%2?2:-2),y+(v-y)*i/n+q+(i%2?3:-3))}g.lineTo(u,v);ink('#7b5cff',w+2.4);ink(c,w)};
const GOLDC='#ffcf3f',SCHC='#ffe6a6',RZC='#b48aff',kc=(c,a,b)=>{if(c===RZC){const h=flat?.3:(time*.45)%1,e=g.createLinearGradient(a,0,b,0);for(let i=0;i<=6;i++){const u=(i/6+h)%1;e.addColorStop(i/6,u<.25?'#ff5fa8':u<.5?'#8f2fd8':u<.75?'#3fd8ff':'#ffb04a')}return e}if(c===SCHC){const h=flat?.5:(time*.35)%1,e=g.createLinearGradient(a,0,b,0);for(let i=0;i<=6;i++){const u=(i/6+h)%1;e.addColorStop(i/6,u<.33?'#5a2fb8':u<.66?'#2a9fc8':'#ffd76b')}return e}if(c!==GOLDC)return c;const e=g.createLinearGradient(a,0,b,0),h=flat?.4:(time*.7)%1.5-.25;e.addColorStop(0,'#b9720f');for(const[u,k]of[[-.2,'#f0b52e'],[0,'#fffdf0'],[.2,'#f0b52e']])if(h+u>.01&&h+u<.99)e.addColorStop(h+u,k);e.addColorStop(1,'#d9951f');return e};
const wink=(x,y,q,k,c='#fff')=>{const a=flat?1:Math.max(0,Math.sin(time*5+k*2.1));q*=a;if(q<.3)return;g.beginPath();for(let i=0;i<8;i++){const w=i*Math.PI/4,d=i%2?q*.28:q;g.lineTo(x+Math.cos(w)*d,y+Math.sin(w)*d)}g.closePath();fill(c)};
function hat2(i){
 if(i===13){glow(0,-14,24,'#ffd76b','66');g.save();g.beginPath();g.moveTo(-12,3);g.lineTo(1,-31);g.lineTo(12,3);g.quadraticCurveTo(0,8,-12,3);g.closePath();fill(lin(-12,0,12,0,['#ff5d8f','#ff8ab0','#c22f63']));g.save();g.clip();for(const[y,c]of[[-3,'#ffd76b'],[-13,'#6fe3ff'],[-22,'#fff3e2']]){g.beginPath();g.moveTo(-16,y+4);g.lineTo(16,y-5);ink(c,4.6)}g.restore();g.beginPath();g.moveTo(-12,3);g.lineTo(1,-31);g.lineTo(12,3);g.quadraticCurveTo(0,8,-12,3);g.closePath();ink();
  for(let j=0;j<7;j++){dot(-12+j*4,4.4+Math.sin(j*.52)*1.6,2.9,INK);dot(-12+j*4,4.4+Math.sin(j*.52)*1.6,1.9,j%2?'#ffd76b':'#fff3e2')}g.translate(1,-32);for(let j=0;j<9;j++){const a=j*TAU/9+Math.sin(time*9)*.12;g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a)*8,Math.sin(a)*8);ink(['#ffd76b','#6fe3ff','#ff8ab0'][j%3],2.8)}dot(0,0,2.6,'#fff');g.restore();wink(-13,-20,4.4,0);wink(14,-14,3.6,2)}
 if(i===14){glow(2,-14,26,'#ff8a2d','55');g.beginPath();g.moveTo(-11,0);g.quadraticCurveTo(-7,-16,-3,-25);g.quadraticCurveTo(3,-35,16,-31);g.quadraticCurveTo(8,-28,7,-21);g.quadraticCurveTo(8,-10,11,0);g.closePath();fill(lin(-11,-10,11,0,['#7a4fc4','#4a2a86','#2c1658']));ink();g.beginPath();g.moveTo(-2,-19);g.quadraticCurveTo(2,-21,6,-19);g.moveTo(-3.5,-14);g.quadraticCurveTo(0,-15.5,3,-14.5);ink('#2c1658',1.5);
  g.beginPath();g.ellipse(0,2.5,22,5.5,0,0,TAU);fill(lin(-22,0,22,0,['#5b36a0','#7a4fc4','#3a1f70']));ink();g.beginPath();g.moveTo(-11.4,-1.5);g.quadraticCurveTo(0,3.6,11.4,-1.5);g.lineTo(10,-7.5);g.quadraticCurveTo(0,-3,-9.6,-7.5);g.closePath();fill(lin(-11,0,11,0,['#ff8a2d','#ffc04a','#e0641a']));ink(INK,1.4);rr(-3.6,-6.4,7.2,6.6,1.6);fill('#2c1658');ink('#ffe37a',1.8);wink(17,-31,4.4,0,'#ffe37a');wink(-15,-14,3.4,2,'#ffe37a')}
 if(i===7){g.beginPath();g.moveTo(-22,4);g.quadraticCurveTo(-9,-5,0,-16);g.quadraticCurveTo(9,-5,22,4);g.quadraticCurveTo(0,9,-22,4);fill('#e6c27a');ink();g.beginPath();for(const a of[-13,-6,1,8,15]){g.moveTo(0,-15);g.lineTo(a-1,5.5)}ink('#b98d45',1.2);g.beginPath();g.moveTo(-11,-3.5);g.quadraticCurveTo(0,1,11,-3.5);ink('#c23a56',2.6)}
 if(i===8){const w=Math.sin(time*12)*2.5;for(const b of[-3,4]){g.beginPath();g.moveTo(-9,2);g.quadraticCurveTo(-15,b-2+w,-22,b+w);ink(INK,5.4);ink('#fff3e2',3)}rr(-11,-1,21,5.5,2);fill('#fff3e2');ink('#2c0d22',1.5);dot(4,1.7,2.1,'#e0243a')}
 if(i===9){g.beginPath();g.arc(0,8,13,Math.PI*1.02,Math.PI*1.98);ink(INK,7);ink(lin(-13,0,13,0,GOLD),4);
  for(const d of[-1,1]){poly(d*11,-1,d*12.5,-15,d*2.5,-7);fill('#3b1f5c');ink('#ffcf3f',1.6);poly(d*9.6,-4,d*10.8,-11,d*5,-6.5);fill('#ff8fc0')}
  for(const x of[-15.5,8.5]){rr(x,3,7.5,12,3.5);fill('#3b1f5c');ink('#ffcf3f',1.8)}glow(12.2,9,9,'#ff8fc0','99');dot(12.2,9,2.2,'#ffd0e6')}
 if(i===10){glow(0,-10,24,'#35ffa0','66');for(const d of[-1,1]){g.beginPath();g.moveTo(d*2.5,1);g.quadraticCurveTo(d*4,-13,d*17,-22);g.quadraticCurveTo(d*17,-6,d*11.5,3);g.closePath();fill(lin(0,3,0,-22,['#0b5f4a','#22c58a','#e4fff2']));ink();g.beginPath();for(const[a,b,c,e]of[[4.5,-3,12,0],[6.5,-8,13.5,-5],[9.5,-13,15,-11]]){g.moveTo(d*a,b);g.lineTo(d*c,e)}ink('#0b5f4a',1.4)}
  dot(0,-2,3.4,'#0b5f4a');dot(0,-2,2.3,'#8dffcf');wink(-14,-24,4,0,'#c8ffe6');wink(15,-25,4,2,'#c8ffe6')}
 if(i===11){glow(0,-14,34,'#ff5a1f','aa');[[-10,9,17],[10,9,17],[-5,10,24],[5,10,24],[0,12,31]].forEach(([x,w,h],k)=>blaze(x,-3,w,h,k*1.7));
  poly(-14,4,-15,-7,-8,-2,-5,-8,0,-2,5,-8,8,-2,15,-7,14,4);fill(lin(0,-8,0,4,GOLD));ink();for(const[x,c]of[[-9,'#7ff0ff'],[0,'#ff2747'],[9,'#7ff0ff']]){dot(x,1,2.4,INK);dot(x,1,1.7,c)}wink(-4,-1,3,1);wink(12,-6,4,3)}
 if(i===12){glow(0,-16,32,'#8fb8ff','99');for(const d of[-1,1]){poly(d*9,1,d*22,9,d*18,14,d*10,10);fill('#3a2a86');ink('#ffcf3f',1.4);g.beginPath();g.moveTo(d*10,5);g.lineTo(d*20,11.5);ink('#ffcf3f',1)}
  g.beginPath();g.arc(0,3,13.5,Math.PI,TAU);g.closePath();fill(lin(-13,-10,13,3,['#6a55d8','#2b1c6b','#150c3d']));ink('#ffcf3f',1.6);g.beginPath();for(const a of[-7,0,7]){g.moveTo(a,3);g.quadraticCurveTo(a*.9,-7,0,-10.5)}ink('#8f7cf0',1.2);
  g.beginPath();g.moveTo(-17,-29);g.quadraticCurveTo(-17,-6,0,-5);g.quadraticCurveTo(17,-6,17,-29);g.quadraticCurveTo(12,-13,0,-12.5);g.quadraticCurveTo(-12,-13,-17,-29);fill(lin(0,-29,0,-5,['#ffffff','#ffe37a','#e08a1a']));ink();
  dot(0,-8.5,3.4,INK);dot(0,-8.5,2.5,'#7fe9ff');dot(-.8,-9.3,.9,'#fff');rr(-14,1,28,4,2);fill(lin(-14,0,14,0,GOLD));ink(INK,1.2);wink(0,-23,5,0,'#dff1ff');wink(-9,-30,3,1,'#dff1ff');wink(10,-27,3.4,2,'#dff1ff')}}
function eyes2(e){
 if(e===5){g.fillStyle='#ffffff66';g.fillRect(-3,-5,6,5.5);g.fillRect(5,-5,6,5.5);g.beginPath();g.rect(-3,-5,6,5.5);g.rect(5,-5,6,5.5);g.moveTo(-3,-3);g.lineTo(-9,-4);ink('#ff8a3d',1.7)}
 if(e===6){glow(3,-2,20,'#38e8ff','88');poly(-9,-6,12,-6.5,13.5,-2,9,2.5,-7,1.5);fill(lin(-9,0,13,0,['#ff3dc8','#7b5cff','#2ff3ff']));ink('#eafcff',1.3);const a=flat?4:(time*22)%26-9;g.save();poly(-9,-6,12,-6.5,13.5,-2,9,2.5,-7,1.5);g.clip();poly(a,-8,a+4,-8,a+1,4,a-3,4);fill('#ffffffaa');g.restore();g.beginPath();g.moveTo(-9,-4);g.lineTo(-13,-5);ink('#2ff3ff',1.8)}
 if(e===7){glow(3,-2,24,'#ffe94a','99');zap(-2,-4,-27,-11,1);zap(-3,-1,-24,4,5,'#a8f4ff');for(const x of[0,7.5]){poly(x-4.5,-6.5,x+3.6,-3.6,x+2.6,1,x-2.6,.4);fill('#fffbd0');ink('#ffc400',1.3);dot(x+.6,-2,1.2,'#7b5cff')}}}
function face2(m){
 if(m===5){g.save();g.translate(3,4);g.rotate(-.5);rr(-6.5,-2.3,13,4.6,2.3);fill('#f2b78c');ink('#a8643f',1);rr(-2.3,-2.3,4.6,4.6,.8);fill('#ffe3c6');for(const[a,b]of[[-4.4,0],[4.4,0],[-1,-.8],[1,.8]])dot(a,b,.5,'#a8643f');g.restore()}
 if(m===6){glow(2,0,28,'#ffb52e','99');for(const d of[-1,1]){const a=q=>1.5+d*q;g.beginPath();g.moveTo(a(9),-7);g.quadraticCurveTo(a(17),-13,a(15),-26);g.quadraticCurveTo(a(6),-19,a(2),-10);g.closePath();fill(lin(0,-25,0,-8,['#fff','#ffcf3f','#a34a12']));ink(INK,1.3)}
  g.beginPath();g.moveTo(-10,-7);g.quadraticCurveTo(2,-14,13,-7);g.quadraticCurveTo(15,2,10,8);g.quadraticCurveTo(3,15,-5,9);g.quadraticCurveTo(-12,3,-10,-7);fill(lin(-8,-12,10,12,['#fff6bd','#ffcf3f','#d9861a','#8f4a0d']));ink();
  poly(-8,-6,-1,-3,-2,-5.5);fill('#c1121f');poly(11,-6,4,-3,5,-5.5);fill('#c1121f');for(const x of[-3.6,7]){glow(x,-1,6,'#ff2020');g.beginPath();g.ellipse(x,-.8,2.8,1.9,0,0,TAU);fill('#2c0d22');dot(x,-.8,1.3,'#ff3b2f')}
  g.beginPath();g.moveTo(-6,4);g.quadraticCurveTo(2,2,9.5,4);g.quadraticCurveTo(8,10,2,10);g.quadraticCurveTo(-4,10,-6,4);fill('#5a0b16');ink(INK,1);poly(-5,4,-2.4,3.4,-3.4,8.4);fill('#fff');poly(8.6,4,6,3.4,7,8.4);fill('#fff');poly(-1.4,9.6,0,6.6,1.2,9.8);fill('#fff');poly(3,9.8,4.4,6.6,5.6,9.2);fill('#fff');dot(1.8,-6.6,1.9,INK);dot(1.8,-6.6,1.3,'#7ff0ff');wink(-7,-9,4,0);wink(11,-9,3.4,2)}}
const bloom=(x,y,q,a=0,c='#ff9fc6')=>{g.save();g.translate(x,y);g.rotate(a);for(let j=0;j<5;j++){g.rotate(TAU/5);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(-q*.75,-q*.55,-q*.28,-q);g.lineTo(0,-q*.8);g.lineTo(q*.28,-q);g.quadraticCurveTo(q*.75,-q*.55,0,0);fill(c);ink(INK,q>7?1.5:1)}dot(0,0,q*.26,'#fff3b0');dot(0,0,q*.13,'#e0243a');g.restore()};
const pump=(x,y,q,lit=1)=>{g.save();g.translate(x,y);g.scale(q/12,q/12);glow(0,0,26,'#ffa02d','88');for(const[a,w]of[[-7,6.5],[7,6.5],[-3,7],[3,7],[0,5.4]]){g.beginPath();g.ellipse(a,0,w,10.5,0,0,TAU);fill(lin(0,-11,0,11,['#ffb04a','#ff8421','#c9500f']));ink(INK,1.7)}g.beginPath();g.moveTo(-1.8,-9);g.quadraticCurveTo(-2,-14,3,-15.5);g.lineTo(5,-13);g.quadraticCurveTo(2,-12,2.2,-9);g.closePath();fill('#4f9a55');ink(INK,1.5);const c=lit?'#fff3a0':'#5a1f0a';poly(-8,-1.5,-4.8,-6,-2,-1.5);fill(c);ink(INK,1.1);poly(8,-1.5,4.8,-6,2,-1.5);fill(c);ink(INK,1.1);poly(-8.5,2,-5,3.5,-3.4,2.4,-1.4,4.2,1.4,4.2,3.4,2.4,5,3.5,8.5,2,5.4,7,1.6,7.4,0,6,-1.6,7.4,-5.4,7);fill(c);ink(INK,1.1);g.restore()};
/* ---------- Neue Stücke (Dezember 2026) ----------
   Gleiche Nullpunkte wie bei hat2 bis neck2 */
const heart=(x,y,q)=>{g.beginPath();g.moveTo(x,y+q);g.bezierCurveTo(x-q*1.7,y-q*.1,x-q*.8,y-q*1.3,x,y-q*.35);g.bezierCurveTo(x+q*.8,y-q*1.3,x+q*1.7,y-q*.1,x,y+q);g.closePath()};
/* Set der Leere: Splitterkrone mit Ring und Auge, Umhang aus Nachthimmel, Sichel mit Sternenschneide */
/* Set des Schöpfers: Strahlenkranz mit kleinen Planeten, Zepter mit halb gezeichneter Welt, schwebende Hände. klein = eine Welt, rechts erst Linien */
const klein=(x,y,q,a=0)=>{g.save();g.translate(x,y);g.rotate(a);dot(0,0,q+1.3,'#4a2a10');dot(0,0,q,'#123a5a');g.save();g.beginPath();g.arc(0,0,q,Math.PI/2,Math.PI*1.5);g.closePath();g.clip();dot(0,0,q,'#4fc0d8');dot(-q*.5,-q*.35,q*.38,'#8fe0a8');dot(-q*.35,q*.5,q*.32,'#8fe0a8');g.restore();g.beginPath();g.arc(0,0,q,-Math.PI/2,Math.PI/2);g.moveTo(0,-q);g.lineTo(0,q);g.moveTo(0,-q);g.ellipse(0,0,q*.55,q,0,-Math.PI/2,Math.PI/2);for(const k of[-.4,.4]){g.moveTo(0,k*q);g.lineTo(q*.9,k*q)}ink('#ffe9a8',Math.max(.8,q*.1));g.restore()};
let kranzDa=false;function kranz(x,y){const t=flat?.7:time;g.save();g.translate(x,y);glow(0,4,38,'#ffd76b','77');g.save();g.translate(0,7);g.beginPath();g.arc(0,0,22,0,TAU);ink('#5a3208',5);g.beginPath();g.arc(0,0,22,0,TAU);ink(lin(-22,-22,22,22,['#fff3b0','#e0a432','#fffbe0','#c9801a']),2.8);g.save();g.rotate(t*.3);for(let j=0;j<12;j++){g.rotate(TAU/12);poly(-2,-24.5,0,j%2?-29:-32,2,-24.5);fill('#ffcf3f');ink('#5a3208',1)}g.restore();
   for(const[a,q,c]of[[0,3.6,'#5fc8e0'],[2.1,3,'#ff8a6b'],[4.2,3.2,'#b58cff']]){const u=Math.cos(t*.8+a)*22,v=Math.sin(t*.8+a)*22;dot(u,v,q+1.1,'#4a2a10');dot(u,v,q,c);dot(u-q*.3,v-q*.3,q*.35,'#ffffffaa')}g.restore();g.restore();kranzDa=true}
/* Set des Raumzeitdrachen: Hörner mit Mähne, ein Uhrzeiger als Schwert, ein kleiner Jikuryu, Risse als Spur */
function hat3(i){
 if(i===25){const t=flat?.5:time;g.scale(.86,.86);glow(-6,-8,34,'#8f4fff','88');for(let j=0;j<7;j++){const a=2.35+j*.27,l=25+(j%2)*8+Math.sin(t*4+j)*1.6;g.save();g.translate(-3,3);g.rotate(a);g.beginPath();g.moveTo(5,-3.4);g.quadraticCurveTo(l*.6,-5,l,j%2?3:-3);g.quadraticCurveTo(l*.6,4.6,5,3.4);g.closePath();fill(lin(4,0,l,0,j%2?['#ff5fa8','#8f2fd8','#3fd8ff']:['#ffb04a','#ff4f8f','#7a2fe0']));ink('#14041f',1.4);g.restore()}
  for(const[x,z,c]of[[6,.86,'#b5662e'],[-1,1,'#ffcf6a']]){g.save();g.translate(x,-3);g.scale(z,z);g.beginPath();g.moveTo(-3.6,2);g.quadraticCurveTo(-13,-6,-14,-17);g.quadraticCurveTo(-17,-27,-25,-31);g.quadraticCurveTo(-12,-31,-7,-21);g.quadraticCurveTo(-3,-11,5,-1);g.closePath();fill(c);ink('#14041f',1.7);g.beginPath();g.moveTo(-13,-20);g.quadraticCurveTo(-19,-19,-23,-15);g.quadraticCurveTo(-18,-23,-11,-24);g.closePath();fill(c);ink('#14041f',1.4);g.beginPath();g.moveTo(-3,-3);g.quadraticCurveTo(-9,-11,-11,-19);ink('#fff3c8',1.3);g.restore()}
  g.beginPath();g.moveTo(-10,2);g.quadraticCurveTo(0,-9,11,0);g.lineTo(9,3.4);g.quadraticCurveTo(0,-4,-9,5);g.closePath();fill(lin(-10,0,11,0,['#3a1f8f','#6a4be8']));ink('#14041f',1.5);poly(1,-7,4,-2.4,1,2,-2,-2.4);fill('#5ff6ff');ink('#14041f',1.1);wink(-24,-32,4.6,0);return}
 if(i===24){if(!kranzDa)kranz(0,0);kranzDa=false;
  for(const[x,h,w]of[[-10,12,5.4],[10,12,5.4],[-5.4,18,6],[5.4,18,6],[0,25,7]]){poly(x-w/2,1,x*1.12-w*.42,-h*.6,x*1.25,-h,x*1.12+w*.42,-h*.6,x+w/2,1);fill(lin(0,-25,0,1,['#fffdf0','#ffcf3f','#c9801a']));ink('#5a3208',1.3)}
  rr(-12.5,-3,25,5.6,2.4);fill(lin(-12,0,12,0,['#c9801a','#ffe999','#fffdf0','#ffcf3f','#c9801a']));ink('#5a3208',1.3);poly(0,-5,3,-.4,0,4,-3,-.4);fill('#e0483a');ink('#5a3208',1);wink(1,-26,5,0);return}
 if(i===23){glow(0,-14,30,'#a44fff','88');g.save();g.translate(0,-13);g.rotate(-.22);g.beginPath();g.ellipse(0,0,23,6.5,0,Math.PI,TAU);ink('#ff6fb8',4);ink('#ffe3a8',1.6);g.restore();
  for(const[x,h,w]of[[-11,17,6],[11,17,6],[-5.5,25,6.5],[5.5,25,6.5],[0,34,7.5]]){poly(x-w/2,2,x+x*.18-w*.4,-h*.62,x+x*.3,-h,x+x*.18+w*.45,-h*.55,x+w/2,2);fill(lin(0,-34,0,2,['#ff6fb8','#5a24b8','#0a0322']));ink('#14041f',1.4)}
  rr(-14,-3,28,6.5,2.5);fill(lin(-14,0,14,0,['#b9720f','#ffe999','#fffdf0','#f0b52e','#a8650c']));ink('#14041f',1.4);g.beginPath();g.moveTo(-6.5,0);g.quadraticCurveTo(0,-8,6.5,0);g.quadraticCurveTo(0,8,-6.5,0);fill('#c8f8ff');ink('#14041f',1.4);g.beginPath();g.ellipse(0,0,1.4,3.6,0,0,TAU);fill('#05010d');
  g.save();g.translate(0,-13);g.rotate(-.22);g.beginPath();g.ellipse(0,0,23,6.5,0,0,Math.PI);ink('#ff6fb8',4);ink('#ffe3a8',1.6);g.restore();const t=flat?.8:time*2;for(let j=0;j<3;j++){const a=t+j*2.1;dot(Math.cos(a)*24,-13+Math.sin(a)*8-Math.cos(a)*5,2.6-j*.4,['#5fd8ff','#ff8a6b','#ffe3a8'][j])}wink(1,-36,5,0);return}
 if(i===15){g.beginPath();g.moveTo(7,-2);g.quadraticCurveTo(20,-3,23,3);g.quadraticCurveTo(14,2,7,4);g.closePath();fill('#2f5fb8');ink();g.beginPath();g.arc(0,3,11.5,Math.PI,TAU);g.closePath();fill('#3f7fe0');ink();g.beginPath();g.moveTo(3,-8);g.quadraticCurveTo(10,-6,11,3);g.lineTo(1,3);g.quadraticCurveTo(4,-3,3,-8);fill('#fff3e2');star(6.3,-1.4,3,1.3,5);fill('#e0243a');dot(0,-9,1.8,INK)}
 if(i===16){for(const d of[-7,7]){dot(d,-9,5.8,INK);dot(d,-9,4.4,'#7fd45a');dot(d+.8,-9.5,2.9,'#fff');dot(d+1.6,-9.3,1.5,INK)}g.beginPath();g.moveTo(-13,5);g.quadraticCurveTo(-14,-9,0,-9);g.quadraticCurveTo(14,-9,13,5);g.quadraticCurveTo(0,1,-13,5);g.closePath();fill(lin(0,-9,0,5,['#8fe06a','#4fae45']));ink();g.beginPath();g.moveTo(-6,-3);g.quadraticCurveTo(0,1,6,-3);ink('#2f7a33',1.6);dot(-8.5,-1.5,1.8,'#ff9fc6');dot(8.5,-1.5,1.8,'#ff9fc6')}
 if(i===17){glow(0,-12,28,'#ffcf3f','55');for(const d of[-1,1]){poly(d*9,2,d*19,6,d*17,15,d*10,12);fill('#8c1226');ink(INK,1.6);g.beginPath();g.moveTo(d*10,6);g.lineTo(d*18,10);ink('#ffcf3f',1.2)}g.beginPath();g.arc(0,3,13,Math.PI,TAU);g.closePath();fill(lin(-13,-8,13,3,['#e0243a','#8c1226','#4a0814']));ink();g.beginPath();for(const a of[-7,0,7]){g.moveTo(a,2);g.quadraticCurveTo(a*.8,-7,0,-10)}ink('#ffcf3f',1);
  for(const d of[-1,1]){g.beginPath();g.moveTo(d*1.5,-2);g.quadraticCurveTo(d*12,-10,d*17,-27);g.quadraticCurveTo(d*4,-17,d*1,-7);g.closePath();fill(lin(0,-26,0,-2,['#fffbe0','#ffcf3f','#c9801a']));ink(INK,1.6)}dot(0,-4,4,INK);dot(0,-4,2.9,'#ffcf3f');dot(0,-4,1.3,'#c1121f');rr(-14.5,1,29,4.4,2);fill(lin(-14,0,14,0,GOLD));ink(INK,1.4);wink(-16,-26,4.6,0);wink(16,-24,3.8,2)}
 if(i===18){for(const[x,a,h]of[[-5,-.22,27],[5,.3,25]]){g.save();g.translate(x,0);g.rotate(a+Math.sin(time*6+x)*.04);g.beginPath();g.moveTo(-3.6,0);g.quadraticCurveTo(-7.5,-h*.7,0,-h);g.quadraticCurveTo(7.5,-h*.7,3.6,0);g.closePath();fill('#fffaf5');ink();g.beginPath();g.moveTo(-1.4,-2);g.quadraticCurveTo(-4,-h*.65,0,-h*.86);g.quadraticCurveTo(4,-h*.65,1.4,-2);g.closePath();fill('#ffb3cf');g.restore()}g.beginPath();g.arc(0,8,12,Math.PI*1.1,Math.PI*1.9);ink(INK,5.2);ink('#ff8ab0',3)}
 if(i===19){const y=-15+Math.sin(time*3)*1.6;glow(0,y,24,'#ffe37a','88');g.beginPath();g.ellipse(0,y,14,4.8,0,0,TAU);ink('#9a5a14',6);ink(lin(-14,y,14,y,['#fff3b0','#ffcf3f','#fffbe0','#ffcf3f']),3.6);wink(-13,y-5,4.4,0);wink(12,y+4,3.6,2)}
 if(i===20){g.beginPath();g.moveTo(-23,3);g.quadraticCurveTo(-20,-9,-9,-9);g.quadraticCurveTo(0,-24,11,-9);g.quadraticCurveTo(21,-8,23,3);g.quadraticCurveTo(0,-4,-23,3);g.closePath();fill(lin(0,-18,0,3,['#4a3a5c','#1d1226']));ink();g.beginPath();g.moveTo(-22,2);g.quadraticCurveTo(-19,-8,-9,-8);g.moveTo(11,-8);g.quadraticCurveTo(20,-7,22,2);ink('#ffcf3f',1.8);g.beginPath();g.moveTo(-6,-2);g.lineTo(6,-9);g.moveTo(-6,-9);g.lineTo(6,-2);ink('#fff3e2',2.2);dot(0,-7,4.4,'#fff3e2');rr(-2.4,-5,4.8,3.6,1);fill('#fff3e2');dot(-1.7,-7.2,1.1,INK);dot(1.7,-7.2,1.1,INK)}
 if(i===21){for(const d of[-1,1]){g.beginPath();g.moveTo(d*5,1);g.quadraticCurveTo(d*6,-11,d*12,-24);g.moveTo(d*7,-9);g.lineTo(d*17,-12);g.moveTo(d*9.4,-16.5);g.lineTo(d*18.5,-21);g.moveTo(d*8,-13);g.lineTo(d*3.5,-20);ink(INK,6);ink('#b07a48',3.4);g.beginPath();g.ellipse(d*13,2,6,3,d*.4,0,TAU);fill('#c98a5a');ink(INK,1.5)}g.beginPath();g.arc(0,8,11.5,Math.PI*1.08,Math.PI*1.92);ink(INK,5);ink('#e0243a',3);dot(12,-24,2.4,'#7ff0d2');dot(-12,-24,2.4,'#ffd76b');dot(17.5,-12.5,2.2,'#ff5d8f');dot(-17.5,-12.5,2.2,'#6fe3ff');dot(0,-3,2.6,INK);dot(0,-3,1.8,'#ffcf3f')}
 if(i===22){glow(0,6,30,'#6fe3ff','55');g.beginPath();g.arc(0,6,16.5,0,TAU);fill('#bff1ff44');ink(INK,4.6);ink('#eef6ff',2.6);g.beginPath();g.arc(0,6,12.5,3.5,4.5);ink('#ffffffdd',2.6);dot(-3,-7.6,1.3,'#fff');rr(-13,18,26,6,3);fill(lin(-13,0,13,0,['#cfd8e8','#fff','#8f9bb5']));ink(INK,1.6);rr(-19.5,1,5,11,2);fill('#ff7a3d');ink(INK,1.5);rr(14.5,1,5,11,2);fill('#ff7a3d');ink(INK,1.5);g.beginPath();g.moveTo(11,-7);g.lineTo(16,-17);ink(INK,3.4);ink('#cfd8e8',1.8);dot(16.4,-18,3,INK);dot(16.4,-18,2,flat||Math.sin(time*6)>0?'#4dffb0':'#1f7a55')}}
function eyes3(e){
 if(e===8){g.beginPath();g.moveTo(-9,-4.5);g.lineTo(12,-4.5);ink(INK,3.4);ink('#f2c11d',1.8);for(const x of[-3.4,4.8]){rr(x,-5.4,7.4,6.6,[1,1,3.4,3.4]);fill('#241038');ink('#f2c11d',1.1);g.beginPath();g.moveTo(x+1.6,-3.8);g.lineTo(x+3.4,-1);ink('#ffffffbb',1.2)}}
 if(e===9){for(const x of[-.6,8]){heart(x,-2,4.4);fill('#ff5d8f');ink('#ffcf3f',1.6);dot(x-1.6,-3.4,.9,'#fff')}g.beginPath();g.moveTo(-5,-3);g.lineTo(-9,-4);ink('#ffcf3f',1.8);wink(12,-7,3.6,1)}
 if(e===10){for(const[x,c]of[[-.8,'#6fe3ff'],[8,'#ff5d8f']]){g.beginPath();for(let j=0;j<10;j++){const a=j*TAU/10;g.moveTo(x+Math.cos(a)*4,-2+Math.sin(a)*4);g.lineTo(x+Math.cos(a)*(j%2?6:7.4),-2+Math.sin(a)*(j%2?6:7.4))}ink('#ffcf3f',1.6);dot(x,-2,4,c);dot(x,-2,2.4,'#1b1f5e');dot(x-1,-3,.9,'#fff')}wink(3.4,-10,4.4,0,'#ffe37a')}
 if(e===11){g.beginPath();g.moveTo(9,1.6);g.quadraticCurveTo(13,8,5,13);ink('#ffcf3f',1.2);dot(7.4,-2,4.8,INK);dot(7.4,-2,3.9,'#ffcf3f');dot(7.4,-2,2.8,'#e6f8ff');g.beginPath();g.moveTo(6.2,-1);g.lineTo(8.4,-3.4);ink('#fff',1)}}
function face3(m){
 if(m===7){g.beginPath();g.moveTo(-7,0);g.quadraticCurveTo(-11,9,-5,14);g.quadraticCurveTo(-3,21,4,22);g.quadraticCurveTo(11,20,12,13);g.quadraticCurveTo(15,7,11,1);g.quadraticCurveTo(3,5,-7,0);g.closePath();fill(lin(0,0,0,22,['#fff','#e6f3ff']));ink(INK,1.6);g.beginPath();g.moveTo(-4,9);g.quadraticCurveTo(-1,12,-1,16);g.moveTo(4,10);g.quadraticCurveTo(6,14,4,18);g.moveTo(10,8);g.quadraticCurveTo(9,12,9,15);ink('#a9cbe6',1.3);g.beginPath();g.moveTo(4,4);g.quadraticCurveTo(-3,0,-8,5);g.quadraticCurveTo(-2,8,4,5);g.quadraticCurveTo(10,8,14,4);g.quadraticCurveTo(9,0,4,4);g.closePath();fill('#fff');ink(INK,1.3);dot(4.4,2.2,1.9,'#ff9d8a')}
 if(m===8){g.beginPath();for(const[a,b]of[[1,-1],[2.6,1.6],[4,4.4]]){g.moveTo(-1,a);g.lineTo(-10,a+b*.6-1);g.moveTo(9,a);g.lineTo(18,a+b*.6-1)}ink('#fff3e2',1.3);poly(2,.4,6.6,.4,4.3,3);fill('#ff9fc6');ink(INK,.9);g.beginPath();g.moveTo(4.3,3);g.quadraticCurveTo(3,6.4,0,5);g.moveTo(4.3,3);g.quadraticCurveTo(5.6,6.4,8.6,5);ink('#fff3e2',1.5)}
 if(m===9){glow(3,3,20,'#35ff8a','44');g.beginPath();g.moveTo(-8,-1);g.quadraticCurveTo(3,3,12,-1);g.quadraticCurveTo(14,8,8,13);g.quadraticCurveTo(3,16,-3,12);g.quadraticCurveTo(-9,7,-8,-1);g.closePath();fill(lin(0,-1,0,14,['#e0243a','#8c1226','#3a0610']));ink(INK,1.8);poly(2.4,-1,6,-1,7,4,1.4,4);fill('#a81a30');ink(INK,1);g.beginPath();g.moveTo(-3.5,6.6);g.quadraticCurveTo(3.6,4.4,10,6.6);g.quadraticCurveTo(8.6,11,3.6,11);g.quadraticCurveTo(-2,11,-3.5,6.6);fill(INK);for(const x of[-1.4,1.6,4.6,7.4]){poly(x,6,x+2,6,x+1,8.6);fill('#fff3e2')}for(const d of[-1,1]){g.beginPath();g.moveTo(4+d*1.4,5);g.quadraticCurveTo(4+d*7,3.4,4+d*12,8);ink('#fff',2)}dot(-6.6,3,1.4,'#ffcf3f');dot(11.6,3,1.4,'#ffcf3f')}
 if(m===10){const w=Math.sin(time*11)*2;for(const b of[0,5]){g.beginPath();g.moveTo(-8,-1);g.quadraticCurveTo(-14,b-3+w,-20,b+w);ink(INK,5);ink('#4a5bd8',3)}g.beginPath();g.moveTo(-9,.6);g.lineTo(11,.6);g.quadraticCurveTo(11,8,4,9.6);g.quadraticCurveTo(-6,9,-9,.6);g.closePath();fill('#4a5bd8');ink(INK,1.6);g.beginPath();g.arc(0,0,9.6,Math.PI*1.13,Math.PI*1.87);g.closePath();fill('#4a5bd8');ink(INK,1.6);g.beginPath();g.moveTo(-6,3.6);g.quadraticCurveTo(3,6,9.6,3.4);ink('#2b3796',1.3);for(const x of[1.4,7]){g.beginPath();g.ellipse(x,-1.8,2,1.4,.2,0,TAU);fill('#fff')}}
 if(m===11){glow(2,0,24,'#ffcf3f','55');for(const x of[-7,10]){dot(x,-10,5,'#ffcf3f');dot(x,-10,3.8,INK)}g.beginPath();g.ellipse(2,0,12.4,11.4,0,0,TAU);fill('#fffdf8');ink(INK,3.4);ink('#ffcf3f',1.7);for(const[x,a]of[[-2.6,.5],[7,-.5]]){g.save();g.translate(x,-1.6);g.rotate(a);g.beginPath();g.ellipse(0,0,3,4,0,0,TAU);fill(INK);g.restore();dot(x+.3,-1.8,1.3,'#fff')}g.beginPath();g.ellipse(2.4,3.6,2,1.4,0,0,TAU);fill(INK);g.beginPath();g.moveTo(-.4,6.4);g.quadraticCurveTo(2.4,8.6,5.2,6.4);ink(INK,1.3);wink(13,-8,3.6,1)}}
function hand3(i){
 if(i===19){const t=flat?.8:time;g.save();g.rotate(.34);glow(2,-34,38,'#8f4fff','88');poly(-4.4,-7,-6.4,-40,2,-68,10.4,-40,7,-7);fill(lin(-6,0,10,0,['#c9801a','#ffe9b0','#ffcf6a','#a8650c']));ink('#14041f',2);poly(2,-60,5.6,-39,2,-12,-1.6,-39);fill('#22106a');ink('#7a3a1a',1);for(const y of[-22,-34,-46])dot(2,y,1.1,['#fff','#9ff6ff','#ffd6f5'][-y%3]);
  g.beginPath();g.moveTo(1,2);g.lineTo(-1,20);ink('#14041f',6);ink('#3a1f8f',3.6);dot(-1,21,3.6,'#14041f');dot(-1,21,2.4,'#ffcf6a');dot(1.4,-3,10.6,'#14041f');dot(1.4,-3,9,'#ffcf6a');dot(1.4,-3,6.6,'#0b0530');for(let j=0;j<12;j++){const a=j*TAU/12;dot(1.4+Math.cos(a)*5.4,-3+Math.sin(a)*5.4,.55,'#fff3c8')}for(const[a,l]of[[t*3,4.6],[t*.4,3.2]]){g.beginPath();g.moveTo(1.4,-3);g.lineTo(1.4+Math.cos(a)*l,-3+Math.sin(a)*l);ink('#7fe8ff',1.3)}
  wink(2,-68,6,0);wink(10,-36,3.6,2,'#7fe8ff');g.restore();return}
 if(i===18){const t=flat?.6:time;g.save();g.rotate(.22);glow(3,-52,40,'#ffd76b','99');g.beginPath();g.moveTo(-3,20);g.lineTo(2,-36);ink('#5a3208',5.6);ink(lin(0,20,0,-36,['#c9801a','#fffbe0','#ffcf3f']),3.2);for(const y of[8,-8,-24])dot(-1.6-y*.09,y,3.1,'#5a3208'),dot(-1.6-y*.09,y,2,'#3aa6b0');
  for(const d of[-1,1]){g.beginPath();g.moveTo(2,-34);g.quadraticCurveTo(2+d*17,-38,2+d*16,-54);g.quadraticCurveTo(2+d*13,-44,2,-40);g.closePath();fill(lin(0,-54,0,-34,['#fffbe0','#ffcf3f','#c9801a']));ink('#5a3208',1.4)}klein(2.5,-54,10.5,-.25);
  g.save();g.translate(2.5,-54);g.rotate(-.3);g.beginPath();g.ellipse(0,0,18,5.4,0,-.2,Math.PI+.2);ink('#5a3208',3.2);ink('#ffe08a',1.7);const a=t*1.8;dot(Math.cos(a)*18,Math.abs(Math.sin(a))*5.4,2.8,'#ff9fc6');g.restore();poly(2.5,-76,5,-69,2.5,-66,0,-69);fill('#ffcf3f');ink('#5a3208',1.1);wink(13,-64,5,1);wink(-12,-47,4,3,'#ffe3a8');g.restore();return}
 if(i===17){g.save();g.rotate(.28);glow(9,-36,34,'#a44fff','99');g.beginPath();g.moveTo(-4,20);g.lineTo(3,-40);ink('#14041f',5.4);ink(lin(0,20,0,-40,['#2a1160','#b58cff','#ffe3a8']),3);
  g.beginPath();g.moveTo(0,-40);g.quadraticCurveTo(22,-58,40,-34);g.quadraticCurveTo(44,-26,41,-14);g.quadraticCurveTo(32,-34,16,-35);g.quadraticCurveTo(8,-35,2,-31);g.closePath();fill(lin(0,-54,40,-18,['#fff','#c88bff','#5a24b8','#ff6fb8']));ink('#14041f',2);g.beginPath();g.moveTo(8,-37);g.quadraticCurveTo(29,-39,39,-20);ink('#e8fdff',1.8);
  dot(2.5,-38,5.6,'#14041f');dot(2.5,-38,4.3,'#c8f8ff');g.beginPath();g.ellipse(2.5,-38,1.2,3.6,0,0,TAU);fill('#05010d');for(const[x,y]of[[14,-44],[24,-43],[33,-34]])dot(x,y,1.1,'#fff');wink(40,-16,5,1);wink(20,-52,4,3,'#ffe3a8');g.restore();return}
 if(i===12){g.beginPath();g.moveTo(0,9);g.lineTo(4,-15);ink(INK,4.4);ink('#fff3e2',2.4);const x=6,y=-24;dot(x,y,11,INK);dot(x,y,9.4,'#ff8ab0');g.beginPath();for(let a=0;a<15;a+=.3)g.lineTo(x+Math.cos(a)*a*.6,y+Math.sin(a)*a*.6);ink('#fff',2.6);g.beginPath();g.arc(x,y,7.4,3.7,4.7);ink('#ffffffbb',1.8)}
 if(i===13){g.save();g.rotate(.5);glow(2,-28,24,'#35ff8a','44');g.beginPath();g.moveTo(-2.4,-5);g.quadraticCurveTo(-1,-30,9,-52);g.quadraticCurveTo(7,-28,2.6,-5);g.closePath();fill(lin(-3,0,6,0,['#8fa3bf','#f4fbff','#c4d4e6']));ink(INK,1.8);g.beginPath();g.moveTo(1.4,-7);g.quadraticCurveTo(3,-28,7.4,-46);ink('#fff',1.2);g.beginPath();g.ellipse(0,-4,6.4,2.2,0,0,TAU);fill(lin(-6,0,6,0,GOLD));ink(INK,1.4);rr(-2.3,-3,4.6,17,2);fill('#1f3f66');ink(INK,1.4);for(const y of[0,4,8]){poly(0,y-1.4,1.8,y+.6,0,y+2.6,-1.8,y+.6);fill('#ffcf3f')}g.beginPath();g.moveTo(1,13);g.quadraticCurveTo(7,14,6+Math.sin(time*7)*2,20);ink('#e0243a',2.2);wink(8,-50,5.6,0);g.restore()}
 if(i===14){g.beginPath();g.moveTo(-2,9);g.lineTo(9,-20);ink(INK,3.6);ink('#c8cdd8',1.8);const x=11,y=-25;glow(x,y,30,'#ffd23f','aa');for(let j=0;j<14;j++){const a=j*TAU/14+(flat?0:time*2),q=(j%2?9:15)*(flat?1:.75+Math.abs(Math.sin(time*13+j*2))*.45);g.beginPath();g.moveTo(x+Math.cos(a)*3,y+Math.sin(a)*3);g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q);ink(['#ffd23f','#fff6c8','#ff9a2e'][j%3],2.2);if(j%2===0)dot(x+Math.cos(a)*(q+3),y+Math.sin(a)*(q+3),1.4,'#fff6c8')}dot(x,y,4,'#fff')}
 if(i===15){g.beginPath();g.moveTo(1,-10);g.lineTo(6,-26);ink(INK,5);ink('#ff5d8f',3);poly(-8,-13,8,-13,5.6,9,-5.6,9);fill(lin(0,-13,0,9,['#f3d7b0','#d9a86c']));ink();for(const[x,y]of[[-3.6,5.6],[0,6.4],[3.6,5.6],[-2,2.4],[1.8,2.6]])dot(x,y,1.8,'#3a1a14');rr(-9.4,-16,18.8,4.6,2);fill('#fff3e2');ink(INK,1.5);g.beginPath();g.moveTo(-5,-9);g.lineTo(-4,2);ink('#ffffff99',1.8)}
 if(i===16){glow(2,9,30,'#ffcf3f','88');g.beginPath();g.arc(2,0,5.4,Math.PI,TAU);ink(INK,3.6);ink('#ffcf3f',1.8);g.beginPath();g.ellipse(2,9,11,10.6,0,0,TAU);fill(lin(-9,0,13,0,['#c9801a','#ffcf3f','#fff6c8','#ffcf3f','#c9801a']));ink();g.beginPath();for(const w of[3.6,7.6]){g.moveTo(2+w,9);g.ellipse(2,9,w,10.4,0,0,TAU)}ink('#9a5a14',1);rr(-4,-3,12,4,1.6);fill('#8c1226');ink(INK,1.3);rr(-4,17.6,12,4,1.6);fill('#8c1226');ink(INK,1.3);lick(2,14,6.4,10,Math.sin(time*12),'#fff');g.beginPath();g.moveTo(2,22);g.lineTo(2+Math.sin(time*5)*2,31);ink('#e0243a',2.4);wink(13,0,5,0);wink(-10,16,4,2)}}
function shoe3(i){
 if(i===7){g.beginPath();g.moveTo(-6,-8);g.lineTo(1,-8);g.quadraticCurveTo(4,-4,9,-3);g.quadraticCurveTo(13,-2,12.6,1);g.lineTo(-6,1);g.closePath();fill('#38b6a4');ink(INK,1.6);rr(-6.6,.4,20,3.4,1.6);fill('#fff');ink(INK,1.2);g.beginPath();g.moveTo(0,-6);g.lineTo(3.4,-7);g.moveTo(2,-4);g.lineTo(5.4,-5.2);ink('#fff',1.4);g.beginPath();g.moveTo(-5,-2);g.quadraticCurveTo(0,1,5,-2);ink('#ffd76b',1.6)}
 if(i===8){glow(2,-3,16,'#8fd8ff','66');rr(-7,-14,12,10,3);fill(lin(-7,0,5,0,['#fff','#c4d0e4']));ink(INK,1.6);rr(-8,-5,22,8,[3,6,3,3]);fill(lin(-7,-5,14,3,['#fff','#d9e4f4','#93a4c4']));ink(INK,1.6);rr(-8.6,1.4,23,4,1.6);fill('#ff7a3d');ink(INK,1.3);g.fillStyle='#ffcf3f';g.fillRect(-6.6,-11,11,2.4);dot(9,-1.6,1.4,'#6fe3ff');wink(12,-6,3.6,1)}
 if(i===9){rr(-6,0,18,3.4,1.6);fill('#c98a6a');ink(INK,1.2);g.beginPath();g.moveTo(-3,0);g.quadraticCurveTo(1,-8,8,0);ink(INK,4);ink('#ff9fc6',2.2);bloom(3,-5.4,5.4,.3,'#ffb3d1')}
 if(i===10){rr(-6,-13,10,11,2.6);fill('#8d62d9');ink(INK,1.5);g.beginPath();g.moveTo(-6,-5);g.lineTo(4,-5);g.quadraticCurveTo(13,-4,12.6,1);g.lineTo(-6,1);g.closePath();fill('#8d62d9');ink(INK,1.5);g.fillStyle='#ffd76b';g.fillRect(-5,-11,8,2);g.fillRect(-5,-7.6,8,2);rr(-7,.6,20.6,2.6,1);fill('#fff3e2');ink(INK,1);for(const x of[-3.4,3.2,9.8]){dot(x,5.4,3.2,INK);dot(x,5.4,2.2,'#ff5d8f');dot(x+Math.cos(time*14)*.9,5.4+Math.sin(time*14)*.9,.7,'#fff')}}}
function back3(i){
 if(i===17){const t=flat?.4:time,s=q=>Math.sin(t*3+q)*2.4;glow(-32,0,36,'#8f4fff','77');JIKU.wurm([[-54,26+s(3),2],[-47,20+s(2.4),6],[-38,26+s(1.8),9],[-28,22+s(1.2),10.5],[-28,10+s(.6),10.5],[-37,1+s(0),9]],22,t*40);g.save();g.translate(-31,-3+s(0));g.scale(-.078,.078);JIKU.put('kopf');g.restore();wink(-52,8,4,1,'#7fe8ff');wink(-20,-20,3.4,3);return}
 if(i===16){const t=flat?.4:time;glow(-20,-4,48,'#ffd76b','55');for(const[x,y,z,a,k]of[[-24,-24,1,-.12,0],[-36,2,.92,.06,1],[-19,24,.84,.12,2]]){g.save();g.translate(x,y+Math.sin(t*2.6+k*2)*2.6);g.rotate(a);g.scale(z,z);glow(0,-9,17,['#b58cff','#5fd8ff','#ff9fc6'][k],'88');
   if(k===0){for(const[u,h,w]of[[-4,9,4.6],[4,10,4.6],[0,15,5.4]]){poly(u-w/2,-2,u-w/2,-h*.7-2,u,-h-2,u+w/2,-h*.7-2,u+w/2,-2);fill(lin(0,-17,0,-2,['#e0c8ff','#7a3fd8']));ink('#2a1160',1.1)}}else if(k===1)klein(0,-9,7.4,t*.4);else{g.fillStyle='#8a5a34';g.fillRect(-1.2,-10,2.4,8);for(const[u,v,q]of[[-3.6,-11,3.8],[3.6,-11,3.8],[0,-14.6,4.4]]){dot(u,v,q+1,'#8a2f5a')}for(const[u,v,q]of[[-3.6,-11,3.8],[3.6,-11,3.8],[0,-14.6,4.4]])dot(u,v,q,'#ff9fc6')}
   g.beginPath();g.moveTo(-13,3);g.lineTo(-9,-2.6);g.quadraticCurveTo(-3,1,3,-.6);g.lineTo(12,-6);g.quadraticCurveTo(15,-6,14,-3);g.lineTo(8,3.4);g.quadraticCurveTo(2,8.6,-6,8);g.lineTo(-13,8);g.closePath();fill(lin(0,-6,0,8,['#fffdf6','#f0dcb8']));ink('#6a4218',1.5);g.beginPath();g.moveTo(5,1.6);g.lineTo(11,-2.6);g.moveTo(3,4);g.lineTo(9,1);ink('#c9a068',1);poly(-18,1,-12,2.4,-12,9,-18,10);fill('#ffcf3f');ink('#6a4218',1.4);dot(-22,6,1.5,'#ffe08a');dot(-26,6.6,1,'#ffe08a');g.restore()}return}
 if(i===15){const w=flat?0:Math.sin(time*5)*3,u=flat?0:Math.sin(time*5-1)*3;glow(-14,4,38,'#8a3dff','88');const c=()=>{g.beginPath();g.moveTo(6,-12);g.quadraticCurveTo(-16,-18,-30,2+w);g.quadraticCurveTo(-37,14+u,-46,18+w);g.quadraticCurveTo(-37,22+w,-39,30+u);g.quadraticCurveTo(-29,25+w,-26,34+w);g.quadraticCurveTo(-18,25+u,-11,32+u);g.quadraticCurveTo(-7,20,2,20);g.quadraticCurveTo(8,4,6,-12);g.closePath()};
  c();fill(lin(0,-14,-34,32,['#0a0322','#2a0f66','#7a2fb8','#ff6fb8']));g.save();g.clip();g.globalAlpha*=.6;g.beginPath();g.ellipse(-16,9,26,6,-.5,0,TAU);fill('#5fd8ff66');g.beginPath();g.ellipse(-16,9,15,2.6,-.5,0,TAU);fill('#ffffff99');g.globalAlpha=1;for(let j=0;j<22;j++)dot(-44+j*31%52,-12+j*17%46,j%4?.8:1.6,j%3?'#fff':'#ffe3a8');g.restore();c();ink('#e9c8ff',1.8);
  for(const[x,y,a]of[[5,-13,.5],[-3,-16,.1],[-11,-14,-.3]]){g.save();g.translate(x,y);g.rotate(a);poly(-3.6,3,0,-13,3.6,3);fill('#3a1a8a');ink('#ffd76b',1.1);g.restore()}wink(-34,8,4,1);wink(-20,26,3.4,2,'#ffe3a8');return}
 if(i===10){for(const x of[-18,-8]){for(const[w,h,c]of[[8,20,'#ff5a1f'],[5,13,'#ffb52e'],[2.6,8,'#fff6c8']]){g.save();g.translate(x,15);g.scale(1,-1);lick(0,0,w,h*(flat?1:.8+Math.abs(Math.sin(time*19+x))*.4),Math.sin(time*13+x)*1.5,c);g.restore()}rr(x-5,-17,10,30,5);fill(lin(x-5,0,x+5,0,['#8f9bb5','#fff','#aab6cc']));ink();g.beginPath();g.moveTo(x-5,-7);g.quadraticCurveTo(x-5,-17,x,-20);g.quadraticCurveTo(x+5,-17,x+5,-7);g.closePath();fill('#ff7a3d');ink(INK,1.6);poly(x-3.4,12,x+3.4,12,x+5,17,x-5,17);fill('#4a5570');ink(INK,1.4)}rr(-17,-4,8,8,2);fill('#ffcf3f');ink(INK,1.4);dot(-13,0,1.8,flat||Math.sin(time*7)>0?'#4dffb0':'#1f7a55');glow(-13,24,22,'#ff8a2d','66')}
 if(i===11){g.rotate(Math.sin(time*9)*.15);g.beginPath();g.moveTo(1,0);g.quadraticCurveTo(-8,-22,-26,-33);g.quadraticCurveTo(-27,-26,-40,-25);g.quadraticCurveTo(-33,-17,-38,-6);g.quadraticCurveTo(-29,-10,-26,3);g.quadraticCurveTo(-18,-5,-12,8);g.quadraticCurveTo(-6,2,1,6);g.closePath();fill(lin(0,-30,-20,8,['#7a4fc4','#4a2a86','#1d0a38']));ink();g.beginPath();for(const[a,b]of[[-40,-25],[-38,-6],[-26,3],[-12,8]]){g.moveTo(-3,-6);g.quadraticCurveTo(-18,-18,a,b)}ink('#b58cff',1.4);poly(-28,-32,-25,-41,-22,-31);fill('#ff8a2d');ink(INK,1.4)}
 if(i===12){g.save();g.translate(-11,1);g.rotate(-.12);g.beginPath();g.ellipse(0,0,15,18,0,0,TAU);fill('#f3d7a0');ink();g.beginPath();g.ellipse(-2,0,13,16.4,0,0,TAU);fill(lin(-14,-14,10,14,['#7fd45a','#3f9a45','#1f6a35']));ink(INK,1.6);g.beginPath();for(let j=0;j<6;j++){const a=j*TAU/6+.5;g.lineTo(-2+Math.cos(a)*6,Math.sin(a)*7)}g.closePath();for(let j=0;j<6;j++){const a=j*TAU/6+.5;g.moveTo(-2+Math.cos(a)*6,Math.sin(a)*7);g.lineTo(-2+Math.cos(a)*12.4,Math.sin(a)*15.6)}ink('#1f5a2c',2);g.beginPath();g.arc(-6,-7,4,3.4,4.8);ink('#ffffff99',2);g.restore()}
 if(i===13){g.rotate(Math.sin(time*7)*.12);glow(-18,-14,36,'#fff3b0','77');for(const[a,b,c]of[[30,-42,'#ffe9a8'],[40,-32,'#fff6d8'],[42,-20,'#fffdf5'],[37,-8,'#fff'],[28,2,'#fff'],[18,9,'#fff']]){g.beginPath();g.moveTo(3,0);g.quadraticCurveTo(-a*.5,b-11,-a,b);g.quadraticCurveTo(-a*.62,b+11,3,8);g.closePath();fill(c);ink(INK,1.5)}g.beginPath();g.moveTo(3,2);g.quadraticCurveTo(-12,-20,-28,-40);ink('#ffcf3f',2.6);wink(-36,-34,5,0,'#fff3b0');wink(-34,-4,4,2,'#fff3b0')}
 if(i===14){g.rotate(-.5);for(const[x,c,d,h]of[[-14,'#7fbf5a','#4f8f3a',21],[-8,'#a5d66f','#6aa845',25],[-2,'#7fbf5a','#4f8f3a',19]]){rr(x-3,-h,6,h*2-6,2.4);fill(c);ink(INK,1.6);g.beginPath();for(let y=-h+9;y<h-8;y+=10){g.moveTo(x-3,y);g.lineTo(x+3,y)}ink(d,1.8)}rr(-19,-3,22,5,2);fill('#c98a4a');ink(INK,1.4);for(const[x,y,a]of[[-9,-25,.7],[-4,-24,-.5]]){g.save();g.translate(x,y);g.rotate(a);g.beginPath();g.ellipse(0,-6,2.4,7,0,0,TAU);fill('#5fae45');ink(INK,1.2);g.restore()}}}
function neck3(i){
 if(i===6){g.beginPath();g.moveTo(-10,-3);g.quadraticCurveTo(0,13,11,-3);ink('#1f6a45',2.2);for(let j=0;j<7;j++){const k=j/6,u=-10+21*k,v=-3+32*k*(1-k)*.5*2-8*k*(1-k)*1.2,on=flat||Math.sin(time*5+j*2)>-.2,c=['#ff4a4f','#ffd23f','#4dffb0','#6fe3ff'][j%4];if(on)glow(u,v+3,7,c,'99');dot(u,v+2.6,3,INK);dot(u,v+2.6,2.2,on?c:'#5a5068')}}
 if(i===7){rr(-10,-3,20,4.6,2);fill('#e0243a');ink(INK,1.5);const w=Math.sin(time*8)*.18;g.save();g.translate(0,2);g.rotate(w);g.beginPath();g.moveTo(-5.4,8);g.quadraticCurveTo(-5,0,0,0);g.quadraticCurveTo(5,0,5.4,8);g.closePath();fill(lin(-5,0,5,0,GOLD));ink(INK,1.5);dot(0,9.4,1.9,INK);g.restore()}
 if(i===8){poly(-8,-4,-3,-4,1.6,8,-1.8,9);fill('#e0243a');ink(INK,1.3);poly(8,-4,3,-4,-1.6,8,1.8,9);fill('#3f7fe0');ink(INK,1.3);glow(0,14,14,'#ffcf3f','77');dot(0,14,7.4,INK);dot(0,14,6.2,'#ffcf3f');dot(0,14,4.4,'#e09a22');star(0,14,3.8,1.6,5);fill('#fff6c8');wink(6,9,4,1)}
 if(i===9)for(let j=0;j<6;j++){const a=Math.PI*(.02+j*.192);bloom(Math.cos(a)*11,Math.sin(a)*9-1,4.8,j,['#ff9fc6','#ffd76b','#fff','#ff7a5c','#c8a2ff','#7ff0d2'][j])}}
/* Teilchen der neuen Spuren, auch für das Symbol im Inventar */
function tbit(k,x,y,q,c,a){g.save();g.translate(x,y);
 if(k==='riss'){g.rotate(a*.5);const u=()=>{g.beginPath();g.moveTo(q*.3,-q*1.5);g.lineTo(-q*.35,-q*.5);g.lineTo(q*.4,-q*.1);g.lineTo(-q*.3,q*.6);g.lineTo(q*.1,q*1.5)};g.lineJoin=g.lineCap='round';u();ink('#0b0530',q*.95);u();ink(c,q*.6);u();ink('#fff',q*.22);g.restore();return}
 if(k==='welt'){klein(0,0,q*.8,a);g.save();g.rotate(-.4);g.beginPath();g.ellipse(0,0,q*1.4,q*.4,0,-.2,Math.PI+.2);ink(c,1.8);g.restore();g.restore();return}
 if(k==='leere'){g.rotate(a);const z=g.globalAlpha;g.globalAlpha=z*.4;dot(0,0,q*1.5,c);g.globalAlpha=z;dot(0,0,q*.62,'#0a0322');g.beginPath();g.ellipse(0,0,q*1.35,q*.42,0,0,TAU);ink(c,1.8);star(0,0,q*.5,q*.16,4);fill('#fff');g.restore();return}
 if(k==='bluete')bloom(0,0,q,a,c);
 if(k==='herz'){g.rotate(Math.sin(a)*.3);heart(0,0,q*.8);fill(c);ink('#ffffffaa',1.2);dot(-q*.35,-q*.3,q*.16,'#fff')}
 if(k==='geist'){g.rotate(Math.sin(a)*.15);g.beginPath();g.moveTo(-q*.8,q);g.quadraticCurveTo(-q,-q*1.1,0,-q*1.1);g.quadraticCurveTo(q,-q*1.1,q*.8,q);g.lineTo(q*.4,q*.6);g.lineTo(0,q);g.lineTo(-q*.4,q*.6);g.closePath();fill(c);ink(INK,1.4);dot(-q*.3,-q*.25,q*.16,INK);dot(q*.3,-q*.25,q*.16,INK);g.beginPath();g.ellipse(0,q*.2,q*.13,q*.2,0,0,TAU);fill(INK)}
 if(k==='muenze'){g.scale(Math.max(.25,Math.abs(Math.cos(a))),1);dot(0,0,q,'#9a5a14');dot(0,0,q*.84,'#ffcf3f');dot(0,0,q*.6,'#e09a22');g.fillStyle='#fff6c8';g.fillRect(-q*.2,-q*.2,q*.4,q*.4)}
 if(k==='note'){g.rotate(Math.sin(a)*.25);g.beginPath();g.moveTo(-q*.1,q*.6);g.lineTo(-q*.1,-q);g.lineTo(q*.9,-q*1.2);g.lineTo(q*.9,q*.35);g.moveTo(-q*.1,-q*.65);g.lineTo(q*.9,-q*.85);ink(INK,q*.5);ink(c,q*.27);for(const[u,v]of[[-.45,.65],[.55,.4]]){g.beginPath();g.ellipse(q*u,q*v,q*.42,q*.3,-.4,0,TAU);fill(c);ink(INK,1.1)}}
 g.restore()}
/* ---------- Sets ----------
   Ein Set ist ein Bündel im Inventar. Erst beim Auspacken wird es zu einzelnen Sachen, zurück geht das nicht */
const ZC=[['#c1121f','#7a0a1c','#ffcf3f'],['#3f5bd8','#1f2f86','#ff7a3d'],['#7a0f1f','#2c0510','#ffcf3f'],['#4aa3e0','#1f5f9a','#fff'],['#6a3aa8','#321a5c','#ff8a2d'],['#ff8ab8','#c24a80','#fff3b0'],['#2a2f86','#12164a','#ffd23f'],['#3a1a8a','#0a0322','#ff6fb8'],['#fff6e2','#d9b46a','#3aa6b0'],['#4a2bb0','#160a44','#ffcf6a']];
function sketchSet(i){const l=SETS[i][2],[a,b,c]=ZC[i];for(const[j,x,y,q,r]of[[1,-15,-16,.62,-.35],[2,15,-15,.62,.35],[0,0,-20,.8,0]]){const id=l[j];if(!id)continue;g.save();g.translate(x,y);g.rotate(r);g.scale(q,q);sketch(id[0],+id.slice(1));g.restore()}
 g.beginPath();g.moveTo(-26,-3);g.quadraticCurveTo(-33,18,-20,25);g.quadraticCurveTo(0,30,20,25);g.quadraticCurveTo(33,18,26,-3);g.quadraticCurveTo(0,-11,-26,-3);g.closePath();fill(lin(0,-6,0,28,[a,a,b]));ink(INK,2.4);g.beginPath();g.moveTo(-24,2);g.quadraticCurveTo(-8,8,0,3);g.quadraticCurveTo(8,8,24,2);g.moveTo(0,4);g.quadraticCurveTo(-8,14,-14,25);g.moveTo(0,4);g.quadraticCurveTo(8,14,14,25);ink(b,2);
 for(const[x,y]of[[-17,12],[17,12],[0,18],[-7,24],[8,24]])star(x,y,2.8,1.2,5),fill(c);
 for(const d of[-1,1]){g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(d*8,-13,d*19,-9);g.quadraticCurveTo(d*17,2,0,3);g.closePath();fill(a);ink(INK,2)}rr(-5.4,-4.6,10.8,10,3.6);fill(c);ink(INK,2)}
/* ---------- Texturepacks ----------
   Himmel, Skyline, Dächer und Wetter. Hindernisse sehen überall gleich aus, damit niemand einen Vorteil hat. Brüchige Dächer
   bleiben immer rostrot mit Rissen. s: Art der Skyline, w1/w2 Wand, win/off Fenster, top/tile/edge Dach, fog Nebel unten */
const TEX0={s:'',w1:'#4a1f52',w2:'#37153f',win:'#ffb48a',off:'#6b3266',top:'#1f8f8a',tile:'#17706f',edge:'#7fe0cb',fog:'#ffd9c455'};
const TEX={4:{s:'schnee',w1:'#4b5f86',w2:'#37486b',win:'#ffd98a',off:'#6f86ad',top:'#6f93b8',tile:'#567a9f',edge:'#ffffff',fog:'#ffffff66'},5:{s:'neon',w1:'#141033',w2:'#0c0922',win:'#2ff3ff',off:'#2b2360',top:'#3a1f7a',tile:'#2a155c',edge:'#ff3dc8',fog:'#7b2cff44'},6:{s:'sand',w1:'#b98650',w2:'#99693a',win:'#5a3518',off:'#a37342',top:'#e6bd72',tile:'#c99a50',edge:'#fff0c0',fog:'#ffe0a066'},7:{s:'zucker',w1:'#b8608f',w2:'#964674',win:'#fff6d8',off:'#d98ab5',top:'#7ad9d0',tile:'#58bdb6',edge:'#ffffff',fog:'#ffffff66'},8:{s:'vulkan',w1:'#2b2028',w2:'#1c141b',win:'#ff7a1f',off:'#4a3038',top:'#54464f',tile:'#40343c',edge:'#ffb52e',fog:'#ff5a1f44'},9:{s:'meer',w1:'#1f5468',w2:'#164254',win:'#9ff5e0',off:'#2f7288',top:'#2f9a86',tile:'#237a6c',edge:'#ffd9a0',fog:'#0b3a5a88'},10:{s:'all',w1:'#565a78',w2:'#40435e',win:'#6fe3ff',off:'#70759a',top:'#b9bfd6',tile:'#9299b8',edge:'#ffffff',fog:'#6a4fd844'},11:{s:'bambus',w1:'#5c4a2c',w2:'#46371f',win:'#ffe09a',off:'#7a6540',top:'#5f9a4a',tile:'#4a7f3a',edge:'#c4ea8a',fog:'#d8f0b066'}};
/* Die Galaxie des unbekannten Bosses, nur für seinen Kampf */
const GAL=99;PAL[GAL]=['#04010d','#160633','#3b1163','#b9a2ff','#160633','#1a0b3d','#241052','#321768'];TEX[GAL]={s:'galaxie',w1:'#2a1c55',w2:'#1b1040',win:'#8fe9ff',off:'#4a3590',top:'#5b3fb0',tile:'#3f2a86',edge:'#a8f3ff',fog:'#8a3dff2e'};
/* Das Reich des Schöpfers, Sozorus eigene Welt: HIM = am Morgen, NAC = bei Nacht, ZOR = dieselbe Welt, zerstört in seinem Zorn.
   mar: Marmorinseln [Kante, oben, Mitte, unten, Gold, Umriss, Ranken, Blüten], bk: brüchige Inseln */
const HIM=98,ZOR=97,NAC=96;PAL[HIM]=['#0f4a78','#3aa6b0','#ffe0a0','#ffe3a8','#6fc0c0','#5a2f7a','#46246a','#331a55'];PAL[NAC]=['#070d38','#1c3f9c','#7ab8f0','#ffe3a8','#1c3f9c','#16307a','#122866','#0e2052'];PAL[ZOR]=['#0a0208','#3a0612','#a32014','#ffb52e','#4a0a12','#3f0a12','#2c060e','#1c0408'];
TEX[HIM]={...TEX[GAL],fog:'#fff3d62e',is:1,mar:['#ffffff','#fbf4e4','#d9cdbd','#8d86a0','#e0a432','#4a3a58','#3f9a72','#ff8fb4']};
TEX[NAC]={...TEX[GAL],fog:'#a8c8ff26',is:1,mar:['#ffffff','#dfe6ff','#93a4e0','#3a4796','#ffd15a','#141a4e','#58b8d8','#ffe08a']};
TEX[ZOR]={...TEX[GAL],fog:'#2a060e77',is:1,mar:['#ffc45a','#6a4a4c','#33191f','#12060a','#ff7a2e','#080206','#ff5a1f','#ffb52e',1],bk:['#5a5260','#a89ab0','#fff']};
/* Der Hintergrund wird einmal gezeichnet und dann nur noch verschoben, sonst wäre er fürs Handy zu schwer */
const REICH=(()=>{const FW=1500,FH=470,NW=1300,NH=440,CW=1000,CH=190,B={},
 C={[HIM]:{s:'#f4efe2',d:'#b4d6d4',e:'#74aeb6',go:'#efc05a',gr:['#6cc0a0','#ffb9cc'],wa:'#eafeff',ln:'#fff4c8',pl:'#4fc0d8',la:'#8fe0a8',cl:['#6fc4c4','#a4dcd4','#e6f3e0'],sa:['#fdf6e6','#a9cfd0']},
  [NAC]:{s:'#a9bcff',d:'#5a78d6',e:'#2f4aa6',go:'#ffd76b',gr:['#4a86d8','#c3a8ff'],wa:'#c8f2ff',ln:'#ffe9a8',pl:'#3f7af0',la:'#7fd8e8',cl:['#16307e','#2348a4','#3f6ccc'],sa:['#93a8f4','#27409a'],li:1},
  [ZOR]:{s:'#6a3230',d:'#3f1a1e',e:'#1e0a10',go:'#ff8a2e',gr:['#2a0f12','#5a1812'],wa:'#ff7a1f',ln:'#ff7a3a',pl:'#4a1a1e',la:'#ff5a1f',cl:['#1c0508','#3a0c10','#64180f'],sa:['#5a2a2c','#1c080e'],zo:1}};
 const bild=(w,h,f)=>{const c=document.createElement('canvas'),z=1.3,o=g;c.width=w*z;c.height=h*z;g=c.getContext('2d');g.scale(z,z);g.lineJoin=g.lineCap='round';try{f()}finally{g=o}return c};
 const fall=(c,x,y,w,h)=>{const v=g.createLinearGradient(0,y,0,y+h);v.addColorStop(0,c.wa);v.addColorStop(.5,c.wa+'99');v.addColorStop(1,c.wa+'00');g.fillStyle=v;g.fillRect(x,y,w,h);g.fillStyle=c.s+'88';g.fillRect(x+w*.3,y+4,w*.2,h*.55)};
 const baum=(c,x,y,z,k)=>{g.fillStyle=c.e;g.fillRect(x-z*.1,y-z,z*.2,z);if(c.zo){g.beginPath();g.moveTo(x,y-z);g.lineTo(x-z*.5,y-z*1.7);g.moveTo(x,y-z*.8);g.lineTo(x+z*.5,y-z*1.5);ink(c.e,z*.14);return}for(const[a,b,r]of[[-.45,-1.1,.45],[.45,-1.15,.45],[0,-1.5,.55]])dot(x+a*z,y+b*z,r*z,c.gr[k]);dot(x-.15*z,y-1.65*z,.25*z,c.s+'66')};
 /* Schwebender Tempel, oben in der Mitte verankert */
 const tempel=(c,x,y,z,n,q)=>{g.save();g.translate(x,y);g.scale(z,z);if(c.zo)g.rotate(q);const w=n*20+34;
  fall(c,-w-2,4,13,150);if(n>3)fall(c,w-18,4,9,110);
  g.beginPath();g.moveTo(-w-10,0);for(const[a,b]of[[-.8,26],[-.55,34],[-.42,62],[-.16,74],[0,112],[.14,70],[.4,56],[.58,30],[.86,22]])g.lineTo(w*a,b);g.lineTo(w+10,0);g.closePath();fill(lin(0,0,0,112,[c.d,c.e]));g.beginPath();g.moveTo(-w-10,0);g.lineTo(w+10,0);g.lineTo(w*.86,9);g.lineTo(-w*.9,10);g.closePath();fill(c.gr[0]);
  baum(c,-w+8,0,18,1);baum(c,w-4,0,15,0);for(let i=0;i<3;i++){g.fillStyle=i%2?c.d:c.s;g.fillRect(-n*20+i*4,-5-i*5,n*40-i*8,5)}
  for(let i=0;i<n;i++){const u=-n*20+22+i*(n*40-44)/(n-1),h=c.zo&&(i*7+n)%3===0?22+i*5:62;g.fillStyle=lin(u-6,0,u+6,0,[c.s,c.d]);g.fillRect(u-5.5,-15-h,11,h);g.fillStyle=c.go;g.fillRect(u-8,-17,16,3);if(h>60)g.fillRect(u-8,-79,16,4)}
  if(c.li){glow(0,-44,34,c.go,'aa')}g.save();if(c.zo){g.translate(-8,8);g.rotate(-.13)}g.fillStyle=c.s;g.fillRect(-n*20+4,-89,n*40-8,10);g.fillStyle=c.go;g.fillRect(-n*20+4,-81,n*40-8,2.5);poly(-n*20-2,-89,0,-89-n*8-8,n*20+2,-89);fill(lin(0,-130,0,-89,[c.s,c.d]));ink(c.go,2);dot(0,-95-n*2,5+n*.6,c.go);g.restore();
  if(c.zo)for(let i=0;i<7;i++){g.save();g.translate(-w+i*w*.36,-120-i*37%60);g.rotate(i*1.7);g.fillStyle=i%2?c.s:c.d;g.fillRect(-6,-5,12+i%3*4,9);g.restore()}g.restore()};
 /* Halb gezeichnete Welt: links schon fertig, rechts erst Linien */
 const welt=(c,x,y,r,a)=>{g.save();g.translate(x,y);g.rotate(a);glow(0,0,r*1.7,c.ln,'44');g.save();g.beginPath();g.arc(0,0,r,Math.PI*.5,Math.PI*1.5);g.closePath();g.clip();dot(0,0,r,c.pl);for(const[u,v,q]of[[-.5,-.4,.36],[-.3,.45,.3],[-.8,.2,.2],[-.1,-.1,.2]])dot(u*r,v*r,q*r,c.la);g.restore();
  g.beginPath();g.arc(0,0,r,-Math.PI/2,Math.PI/2);for(const k of[.35,.72]){g.moveTo(0,-r);g.ellipse(0,0,r*k,r,0,-Math.PI/2,Math.PI/2)}for(const k of[-.6,-.2,.2,.6]){g.moveTo(0,k*r);g.lineTo(Math.sqrt(1-k*k)*r,k*r)}g.moveTo(0,-r*1.35);g.lineTo(0,r*1.35);ink(c.ln,1.6);g.setLineDash([3,6]);g.beginPath();g.arc(0,0,r*1.35,0,TAU);g.moveTo(-r*1.6,0);g.lineTo(r*1.6,0);ink(c.ln+'aa',1.3);g.setLineDash([]);
  if(c.zo){g.beginPath();g.moveTo(-r*.9,-r*.3);g.lineTo(-r*.4,0);g.lineTo(-r*.6,r*.3);g.lineTo(-r*.1,r*.8);ink(c.go,2.5)}g.restore()};
 /* Riesige Säule, die aus den Wolken ragt */
 const saeule=(c,x,w,y,q)=>{g.save();g.translate(x,0);if(c.zo)g.rotate(q);g.fillStyle=lin(-w/2,0,w/2,0,[c.sa[0],c.sa[0],c.sa[1]]);if(c.zo){poly(-w/2,y+40,-w*.2,y+8,0,y+34,w*.26,y,w/2,y+52,w/2,NH+40,-w/2,NH+40);g.fill()}else g.fillRect(-w/2,y,w,NH-y);g.fillStyle=c.sa[1]+'77';for(let i=1;i<5;i++)g.fillRect(-w/2+i*w/5-1.5,y+(c.zo?60:14),3,NH);
  for(const v of[y+150,y+290]){g.fillStyle=c.go;g.fillRect(-w/2-4,v,w+8,7);g.fillStyle=c.sa[1];g.fillRect(-w/2-4,v+7,w+8,3)}
  if(!c.zo){g.fillStyle=c.sa[0];g.fillRect(-w/2-12,y-12,w+24,14);g.fillStyle=c.go;g.fillRect(-w/2-8,y+2,w+16,6);for(const d of[-1,1]){g.beginPath();g.arc(d*(w/2+5),y+14,9,0,TAU);ink(c.go,4)}g.beginPath();g.moveTo(-w/2,y+34);for(let i=0;i<12;i++)g.lineTo(-w/2+(i%2?w*.8:w*.1)+Math.sin(i)*5,y+50+i*17);ink(c.gr[0],4);for(let i=0;i<12;i++)dot(-w/2+(i%2?w*.8:w*.1)+Math.sin(i)*5,y+50+i*17,4,c.gr[1])}g.restore()};
 const bogen=(c,x,w)=>{if(c.zo)return;g.beginPath();g.arc(x,98,w/2,Math.PI,TAU);ink(c.sa[1],24);g.beginPath();g.arc(x,98,w/2,Math.PI,TAU);ink(c.sa[0],17);g.beginPath();g.arc(x,98,w/2-13,Math.PI,TAU);ink(c.go,3);star(x,98-w/2,17,8,8);fill(c.go);dot(x,98-w/2,6,c.sa[0])};
 const bau=k=>B[k]||=(c=>({f:bild(FW,FH,()=>{g.lineWidth=1.5;for(const[x,y,r]of[[380,190,170],[1110,150,130]]){g.setLineDash([4,9]);for(const u of[1,.7]){g.beginPath();g.arc(x,y,r*u,0,TAU);ink(c.ln+'55',1.6)}g.setLineDash([])}
    tempel(c,200,250,.8,5,.16);tempel(c,520,140,.42,4,-.3);tempel(c,790,290,.6,4,.22);tempel(c,1010,150,.36,3,.4);tempel(c,1290,235,.85,6,-.14);welt(c,385,90,38,-.4);welt(c,660,90,26,.5);welt(c,1115,75,32,.2);for(let i=0;i<9;i++){const x=60+i*163%1380,y=60+i*97%300;g.beginPath();g.ellipse(x,y+60,46+i%3*26,7+i%2*3,0,0,TAU);fill(c.cl[2]+'66')}}),
   n:bild(NW,NH+60,()=>{g.translate(0,60);g.globalAlpha=1;bogen(c,290,250);saeule(c,165,46,98,.05);saeule(c,415,46,c.zo?230:98,-.12);saeule(c,900,58,c.zo?150:60,.14);saeule(c,1120,34,c.zo?290:190,-.2);if(c.zo)for(let i=0;i<12;i++){g.save();g.translate(200+i*83,120+i*61%180);g.rotate(i*2.1);g.fillStyle=c.sa[i%2];g.fillRect(-14,-9,20+i%3*12,16);g.restore()}}),
   w:[0,1].map(l=>bild(CW,CH,()=>{const y=l?74:52;for(let q=0;q<2;q++)for(let i=0;i<15;i++){const x=i*CW/14,r=(34+seedQ(i%14+1,l?5.3:3.7)*34)*(q?.82:1);for(const u of[0,x<80?CW:x>CW-80?-CW:0])dot(x+u,y+(q?20:0)+r*.3,r,c.cl[q?l?1:0:l?2:1])}g.fillStyle=lin(0,y,0,CH,[c.cl[l?1:0]+'00',c.cl[0]]);g.fillRect(0,y,CW,CH-y);if(c.zo&&l)for(let i=0;i<14;i++)glow(i*77%CW,y+50+i%3*12,46,'#ff5a1f','55')}))}))(C[k]);
 const zieh=(b,w,h,o,y)=>{for(let x=-(((o%w)+w)%w);x<W;x+=w)g.drawImage(b,x,y,w,h)};
 return{bau,fern(){const b=bau(gNow()),t=calm?0:time;zieh(b.f,FW,FH,camX*.035+t*4,Math.sin(t*.5)*5-14);if(cv.height/sc>H+260)zieh(b.f,FW,FH,camX*.02+t*3+640,Math.sin(t*.4)*5-FH);zieh(b.n,NW,NH+60,camX*.09,-80)},wolken(f){const b=bau(gNow()),l=f>.3?1:0;g.globalAlpha=l?.8:.9;zieh(b.w[l],CW,CH,camX*f+(calm?0:time*(l?14:8)),l?H-128:H-196);g.globalAlpha=1}}})();
/* Marmorinsel mit Goldband, Bögen darunter und hängenden Ranken. Im Zorn dunkel und voller glühender Risse */
function marmor(r,m){const x=r.x,y=r.y,w=r.w,n=Math.max(2,Math.round(w/120)),s=w/n,zo=m[8];
 g.beginPath();g.moveTo(x+4,y+34);for(let i=0;i<n;i++){const u=x+i*s,q=36+seedQ(r.n+i*3,2.7)*52*(1-Math.abs((i+.5)/n-.5));if(zo){g.lineTo(u+s*.2,y+40+q*.5);g.lineTo(u+s*.45,y+38+q);g.lineTo(u+s*.7,y+44+q*.3)}else{g.quadraticCurveTo(u+s*.1,y+44+q*.4,u+s*.5,y+40+q);g.quadraticCurveTo(u+s*.9,y+44+q*.4,Math.min(u+s,x+w-4),y+38)}}g.lineTo(x+w-4,y+34);g.closePath();fill(lin(0,y+30,0,y+120,[m[2],m[3]]));ink(m[5],2.5);
 if(!zo)for(let i=0;i<n;i++){const u=x+(i+.5)*s,q=36+seedQ(r.n+i*3,2.7)*52*(1-Math.abs((i+.5)/n-.5));dot(u,y+44+q,5,m[4]);if((i+r.n)%2)continue;const l=46+seedQ(r.n+i,1.9)*40,v=u-s*.36,k=calm?0:Math.sin(time*1.6+i+r.n)*4;g.beginPath();g.moveTo(v,y+36);g.quadraticCurveTo(v+5,y+36+l*.5,v+k,y+36+l);ink(m[6],3);for(let j=1;j<5;j++)dot(v+(j%2?4:-3)+k*j/5,y+36+l*j/4.4,j%2?3.6:2.8,m[j%2?7:6])}
 g.beginPath();g.moveTo(x-7,y+12);g.lineTo(x,y);g.lineTo(x+w,y);g.lineTo(x+w+7,y+12);g.lineTo(x+w,y+38);g.lineTo(x,y+38);g.closePath();fill(lin(0,y,0,y+38,[m[1],m[2]]));ink(m[5],2.5);
 g.fillStyle=m[4];g.fillRect(x-4,y+12,w+8,3.5);if(zo){g.beginPath();for(let u=x+24,k=0;u<x+w-24;u+=52,k++){g.moveTo(u,y+5);g.lineTo(u+9,y+17);g.lineTo(u-2,y+27);g.lineTo(u+8+k%3*5,y+46)}ink('#ff5a1f',3.5);ink('#ffd76b',1.2)}
 else{g.fillRect(x,y+32,w,2.5);g.beginPath();for(let u=x+26;u<x+w-20;u+=44){g.moveTo(u,y+18);g.lineTo(u+6,y+24);g.lineTo(u,y+30);g.lineTo(u-6,y+24);g.closePath()}fill(m[4])}
 g.fillStyle=m[0];g.fillRect(x,y,w,4.5)}
let gPic=null;const gNow=()=>gPic??(mode!=='menu'&&L?.l>2?L.pal||GAL:save.g),tex=()=>TEX[gNow()]||TEX0;
function roofDraw(r,T=tex()){const s=T.s;if(s==='galaxie')return isle(r);g.fillStyle=T.w1;g.fillRect(r.x+14,r.y+20,r.w-28,H);g.fillStyle=T.w2;g.fillRect(r.x+r.w-44,r.y+20,30,H);
 for(let x=r.x+44,k=0;x<r.x+r.w-80;x+=74,k++){const c=(k+r.n)%3?T.win:T.off;if(s==='neon'){rr(x,r.y+50,30,44,3);fill(c+'33');ink(c,3)}else if(s==='meer'||s==='all'){g.beginPath();g.arc(x+15,r.y+72,16,0,TAU);fill(c);ink(T.w2,4)}else{rr(x,r.y+52,30,40,[15,15,3,3]);fill(c)}}
 if(s==='vulkan'){g.beginPath();for(let x=r.x+30;x<r.x+r.w-60;x+=96){g.moveTo(x,r.y+30);g.lineTo(x+9,r.y+110);g.lineTo(x-4,r.y+170);g.lineTo(x+8,r.y+260)}ink('#ff5a1f',4);ink('#ffd23f',1.6)}
 g.beginPath();g.moveTo(r.x-10,r.y+30);g.quadraticCurveTo(r.x+6,r.y+20,r.x,r.y);g.lineTo(r.x+r.w,r.y);g.quadraticCurveTo(r.x+r.w-6,r.y+20,r.x+r.w+10,r.y+30);g.closePath();fill(r.br?'#b5654f':T.top);
 g.fillStyle=r.br?'#8c463d':T.tile;for(let x=r.x+6;x<r.x+r.w-16;x+=22){g.beginPath();if(s==='neon'||s==='all')g.rect(x+1,r.y+12,19,12);else g.arc(x+11,r.y+18,10,0,Math.PI);g.fill()}
 if(r.br){g.fillStyle='#ffc09a';g.fillRect(r.x,r.y,r.w,5);g.strokeStyle='#4a1f2c';g.lineWidth=3;g.beginPath();for(let x=r.x+26;x<r.x+r.w-20;x+=58){g.moveTo(x,r.y);g.lineTo(x+7,r.y+10);g.lineTo(x-2,r.y+17);g.lineTo(x+6,r.y+28)}g.stroke();return}
 /* Verzierung an der Kante, nie über der Lauffläche, damit sie nicht wie ein Hindernis aussieht */
 if(s==='schnee'||s==='zucker'){g.beginPath();g.moveTo(r.x-3,r.y);g.lineTo(r.x+r.w+3,r.y);let x=r.x+r.w+3,k=0;while(x>r.x-3){const w=Math.min(26,x-r.x+3),d=[15,9,20,11,17][k++%5];g.quadraticCurveTo(x,r.y+d,x-w/2,r.y+d);g.quadraticCurveTo(x-w,r.y+d,x-w,r.y+5);x-=w}g.closePath();fill(s==='schnee'?'#fff':'#ffe6f2');if(s==='zucker')for(let u=r.x+14,j=0;u<r.x+r.w-8;u+=23,j++){g.fillStyle=['#ff5d8f','#ffd23f','#6fe3ff','#9b6bff'][j%4];g.fillRect(u,r.y+2,7,3)}}
 else{if(s==='neon'){g.fillStyle='#ff3dc855';g.fillRect(r.x,r.y-3,r.w,12)}g.fillStyle=T.edge;g.fillRect(r.x,r.y,r.w,5)}
 if(s==='vulkan'){g.fillStyle='#ff5a1f';for(let x=r.x+18,k=0;x<r.x+r.w-20;x+=64,k++){rr(x,r.y+3,10,14+k%3*7,5);fill('#ff5a1f')}}
 if(s==='bambus')for(let x=r.x+20,k=0;x<r.x+r.w-20;x+=88,k++){g.beginPath();g.moveTo(x,r.y+5);g.quadraticCurveTo(x-9,r.y+20,x-3,r.y+34);g.quadraticCurveTo(x+7,r.y+20,x,r.y+5);fill('#7fbf5a')}
 if(s==='meer')for(let x=r.x+30,k=0;x<r.x+r.w-30;x+=120,k++){g.beginPath();for(const a of[-9,0,9]){g.moveTo(x,r.y+34);g.quadraticCurveTo(x+a,r.y+44,x+a*1.5+Math.sin(time*2+k+a)*2,r.y+58)}g.lineCap='round';ink(k%2?'#ff7a8a':'#ffb04a',5)}}
/* Skyline der neuen Packs, eine Ebene: f Tempo, o Versatz, b Grundlinie, h Höhe, c Farbe */
const seedQ=(i,s)=>Math.abs(Math.sin(i*s*12.9)*999)%1;
function farSky(s,f,b,h,c,seed,o){if(s==='galaxie')return galFar(f,b,h,c,seed,o);const w=s==='bambus'?74:s==='sand'||s==='vulkan'?230:130;g.fillStyle=c;
 if(s==='sand'||s==='all'){g.beginPath();g.moveTo(0,H);for(let x=0;x<=W+20;x+=20){const u=x+o;g.lineTo(x,b-h*.25-Math.sin(u*.006+seed)*h*.24-Math.sin(u*.013+seed*2)*h*.1)}g.lineTo(W+20,H);g.fill()}
 for(let i=Math.floor(o/w)-1;i<(o+W)/w+1;i++){const q=seedQ(i,seed),x=i*w-o,t=b-h*q;g.fillStyle=c;
  if(s==='schnee'){g.fillRect(x,t,w*.86,H);const top=()=>{g.beginPath();if(i%3)g.ellipse(x+w*.43,t+1,w*.43,34+30*q,0,Math.PI,TAU);else{g.moveTo(x-14,t+2);g.quadraticCurveTo(x+w*.4,t-14,x+w*.43,t-74);g.quadraticCurveTo(x+w*.46,t-14,x+w+2,t+2)}g.fill()};g.fillStyle='#f4faff';top();g.save();g.translate(0,11);g.fillStyle=c;g.beginPath();g.rect(x-20,t-90,w+30,80);g.clip();top();g.restore();g.fillStyle='#f4faff';g.fillRect(x-4,t-1,w*.86+8,6);if(f>.15){g.fillStyle='#ffd98a';for(let k=0;k<3;k++)if((q*97+k*31|0)%3)g.fillRect(x+20+k*28,t+34+(q*50|0),9,14)}}
  if(s==='neon'){const e=t-60*seedQ(i,seed+1);g.fillRect(x,e,w*.8,H);if(i%2===0)g.fillRect(x+w*.38,e-34,4,34);const n=['#2ff3ff','#ff3dc8','#ffe94a','#7dff8a'][((i%4)+4)%4];if(f>.15){g.fillStyle=n;g.fillRect(x,e,w*.8,3);for(let y=e+16;y<e+130;y+=18)for(let k=0;k<5;k++)if((k*7+(y-e|0)*3+i*5)%4)g.fillRect(x+10+k*18,y,9,6)}}
  if(s==='sand'){if(i%2===0){const p=b-h*(.35+q*.6);g.beginPath();g.moveTo(x,b+20);g.lineTo(x+w*.42,p);g.lineTo(x+w*.84,b+20);g.fill();g.fillStyle='#00000022';g.beginPath();g.moveTo(x+w*.42,p);g.lineTo(x+w*.84,b+20);g.lineTo(x+w*.5,b+20);g.fill()}else if(f>.15){const u=x+w*.5,v=b-h*.1;g.lineCap='round';g.beginPath();g.moveTo(u,v+50);g.lineTo(u,v-54);g.moveTo(u,v-10);g.lineTo(u-20,v-10);g.lineTo(u-20,v-34);g.moveTo(u,v+4);g.lineTo(u+20,v+4);g.lineTo(u+20,v-24);ink(c,13)}}
  if(s==='zucker'){g.beginPath();g.ellipse(x+w*.5,b+30,w*.62,h*.5+q*40,0,Math.PI,TAU);g.fill();if(f<.3||i%2){const u=x+w*.5,v=t-46;g.beginPath();g.moveTo(u,b+20);g.lineTo(u,v);ink('#fff6',7);const a=['#ff8ab8','#7ad9d0','#ffd76b'][((i%3)+3)%3];dot(u,v,25+q*8,a);g.beginPath();for(let z=0;z<13;z+=.4)g.lineTo(u+Math.cos(z+i)*z*1.8,v+Math.sin(z+i)*z*1.8);ink('#ffffffcc',4)}}
  if(s==='vulkan'){const p=b-h*(.4+q*.7);g.beginPath();g.moveTo(x-20,H);g.lineTo(x+w*.38,p);g.lineTo(x+w*.54,p);g.lineTo(x+w+10,H);g.fill();if(i%2===0){glow(x+w*.46,p,70,'#ff5a1f','66');g.beginPath();g.moveTo(x+w*.38,p);g.lineTo(x+w*.54,p);g.lineTo(x+w*.52,p+50);g.lineTo(x+w*.48,p+26);g.lineTo(x+w*.44,p+84);g.lineTo(x+w*.41,p+30);g.closePath();fill('#ff6a1f')}}
  if(s==='meer'){g.beginPath();g.ellipse(x+w*.5,b+40,w*.7,h*.45+q*60,0,Math.PI,TAU);g.fill();g.lineCap='round';for(let k=0;k<2;k++){const u=x+20+k*52,n=70+seedQ(i+k*9,seed)*90;g.beginPath();g.moveTo(u,b+30);g.bezierCurveTo(u-18,b-n*.3,u+18+Math.sin(time*1.3+i+k)*10,b-n*.6,u+Math.sin(time*1.3+i+k)*16,b-n);ink(c,f>.3?13:9)}}
  if(s==='all'){if(i%2===0){g.fillStyle='#00000033';g.beginPath();g.ellipse(x+w*.4,b-h*.1+q*22,26+q*14,7+q*3,0,0,TAU);g.fill()}else if(f>.15&&q>.4){const u=x+w*.5,v=b-h*.2;g.fillStyle=c;g.beginPath();g.arc(u,v,38,Math.PI,TAU);g.fill();g.fillStyle='#6fe3ff';for(const k of[-20,-6,8])g.fillRect(u+k,v-15,9,7);g.fillStyle=c;g.fillRect(u-2,v-62,4,26);dot(u,v-64,4,'#ff5d6f')}}
  if(s==='bambus'){const u=x+q*34,z=8+f*18+q*5,e=-20+q*60;g.fillRect(u,e,z,H);g.fillStyle='#00000026';for(let y=e+30+q*30;y<H;y+=62)g.fillRect(u-1,y,z+2,4);g.fillStyle=c;for(let k=0;k<4;k++){const y=70+k*74+q*50,d=(k+i)%2?1:-1;g.beginPath();g.moveTo(u+z/2,y);g.quadraticCurveTo(u+z/2+d*26,y-20,u+z/2+d*50,y+8);g.quadraticCurveTo(u+z/2+d*22,y+6,u+z/2,y);g.fill()}}}}
/* Was hinter der Skyline am Himmel hängt */
function skyDeco(s){if(s==='galaxie')return galSky();
 if(s==='all'){for(let i=0;i<90;i++){g.globalAlpha=.35+.6*Math.abs(Math.sin(time*.8+i*1.7));dot(i*137.5%W,i*61.3%340,i%5?1.2:2.2,'#fff')}g.globalAlpha=1;const x=W*.76,y=130;dot(x,y,66,'#ff9d6b');g.save();g.beginPath();g.arc(x,y,66,0,TAU);g.clip();for(const[a,h,c]of[[-34,14,'#ffc48a'],[-6,20,'#e87a5a'],[28,12,'#ffd9a0']]){g.fillStyle=c;g.fillRect(x-70,y+a,140,h)}g.fillStyle='#2a0f4a55';g.beginPath();g.arc(x+34,y+20,74,0,TAU);g.rect(x+90,y-90,-190,180);g.fill('evenodd');g.restore();g.save();g.translate(x,y);g.rotate(-.3);g.beginPath();g.ellipse(0,0,112,24,0,-.35,Math.PI+.35);ink('#ffe3b0',9);ink('#c98a6a',3);g.restore();dot(W*.2,96,19,'#9fb4ff');dot(W*.2-6,90,5,'#7f94e0');dot(W*.2+6,101,3.4,'#7f94e0');return true}
 if(s==='neon'){const x=W*.72,y=190;g.save();g.beginPath();g.arc(x,y,92,0,TAU);g.clip();g.fillStyle=lin(0,y-92,0,y+92,['#ffe94a','#ff7a5c','#ff3dc8']);g.fillRect(x-92,y-92,184,184);g.globalCompositeOperation='source-atop';g.restore();const pal=PAL[gNow()];for(let j=0;j<6;j++){g.fillStyle=pal[1];g.fillRect(x-94,y+4+j*15,188,3+j*1.6)}return true}
 if(s==='meer'){g.save();for(let i=0;i<6;i++){const x=W*(i/5)+Math.sin(time*.4+i)*24-camX*.03%60;g.beginPath();g.moveTo(x,0);g.lineTo(x+46,0);g.lineTo(x-60,H);g.lineTo(x-190,H);g.closePath();fill('#c8fff014')}g.restore();for(let i=0;i<7;i++){const d=i%2?1:-1,x=((i*211+d*time*(20+i*5)-camX*.12)%(W+120)+W+120)%(W+120)-60,y=80+i*47%250+Math.sin(time+i)*8,c=['#ffb04a','#ff7a8a','#ffe37a'][i%3];g.save();g.translate(x,y);g.scale(d,1);g.beginPath();g.ellipse(0,0,13,7,0,0,TAU);fill(c);poly(-10,0,-20,-7,-20,7);fill(c);dot(6,-2,1.6,INK);g.restore()}return true}
 return false}
/* ---------- Galaxie des unbekannten Bosses ----------
   Die Spirale wird einmal gemalt und dann nur noch gedreht, damit es auch auf dem Handy flüssig bleibt */
let galPic=null;function galMake(){const c=document.createElement('canvas'),n=900,q=c.getContext('2d');c.width=c.height=n;q.translate(n/2,n/2);const R=(x,y,z,a,b)=>{const e=q.createRadialGradient(x,y,0,x,y,z);e.addColorStop(0,a);e.addColorStop(1,b);q.fillStyle=e;q.beginPath();q.arc(x,y,z,0,TAU);q.fill()},r=rng(4711);
 q.globalCompositeOperation='lighter';R(0,0,430,'#5a1fa866','#5a1fa800');for(let i=0;i<150;i++){const k=i/150,a=k*8.2+(i%2)*Math.PI,d=40+k*360;R(Math.cos(a)*d,Math.sin(a)*d,70+r()*50,['#ff4fb62e','#7a3dff33','#2fb8ff2b','#ff8a5a22'][i%4],'#00000000')}
 for(let i=0;i<2600;i++){const k=Math.sqrt(r()),a=k*8.2+(i%2)*Math.PI+(r()-.5)*1.1*(1.2-k*.5),d=24+k*390+(r()-.5)*40;q.globalAlpha=.25+r()*.75;q.fillStyle=['#fff','#ffd6f5','#a8f3ff','#ffe3a8','#c8a2ff'][i%5];q.beginPath();q.arc(Math.cos(a)*d,Math.sin(a)*d,.5+r()*r()*2.4,0,TAU);q.fill()}
 q.globalAlpha=1;R(0,0,150,'#fff3d6cc','#ffb0e000');R(0,0,62,'#ffffff','#ffe3a800');q.globalCompositeOperation='source-over';q.beginPath();q.arc(0,0,25,0,TAU);q.fillStyle='#05010d';q.fill();q.lineWidth=4;q.strokeStyle='#fff6d8';q.stroke();return c}
function galPut(x,y,z,t,k=.5){galPic||=galMake();g.save();g.translate(x,y);g.rotate(-.32);g.scale(z,z*k);g.rotate(t);g.drawImage(galPic,-450,-450);g.restore()}
/* Die Galaxie in 16 Scherben, einmal zugeschnitten */
let galSp=null;function galSplit(){galPic||=galMake();const r=rng(77),pt=[];for(let y=0;y<5;y++)for(let x=0;x<5;x++)pt.push([x*225+(x%4?(r()-.5)*130:0),y*225+(y%4?(r()-.5)*130:0)]);galSp=[];
 for(let i=0;i<16;i++){const x=i%4,y=i>>2,a=[y*5+x,y*5+x+1,y*5+x+6,y*5+x+5].map(j=>pt[j]),c=document.createElement('canvas'),q=c.getContext('2d'),X=x*225-65,Y=y*225-65;c.width=c.height=355;q.beginPath();for(const[u,v]of a)q.lineTo(u-X,v-Y);q.closePath();q.save();q.clip();q.drawImage(galPic,-X,-Y);q.restore();q.lineJoin='round';q.lineWidth=3;q.strokeStyle='#ffffffcc';q.stroke();galSp.push([c,x*225+112-450,y*225+112-450])}}
function galBreak(u){galSp||galSplit();const z=Math.max(.95,W/960)*.8;g.save();g.translate(W*.56,200);g.rotate(-.32);g.scale(z,z*.5);for(const[i,[c,x,y]]of galSp.entries()){const k=1+u*(.55+i%3*.2)+(1-Math.exp(-u*4))*.35,a=Math.max(0,1-u/(3.2+i%4*.5));if(!a)continue;g.globalAlpha=a;g.save();g.translate(x*k,y*k+u*u*18);g.rotate(u*(i%2?.5:-.4));g.drawImage(c,-177,-177);g.restore()}g.restore();g.globalAlpha=1}
function galSky(){if(EK?.dr&&gPic==null&&mode!=='menu')return drSky();if(gNow()!==GAL&&gPic==null)return godSky();const st=BOSS?.st||1,wt=ekT(),br=Math.max(0,wt-WEX),im=wt>WIM&&!br?((wt-WIM)/(WEX-WIM))**2:0;for(let i=0;i<110;i++){const x=((i*137.5-camX*.012*(1+i%3))%W+W)%W;g.globalAlpha=.3+.65*Math.abs(Math.sin(time*(.6+i%4*.2)+i*1.7));dot(x,i*61.3%470,i%7?1.1:2.1,['#fff','#c8f3ff','#ffd6f5'][i%3])}g.globalAlpha=1;
 if(!wt)galPut(W*.56,200,Math.max(.95,W/960),calm?.4:time*.05);else if(br)galBreak(br);else galPut(W*.56,200,Math.max(.95,W/960)*(1-im*.3),(calm?.4:time*.05)+im*2.5);
 if(br){const k=Math.min(1,br/3.5);g.globalAlpha=k*.85;g.fillStyle='#05020a';g.fillRect(0,-cv.height/sc,W,cv.height/sc+H);g.globalAlpha=k;for(let i=0;i<46;i++){const u=br*(6+i%5*5);dot((i*137.5+u*(i%2?1:-1)%W+W)%W,i*61.3%400+u*.3,i%7?1.2:2.4,['#fff','#ffd6f5','#ffe3a8'][i%3])}g.globalAlpha=1;return true}
 const x=W*.13,y=96;g.save();g.translate(x,y);dot(0,0,46,'#3fb8c9');g.beginPath();g.arc(0,0,46,0,TAU);g.clip();for(const[a,h,c]of[[-30,10,'#8ff0e0'],[-6,16,'#2a8fae'],[22,9,'#7fe3ea']]){g.fillStyle=c;g.fillRect(-50,a,100,h)}g.fillStyle='#05010d99';g.beginPath();g.arc(-20,14,52,0,TAU);g.rect(80,-80,-160,160);g.fill('evenodd');g.restore();g.save();g.translate(x,y);g.rotate(.35);g.beginPath();g.ellipse(0,0,80,16,0,-.3,Math.PI+.3);ink('#ffc9f0cc',6);g.beginPath();g.ellipse(0,0,95,20,0,-.3,Math.PI+.3);ink('#b58cff88',3);g.restore();
 dot(W*.36,58,13,'#ff8a6b');dot(W*.36-4,54,3.6,'#c9573f');
 if(st>2){g.fillStyle='rgba(255,40,120,'+(.1+.06*Math.sin(time*5))+')';g.fillRect(0,0,W,H)}return true}
/* Trümmerfelder in der Ferne: runde, blasse Brocken, damit sie niemand für eine Insel hält, auf der man landen kann */
function galFar(f,b,h,c,seed,o){if(tex().is&&!tex().dr){if(f>.15)REICH.wolken(f);return}const w=150;for(let i=Math.floor(o/w)-1;i<(o+W)/w+1;i++){const q=seedQ(i,seed),z=7+f*26+q*16,x=i*w-o+q*70,y=b-h*q*1.9+20+Math.sin((calm?0:time)*.6+i*2)*5;g.save();g.translate(x,y);g.rotate(i+(calm?0:time)*(.1+q*.15));g.globalAlpha=.42;g.beginPath();for(let k=0;k<9;k++){const u=z*(.78+.3*seedQ(i*9+k,2.1));g.lineTo(Math.cos(k*TAU/9)*u,Math.sin(k*TAU/9)*u)}g.closePath();fill(c);dot(-z*.25,-z*.2,z*.2,'#0a042066');dot(z*.3,z*.25,z*.13,'#0a042066');g.restore()}}
/* Dächer sind hier schwebende Inseln aus Sternengestein. Brüchige bleiben rostrot mit Rissen */
function isle(r){const T=tex();if(T.mar&&!r.br)return marmor(r,T.mar);const I=T.is||['#4a3496','#241552','#0d0628','#7a5fd8','#6a4bc8','#c8f8ff'],B=T.bk||['#5c2a35','#b5654f','#ffc09a'];const n=Math.max(3,Math.round(r.w/90)),br=r.br,bob=0;g.beginPath();g.moveTo(r.x-6,r.y+10);for(let i=0;i<=n;i++){const q=seedQ(r.n+i*3,2.7),k=1-Math.abs(i/n-.5)*1.5;g.lineTo(r.x+r.w*i/n,r.y+(br?26:46)+k*(br?26:92)*(.45+q*.75));if(i<n)g.lineTo(r.x+r.w*(i+.5)/n,r.y+(br?20:36)+k*(br?14:52)*q)}g.lineTo(r.x+r.w+6,r.y+10);g.closePath();fill(br?B[0]:lin(0,r.y,0,r.y+150,I.slice(0,3)));ink(br?'#2c0d1a':I[3],2);
 if(!br)for(let x=r.x+40,k=0;x<r.x+r.w-40;x+=86,k++){const c=['#8fe9ff','#e09bff','#ffd76b'][(k+r.n)%3],q=seedQ(r.n+k,1.9);poly(x-6,r.y+30,x,r.y+22,x+6,r.y+30,x,r.y+48+q*16);fill(c);g.globalAlpha=.22;dot(x,r.y+36,17,c);g.globalAlpha=1}
 g.beginPath();g.moveTo(r.x-8,r.y+16);g.lineTo(r.x,r.y);g.lineTo(r.x+r.w,r.y);g.lineTo(r.x+r.w+8,r.y+16);g.closePath();fill(br?B[1]:I[4]);
 if(br){g.fillStyle=B[2];g.fillRect(r.x,r.y,r.w,5);g.beginPath();for(let x=r.x+26;x<r.x+r.w-20;x+=58){g.moveTo(x,r.y);g.lineTo(x+7,r.y+10);g.lineTo(x-2,r.y+17);g.lineTo(x+6,r.y+28)}ink('#4a1f2c',3);return}
 g.fillStyle=T.is?I[5]+'44':'#a8f3ff44';g.fillRect(r.x,r.y-3,r.w,11);g.fillStyle=I[5];g.fillRect(r.x,r.y,r.w,4)}
/* Spitzer Kristall: Mitte x, Boden y, Breite w, Höhe h */
function kris(x,y,w,h,a,b,c){poly(x-w/2,y,x-w/2,y-h*.68,x,y-h,x+w/2,y-h*.6,x+w/2,y);fill(lin(x-w/2,y-h,x+w/2,y,[a,b]));poly(x-w/2,y-h*.68,x,y-h,x-w*.08,y-h*.55,x-w*.12,y,x-w/2,y);fill('#ffffff3d');poly(x-w/2,y,x-w/2,y-h*.68,x,y-h,x+w/2,y-h*.6,x+w/2,y);ink(c,2.2)}
/* Hindernisse in der Galaxie, gleiche Trefferflächen wie sonst */
function galObs(o){const t=o.t,x=o.x,y=o.y;if(t==='hand'||t==='kugel'){godObs(o);return true}if(L.l>8&&['leib','jagd','echo','stein'].includes(t)){drObs(o);return true}g.lineJoin=g.lineCap='round';
 if(t==='fass'){kris(x+o.w/2,y+o.h,o.w,o.h,'#ffe0fb','#d23fb8','#ffd6f5')}
 else if(t==='spitz'){for(let u=x,k=0;u<x+o.w-6;u+=13,k++){poly(u,y+24,u+(k%2?4:9),y-2,u+13,y+24);fill(k%2?'#ff7ac8':'#ffc9ee');ink('#5a1050',1.2)}}
 else if(t==='tuch'){const u=Math.sin(time*3+x)*4;g.fillStyle='#a8f3ff';g.fillRect(x-30,y,o.w+60,4);g.beginPath();g.moveTo(x,y);g.lineTo(x+o.w,y);g.quadraticCurveTo(x+o.w+u,y+70,x+o.w,y+o.h-6);g.quadraticCurveTo(x+o.w/2,y+o.h+6,x,y+o.h-6);g.quadraticCurveTo(x+u,y+70,x,y);g.closePath();fill(lin(0,y,0,y+o.h,['#2a6fd8','#7a4fe0','#ff7ac8']));ink('#dff8ff',2);for(let i=0;i<7;i++)dot(x+7+i*17%34,y+16+i*37%(o.h-30),i%2?1.4:2.2,'#fff')}
 else if(t==='rabe'){const q=box(o),c=x+21,v=q.y+15;g.globalAlpha=.35;dot(c,v,27,'#ff4f8a');g.globalAlpha=1;g.beginPath();g.moveTo(c-24,v);g.quadraticCurveTo(c,v-25,c+24,v);g.quadraticCurveTo(c,v+25,c-24,v);fill('#14041f');ink('#ff9fc6',2.5);dot(c-3,v,9,'#ff4f8a');g.beginPath();g.ellipse(c-3,v,2.4,8,0,0,TAU);fill('#fff3b0')}
 else if(t==='feuer'){const q=box(o),c=x+17,b=y-6,u0=q.y-4,w=Math.sin(time*16+o.ph)*3;for(const[m,h,k]of[[17,1,'#4a6bff'],[11,.7,'#5fd8ff'],[6,.42,'#fff']]){const u=b-(b-u0)*h;g.beginPath();g.moveTo(c+w,u);g.quadraticCurveTo(c+m*1.5,b-8,c+m*.6,b+4);g.lineTo(c-m*.6,b+4);g.quadraticCurveTo(c-m*1.5,b-8,c+w,u);fill(k)}poly(x-4,y,x+4,y-13,x+30,y-13,x+38,y);fill('#1b1040');ink('#8fe9ff',2)}
 else if(t==='drachen'){const q=box(o),c=q.x+22,v=q.y+21;g.globalAlpha=.5;g.beginPath();g.ellipse(o.x,o.y-87,34,56,0,0,TAU);ink('#a8f3ff66',1.6);g.globalAlpha=1;dot(c,v,22,'#ffe3a8');for(const[a,b,z]of[[-8,-6,5],[7,3,6],[-4,10,3.5]])dot(c+a,v+b,z,'#d8a860');g.beginPath();g.arc(c,v,22,0,TAU);ink('#5a3a10',2.2)}
 else if(t==='pendel'){const q=box(o),c=q.x+19,v=q.y+19;for(const d of[-1,1])kris(x+d*49,y,13,212,'#8f6be8','#3a1a8a','#c8a2ff');poly(x-58,y-206,x+58,y-206,x+46,y-218,x-46,y-218);fill('#5b3fb0');ink('#c8a2ff',2);g.setLineDash([7,6]);g.beginPath();g.moveTo(x,y-205);g.lineTo(c,v);ink('#ffe3a8',3.5);g.setLineDash([]);g.globalAlpha=.35;dot(c,v,29,'#ffd76b');g.globalAlpha=1;g.save();g.translate(c,v);g.rotate(time*3);star(0,0,23,14,8);fill('#ffd76b');ink('#7a3a10',2.4);g.restore();dot(c,v,8,'#fff6d8')}
 else if(t==='dampf'){const u=steam(o),w=zisch(o);if(u*104>=12){const h=u*104;g.globalAlpha=.35;rr(x-24,y-h-6,48,h,20);fill('#5fd8ff');g.globalAlpha=1;rr(x-16,y-h,32,h,[16,16,4,4]);fill(lin(0,y-h,0,y,['#fff','#8fe9ff','#4a6bff']));for(let j=0;j<5;j++){const k=(time*2.4+j/5)%1;dot(x+Math.sin(j*2.4+time*6)*9,y-6-k*(h-10),2.4,'#fff')}}
   else if(w>-.55&&Math.cos(time*by([1.8,2.1,2.5])*(o.q||1)+o.ph)>0){for(let j=0;j<3;j++){const k=(time*2.2+j/3)%1;g.globalAlpha=1-k*.6;dot(x+(j-1)*7,y-8-k*24,2.6,'#8fe9ff')}g.globalAlpha=1}
   poly(x-20,y,x-13,y-9,x+13,y-9,x+20,y);fill('#1b1040');ink('#8fe9ff',2)}
 else if(t==='komet'){const u=eta(o),k=komF(o),q=box(o),c=q.x+o.w/2,v=q.y+23;if(u<2&&k<1){g.globalAlpha=.5+.4*Math.sin(time*18);for(const z of[1,.55]){g.beginPath();g.ellipse(x+o.w/2,y,(o.w*.5+26*(1-k)+8)*z,7*z,0,0,TAU);ink('#ffb52e',3)}g.globalAlpha=1}
  if(k<=0)return true;if(k<1)for(let i=0;i<4;i++){const e=1-i*.2;g.beginPath();g.moveTo(c-12*e,v-14*e);g.lineTo(c+150*(.6+e*.6)*.55,v-280*(.6+e*.6)*.55);g.lineTo(c+18*e,v+8*e);g.closePath();fill(['#ff4f8a33','#ff8a3d55','#ffd76b77','#ffffffaa'][i])}
  else if(!o.hit){o.hit=1;puff(c,y-6,'#ffb52e',22);if(u>.2)sfx('crack')}
  g.globalAlpha=.35;dot(c,v,o.w*.5+15,'#ff7a2d');g.globalAlpha=1;poly(q.x,v+22,q.x-2,v+2,q.x+o.w*.2,v-19,q.x+o.w*.62,v-24,q.x+o.w,v-8,q.x+o.w+2,v+14,q.x+o.w*.8,v+23);fill(lin(q.x,v-24,q.x+o.w,v+22,['#ffd76b','#c1441f','#4a1020']));ink('#fff0b8',2.4);g.beginPath();g.moveTo(q.x+8,v+10);g.lineTo(q.x+o.w*.4,v-4);g.lineTo(q.x+o.w*.55,v+10);g.lineTo(q.x+o.w*.85,v-6);ink('#fff3b0',2)}
 else if(t==='welle'){const u=eta(o),wx=welX(o),c=L.l<3?o.hi?'#ff5a2f':'#ffb52e':o.hi?'#e09bff':'#7ff0d2';if(u>-.15&&u<2){const v=o.hi?y-14:y-70+Math.sin(time*9)*4;g.globalAlpha=.95;for(const d of[0,13]){const e=o.hi?y-34+d:y-60-d;g.beginPath();if(o.hi){g.moveTo(x-13,e);g.lineTo(x,e+10);g.lineTo(x+13,e)}else{g.moveTo(x-13,e);g.lineTo(x,e-10);g.lineTo(x+13,e)}ink('#0a0420',8);ink(c,4.5)}g.globalAlpha=1}
  const b=BOSS;if(b&&!b.out&&wx>b.x-20)return true;const h=o.hi?62:30,m=o.hi?y-96:y-18;g.save();g.translate(wx,m);g.globalAlpha=.4;g.beginPath();g.ellipse(18,0,46,h,0,0,TAU);fill(c+'66');g.globalAlpha=1;g.beginPath();g.moveTo(30,-h);g.quadraticCurveTo(-52,0,30,h);g.quadraticCurveTo(-14,0,30,-h);g.closePath();fill(lin(-30,0,30,0,['#fff',c,L.l<3?'#a3101f':o.hi?'#7a2fd8':'#1f8f8a']));ink('#0a0420',2);g.restore()}
 else return false;return true}
/* Finsternis: Nur um den Läufer herum bleibt es hell */
const nacht=(k,r0,r1,mid,end)=>{const p=P[0],x=p.x-camX+60,y=300+(p.y-340)*spY(),e=g.createRadialGradient(x,y,r0,x,y,r1);e.addColorStop(0,'#03000a00');e.addColorStop(.45,'rgba(3,0,10,'+mid*k+')');e.addColorStop(1,'rgba(3,0,10,'+end*k+')');g.fillStyle=e;g.fillRect(0,-cv.height/sc,W,cv.height/sc+H)};
/* ---------- Sozoru ----------
   Der Schöpfer aller Welten, der letzte Gegner im Boss Rush. Zwei Gestalten: ruhig mit Porzellanmaske und Weltenring, danach voller Zorn */
const GOD=(()=>{
const at=(x,y,z,r,fn)=>{g.save();g.translate(x,y);g.rotate(r);g.scale(z,Math.abs(z));fn();g.restore()};
const al=(a,fn)=>{const o=g.globalAlpha;g.globalAlpha=o*a;fn();g.globalAlpha=o};
const add=fn=>{const o=g.globalCompositeOperation;g.globalCompositeOperation='lighter';fn();g.globalCompositeOperation=o};
const path=(...p)=>{g.beginPath();for(const s of p){if(s.length===2&&s===p[0])g.moveTo(...s);else if(s.length===2)g.lineTo(...s);else if(s.length===4)g.quadraticCurveTo(...s);else g.bezierCurveTo(...s)}};
const mir=(cx,pts)=>{const f=s=>s.map((v,i)=>i%2?v:2*cx-v),rev=[];for(let i=pts.length-1;i>0;i--){const s=pts[i],e=pts[i-1].slice(-2);rev.push(s.length===2?e:s.length===4?[s[0],s[1],...e]:[s[2],s[3],s[0],s[1],...e])}path(...pts,...rev.map(f).map((s)=>s));g.closePath()};
const stars=(n,sd,x0,y0,w,h,m=1)=>{const r=rng(sd);for(let i=0;i<n;i++)al(.25+r()*.75,()=>dot(x0+r()*w,y0+r()*h,(.6+r()*r()*2.4)*m,['#fff','#ffe9b8','#d8e8ff','#ffd6f5'][i%4]))};
function welt(x,y,r,k,a=-.7){const C=[['#2fb8d8','#0d4f8f'],['#ff7a2e','#5a120a'],['#eaf6ff','#7fb0dd'],['#ff8ac0','#a63d8f'],['#2b1c66','#0a0528'],['#ffd27a','#b5662e'],['#a8d86a','#2f7a45'],['#c8a2ff','#4b2a9a']][k%8],rn=rng(k*97+5);g.save();g.translate(x,y);glow(0,0,r*2.1,C[0],'55');g.beginPath();g.arc(0,0,r,0,TAU);const e=g.createRadialGradient(Math.cos(a)*r*.5,Math.sin(a)*r*.5,r*.1,0,0,r*1.15);e.addColorStop(0,C[0]);e.addColorStop(1,C[1]);g.fillStyle=e;g.fill();g.save();g.clip();
 if(k%8===0||k%8===6)for(let i=0;i<7;i++){g.beginPath();const X=(rn()-.5)*r*2,Y=(rn()-.5)*r*2;for(let j=0;j<9;j++){const q=r*(.2+rn()*.22);g.lineTo(X+Math.cos(j*TAU/9)*q*1.5,Y+Math.sin(j*TAU/9)*q)}g.closePath();fill(k%8?'#5fae4f':'#7fd07a')}
 if(k%8===1)for(let i=0;i<7;i++){g.beginPath();let X=(rn()-.5)*r*2,Y=-r;g.moveTo(X,Y);for(let j=0;j<6;j++)g.lineTo(X+=(rn()-.5)*r*.6,Y+=r*.4);ink('#ffe37a',r*.05)}
 if(k%8===2){for(let i=0;i<9;i++)al(.6,()=>dot((rn()-.5)*r*2,(rn()-.5)*r*2,r*(.08+rn()*.2),'#fff'))}
 if(k%8===3||k%8===7||k%8===5)for(let i=-4;i<5;i++){g.beginPath();g.ellipse(0,i*r*.27,r*1.1,r*.1,0,0,TAU);al(.4,()=>fill(i%2?'#fff':C[1]))}
 if(k%8===4){for(let i=-5;i<6;i++){g.beginPath();g.ellipse(0,0,Math.abs(i)*r*.2+.01,r,0,0,TAU);ink('#ff4fd8aa',r*.03);g.beginPath();g.moveTo(-r,i*r*.2);g.lineTo(r,i*r*.2);ink('#4fe8ffaa',r*.03)}}
 g.beginPath();g.arc(Math.cos(a)*r*.55,Math.sin(a)*r*.55,r*1.25,0,TAU);g.rect(r*2,-r*2,-r*4,r*4);g.fill('evenodd');g.fillStyle='#07021a88';g.fill('evenodd');g.restore();g.beginPath();g.arc(0,0,r,0,TAU);ink('#14041f',Math.max(1.5,r*.06));g.beginPath();g.arc(0,0,r*.93,a-1,a+1);ink('#ffffffbb',Math.max(1,r*.05));
 if(k%8===7){g.rotate(-.35);g.beginPath();g.ellipse(0,0,r*1.75,r*.4,0,-.25,Math.PI+.25);ink('#14041f',r*.24);ink('#ffe3a8',r*.15)}g.restore()}
const HC={gold:['#fff4dc','#e9b95a','#3a1a30']};
function seg(pts,w,c){const q=()=>{g.beginPath();g.moveTo(pts[0],pts[1]);g.quadraticCurveTo(pts[2],pts[3],pts[4],pts[5])};q();ink(c[2],w+(c[3]||5));q();ink(c[0],w);g.save();g.translate(-w*.16,-w*.16);q();al(.5,()=>ink('#fff',w*.22));g.restore()}
function schale(x,y,z,r,c=HC.gold){at(x,y,z,r,()=>{for(let i=3;i>=0;i--)seg([8,2+i*5,48-i*3,20+i*4-i*i,74-i*9,-16+i*3],13,c);g.beginPath();g.moveTo(-52,2);g.quadraticCurveTo(-20,-8,16,0);g.quadraticCurveTo(34,10,18,26);g.quadraticCurveTo(-10,40,-52,26);g.closePath();ink(c[2],c[3]||5);fill(lin(0,-8,0,36,[c[0],c[0],c[1]]));if(!c[4])seg([-28,6,-24,-9,-7,-15],13,c);
 path([-60,-5],[-44,-1],[-44,30],[-60,34]);g.closePath();ink(c[2],c[3]||5);fill(c[1]);for(let i=0;i<9;i++)al(1-i/9,()=>dot(-68-i*13,14+Math.sin(i*1.7)*7,6-i*.55,i%2?'#fff':'#ffe08a'))})}
function greif(x,y,z,r,d,c=HC.gold){const tip=[];at(x,y,z*d,r*d,()=>{const F=[[-20,14,-34,46,-30,84],[-7,20,-11,58,-7,98],[7,20,12,58,16,95],[20,14,34,44,40,78]];seg([26,-8,54,2,62,34],14,c);tip.push([62,34]);g.beginPath();g.moveTo(-24,-34);g.quadraticCurveTo(0,-42,24,-34);g.quadraticCurveTo(36,-6,26,20);g.quadraticCurveTo(0,32,-26,20);g.quadraticCurveTo(-34,-6,-24,-34);ink(c[2],c[3]||5);fill(lin(0,-36,0,28,[c[1],c[0]]));for(const f of F){seg(f,13,c);tip.push([f[4],f[5]])}
 for(const f of F)dot(f[2]*.6+f[0]*.4,f[3]*.6+f[1]*.4,3,c[1]);path([-28,-50],[0,-58,28,-50],[26,-32],[0,-40,-26,-32]);g.closePath();ink(c[2],c[3]||5);fill(c[1])});return tip.map(([u,v])=>{const X=u*z*d,Y=v*z,q=r*d;return[x+X*Math.cos(q)-Y*Math.sin(q),y+X*Math.sin(q)+Y*Math.cos(q)]})}
const insel=(x,y,z)=>at(x,y,z,0,()=>{glow(0,-20,110,'#b8ff9a','55');path([-62,0],[-40,40,-12,58],[0,84,14,56],[46,40,62,0]);g.closePath();ink('#2c1a2a',6);fill(lin(0,0,0,80,['#a5744f','#4a2a3a']));path([-68,0],[-60,-16,-30,-14],[0,-24,32,-14],[62,-14,68,0],[30,14,0,8],[-36,14,-68,0]);ink('#2c1a2a',6);fill('#8fd06a');path([-6,-12],[-4,-40,-14,-58],[2,-46,4,-62],[8,-44,22,-54],[8,-36,10,-12]);ink('#2c1a2a',5);fill('#8f5a42');for(const[a,b,r,c]of[[-24,-74,24,'#ff9fc6'],[24,-72,22,'#ff9fc6'],[0,-92,28,'#ffc9dd'],[-4,-70,16,'#ffd9e8']]){dot(a,b,r+3,'#2c1a2a')}for(const[a,b,r,c]of[[-24,-74,24,'#ff8ab8'],[24,-72,22,'#ff9fc6'],[0,-92,28,'#ffc0d8'],[-4,-70,16,'#ffd9e8']])dot(a,b,r,c)});
const welle=(x,y,z)=>at(x,y,z,0,()=>{glow(0,-30,110,'#5fd8ff','77');path([-58,16],[-60,-60,8,-84],[60,-80,54,-34],[44,-58,18,-52],[-8,-42,2,-18],[14,6,56,16],[0,36,-58,16]);ink('#0d2450',6);fill(lin(-40,-80,20,20,['#c8f8ff','#3fb8e8','#1a5fb0']));path([-40,8],[-36,-46,10,-66]);ink('#ffffffcc',4);path([-22,10],[-20,-26,2,-40]);ink('#ffffff88',3);for(const[a,b,r]of[[62,-52,5],[46,-90,4],[72,-24,3.4],[-10,-100,4]])dot(a,b,r,'#d8f6ff')});
const kristall=(x,y,z)=>at(x,y,z,0,()=>{glow(0,-30,110,'#e09bff','88');for(const[a,w,h,r,c]of[[-26,15,62,-.35,'#b57aff'],[28,14,56,.38,'#8f6bff'],[0,20,100,0,'#d8a8ff']])at(a,14,1,r,()=>{poly(-w,0,-w,-h*.7,0,-h,w,-h*.7,w,0,0,10);ink('#2a0f4a',6);fill(c);poly(0,-h,w,-h*.7,w,0,0,10);fill('#5a2fb0aa');poly(-w*.5,-h*.7,-w*.15,-h*.8,-w*.15,-8,-w*.5,-8);fill('#ffffff99')})});
const planet=(x,y,z)=>{welt(x,y,56*z,0);const r=rng(8);g.save();g.beginPath();g.rect(x+4*z,y-90*z,120*z,190*z);g.clip();dot(x,y,59*z,'#1a0b3d');for(let i=0;i<7;i++){g.beginPath();g.ellipse(x,y,Math.max(.1,i*9.4*z),57*z,0,0,TAU);ink('#ffe08a',1.7*z);const k=Math.sqrt(1-((i-3)/3.6)**2);g.beginPath();g.moveTo(x-57*z*k,y+(i-3)*16*z);g.lineTo(x+57*z*k,y+(i-3)*16*z);ink('#ffe08a',1.7*z)}g.restore();for(let i=0;i<11;i++){const u=x+(22+r()*78)*z,v=y+(r()-.5)*150*z;at(u,v,z,r()*6,()=>{poly(-9,6,1,-10,9,5);fill(i%2?'#7fd07a':'#2fb8d8');ink('#14041f',2)})}};
const reif=(x,y,R,w,c,o='#5a2a12',a=0,b=TAU)=>{g.beginPath();g.arc(x,y,R,a,b);ink(o,w+5);ink(c,w);g.beginPath();g.arc(x,y,R-w*.2,a,b);ink('#ffffffaa',w*.22)};
const auge=(x,y,z,ir,o,hell='#fff')=>at(x,y,z,0,()=>{glow(0,0,70,ir,'cc');path([0,-50],[-34,-8,0,42],[34,-8,0,-50]);ink(o,7);fill(lin(0,-50,0,42,['#fff6d8',ir,'#ff5a2e']));dot(0,-4,15,o);dot(0,-4,10,hell);dot(0,-4,5,o)});
const blitz=(x0,y0,x1,y1,sd,c='#ffe08a',w=5)=>{const r=rng(sd),q=[];for(let i=0;i<=9;i++){const t=i/9,k=i&&i<9?46:0;q.push([x0+(x1-x0)*t+(r()-.5)*k,y0+(y1-y0)*t+(r()-.5)*k])}add(()=>{for(const[l,a]of[[w*5,'33'],[w*2.2,'88']]){g.beginPath();q.forEach(p=>g.lineTo(...p));ink(c+a,l)}});g.beginPath();q.forEach(p=>g.lineTo(...p));ink('#fffdf0',w)};
/* Der Weltenring, um (0,0) */
function kranz(){const ring=(R,w,a)=>{g.beginPath();g.arc(0,0,R,0,TAU);ink('#5a2a12'+a,w+5);ink('#ffd76b'+a,w);g.beginPath();g.arc(0,0,R-w*.2,0,TAU);ink('#fff6d8'+a,w*.25)};ring(178,9,'ff');ring(292,5,'ff');ring(268,2,'aa');
 for(let i=0;i<48;i++){const a=i*TAU/48;g.beginPath();g.moveTo(Math.cos(a)*(i%4?272:262),Math.sin(a)*(i%4?272:262));g.lineTo(Math.cos(a)*288,Math.sin(a)*288);ink('#ffe9a8',i%4?2:4)}
 for(let i=0;i<24;i++){const a=i*TAU/24+.13;at(Math.cos(a)*204,Math.sin(a)*204,1,a+Math.PI/2,()=>{poly(-7,9,0,-17,7,9,0,4);ink('#5a2a12',4);fill(i%2?'#fff3c8':'#ffc94a')})}
 for(let i=0;i<8;i++){const a=i*TAU/8;welt(Math.cos(a)*292,Math.sin(a)*292,i%2?29:36,[2,3,4,5,0,1,6,7][i])}}
function koerper(cx){const c=HC.gold,r=rng(3);
 /* Gewand: außen Elfenbein, darunter Nacht mit seiner Galaxie als Herz */
 const L=[[cx,470],[cx-90,452,cx-150,486],[cx-262,520,cx-300,640],[cx-326,760,cx-420,880],[cx-500,980,cx-640,1080],[cx-640,1140],[cx,1140]];
 glow(cx,760,560,'#ffb84a','66');mir(cx,L);ink('#3a1a30',10);fill(lin(cx-400,480,cx+400,1080,['#fff8e8','#ffe9bd','#fff3da','#f0c070','#c98a4a']));g.save();mir(cx,L);g.clip();
 for(const d of[-1,1]){for(let i=0;i<9;i++){path([cx+d*(120+i*18),490+i*8],[cx+d*(170+i*30),720,cx+d*(190+i*62),1100]);ink(i%3?'#d9a05a77':'#b06a3a99',i%3?3:5)}
  /* Sternbilder als Stickerei */
  const p=[[210,640],[262,700],[236,772],[312,820],[290,900],[384,948],[350,1030],[470,1040]];g.beginPath();p.forEach(([x,y])=>g.lineTo(cx+d*x,y));ink('#c9801a',2.5);p.forEach(([x,y],i)=>{g.save();g.translate(cx+d*x,y);star(0,0,i%2?9:14,i%2?3.5:5,4);fill('#fffdf0');ink('#b5661a',2);g.restore()})}g.restore();
 const K=[[cx,478],[cx-52,520],[cx-120,700,cx-84,860],[cx-90,980,cx-190,1100],[cx,1120]];mir(cx,K);ink('#3a1a30',13);ink('#ffcf3f',8);fill(lin(cx,480,cx,1080,['#1a0b3d','#2a1370','#120632','#05020f']));g.save();mir(cx,K);g.clip();stars(170,9,cx-190,470,380,640,1.1);galPic||=galMake();g.save();g.translate(cx,745);g.rotate(-.35);g.scale(.42,.3);g.rotate(1);g.drawImage(galPic,-450,-450);g.restore();glow(cx,745,130,'#ffe3a8','88');g.restore();
 /* Schulterplatten und Kragen */
 for(const d of[-1,1]){for(let i=3;i>=0;i--)at(cx+d*(150+i*40),506+i*30,1,d*(.35+i*.17),()=>{path([-44,34],[-54,-20,0,-64-i*4],[54,-20,44,34],[0,52,-44,34]);ink('#3a1a30',7);fill(lin(-40,-60,40,40,['#fff9e8','#ffd77a','#d98f2e']));path([-24,24],[-28,-10,0,-38],[28,-10,24,24]);ink('#b5661a',3);dot(0,2,7,'#ff5a4a');ink('#3a1a30',2.5)});
  for(const[a,h,w,t]of[[104,190,30,.42],[72,168,26,.24],[44,120,20,.1]])at(cx+d*a*.82,520,1,d*t,()=>{path([-w,0],[-w*.8,-h*.6,d*w*.4,-h],[w*.9,-h*.5,w,0]);g.closePath();ink('#3a1a30',7);fill(lin(0,-h,0,0,['#fffdf0','#ffcf5a','#c9701f']));path([0,-6],[-2,-h*.5,d*w*.3,-h+18]);ink('#fff6d8',3)})}
 path([cx-66,498],[cx,560,cx+66,498]);ink('#3a1a30',13);ink('#ffcf3f',7);at(cx,536,1,0,()=>{poly(-17,0,0,-23,17,0,0,27);ink('#3a1a30',6);fill('#ff5a4a');poly(-17,0,0,-23,0,27);fill('#ff9a7a')});
 /* Kopf: Porzellanmaske mit goldenen Fugen. Kein Gesicht, nur das Auge der Schöpfung */
 const M=()=>path([cx,212],[cx-86,212,cx-88,318],[cx-86,412,cx,470],[cx+86,412,cx+88,318],[cx+86,212,cx,212]);glow(cx,330,190,'#ffffff','cc');M();ink('#3a1a30',11);const e=g.createRadialGradient(cx-26,290,10,cx,340,150);e.addColorStop(0,'#ffffff');e.addColorStop(.6,'#fff3dd');e.addColorStop(1,'#e2b98a');g.fillStyle=e;g.fill();g.save();M();g.clip();
 for(const p of[[[-90,276],[-58,300],[-64,336],[-34,362],[-42,404],[-14,436],[-18,470]],[[-34,362],[-10,372]],[[90,340],[58,352],[50,388],[24,400]],[[36,212],[28,240],[46,262],[40,288]],[[-64,336],[-90,350]]]){g.beginPath();p.forEach(([x,y])=>g.lineTo(cx+x,y));ink('#b5661a',6);ink('#ffd23f',3.5)}
 for(const d of[-1,1]){path([cx+d*22,366],[cx+d*42,382,cx+d*64,362]);ink('#5a2a2a',5)}path([cx-13,424],[cx,430,cx+13,424]);ink('#b0503a',4.5);g.restore();
 at(cx,290,1,0,()=>{glow(0,0,90,'#ffb52e','cc');path([0,-50],[-34,-8,0,42],[34,-8,0,-50]);ink('#3a1a30',7);fill(lin(0,-50,0,42,['#fff6d8','#ffb52e','#ff5a2e']));dot(0,-4,15,'#3a0f1a');dot(0,-4,10,'#fff');dot(0,-4,5,'#3a0f1a');for(let i=0;i<8;i++){const a=i*TAU/8;g.beginPath();g.moveTo(Math.cos(a)*18,-4+Math.sin(a)*18);g.lineTo(Math.cos(a)*24,-4+Math.sin(a)*(i%4===2?33:24));ink('#fff6d8',2.4)}});
 /* Schwebende Krone */
 for(let i=-3;i<=3;i++){const h=i%2?54:i?74:104;at(cx+i*34,196+i*i*5.5,1,i*.17,()=>{poly(-11,0,-13,-h*.45,0,-h,13,-h*.45,11,0,0,9);ink('#3a1a30',6);fill(lin(0,-h,0,8,['#fffdf0','#ffd23f','#d9851f']));poly(0,-h,13,-h*.45,11,0,0,9);fill('#b55a1a55');if(!i)dot(0,-h*.42,6,'#ff5a4a')})}}
function splitterring(){const cx=0,o='#050205',R=rng(77);
 for(const[a,b,dx,dy]of[[3.3,4.3,-22,-14],[4.45,5.2,6,-34],[5.35,6.2,30,-8],[.1,.7,26,16],[2.5,3.1,-30,18]])reif(cx+dx,0+dy,300,11,'#ffb52e',o,a,b);
 [[3.45,1,34],[4.02,2,40],[5.5,5,40],[6.05,3,34]].forEach(([a,k,z],i)=>{const x=cx+Math.cos(a)*318,y=0+Math.sin(a)*318;glow(x,y,z*2,'#ff7a2e','99');for(const d of[-1,1]){g.save();g.translate(x,y);g.rotate(.5+i);g.beginPath();g.moveTo(d*4,-z*1.3);g.lineTo(-d*-9,-z*.4);g.lineTo(d*1,0);g.lineTo(d*10,z*.5);g.lineTo(d*4,z*1.3);g.lineTo(d*z*2,z*1.3);g.lineTo(d*z*2,-z*1.3);g.closePath();g.translate(d*9,0);g.clip();welt(0,0,z,k);g.restore()}for(let j=0;j<6;j++){const u=R()*TAU,q=z*(1.2+R()*.7);at(x+Math.cos(u)*q,y+Math.sin(u)*q,1,u,()=>{poly(-6,4,1,-8,7,5);fill('#ffb52e');ink(o,2)})}});}
function glut(cx){const o='#050205',R=rng(78);
 /* Umhang aus Kohle und Glut */
 const L=[[cx,470],[cx-90,452,cx-160,480],[cx-300,520,cx-350,650],[cx-330,770,cx-470,860],[cx-560,960,cx-760,1080],[cx-760,1150],[cx,1150]];glow(cx,780,600,'#ff4a1f','77');mir(cx,L);ink('#ff7a2e',13);ink(o,8);fill(lin(cx,470,cx,1080,['#2a1c22','#160c12','#2a0a10','#5a1212']));g.save();mir(cx,L);g.clip();for(const d of[-1,1])for(let i=0;i<9;i++){let x=cx+d*(110+i*34),y=500+i*20;g.beginPath();g.moveTo(x,y);for(let j=0;j<9;j++)g.lineTo(x+=d*(8+R()*36+i*2),y+=50+R()*30);ink('#ff5a1f77',9);ink('#ffd76b',i%3?2:3.4)}g.restore();
 const K=[[cx,478],[cx-52,520],[cx-120,700,cx-84,860],[cx-90,980,cx-190,1100],[cx,1120]];mir(cx,K);ink(o,14);ink('#ffb52e',7);fill(lin(cx,480,cx,1080,['#ff5a1f','#ffcf5a','#ff7a2e','#8c1410']));g.save();mir(cx,K);g.clip();glow(cx,745,200,'#ffffff','ee');for(let i=0;i<26;i++){const a=i*TAU/26;g.beginPath();for(let q=30;q<330;q+=20)g.lineTo(cx+Math.cos(a+q*.006)*q,745+Math.sin(a+q*.006)*q*1.3);ink(i%2?'#fff6d8aa':'#c8281c88',5)}dot(cx,745,38,'#fff');dot(cx,745,24,o);g.restore();
 for(const d of[-1,1]){for(let i=4;i>=0;i--)at(cx+d*(140+i*44),506+i*24,1,d*(.3+i*.2),()=>{path([-42,34],[-46,-30],[-18,-70],[0,-130-i*10],[20,-66],[46,-28],[42,34],[0,50,-42,34]);ink(o,7);fill(lin(0,-130,0,40,['#ffb52e','#5a2a1c','#1c1016']));path([-20,18],[-14,-30],[0,-76],[14,-30],[20,18]);ink('#ff7a2e',4)});for(const[a,h,w,t]of[[104,230,30,.5],[70,196,25,.28],[42,132,18,.1]])at(cx+d*a*.82,520,1,d*t,()=>{path([-w,0],[-w*.8,-h*.6,d*w*.4,-h],[w*.9,-h*.5,w,0]);g.closePath();ink(o,7);fill(lin(0,-h,0,0,['#ff9a3f','#3a1c1c','#120a10']));path([0,-6],[-2,-h*.5,d*w*.3,-h+18]);ink('#ffcf5a',3)})}
 /* Kopf: links noch die Maske, rechts nur Licht */
 const M=()=>path([cx,212],[cx-86,212,cx-88,318],[cx-86,412,cx,474],[cx+86,412,cx+88,318],[cx+86,212,cx,212]);glow(cx,330,260,'#ffb52e','cc');M();ink(o,12);const e=g.createRadialGradient(cx+20,320,8,cx,330,130);e.addColorStop(0,'#ffffff');e.addColorStop(.4,'#ffe98a');e.addColorStop(1,'#ff5a1f');g.fillStyle=e;g.fill();g.save();M();g.clip();for(let i=0;i<14;i++){const a=i*TAU/14;path([cx+20+Math.cos(a)*40,340+Math.sin(a)*46],[cx+20+Math.cos(a+.3)*80,340+Math.sin(a+.3)*90,cx+20+Math.cos(a)*140,340+Math.sin(a)*150]);ink('#ff8a2e88',7)}
 path([cx-100,190],[cx+34,190],[cx+14,232],[cx+34,262],[cx+4,300],[cx+22,338],[cx-10,376],[cx+8,412],[cx-16,480],[cx-100,480]);g.closePath();ink(o,9);fill(lin(cx-90,200,cx,470,['#4a3a42','#1c1218','#0a0508']));for(const p of[[[-90,276],[-58,300],[-64,336],[-34,362],[-42,404],[-14,436]],[[-34,362],[4,374]],[[-60,214],[-40,244],[-60,280]]]){g.beginPath();p.forEach(([x,y])=>g.lineTo(cx+x,y));ink('#ff5a1f',7);ink('#ffd76b',3.4)}g.restore();
 for(const[x,y,z,r]of[[108,250,1.4,.4],[128,320,1.1,1],[112,392,1.5,2.2],[70,196,1.1,.2],[150,280,.8,3]])at(cx+x,y,z,r,()=>{poly(-14,10,-4,-14,15,-4,8,12);ink(o,5);fill('#2a1c22');poly(-6,3,0,-6,7,0);fill('#ffb52e')});
 at(cx-46,344,1,-.0,()=>{path([-30,-16],[0,-10,30,12],[0,20,-30,-16]);ink(o,6);fill('#ff3a1f');dot(4,2,5,'#fff3c8')});at(cx+44,340,1,0,()=>{path([-28,12],[2,-14,32,-20],[6,18,-28,12]);fill('#7a0f14');dot(4,-2,6,'#fff')});path([cx-30,424],[cx-12,412],[cx,428],[cx+14,410],[cx+34,424]);ink('#7a0f14',6);auge(cx,284,.92,'#ff3a1f',o,'#ffe98a');
 for(let i=-3;i<=3;i++){const h=i%2?70:i?100:140;at(cx+i*36,194+i*i*5.5-(i===2?22:0),1,i*.2+(i===2?.35:0),()=>{path([-12,0],[-15,-h*.4],[-5,-h*.55],[0,-h],[9,-h*.5],[15,-h*.35],[11,0],[0,9]);g.closePath();ink(o,6);fill(lin(0,-h,0,8,['#ffcf5a','#7a2a1c','#1c1016']))})}}
/* Jedes Teil wird genau einmal gemalt, danach nur noch verschoben und gedreht. Maße wie im Entwurf: Kopf bei (0,0), 1 Einheit = ein halber Spielpunkt */
const TEIL={koerper:[1300,1150,650,330,()=>koerper(0)],glut:[1540,1160,770,330,()=>glut(0)],kranz:[780,780,390,390,()=>kranz()],splitter:[800,760,400,400,()=>splitterring()],
 kralle:[260,330,120,120,()=>greif(0,0,1.7,0,1,['#2a1c22','#ff8a2e','#050205']).forEach(([u,v])=>{glow(u,v,40,'#ffb52e','cc');dot(u,v,7,'#fff6d8')})],
 ...Object.fromEntries([[planet,8,-118,1.2],[insel,8,-128,1.2],[kristall,8,-58,1.25],[welle,8,-58,1.25]].map(([f,x,y,z],i)=>['hand'+i,[400,400,220,300,()=>{glow(0,-90,150,'#ffe9b8','66');schale(0,0,1.55,-.06);f(x,y,z)}]]))};
 const bild={};const teil=n=>{if(bild[n])return bild[n];const[w,h,x,y,f]=TEIL[n],c=document.createElement('canvas'),q=c.getContext('2d'),o=g,t=time;c.width=w;c.height=h;q.translate(x,y);if(n==='koerper'||n==='glut')q.translate(0,-330);q.lineCap=q.lineJoin='round';g=q;time=9.3;try{f()}finally{g=o;time=t}return bild[n]={c,x,y}};
 const put=(n,x=0,y=0,z=1,a=0,sp=1)=>{const b=teil(n);g.save();g.translate(x,y);if(a)g.rotate(a);g.scale(z*sp,z);g.drawImage(b.c,-b.x,-b.y);g.restore()};
 /* Umriss ohne jeden Schein, einmal schwarz und einmal als goldener Rand */
 const riss=n=>{const k='_'+n;if(bild[k])return bild[k];const s=[];for(const[u,c]of[['#ffb84a',0],['#04020a',1]]){const v=document.createElement('canvas'),q=v.getContext('2d'),o=g,t=time;v.width=1300;v.height=1150;q.translate(650,330);g=q;time=9.3;dim=true;try{q.lineCap=q.lineJoin='round';kranz();q.translate(0,-330);koerper(0)}finally{dim=false;g=o;time=t}q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='source-in';q.fillStyle=c?u:(()=>{const e=q.createLinearGradient(0,0,0,1150);e.addColorStop(0,'#fff3c8');e.addColorStop(.45,u);e.addColorStop(1,'#7a2a1000');return e})();q.fillRect(0,0,1300,1150);s.push(v)}const v=document.createElement('canvas'),q=v.getContext('2d');v.width=1300;v.height=1150;for(const[x,y]of[[-5,-4],[5,-4],[0,-7]])q.drawImage(s[0],x,y);q.drawImage(s[1],0,0);return bild[k]=v};
 const strahlen=(R,c,a,n=18,r=0)=>{const e=g.createRadialGradient(0,0,R*.12,0,0,R);e.addColorStop(0,c+a);e.addColorStop(1,c+'00');g.beginPath();for(let i=0;i<n;i++){const u=i*TAU/n+r,l=R,w=i%2?.022:.055;g.moveTo(0,0);g.lineTo(Math.cos(u-w)*l,Math.sin(u-w)*l);g.lineTo(Math.cos(u+w)*l,Math.sin(u+w)*l);g.closePath()}g.save();g.globalCompositeOperation='lighter';fill(e);g.restore()};
 const HP=[[-400,-40],[400,-40],[-500,215],[500,215]],KP=[[-455,-40],[455,-40],[-560,270],[560,270]];
 /* Die ruhige Gestalt. x, y Kopf, z Größe, k: c wirkt gerade etwas, h getroffen, b Risse in der Maske, arm Hände zeigen */
 function ruhig(x,y,z,{c=0,h=0,b=0,arm=1}={}){const t=calm?1:time;g.save();g.translate(x+(h>0?Math.sin(t*70)*8*h:0),y+Math.sin(t*.8)*5);g.scale(z,z);strahlen(1150,'#ffdf9a','4d',22,t*.03);glow(0,0,420,'#ffcf6a','88');put('kranz',0,0,1,t*.06+c*.5);put('koerper');
  if(b)for(const p of[[[-6,-60],[-22,-96],[4,-118]],[[14,-70],[40,-100],[30,-116]],[[-14,30],[-34,64],[-18,96],[-30,124]],[[16,24],[40,60],[22,92]],[[60,-20],[40,10],[66,44]]]){g.beginPath();p.forEach(q=>g.lineTo(...q));ink('#7a1f0a',8);ink('#ff7a2e',4.5);ink('#fff3b0',1.8)}
  glow(0,-44,70+c*150+Math.sin(t*2)*8,'#ffb52e',c>.1?'ee':'88');if(c>.1)glow(0,-44,40+c*50,'#ffffff','ee');
  if(arm)HP.forEach(([u,v],i)=>put('hand'+i,u,v+Math.sin(t*1.1+i*1.4)*12-c*34,.92+c*.14,0,u<0?1:-1));g.restore()}
 /* Seine Wut */
 function wut(x,y,z,{c=0,h=0,f=0}={}){const t=calm?1:time;g.save();g.translate(x+(h>0?Math.sin(t*70)*9*h:0)+(calm?0:Math.sin(t*23)*1.2),y+Math.sin(t*1.1)*5);g.scale(z,z);strahlen(1250,'#ff6a2e','66',22,-t*.05);glow(0,0,520,'#ff3a1f','99');put('splitter',0,0,1,-t*.1);put('glut');glow(0,-46,64+c*160+Math.sin(t*5)*8,'#ff3a1f',c>.1?'ee':'99');glow(0,415,150+Math.sin(t*4)*16,'#fff3c8','88');
  KP.forEach(([u,v],i)=>{const X=u,Y=v+Math.sin(t*1.5+i*1.7)*16+c*70;put('kralle',X,Y,1,0,u<0?-1:1);if(!calm&&(t*1.1+i*.27)%1<.13+c*.3)blitz(X+(u<0?-1:1)*20,Y+165,X+Math.sin(i*9+Math.floor(t*9))*120,Y+520,Math.floor(t*14)+i*7,'#ffb52e',5)});
  if(!calm)for(let i=0;i<22;i++){const u=(t*(.16+i%4*.05)+i*.37)%1;g.globalAlpha=(1-u)*.9;dot(Math.sin(i*7.3+t)*60+(i*173%1300-650),800-u*1150,5+i%3*2,i%2?'#ffb52e':'#ff5a1f')}g.globalAlpha=1;g.restore()}
 /* Nur ein Umriss im Dunkeln. a Sichtbarkeit, e Auge 0 bis 1, l wie viel Licht auf ihn fällt */
 function dunkel(x,y,z,a,e,l=0){if(a<=0)return;const s=riss('koerper'),t=calm?1:time;g.save();g.globalAlpha=a;g.translate(x,y);g.scale(z,z);glow(0,20,560,'#7a3a12','66');if(e>0){g.globalAlpha=a*e;strahlen(1250,'#ffcf6a','77',18,t*.04);g.globalAlpha=a}
  g.drawImage(s,-650,-330);if(l>0){g.globalAlpha=a*l;const b=teil('koerper');g.drawImage(b.c,-650,-330);g.globalAlpha=a}
  if(e>0){const k=.85+.15*Math.sin(t*6);glow(0,-44,230*e*k,'#ffb52e','ee');glow(0,-44,90*e,'#ffffff','ff');g.translate(0,-44);g.scale(1.25,1.25*e);auge(0,0,1,'#ffcf3f','#1a0508')}g.restore()}
 const alles=()=>{for(const n of['koerper','kranz','glut','splitter','kralle','hand0','hand1','hand2','hand3'])teil(n);riss('koerper')};
 return{ruhig,wut,dunkel,strahlen,put,teil,alles,welt}})();
/* Sozoru füllt den ganzen Himmel. In der Ecke unten wird er blasser, damit man die Hindernisse gut sieht */
function godSky(){const e=EK,zo=gNow()===ZOR,w=Math.max(.72,Math.min(1.05,W/960)),x=W*.64,y=172,z=.5*w,b=BOSS,t=e?.st==='fin'?e.t:0,pal=PAL[gNow()];
 for(let i=0;i<80;i++){const u=((i*137.5-camX*.012*(1+i%3))%W+W)%W;g.globalAlpha=.25+.6*Math.abs(Math.sin(time*(.6+i%4*.2)+i*1.7));dot(u,i*61.3%330,i%7?1.1:2.1,zo?'#ffcf9a':'#fff6dc')}g.globalAlpha=1;
 REICH.fern(e?.st==='dark'?0:1);if(e?.br&&e.k>2&&e.st!=='dark'){const c=e.ab?Math.min(1,e.ab.t/ABW)*(e.ab.t<ABW+.5?1:Math.max(0,1-(e.ab.t-ABW-.5)*2)):0,h=Math.max(0,b.hurt||0);
  if(t<FIM){const k=t&&t<FRU?1-Math.abs(t-FRU)*.02:1;g.globalAlpha=k;zo?GOD.wut(x,y,z,{c,h}):GOD.ruhig(x,y,z,{c,h:t?0:h,b:e.k===5?1:0});g.globalAlpha=1}
  else{const u=Math.max(0,1-(t-FIM)/(FEX-FIM)),v=t-FEX;if(u>0){g.globalAlpha=u;GOD.ruhig(x,y-(1-u)*30,z*(1+.12*(1-u)),{});g.globalAlpha=1;glow(x,y,120+500*(1-u),'#fffdf0','ee')}
   else{g.globalAlpha=Math.min(1,v/3);g.fillStyle=lin(0,0,0,H,['#4a2f8a','#c9709a','#ffb87a','#ffe3b0']);g.fillRect(0,-cv.height/sc,W,cv.height/sc+H);g.globalAlpha=1;g.save();g.translate(x,y);GOD.strahlen(900,'#ffe9b8','66',20,(calm?0:time)*.04);g.restore();glow(x,y,320,'#fff3d6','aa');g.globalAlpha=Math.min(1,v*2)*Math.max(.35,1-v/9);GOD.put('kranz',x,y,z*(1+v*.16),(calm?0:time)*.12);g.globalAlpha=1;dot(x,y,34+Math.min(20,v*8),'#fffdf0')}}}
 if(t>=FEX)return true;const v=g.createLinearGradient(0,190,0,H),c=n=>pal[n];v.addColorStop(0,c(1)+'00');v.addColorStop(.45,c(1)+(zo?'99':'88'));v.addColorStop(1,c(1)+(zo?'dd':'cc'));g.fillStyle=v;g.fillRect(0,190,W,H-190);return true}
/* Im Dunkeln vor dem letzten Kampf: erst der Umriss, dann geht das Auge auf */
function godNah(e){const r=Math.max(0,Math.min(1,(e.t-3.2)/2)),o=Math.max(0,Math.min(1,(e.t-5.6)/.25));GOD.dunkel(W*.62,190+(1-r)*70,.52*Math.max(.8,Math.min(1.1,W/960)),r*(1-(1-r)**2*.3),o,.16*o)}
/* ---------- Bilder zu Jikuryu ----------
   Körper, Kopf und Uhr werden einmal groß gemalt und dann nur noch verschoben. JIK ist sein Reich zwischen den Welten */
const JIK=95;PAL[JIK]=['#06021a','#2a1066','#9a2f9a','#ffcf6a','#3a1a7a','#2a1660','#1c0e46','#0e0628'];
TEX[JIK]={...TEX[GAL],fog:'#6a2fd826',is:['#4a34a8','#221356','#0a0424','#a98bff','#e0983a','#fff3c8'],dr:1,bk:['#5c2a35','#b5654f','#ffc09a']};
const JIKU=(()=>{const K='#07040f',B={},spl=(P,t)=>{const n=P.length-1,i=Math.min(n-1,Math.floor(t*n)),f=t*n-i,a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(n,i+2)];return[0,1,2].map(k=>.5*(2*b[k]+(c[k]-a[k])*f+(2*a[k]-5*b[k]+4*c[k]-d[k])*f*f+(3*b[k]-a[k]-3*c[k]+d[k])*f**3))};
 const path=(...p)=>{g.beginPath();for(const s of p){if(s.length===2&&s===p[0])g.moveTo(...s);else if(s.length===2)g.lineTo(...s);else if(s.length===4)g.quadraticCurveTo(...s);else g.bezierCurveTo(...s)}};
 const at=(x,y,z,r,fn)=>{g.save();g.translate(x,y);g.rotate(r);g.scale(z,Math.abs(z));fn();g.restore()};
 const linie=(P,n)=>{const q=[];for(let i=0;i<=n;i++){const a=spl(P,i/n),b=spl(P,Math.min(1,i/n+.003)),c=spl(P,Math.max(0,i/n-.003)),l=Math.hypot(b[0]-c[0],b[1]-c[1])||1;q.push([a[0],a[1],a[2],(b[0]-c[0])/l,(b[1]-c[1])/l])}return q};
 /* Ein Glied nach dem anderen, damit vorne liegende Windungen alles verdecken. sg: auf welcher Seite die Stacheln sitzen */
 function leib(P,n,sd,sg=1){const q=linie(P,n),r=rng(sd);
  const muster=k=>{const[x,y,w,tx,ty]=q[k],nx=ty*sg,ny=-tx*sg,a=Math.atan2(ty,tx);g.lineCap='round';if(k%3===0){g.beginPath();g.moveTo(x-nx*w*.16,y-ny*w*.16);g.lineTo(x-nx*w*.48,y-ny*w*.48);ink('#8a3f1a',Math.max(2,w*.04))}
   if(w>16)for(let o=0;o<3;o++)if((k+o*2)%4===0){g.beginPath();g.arc(x+nx*w*(.36-o*.17),y+ny*w*(.36-o*.17),w*.12,a-1.5,a+1.5);ink(['#a99bff','#8f7bff','#6f58e0'][o],Math.max(1.6,w*.028))}
   if(r()<.4)dot(x+nx*w*(r()*.55-.1),y+ny*w*(r()*.55-.1),1.2+r()*2.8,['#fff','#9ff6ff','#ffd6f5'][k%3])};
  for(let i=1;i<n;i++){const[x,y,w,tx,ty]=q[i],nx=ty*sg,ny=-tx*sg,[px,py]=q[i-1],[mx,my]=q[i+1];const off=(o,b,c)=>{g.beginPath();g.moveTo(px+nx*w*o,py+ny*w*o);g.lineTo(mx+nx*w*o,my+ny*w*o);ink(c,b)};
   if(i%8===0&&w>12){const s=w*.8;g.beginPath();g.moveTo(x+nx*w*.4+tx*w*.34,y+ny*w*.4+ty*w*.34);g.quadraticCurveTo(x+nx*(w*.55+s*.45),y+ny*(w*.55+s*.45),x+nx*(w*.45+s)-tx*s*.9,y+ny*(w*.45+s)-ty*s*.9);g.lineTo(x+nx*w*.4-tx*w*.4,y+ny*w*.4-ty*w*.4);g.closePath();ink(K,9);fill('#ffcf6a')}
   g.lineCap='butt';g.beginPath();g.moveTo(px,py);g.lineTo(mx,my);ink(K,w+16);off(0,w,'#24125f');off(.2,w*.55,'#3a1f8f');off(.36,w*.16,'#7a5ff0');off(-.32,w*.36,'#ffb04a');off(-.4,w*.14,'#ffe9b0');if(i>8)muster(i-7)}}
 /* Lagen: a=0 alles, 1/2 halbe Mähne, 3 Unterkiefer, 4 Oberkopf ohne Pupille. So kann sich jede einzeln bewegen */
 function kopf(wut,a=0){const da=k=>!a||a===k;
  for(let i=0;i<17;i++){if(!da(1+i%2))continue;const u=i/16,l=210+90*Math.sin(u*3.1)+(i%2)*40;g.save();g.translate(-60-20*Math.sin(u*3),-95+u*190);g.rotate(Math.PI+(.55-u*1.1));path([0,-24],[l*.45,-46,l,(i%2?26:-22)],[l*.5,30,0,24]);g.closePath();ink(K,10);fill(lin(0,0,l,0,wut?(i%2?['#ff3a5f','#a01f8f','#ff8ad8']:['#ffcf6a','#ff3a3f','#5a1fb0']):i%2?['#ff5fa8','#8f2fd8','#3fd8ff']:['#ffb04a','#ff4f8f','#7a2fe0']));g.restore()}
  if(da(4))for(const[s,dx,dy,c]of[[.86,26,-14,'#b5662e'],[1,0,0,'#ffcf6a']]){g.save();g.translate(dx,dy);g.scale(s,s);path([-34,-74],[-110,-120,-150,-210],[-168,-262,-240,-292],[-150,-300,-112,-232],[-84,-176,4,-108]);g.closePath();ink(K,11);fill(c);path([-122,-196],[-176,-190,-214,-160],[-160,-214,-116,-228]);g.closePath();ink(K,9);fill(c);path([-60,-104],[-100,-150,-128,-214]);ink('#fff3c8',6);g.restore()}
  if(da(3)){path([-60,30],[-20,96,70,112],[130,118,168,84],[172,66,150,60],[90,70,40,44],[10,30,-10,14]);g.closePath();ink(K,12);fill('#24125f');path([-30,58],[30,104,130,98]);ink('#ffb04a',14);
  path([-12,16],[60,20,176,8],[172,50,150,62],[70,72,-12,16]);g.closePath();ink(K,8);fill('#ff3f6a');glow(90,36,90,wut?'#ff8ad8':'#ffe08a','cc');dot(104,36,17,'#fff');
  for(const[u,v]of[[60,58],[92,66],[124,66],[146,58]]){poly(u-9,v+4,u,v-26,u+9,v+4);ink(K,5);fill('#fff8e4')}}if(!da(4))return;
  path([-96,20],[-120,-60,-52,-96],[-10,-124,34,-92],[66,-66,112,-70],[150,-92,190,-64],[222,-34,200,8],[190,26,170,16],[90,6,30,22],[-30,44,-96,20]);g.closePath();ink(K,13);fill(lin(0,-110,0,30,wut?['#8a3fd8','#4a1a8f','#24105f']:['#6a4be8','#3a1f8f','#24125f']));
  for(const[u,v]of[[52,18],[84,13],[116,12],[148,14],[178,14]]){poly(u-10,v-3,u-2,v+(u>150?42:28),u+9,v-3);ink(K,5);fill('#fff8e4')}
  path([20,-88],[64,-52,118,-58]);ink('#9f8bff',7);path([196,-52],[178,-60,170,-44],[182,-34,196,-52]);g.closePath();ink(K,5);fill('#12083a');
  for(const[a,b,s]of[[-70,-20,1],[-52,18,.8]])at(a,b,s,.25,()=>{path([0,-26],[34,-8,8,26],[-44,20,-58,-4],[-34,-26,0,-26]);g.closePath();ink(K,8);fill('#ffb04a');path([-6,-16],[10,-4,0,12]);ink('#fff3c8',5)});
  glow(24,-46,80,wut?'#ff3a7a':'#5ff6ff','ee');path([-26,-58],[24,-62,70,-30],[20,-18,-26,-58]);g.closePath();ink(K,10);fill(wut?'#ffd8e8':'#d8ffff');if(!a){g.beginPath();g.ellipse(28,-42,5,13,-.35,0,TAU);fill(wut?'#a0103a':K)}path([-50,-86],[26,-84,92,-36],[40,-54,-34,-62]);g.closePath();ink(K,9);fill('#ffcf6a')}
 /* Bartfäden, sie schwingen */
 const bart=t=>{const a=Math.sin(t*1.3)*18,b=Math.sin(t*1.1+1)*18;for(const[P,w]of[[[[186,-20],[300,-70,330+a*.4,40,300+a,120],[280+a,190,340+a,230,400+a*1.6,210]],12],[[[168,4],[230,60,190+b*.4,150,120+b,190],[60+b,230,80+b,290,140+b*1.6,300]],10]]){g.lineCap='round';path(...P);ink(K,w+9);path(...P);ink('#ffcf6a',w)}};
 const kralle=()=>{for(const[a,l]of[[-.75,96],[-.25,116],[.25,112],[.8,86]])at(0,0,1,a,()=>{path([-14,0],[-22,l*.4,-9,l*.68],[2,l*.74,12,l*.66],[20,l*.4,14,0]);g.closePath();ink(K,10);fill('#3a1f8f');path([-10,l*.64],[-8,l,10,l*1.2],[14,l*.9,12,l*.62]);g.closePath();ink(K,8);fill('#ffe9b0')});dot(0,0,30,K);dot(0,0,24,'#4a2bb0');dot(-6,-8,8,'#8f7bff')};
 const ring=heil=>{const r=rng(2),n=9,R=262,w=24,h=heil?0:.12;for(let i=0;i<n;i++){const a=.1+i*TAU/n,b=a+TAU/n*(1-h),m=(a+b)/2,d=heil?0:r()*r()*R*.09;g.save();g.lineCap=heil?'butt':'round';g.translate(Math.cos(m)*d,Math.sin(m)*d);for(const[q,c,l]of[[0,K,w+12],[0,'#e0983a',w],[w*.28,'#fff3c8',w*.18],[-w*.34,'#7a3a1a',w*.14]]){g.beginPath();g.arc(0,0,R+q,a,b+(heil?.01:0));ink(c,l)}g.restore()}
  for(let i=0;i<60;i++){const a=i*TAU/60,q=i%5===0;g.beginPath();g.moveTo(Math.cos(a)*(R-w*.9),Math.sin(a)*(R-w*.9));g.lineTo(Math.cos(a)*(R-w*(q?2.1:1.4)),Math.sin(a)*(R-w*(q?2.1:1.4)));ink('#fff3c8d9',q?6:2.5)}};
 const loch=()=>{const R=92;glow(0,0,R*2.6,'#8f4fff','99');glow(0,0,R*1.9,'#7fe8ff','cc');for(let i=0;i<26;i++){g.beginPath();const o=i*TAU/26;for(let j=0;j<=26;j++){const q=j/26,a=o+q*2.6,d=R*(1+q*1.6);g.lineTo(Math.cos(a)*d,Math.sin(a)*d*.96)}ink(i%2?'#7fe8ff8c':'#ffffff8c',i%3?2:4.5)}dot(0,0,R*1.06,'#fff');dot(0,0,R,'#020006')};
 /* Name: Breite, Höhe, Ursprung, Maßstab, Zeichnung. Körper und Kopf haben ihren Ursprung in der Mitte der Uhr */
 const T={koerper:[1620,1100,880,480,.72,()=>{g.save();g.translate(-215,420);g.scale(-1.05,1.05);g.rotate(.1);kralle();g.restore();leib([[660,-180,8],[625,50,30],[545,260,56],[375,420,80],[105,475,96],[-165,420,106],[-345,250,112],[-410,10,116],[-325,-230,118],[-95,-360,120],[175,-340,124],[365,-170,128],[395,70,130],[255,260,132],[5,335,134],[-265,315,132],[-485,260,126],[-605,170,116],[-655,70,104]],330,4);g.save();g.translate(255,420);g.scale(1.15,1.15);g.rotate(.15);kralle();g.restore()}],
  kopf:[760,720,360,370,.9,()=>{g.scale(-1,1);kopf(0)}],wut:[760,720,360,370,.9,()=>{g.scale(-1,1);kopf(1)}],...Object.fromEntries([0,1].flatMap(w=>[1,2,3,4].map(a=>['k'+w+a,[760,720,400,370,.9,()=>kopf(w,a)]]))),klaue:[260,260,130,80,.9,kralle],ring:[620,620,310,310,.8,()=>ring(0)],heil:[620,620,310,310,.8,()=>ring(1)],loch:[520,520,260,260,.8,loch],
  /* Ein langes, gerades Stück Körper. Passt nahtlos hinter sich selbst, daraus entstehen alle Angriffe */
  band:[760,220,0,140,1,()=>{leib([[1300,0,100],[900,0,100],[500,0,100],[100,0,100],[-300,0,100]],160,4,-1)}]};
 /* Dasselbe in klein für den Drachen am Himmel, das spart viel Rechenzeit */
 T.band6=[...T.band.slice(0,4),.6,T.band[5]];
 const mal=(k,fn)=>{const o=g,t=time,fl=flat,di=dim,[w,h,x,y,z]=T[k],c=document.createElement('canvas');c.width=w*z;c.height=h*z;g=c.getContext('2d');g.scale(z,z);g.translate(x,y);g.lineCap=g.lineJoin='round';time=9.3;flat=dim=false;try{fn()}finally{g=o;time=t;flat=fl;dim=di}return c};
 const teil=k=>B[k]||=mal(k,T[k][5]),dunkel=k=>B['_'+k]||=(()=>{const c=document.createElement('canvas'),s=teil(k),q=c.getContext('2d');c.width=s.width;c.height=s.height;q.drawImage(s,0,0);q.globalCompositeOperation='source-in';const e=q.createLinearGradient(0,0,0,s.height);e.addColorStop(0,'#2a1560');e.addColorStop(1,'#0c0526');q.fillStyle=e;q.fillRect(0,0,s.width,s.height);return c})();
 const put=(k,dk)=>{const[w,h,x,y]=T[k];g.drawImage(dk?dunkel(k):teil(k),-x,-y,w,h)};
 /* Der Kopf aus seinen Lagen, er schaut nach links. ja: Maul 0 bis 1, bl: wohin die Pupille schaut */
 function haupt(w,ja,t,bl=[0,0]){const m=calm?0:t,lid=!calm&&(t*.23)%1>.972;g.save();g.scale(-1,1);for(const q of[1,2]){g.save();g.translate(-60,0);g.rotate(Math.sin(m*2.1+q*1.7)*.045-ja*.05);g.translate(60,0);put('k'+w+q);g.restore()}
  const r=ja*.5,c=Math.cos(r),n=Math.sin(r),J=(x,y)=>[-30+(x+30)*c-(y-20)*n,20+(x+30)*n+(y-20)*c];if(ja>.04){const[a,b]=J(156,64),[u,v]=J(40,66);g.beginPath();g.moveTo(-44,6);g.lineTo(174,6);g.lineTo(a,b);g.lineTo(u,v);g.closePath();fill('#4a0a34');ink(K,9);glow(50,46,70+60*ja,w?'#ff3a7a':'#ffb04a','99')}
  g.save();g.translate(-30,20);g.rotate(r);g.translate(30,-20);put('k'+w+3);g.restore();put('k'+w+4);if(lid){path([-28,-60],[24,-64,72,-30],[20,-16,-28,-60]);g.closePath();fill('#4a2bb0');ink(K,6)}else{g.beginPath();g.ellipse(28-bl[0]*9,-42+bl[1]*5,5,12,-.35,0,TAU);fill(w?'#a0103a':K)}g.restore()}
 /* Der ganze Drache. x,y Mitte der Uhr, z Größe. o: dk nur Umriss, wut, heil, ur Zeit der Uhr, h Zucken, au Auge leuchtet, M Haltung aus drPose.
    Sein Körper ist eine Kette von Punkten, die sich wellt. Die Haut zieht daran entlang, darum kriecht er wirklich um die Uhr */
 const KET=[[660,-180,8],[625,50,30],[545,260,56],[375,420,80],[105,475,96],[-165,420,106],[-345,250,112],[-410,10,116],[-325,-230,118],[-95,-360,120],[175,-340,124],[365,-170,128],[395,70,130],[255,260,132],[5,335,134],[-265,315,132],[-485,260,126],[-605,170,116],[-655,70,104]],SX=-720,SY=-5,LOH=[[6,0,6],[78,-52,44],[250,-20,76],[400,190,90]];
 const ruhe=()=>({hx:0,hy:0,hr:0,ja:.08,we:0,ta:0,lx:-440,ly:290,lr:.25,rx:285,ry:285,rr:.2,gr:1,dy:0,ph:0,off:0});
 const arm=(x,y,u,v,r)=>{const mx=(x+u)/2+(y-v)*.22,my=(y+v)/2+Math.abs(x-u)*.18;g.lineCap='round';path([x,y],[mx,my,u,v]);ink(K,66);ink('#24125f',50);path([x,y-8],[mx,my-8,u,v-8]);ink('#4a2bb0',22);path([x,y+14],[mx,my+14,u,v+12]);ink('#ffb04a',9);at(u,v,1.12,r,()=>put('klaue'))};
 const spalt=(x,y,a,b,k)=>{if(k<.03)return;glow(x,y,b*1.5*k,'#ff8ad8','99');g.beginPath();g.ellipse(x,y,a*k,b*k,0,0,TAU);fill('#07010f');ink('#ff8ad8',12);g.beginPath();g.ellipse(x,y,a*k*.8,b*k*.8,0,0,TAU);ink('#fff',4)};
 function ganz(x,y,z,t,o={}){const z0=g.globalAlpha;const j=o.h>0&&!calm?o.h:0,sx=Math.sin(t*70)*9*j,sy=Math.cos(t*61)*7*j;g.save();g.translate(x+sx,y+sy);g.scale(z,z);
  if(o.dk){put('koerper',1);g.translate(SX,SY+Math.sin(t*1.3+1)*9);g.scale(1.27,1.27);put('kopf',1);if(o.au){const k=o.au;glow(-26,-44,150*k,'#5ff6ff','aa');g.beginPath();g.moveTo(26,-58);g.quadraticCurveTo(-24,-60-8*k,-70,-30);g.quadraticCurveTo(-20,-30+12*k,26,-58);fill('#e8ffff');g.beginPath();g.ellipse(-28,-43,5,12*k,.35,0,TAU);fill('#05020f')}g.restore();return}
  const M=o.M||{...ruhe(),ph:t,off:-t*70,hx:Math.sin(t*.9)*26,hy:Math.sin(t*1.3)*20,ja:.1+.08*Math.sin(t*1.7)},u=o.ur??t,p=M.ph,gr=M.gr;
  g.translate(0,M.dy+Math.sin(p*.9)*8*gr);g.save();g.rotate(-u*.5);put('loch');g.restore();g.save();g.rotate(u*.07);put(o.heil?'heil':'ring');g.restore();
  for(const[a,l,w]of[[u*(o.fast||.35)+.75,215,14],[u*(o.fast||.35)/12+2.7,165,17]])at(0,0,1,a,()=>{poly(-w,-98,0,-l,w,-98);ink(K,10);fill('#ffcf6a');poly(0,-l+12,w*.7,-100,0,-100);fill('#fff3c8')});
  /* Kette: Welle, Atem, Schwanz (taucht mit ta in das schwarze Loch der Uhr), Hals folgt dem Kopf */
  const hx=SX+M.hx,hy=SY+M.hy,ax=hx+(65*Math.cos(M.hr)-75*Math.sin(M.hr)),ay=hy+(65*Math.sin(M.hr)+75*Math.cos(M.hr)),dx=ax+655,dy=ay-70;
  const Q=KET.map(([a,b,w],i)=>{const n=18-i,q=[1,.62,.3,.1][n]||0,r=1+.034*gr*Math.sin(p*1.7-i*.85),v=i<4?(4-i)*16*gr:0,m=i<4?M.ta*[1,1,1,.6][i]:0;let X=a*r+Math.sin(p*1.1+i*.7)*9*gr+Math.sin(p*2.3-i)*v,Y=b*r+Math.cos(p*2.3-i)*v*.7;if(m){X+=(LOH[i][0]-X)*m;Y+=(LOH[i][1]-Y)*m}return[X*(n?1:0)+(n?0:ax)+(n?dx*q:0),Y*(n?1:0)+(n?0:ay)+(n?dy*q:0),(m?w+(LOH[i][2]-w)*m:w)*(1+.03*gr*Math.sin(p*1.9-i*.5))]});
  if(M.ta>.02){glow(0,0,240,'#ff8ad8','aa');for(let i=0;i<3;i++){const c=(t*1.4+i/3)%1;g.globalAlpha=z0*M.ta*c;g.beginPath();g.arc(0,0,270-190*c,0,TAU);ink('#ffd6f5',7)}g.globalAlpha=z0}wurm(Q,116,M.off,'band6',(a,b,w)=>o.fern||x+(a-w*1.3)*z<W+20&&y+(b+w*1.3)*z>-cv.height/sc);arm(Q[15][0]-40,Q[15][1]-20,M.lx,M.ly,M.lr);arm(Q[12][0]-10,Q[12][1]+20,M.rx,M.ry,M.rr);
  /* Kopf. we: Er ist durch einen Riss auf die Strecke getaucht */
  spalt(SX-10,SY+290,150,84,Math.min(1,M.we*1.6));if(M.we<.97){g.translate(hx,hy);g.rotate(M.hr);const q=1.27*(1-M.we*.9);g.scale(q,q);haupt(o.wut?1:0,M.ja,p,M.bl);g.save();g.scale(-1,1);bart(p);g.restore();if(o.au)glow(-26,-44,150*o.au,o.wut?'#ff3a7a':'#5ff6ff','aa')}g.restore()}
 /* Schlange aus dem geraden Stück. P: Punkte [x,y,Dicke], immer von links nach rechts. off: wie weit der Körper schon vorbeigezogen ist */
 function wurm(P,n,off,b='band',da){const c=teil(b),e=T[b][4];let u=off;for(let i=0;i<n;i++){const a=spl(P,i/n),b=spl(P,(i+1)/n),dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy),z=Math.max(.02,(a[2]+b[2])/200),sw=l/z;const s=((u%640)+640)%640;if(da&&!da(a[0],a[1],a[2])){u+=sw;continue}g.save();g.translate(a[0],a[1]);g.rotate(Math.atan2(dy,dx));g.drawImage(c,s*e,0,Math.min(sw+16,760-s)*e,220*e,-6*z,-140*z,Math.min(l+16*z,(760-s)*z),220*z);g.restore();u+=sw}}
 return{ganz,put,teil,wurm,at,haupt,ruhe,alles(){for(const k in T)teil(k);dunkel('koerper');dunkel('kopf')}}})();
/* Seine Haltung passt zu dem, was er gerade tut. Ein Ziel je Lage, die Haltung zieht weich hinterher (e.dm). Reines Bild, am Kampf ändert sich nichts.
   jagd: ausholen, brüllen, in einen Riss tauchen und danach wieder heraus. leib: Sein Schwanz verschwindet im schwarzen Loch der Uhr und taucht auf der Strecke wieder auf.
   echo: Er zeigt auf dich. Zeitfeld: Er hält die Uhr mit beiden Krallen an und lässt sie krachend los. Fähigkeiten: Er brüllt sie herbei */
function drPose(e,t){const M=e.dm||=JIKU.ruhe(),p=P[0],dt=M.t==null?0:Math.max(0,Math.min(.05,t-M.t));M.t=t;if(calm)return Object.assign(M,JIKU.ruhe());
 const T=JIKU.ruhe(),a=e.ab,cl=(v,m)=>Math.max(-m,Math.min(m,v)),ps=M.ph,py=cl((p.y-400)*.45*(spY()<0?-1:1),70);let v=1,r=6,was='';
 T.hx=Math.sin(ps*.9)*38;T.hy=Math.sin(ps*1.3)*26+py;T.hr=Math.sin(ps*.8)*.05-py*.0014;T.ja=.09+.07*Math.sin(ps*1.7)+(e.fu?.2:0);T.lx+=Math.sin(ps*1.2)*22;T.ly+=Math.cos(ps*1.2)*14;T.rx+=Math.sin(ps*1.2+2)*22;T.ry+=Math.cos(ps*1.2+2)*14;T.bl=[0,cl(py/60,1)];if(e.fu)v=1.7;
 const reden=l=>{const w=l?.findLast(q=>e.t>=q[0]);return w&&e.t-w[0]<w[1].length*.055?.16+.2*Math.abs(Math.sin(e.t*13)):0},bruell=()=>{T.hx+=90;T.hy-=95;T.hr=.3;T.ja=1;T.lx=-520;T.ly=170;T.lr=1.5;T.rx=470;T.ry=-60;T.rr=-2.2;r=9};
 if(e.st==='an'){T.ja=Math.max(.06,reden(e.wo));if(e.t>e.wo[e.wo.length-1][0])bruell(),was='bruell';T.gr=.75}
 else if(e.st==='gate'){T.hy+=20;T.ja=e.say&&!e.say.a.includes('!')||e.say&&e.t>5?.16+.2*Math.abs(Math.sin(e.t*13)):.08;v=.7}
 else if(e.st==='fin'){const f=e.t;T.ja=reden(DFW);v=f<DFR?2:.6;const n=Math.max(0,Math.min(1,(f-16.4)/1.6))*(f>DFX+7?0:1);T.hy=T.hy*.4+n*70;T.hr=-.34*n+T.hr*.4;r=3.4}
 else{
  let J=null,B=null,E=null;for(const o of L.obs){if(o.gone)continue;const u=eta(o);if(o.t==='jagd'&&u>-.5&&u<2.1&&!J)J=[o,u];if(o.t==='leib'&&u>-.3&&u<1.6&&!B)B=[o,u];if(o.t==='echo'&&u>.5&&u<1.9&&!E)E=[o,u]}
  const z=L.zf.find(q=>p.x<q.b&&q.a-p.x<p.vx*1.1);
  if(E){T.lx=-590;T.ly=265;T.lr=1.05;T.hr-=.12;T.hy+=30;T.ja=.35;T.bl=[1,1];was='echo'}
  if(B){T.ta=1;T.hx-=30;T.hy+=B[0].hi?-70:60;T.hr=B[0].hi?.2:-.2;T.ja=.4;T.bl=[0,B[0].hi?-1:1];v=-3.2;r=8;was='leib'}
  if(z){T.lx=-120;T.ly=290;T.lr=Math.PI;T.rx=318;T.ry=-20;T.rr=Math.PI/2;T.hx+=60;T.hr=.12;T.ja=.55;r=9;was='halten'}
  if(a&&a.t<ABW){bruell();was='bruell'}else if(a){const h=k=>a.k===k||a.k2===k;if(h('hast'))v=Math.max(v,3);if(h('zeit'))v*=.35;if(h('beben')){const q=Math.abs(Math.sin(e.t*7.5));T.ly=330-q*170;T.ry=330-(1-q)*170;T.dy=q*-16;T.lr=T.rr=0;r=14;was||='stampfen'}if(h('dunkel')&&a.t<ABW+.9){T.ja=1;T.hx-=70;T.hr=0;was||='einatmen'}}
  if(e.wa>0)M.sl=.55;if(M.sl>0){M.sl-=dt;T.lx=-380;T.rx=300;T.ly=T.ry=370;T.lr=.1;T.rr=-.1;T.hx-=20;T.hy+=75;T.hr=-.2;T.ja=1;T.dy=14;r=16;was='los'}
  if(J){const[o,u]=J;if(u>1.6){T.hx=165;T.hy=o.hi?-130:-80;T.hr=.32;T.ja=1;T.we=0;r=9;was='ausholen'}else{T.hx=-10;T.hy=285;T.hr=-.45;T.ja=1;T.we=1;r=u>.9?13:8;was='weg'}v=2.6}
  if(BOSS.hurt>.2&&was!=='weg'&&was!=='los'){T.hx+=120;T.hr=.34;T.ja=.9;r=12;was='zuckt'}if(BOSS.weak){T.dy+=8;T.hy+=18}}
 const k=1-Math.exp(-dt*r);for(const q in T)if(q!=='ph'&&q!=='off'&&q!=='bl')M[q]+=(T[q]-M[q])*k;M.bl=(M.bl||[0,0]).map((q,i)=>q+(T.bl[i]-q)*k);M.v=(M.v||1)+(v-(M.v||1))*k;M.ph+=dt*Math.min(2.2,Math.abs(M.v)+.3);M.off-=dt*M.v*95;M.was=was;return M}
/* Auf langsamen Geräten (unter etwa 45 Bilder je Sekunde) wird der Drache nur in jedem zweiten Bild neu gemalt, etwas gröber, und dazwischen wiederverwendet.
   So bleibt das Laufen selbst flüssig. e.fz ist die mittlere Bilddauer in ms, e.spar bleibt bis zum Ende des Kampfes an */
let jikC=null;function drMal(x,y,z,t,o){const e=EK,n=performance.now(),d=n-(e.ft||n);e.ft=n;if(d>0&&d<200)e.fz=(e.fz||16)*.96+d*.04;if(e.fz>22)e.spar=1;if(!e.spar||calm)return JIKU.ganz(x,y,z,t,o);
 const L0=1330*z,T0=640*z,w=2160*z,h=1320*z,k=sc*.75;if(!jikC)jikC=document.createElement('canvas');if((e.fi=(e.fi||0)+1)%2||e.fw!==w*k){if(e.fw!==w*k){e.fw=w*k;jikC.width=Math.ceil(w*k);jikC.height=Math.ceil(h*k)}const G0=g;g=jikC.getContext('2d');try{g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.clearRect(0,0,jikC.width,jikC.height);g.setTransform(k,0,0,k,0,0);g.lineCap=g.lineJoin='round';JIKU.ganz(L0,T0,z,t,{...o,fern:1})}finally{g=G0}}
 g.drawImage(jikC,x-L0,y-T0,jikC.width/k,jikC.height/k)}
/* Sein Himmel. In der letzten Runde zieht er durch die Welten aller Gegner */
let jikBg=null;function jikHimmel(){if(!jikBg){const c=document.createElement('canvas'),o=g,r=rng(5);c.width=1200;c.height=600;g=c.getContext('2d');try{g.globalCompositeOperation='lighter';for(let i=0;i<22;i++)glow(r()*1200,120+r()*420,130+r()*190,['#ff4f9f','#5f3fff','#2fc8ff'][i%3],'2c');for(let i=0;i<200;i++)dot(r()*1200,r()*560,.5+r()*r()*1.8,['#fff','#ffe9b8','#d8e8ff','#ffd6f5'][i%4])}finally{g=o}jikBg=c}
 const f=calm?0:time*5+camX*.02,h=Math.max(H,cv.height/sc),w=h*2;for(let x=-(f%w);x<W;x+=w)g.drawImage(jikBg,x,H-h,w+1,h)}
function drSky(){const e=EK,b=BOSS,w=Math.max(.72,Math.min(1.05,W/960)),x=W*.72,y=212,z=.47*w,p=gNow(),t=calm?0:time;
 if(e.st==='an')return anSky(e,x,y,z,t);
 if(p===JIK)jikHimmel();else if(p===GAL){for(let i=0;i<70;i++)dot((i*137.5+W-camX*.02%W)%W,i*61.3%430,i%7?1.1:2.1,'#fff');galPut(W*.3,170,Math.max(.8,W/1100),t*.05)}else REICH.fern();
 const f=e.st==='fin'?e.t:0,hell=Math.max(0,Math.min(1,(f-DFX)/2.2));if(hell){g.globalAlpha=hell;g.fillStyle=lin(0,0,0,H,['#2f1f8a','#a24fc0','#ff9f9a','#ffe3b0']);g.fillRect(0,-cv.height/sc,W,cv.height/sc+H);g.globalAlpha=1}
 g.save();g.translate(x,y);const n=hell?22:14;for(let i=0;i<n;i++){const a=i*TAU/n+t*.03,l=W;g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a-.05)*l,Math.sin(a-.05)*l);g.lineTo(Math.cos(a+.05)*l,Math.sin(a+.05)*l);g.closePath();fill(hell?'#fff0be'+Math.round(16+35*hell).toString(16):'#b58aff14')}g.restore();
 /* Taucht sein Körper gerade auf der Strecke auf, ist er am Himmel blasser */
 let da=0;if(e.st==='br')for(const o of L.obs)if(!o.gone&&(o.t==='leib'||o.t==='jagd')){const u=eta(o);if(u>-.4&&u<1.1)da=1}const M=drPose(e,t);e.bl=(e.bl||0)+(da-(e.bl||0))*.08;
 const cast=e.ab?Math.min(1,e.ab.t/ABW)*(e.ab.t<ABW+.5?1:0):0;
 if(hell){glow(x,y,330*w,'#fff3c8','aa');g.globalAlpha=Math.max(0,1-e.t+DFX);}
 const qy=spY();g.globalAlpha=1-.4*e.bl;g.save();if(!calm&&!f){g.translate(0,y+68*(1-qy));g.scale(1,Math.abs(qy)<.06?.06:qy);g.translate(0,-y)}drMal(x,y+(hell?-6*hell:0),z*(1+.04*hell),t,{h:Math.max(0,b.hurt||0),wut:e.fu&&!f?1:0,ur:f>DFX?(f-DFX)*2:t,fast:e.zs||f?.35:ekEnv('hast')?3:.5,heil:f>DFH?1:0,M,au:e.zs?1:Math.max(cast,f>15.4?.8:0)});g.restore();if(M.was==='einatmen')for(let i=0;i<16;i++){const q=(time*1.6+i*.37)%1,a=i*2.4,d=(1-q)*W*.42;g.globalAlpha=q;dot(x-700*z+Math.cos(a)*d,y+Math.sin(a)*d*.7,3.4-2*q,i%2?'#c46bff':'#fff')}g.globalAlpha=1;
 if(f>DFH&&f<DFX)glow(x,y,60+260*((f-DFH)/(DFX-DFH))**2,'#fff3c8','ee');
 /* Unten wird es ruhiger, damit man die Strecke gut sieht */
 const pal=PAL[p]||PAL[JIK],v=g.createLinearGradient(0,200,0,H),c=hell?'#a24fc0':pal[1];v.addColorStop(0,c+'00');v.addColorStop(.5,c+(hell?'66':'99'));v.addColorStop(1,c+(hell?'88':'dd'));g.fillStyle=v;g.fillRect(0,200,W,H-200);return true}
/* Ankunft: erst nur Sterne, dann ein Umriss mit einem offenen Auge, dann steht er in vollem Licht da */
function anSky(e,x,y,z,t){const lang=e.wo.length>2,k=e.t,u=(a,b)=>Math.max(0,Math.min(1,(k-a)/b)),a=lang?u(1.2,3):u(.1,.9),v=lang?u(12.6,2.2):u(3.2,1.2);g.fillStyle='#04010f';g.fillRect(0,-cv.height/sc,W,cv.height/sc+H);g.globalAlpha=.25+.75*v;jikHimmel();g.globalAlpha=1;
 const bl=lang&&k>7.4&&k<8?(8-k)/.6:0;if(a){g.globalAlpha=a;glow(x,y,260,'#4a1fa8','99');JIKU.ganz(x,y+(1-a)*50,z,t,{dk:1,au:lang?u(2.8,.35):1});g.globalAlpha=1}
 if(v||bl){g.globalAlpha=Math.max(v,bl*.85);JIKU.ganz(x,y,z,t,{M:drPose(e,t),h:Math.max(0,BOSS.hurt||0),ur:t,fast:.35+3*(1-v),au:.7});g.globalAlpha=1}
 const q=g.createLinearGradient(0,230,0,H);q.addColorStop(0,'#04010f00');q.addColorStop(1,'#04010fdd');g.fillStyle=q;g.fillRect(0,230,W,H-230);return true}
/* Seine Angriffe */
function riftBild(x,y,a,b,c='#ff8ad8'){glow(x,y,a*1.7,c,'88');g.beginPath();g.ellipse(x,y,a,b,0,0,TAU);fill('#07010f');ink(c,4);g.beginPath();g.ellipse(x,y,a*.82,b*.72,0,0,TAU);ink('#fff',1.6)}
function drObs(o){const u=eta(o),y=o.y,q=box(o),rd=camX+W-26,wo=Math.sin(time*9)*4;if(o.t!=='stein'&&u>1.9)return;
 if(o.t==='leib'){const k=komF(o),x=o.x,w=o.w,off=time*760;
  if(o.hi){g.globalAlpha=.3+.2*k+.15*Math.sin(time*16);g.beginPath();g.ellipse(x+w/2,y,w/2,7,0,0,TAU);fill('#ff8ad8');g.globalAlpha=1;if(u>-.1&&(x<rd||u<1))pfeile(Math.min(x+12,rd),y+wo,1);if(k<=0)return;if(k>=1&&!o.hit){o.hit=1;sfx('leib')}const m=q.y+50;JIKU.wurm([[x-210,m-420,60],[x-70,m-120,84],[x+4,m-6,92],[x+w*.5,m,94],[x+w-4,m-6,92],[x+w+90,m-120,84],[x+w+260,m-420,60]],72,off);return}
  const s=o.h2*.62,m=y-o.h2*k+s*.5+4;for(const d of[-1,1])riftBild(x+w/2+d*(w/2+4),y+2,26*Math.min(1,k*2+.4),7);if(u>-.1&&(x<rd||u<1))pfeile(Math.min(x+w/2,rd),y+wo-(k>.4?26:0),0);if(k<=0)return;if(k>=1&&!o.hit){o.hit=1;sfx('leib')}
  g.save();g.beginPath();g.rect(x-90,y-260,w+180,264);g.clip();JIKU.wurm([[x-20,y+60,s*.9],[x-4,y-4,s],[x+w*.24,m+3,s],[x+w*.5,m,s],[x+w*.76,m+3,s],[x+w+4,y-4,s],[x+w+20,y+60,s*.9]],40,off);g.restore();return}
 if(o.t==='jagd'){if(u>-.1&&(o.x<rd||u<1))pfeile(Math.min(o.x,rd),y+wo,o.hi);if(!o.hit&&u<1.1){o.hit=1;sfx('jagd')}const x=q.x+24,l=q.w,m=o.hi?y-94:y-29,s=o.hi?84:46,f=(i)=>Math.sin(time*9+i*1.3)*(o.hi?6:3);
  g.globalAlpha=.5;for(let i=0;i<6;i++){g.beginPath();g.moveTo(x+40+i*70,m-s*.7+i*17%s);g.lineTo(x+140+i*70,m-s*.7+i*17%s);ink(i%2?'#7fe8ff':'#ff8ad8',3)}g.globalAlpha=1;
  JIKU.wurm([[x+14,m,s*.8],[x+l*.25,m+f(1),s],[x+l*.5,m+f(2),s],[x+l*.75,m+f(3),s*.8],[x+l,m+f(4),s*.42],[x+l+60,m-6,6]],30,-time*500);const z=o.hi?.46:.27;g.save();g.translate(x+(o.hi?44:26),m+(o.hi?4:0));g.scale(z,z);JIKU.haupt(EK?.fu?1:0,calm?.5:.3+.7*Math.max(0,Math.min(1,(.8-u)/.4)),time,[-1,o.hi?.6:0]);g.restore();return}
 if(o.t==='echo'){const x=echX(o),hi=o.hi,k=Math.max(0,Math.min(1,(1.9-u)*4));if(hi!=null&&u>-.1&&(o.x<rd||u<1))pfeile(Math.min(o.x,rd),y+wo,hi);
  g.save();g.globalAlpha=k*.55;glow(x,y-(hi?90:24),62,'#7fe8ff','99');g.globalAlpha=k;for(let i=3;i>=0;i--){g.save();g.globalAlpha=k*[1,.45,.28,.14][i];g.translate(x+i*22,hi?y-74:y);g.scale(-1,1);figure({...dress({}),x:0,y:0,h:hi===false?28:52,ground:!hi,run:time*13,vy:hi?-120:0,combo:0,c:'#7fe8ff',f:P[0].f,o:{},hat:0},g.globalAlpha);g.restore()}g.restore();
  if(hi){g.globalAlpha=k*.8;g.beginPath();g.ellipse(x,y-94,30,60,0,0,TAU);ink('#7fe8ff',2.5);g.globalAlpha=1}else if(hi===false){g.globalAlpha=k*.8;g.beginPath();g.ellipse(x,y-16,38,24,0,0,TAU);ink('#7fe8ff',2.5);g.globalAlpha=1}return}
 if(o.t==='stein'){const k=steF(o),x=o.x,w=o.w,c=x+w/2;if(x>camX+W+80)return;if(k<1){g.globalAlpha=.55+.3*Math.sin(time*10);if(o.hi){g.setLineDash([7,6]);rr(x,y-150,w,112,12);ink('#7fe8ff',2.5);g.setLineDash([])}else{g.beginPath();g.ellipse(c,y,w*.62,8,0,0,TAU);ink('#ffcf6a',3.5)}g.globalAlpha=1}
  if(k>0&&k<1)for(let i=0;i<3;i++){g.globalAlpha=.4-i*.1;g.beginPath();g.moveTo(x+6,q.y+8);g.lineTo(c,q.y-90-i*26);g.lineTo(x+w-6,q.y+8);g.closePath();fill(i?'#ff8ad8':'#ffcf6a')}g.globalAlpha=1;if(k>=1&&!o.hit){o.hit=1;puff(c,o.hi?y-60:y-6,o.hi?'#7fe8ff':'#ffcf6a',12)}
  glow(c,q.y+q.h/2,w*.95,o.hi?'#7fe8ff':'#ff8ad8','66');const h=q.h,m=q.y,S=seedQ(Math.round(x)%97,3.1);poly(x,m+h*.72,x-2,m+h*.34,x+w*.24,m+2,x+w*.66,m-3,x+w+1,m+h*.28,x+w,m+h*.74,x+w*.7,m+h,x+w*.26,m+h);fill(lin(x,m,x+w,m+h,o.hi?['#c8f8ff','#4f7fe8','#1c1a5a']:['#ffb0e0','#8a3fd0','#24105f']));ink('#07040f',3);
  g.beginPath();g.moveTo(x+w*.2,m+h*.3);g.lineTo(x+w*.45,m+h*.5);g.lineTo(x+w*.38,m+h*.8);g.moveTo(x+w*.45,m+h*.5);g.lineTo(x+w*.8,m+h*.4);ink('#ffffffaa',2);dot(c,m+h*.5,Math.min(w,h)*.26,'#07040f');g.beginPath();g.arc(c,m+h*.5,Math.min(w,h)*.2,0,TAU);ink('#ffcf6a',2.4);g.beginPath();g.moveTo(c,m+h*.5);const a=k?time*20:S*6;g.lineTo(c+Math.cos(a)*w*.15,m+h*.5+Math.sin(a)*w*.15);ink('#fff3c8',2.2)}}
/* Über der Strecke: der Riss, der die Welt umklappt, und die stehende Zeit */
function drFront(e,p){const top=-cv.height/sc,all=cv.height/sc+H,a=e.ab;if(e.zs){g.fillStyle='#78c8ff21';g.fillRect(0,top,W,all);for(let i=0;i<3;i++){g.globalAlpha=.3;g.beginPath();g.arc(W*.72,212,130+i*110,0,TAU);ink('#c8f3ff',2)}g.globalAlpha=1;const v=g.createRadialGradient(W/2,H/2,H*.5,W/2,H/2,Math.max(W*.7,H*.7));v.addColorStop(0,'#7fd8ff00');v.addColorStop(1,'#7fd8ff55');g.fillStyle=v;g.fillRect(0,top,W,all)}
 if(e.wa>0){g.globalAlpha=e.wa*2;g.beginPath();g.arc(W*.72,212,(.35-e.wa)*W*2.4,0,TAU);ink('#fff3c8',10);g.globalAlpha=1}
 if(a&&(a.k==='kippe'||a.k2==='kippe')){const l=AB.kippe[1],s=a.t<ABW?ABW-a.t:a.t-ABW>l-ABW-.1&&a.t-ABW<l-.34?l-.34-(a.t-ABW):-1;if(s>=0){const x=p.x-camX+s*W*.8,r=q=>{g.beginPath();for(let i=0;i<=12;i++)g.lineTo(x+(i%2?1:-1)*(9+5*Math.sin(i*5))+Math.sin(time*14+i)*3,top+all*i/12);ink(q[0],q[1])};glow(x,H*.5,190,'#ff8ad8','77');r(['#ff8ad8aa',26]);r(['#7fe8ff',11]);r(['#fff',5])}}}
/* Anzeige */
function drHud(e,sm){if(e.st==='an'||e.st==='fin')return;const x=sm?W-18:W/2,y=sm?90:28,al=sm?'right':'center',l=(e.st==='br'?3:2)-e.k;for(let i=0;i<3;i++){herz(30+i*32,100,11,i<e.hp?'#ff4a5f':'#3a1a3a');if(i<e.hp)dot(26+i*32,95,2.6,'#ffd6dc')}
 txt('Jikuryu',x,y,sm?17:20,DRC,al);for(let i=0;i<3;i++){star(sm?W-74+i*24:W/2-26+i*26,y+18,10,4.6,5);fill(i<l?e.fu?'#ff6fb8':'#c99bff':'#2a1160');ink('#14041f',2)}
 if(count>0){const l=W<700;txt(['Runde 1: Der Körper','Runde 2: Die Zeit','Runde 3: Der Raum'][e.k],W/2,l?92:84,l?26:34,DRC,'center');const q=e.neu?e.hp===2?'Er dreht die Zeit zurück. Noch zwei Herzen!':'Er dreht die Zeit zurück. Dein letztes Herz!':['Drei Herzen, und deine Powerups müssen für alles reichen','Hängende Steine fallen, sobald die Zeit weiterläuft','Beim Riss kippt die Welt. Spring wie immer!'][e.k];txt(q,W/2,l?232:236,l?16:22,e.neu?'#ff8a9a':'#7fe8ff','center')}}
/* Sein Ende als kleiner Film, davor die Ankunft */
function drFilm(){const e=EK,t=e.t,sm=W<700;if(e.st==='an'){balken(t+.6,e.ae);const l=e.wo;filmWort(l,t,e.ae,l.length>2&&t<14.2?'???':'Jikuryu',DRC,l.length>2?3.2:3);if(save.dr.n>1&&t>1)txt('Springen: gleich kämpfen',W/2,H-16,14,DRC,'center');if(e.fl>0){e.fl-=1/50;g.fillStyle='rgba(255,240,255,'+Math.max(0,Math.min(1,e.fl*1.2))+')';g.fillRect(0,-cv.height/sc,W,cv.height/sc+H)}return}
 balken(t,DFE);filmWort(DFW,t,DFH,'Jikuryu',DRC,3);
 if(t>DFX+1){const k=Math.min(1,(t-DFX-1)/.45),z=(sm?.56:1)*(1+.5*(1-k)**2);g.globalAlpha=k*Math.min(1,Math.max(0,DFE-.3-t)*3);txt('Du bist der wahre Runner!',W/2,140,56*z,'#ffe08a','center');if(t>DFX+2)txt('+'+tsd(e.win)+' Funken',W/2,184,sm?26:34,'#fff3e2','center');if(t>DFX+2.9)txt('Zeit: '+brZeit(e.tt)+(e.rec?', deine beste!':''),W/2,218,sm?19:24,'#7fe8ff','center');if(e.set&&t>DFX+3.8)txt('Du trägst jetzt seine Kraft: Das Drachen-Set von Jikuryu!',W/2,256,sm?14:27,DRC,'center');if(t>DFX+6)txt('„Lauf weiter. Ich bin in jeder Sekunde bei dir.“',W/2,sm?292:300,sm?16:26,'#fff3e2','center');g.globalAlpha=1}
 if(save.dr.w>1&&t>2&&t<DFX)txt('Springen: Szene überspringen',W/2,H-16,14,DRC,'center')}
/* Marionetten: alte Bosse aus goldenem Licht an langen Fäden. Sie lösen sich vor dem Läufer auf und treffen nie */
function marion(q,k){const l=q.k-3,z=[1.05,.8,.62][l],y=q.y-(calm?0:Math.abs(Math.sin(time*4+q.x))*10);g.save();g.globalAlpha=Math.max(0,k)*.6;g.beginPath();for(const u of[-16,0,16]){g.moveTo(q.x+u*.5,-200);g.lineTo(q.x+u,y-46)}ink('#ffe9a8',1.4);g.restore();g.save();g.translate(q.x,y);g.scale(-z,z);g.globalAlpha=1;const o=g.globalAlpha;dot(0,-34,44,'rgba(255,215,107,'+Math.max(0,.25*k)+')');if(k>.4)bossFig({l,x:0,y:0,run:time*7});g.restore();g.globalAlpha=o}
/* Wie stark das Bild gerade zusätzlich wackelt */
const brBeb=()=>{const e=EK;if(e?.dr&&!calm&&mode==='play')return ekEnv('beben')*.75+(e.wa>0?e.wa*2:0)+(e.st==='fin'?e.t<1?1-e.t:e.t>DFX&&e.t<DFX+1?DFX+1-e.t:0:0);if(calm||!e?.br||mode!=='play')return 0;const t=e.t;return ekEnv('beben')*.75+(e.st==='dark'&&t>5.6&&t<6.6?(6.6-t)*.8:0)+(e.st==='gate'&&e.k===5&&t>4&&t<5.4?(5.4-t)*.9:0)+(e.st==='fin'?t<1?1-t:t>FEX&&t<FEX+1?(FEX+1-t)*.8:0:0)};
/* Sozorus Fähigkeiten über der Strecke */
function brFront(e,p){const s=ekEnv('schoepf'),f=ekEnv('feder'),b=ekEnv('beben'),top=-cv.height/sc,all=cv.height/sc+H;
 if(s){const x=p.x-camX+Math.max(390,W*.46)+(1-s)*W*.6,q=Math.min(190,W*.2),v=g.createLinearGradient(x,0,x+q,0);v.addColorStop(0,'#fff3d600');v.addColorStop(.35,'#ffe9b8aa');v.addColorStop(1,'#fff3d6f4');g.fillStyle=v;g.fillRect(x,top,W-x+1,all);
  for(let i=0;i<26;i++){const u=(time*(.5+i%4*.16)+i*.31)%1;g.globalAlpha=(1-u)*s;g.save();g.translate(x+30+i*47%q-u*46,(i*73+20)%H);g.rotate(time*2+i);star(0,0,7*(1-u)+2,2.4,4);fill(i%2?'#ffb52e':'#fff');g.restore()}g.globalAlpha=1}
 if(f){g.fillStyle='rgba(150,235,255,'+.13*f+')';g.fillRect(0,top,W,all);for(let i=0;i<24;i++){const u=(time*(.25+i%4*.08)+i*.37)%1;g.globalAlpha=(1-u)*f*.8;dot((i*131-camX*.3%W+W*2)%W,H-u*H*1.1,2+i%3*1.4,'#dff8ff')}g.globalAlpha=1}
 if(b){const v=g.createRadialGradient(W/2,H/2,H*.45,W/2,H/2,Math.max(W*.72,H*.7));v.addColorStop(0,'#ff5a1f00');v.addColorStop(1,'rgba(255,90,31,'+.4*b+')');g.fillStyle=v;g.fillRect(0,top,W,all)}}
/* Spiegelwelt: goldener Rahmen und Risse an den Kanten, solange alles andersherum läuft */
function spRand(s){const k=(1-s)/2,top=-cv.height/sc,all=cv.height/sc+H,w=W/2*(1-Math.abs(s));for(const d of[0,1]){const x=d?W-w:w,q=d?-1:1,n=Math.min(46,W*.05),v=g.createLinearGradient(x,0,x+q*n,0);g.globalAlpha=k;v.addColorStop(0,'#fff3c899');v.addColorStop(1,'#fff3c800');g.fillStyle=v;g.fillRect(d?x-n:x,top,n,all);g.beginPath();for(let i=0;i<=9;i++)g.lineTo(x+q*(i%2?12:4)*(1+.3*Math.sin(i*7)),top+all*i/9);g.globalAlpha=k;ink('#7a4a12',5);ink('#fffdf0',2);g.globalAlpha=1}}
/* Sozorus Angriffe. Die rollende Welt wird je Gestalt einmal gemalt und dann nur gedreht */
const kugB={};function kugBild(zo){if(kugB[zo])return kugB[zo];const c=document.createElement('canvas'),q=c.getContext('2d'),o=g;c.width=c.height=200;q.translate(100,100);q.scale(2,2);q.lineJoin=q.lineCap='round';g=q;try{GOD.welt(0,0,35,zo?1:0);q.beginPath();q.arc(0,0,35,0,TAU);ink('#14041f',4.5);ink(zo?'#ffcf5a':'#fff3c8',1.8);if(!zo){q.beginPath();q.arc(0,0,33,-.9,2.1);q.moveTo(-7,-33);q.ellipse(6,0,16,33,0,-1.6,1.6);ink('#fff6dc',1.4)}}finally{g=o}return kugB[zo]=c}
function pfeile(x,y,hi){for(const d of[0,13]){const e=hi?y-34+d:y-86-d;g.beginPath();if(hi){g.moveTo(x-13,e);g.lineTo(x,e+10);g.lineTo(x+13,e)}else{g.moveTo(x-13,e);g.lineTo(x,e-10);g.lineTo(x+13,e)}ink('#0a0420',8);ink(hi?'#ffb52e':'#7ff0d2',4.5)}}
function godObs(o){const u=eta(o),y=o.y,zo=L.l===8,q=box(o),rd=camX+W-26;if(u>1.9)return;
 if(o.t==='kugel'){if(u>-.1&&(o.x<rd||u<1))pfeile(Math.min(o.x,rd),y+Math.sin(time*9)*4,0);const x=q.x+29,v=y-35;if(!o.hit&&u<1.7){o.hit=1;sfx('drum')}g.globalAlpha=.4;g.beginPath();g.ellipse(x,y+1,36,6,0,0,TAU);fill('#05010d');for(let i=0;i<5;i++){const k=(time*2.6+i/5)%1;g.globalAlpha=(1-k)*.7;dot(x+34+k*70,y-6-k*24*(i%2+.4),5-k*3,zo?'#ff8a2e':'#fff3c8')}g.globalAlpha=1;if(zo)glow(x,v,62,'#ff5a1f','88');g.save();g.translate(x,v);g.rotate(-time*7);g.drawImage(kugBild(+zo),-50,-50,100,100);g.restore();return}
 /* Hand: Handfläche nach unten, die Finger zeigen zum Läufer, der Arm kommt schräg vom Himmel */
 const k=komF(o),x=q.x,w=o.w,b=q.y+q.h,A=zo?['#5a3a40','#1c1016','#ff8a2e']:['#fffdf6','#e2c79a','#c9a068'],O=zo?'#050205':'#6a4218';
 g.globalAlpha=.3+.25*k+.15*Math.sin(time*16);g.beginPath();g.ellipse(x+w/2,y,w/2*(1.25-.25*k),7,0,0,TAU);fill(zo?'#ff5a1f':'#ffd76b');g.globalAlpha=1;if(u>-.1&&(x<rd||u<1))pfeile(Math.min(x+12,rd),y+Math.sin(time*9)*4,1);if(k<=0)return;if(k>=1&&!o.hit){o.hit=1;sfx('drum');puff(x+w/2,b,zo?'#ff8a2e':'#ffe9a8',14)}
 g.save();g.translate(x,b);const arm=()=>{g.beginPath();g.moveTo(w*.72,-16);g.quadraticCurveTo(w*.95,-120,w+120,-620);g.lineTo(w+230,-620);g.quadraticCurveTo(w+60,-150,w+8,-14);g.closePath()};if(zo)glow(w*.5,-30,w*.6,'#ff5a1f','66');else glow(w*.5,-30,w*.6,'#ffe9a8','66');arm();fill(lin(0,-620,0,0,[A[1]+'00',A[1],A[0]]));ink(O,3);
 poly(w*.86,-96,w+56,-132,w+72,-98,w*.94,-62);fill(zo?'#ff8a2e':'#ffcf3f');ink(O,3);
 const f=w*.46;for(let i=3;i>=0;i--){const h=i*9,l=-[4,0,8,22][i];g.beginPath();g.moveTo(f+20,-h-18);g.lineTo(f*.45,-h-20);g.quadraticCurveTo(-l*.6,-h-20,-l,-h-8);g.quadraticCurveTo(-l+2,-h,-l+14,-h);g.lineTo(f+20,-h);g.closePath();fill(lin(0,-h-20,0,-h,[A[0],A[1]]));ink(O,2.6);if(zo)poly(-l-1,-h-5,-l-15,-h-2,-l+4,-h-14),fill('#ff8a2e'),ink(O,1.6)}
 g.beginPath();g.moveTo(f-6,0);g.lineTo(w*.92,0);g.quadraticCurveTo(w+6,-4,w+4,-30);g.quadraticCurveTo(w*.95,-64,w*.72,-62);g.quadraticCurveTo(f+4,-58,f-10,-36);g.closePath();fill(lin(0,-62,0,0,[A[0],A[1]]));ink(O,3);g.beginPath();g.moveTo(f+16,-30);g.lineTo(f+34,-22);g.lineTo(f+46,-34);g.lineTo(f+70,-24);g.moveTo(w*.7,-50);g.lineTo(w*.78,-34);g.lineTo(w*.73,-20);ink(zo?'#ff7a1f':'#e0a432',2.6);dot(w*.72,-32,9,O);dot(w*.72,-32,7,zo?'#ffcf3f':'#ffb52e');dot(w*.72,-32,2.6,O);g.fillStyle=zo?'#ffb52e':'#ffd76b';g.fillRect(10,-1.5,w-18,3);g.restore()}
/* Anzeige: welcher Boss gerade dran ist, und die Herzen */
function herz(x,y,z,c){g.beginPath();g.moveTo(x,y+z*.9);g.bezierCurveTo(x-z*1.5,y-z*.1,x-z*.9,y-z*1.1,x,y-z*.35);g.bezierCurveTo(x+z*.9,y-z*1.1,x+z*1.5,y-z*.1,x,y+z*.9);g.closePath();ink('#14041f',4);fill(c)}
function brHud(e,sm){const b=BOSS,k=e.k,x=sm?W-18:W/2,y=sm?90:28,al=sm?'right':'center';for(let i=0;i<3;i++){herz(30+i*32,100,11,i<e.hp?'#ff4a5f':'#3a1a3a');if(i<e.hp)dot(26+i*32,95,2.6,'#ffd6dc')}
 if(e.st==='dark')return;txt(BSN[b.l],x,y,sm?17:20,BC[b.l],al);
 if(k<3)txt(b.won?'Besiegt!':b.out?'Gestürzt!':tsd(mOf(b))+' m',x,y+20,sm?14:15,b.won?'#7ff0d2':'#fff3e2',al);
 if(k>3){const l=e.st==='br'?7-k:6-k;for(let i=0;i<3;i++){star(sm?W-74+i*24:W/2-26+i*26,y+18,10,4.6,5);fill(i<l?k===6?'#ff7a3a':'#ffd76b':'#2a1160');ink('#14041f',2)}}
 if(count>0){const l=W<700;txt(k<4?'Boss '+(k+1):['Runde 1 von 3','Runde 2 von 3','Runde 3 von 3'][k-4],W/2,l?92:84,l?26:34,BC[b.l],'center');if(!k&&e.hp===3)txt('Deine Powerups müssen für alle Bosse reichen',W/2,l?232:236,l?17:22,'#7ff0d2','center');if(e.hp<3)txt(e.hp===2?'Noch zwei Herzen':'Dein letztes Herz!',W/2,l?232:236,l?22:26,'#ff8a9a','center')}}
/* Der Unbekannte: ein Umhang aus Nachthimmel, statt eines Kopfes ein schwarzes Loch mit einem Auge. Nach dem Sturz fällt er in sich zusammen */
function bossGal(b,al){const t=flat?1.3:time,B=BOS[3],o=b.out||0,z=B.z*(o?Math.max(.02,1-o*.75):1),st=b.st||1;g.save();g.globalAlpha=al;g.translate(b.x,b.y-(o?70*Math.min(1,o):0));if(b.hurt>0&&!flat)g.translate(Math.sin(t*70)*7*b.hurt,Math.cos(t*61)*5*b.hurt);if(o)g.rotate(o*o*5);g.scale(z,z);g.lineJoin=g.lineCap='round';const hx=0,hy=-60,sw=Math.sin(t*2.2)*3,sv=Math.sin(t*2.2-1)*4;
 glow(0,-34,92,st>2?'#ff2f8a':'#8a3dff','77');glow(hx,hy,48,'#ffb0e0','88');
 for(let i=0;i<5;i++){const a=t*.5+i*TAU/5,q=30+Math.sin(t*2+i)*2;g.save();g.translate(hx+Math.cos(a)*q,hy+Math.sin(a)*q);g.rotate(a+Math.PI/2);poly(-4,5,0,-8,4,5,0,2);fill(i%2?'#ffd76b':'#a8f3ff');ink('#14041f',1.2);g.restore()}
 /* Umhang */
 const way=()=>{g.beginPath();g.moveTo(-9,-46);g.quadraticCurveTo(-27,-42,-30,-26);g.quadraticCurveTo(-24,-8,-34+sw,14);g.quadraticCurveTo(-23+sw,6,-20+sv,20);g.quadraticCurveTo(-11+sv,7,-4+sw,24);g.quadraticCurveTo(3+sw,8,12+sv,19);g.quadraticCurveTo(17+sv,5,27+sw,12);g.quadraticCurveTo(22,-10,29,-27);g.quadraticCurveTo(26,-42,9,-46);g.closePath()};
 way();fill(lin(-20,-46,20,22,['#0a0322','#2a0f66','#7a2fb8','#ff6fb8']));g.save();g.clip();g.globalAlpha=al*.5;g.beginPath();g.ellipse(-4,-12,34,8,-.6,0,TAU);fill('#5fd8ff55');g.beginPath();g.ellipse(-2,-13,20,3.6,-.6,0,TAU);fill('#ffffff77');g.globalAlpha=al;for(let i=0;i<30;i++)dot(-30+i*37%60,-42+i*23%62,i%5?.7:1.5,i%3?'#fff':'#ffe3a8');g.restore();way();ink('#e9c8ff',2);
 /* Kragen aus Splittern */
 for(const d of[-1,1])for(const[a,b2,h]of[[9,-44,15],[17,-41,17],[24,-34,14]]){poly(d*(a-4),b2+3,d*(a+5),b2-h,d*(a+4),b2+5);fill('#3a1a8a');ink('#ffd76b',1.2)}
 /* Arme mit leuchtenden Klingen */
 const c=b.cast||0;for(const d of[-1,1]){const u=d*(30+c*5),v=-24-c*20+Math.sin(t*2+d)*2;g.beginPath();g.moveTo(d*22,-34);g.quadraticCurveTo(d*36,-28,u+d*4,v);ink('#14041f',6);ink('#b58cff',3);glow(u+d*4,v,13+c*9,d<0?'#7ff0d2':'#e09bff','dd');dot(u+d*4,v,3.6+c*2,'#fff');g.beginPath();g.moveTo(u+d*4,v+3);g.quadraticCurveTo(u+d*20,v+4,u+d*15,v-19);g.quadraticCurveTo(u+d*13,v-4,u+d*4,v-3);g.closePath();fill(d<0?'#7ff0d2':'#e09bff');ink('#14041f',1.2)}
 /* Kopf: schwarzes Loch */
 g.save();g.translate(hx,hy);g.rotate(-.28);g.beginPath();g.ellipse(0,0,27,7.5,0,Math.PI,TAU);ink('#ff6fb8',5);ink('#ffe3a8',2.2);g.restore();dot(hx,hy,15.5,'#fff3d6');dot(hx,hy,13.6,'#05010d');g.save();g.translate(hx,hy);g.rotate(-.28);g.beginPath();g.ellipse(0,0,27,7.5,0,0,Math.PI);ink('#ff6fb8',5);ink('#ffe3a8',2.2);g.restore();
 g.beginPath();g.moveTo(hx-9,hy-4);g.quadraticCurveTo(hx,hy-12,hx+9,hy-4);g.quadraticCurveTo(hx,hy+4,hx-9,hy-4);fill(st>2?'#ff2f6a':'#c8f8ff');g.beginPath();g.ellipse(hx-(flat?0:2),hy-4,1.9,4,0,0,TAU);fill('#05010d');
 if(!flat)for(let i=0;i<3;i++){const a=t*(1.1+i*.2)+i*2.1,x=Math.cos(a)*(44+i*4),y=-28+Math.sin(a)*13;dot(x,y,4.4-i*.7,'#14041f');dot(x,y,3.4-i*.7,['#5fd8ff','#ff8a6b','#ffe3a8'][i])}
 g.restore();if(o&&!flat){const k=Math.min(1,o/.9);g.save();g.globalAlpha=al*(1-k);g.beginPath();g.arc(b.x,b.y-110,30+k*260,0,TAU);ink('#fff',14*(1-k)+1);g.beginPath();g.arc(b.x,b.y-110,10+k*170,0,TAU);ink('#e09bff',20*(1-k)+1);g.restore()}}
function packWeather(){const s=tex().s,F=(n,dx,vy,cb,dv=5)=>{for(let i=0;i<n;i++){const x=((i*131-camX*(.4+i%3*.12)+time*dx)%W+W)%W,y=vy<0?H+10-((i*71-time*vy*(1+i%dv*.15))%(H+30)):(i*71+time*vy*(1+i%dv*.15))%(H+30)-10;cb(x,y,i)}};
 if(s==='schnee')F(44,-18,46,(x,y,i)=>dot(x+Math.sin(time+i)*10,y,1.6+i%4*.7,'#ffffffdd'));
 if(s==='sand'){g.strokeStyle='#fff0c066';g.lineWidth=2;g.beginPath();F(22,-260,3,(x,y,i)=>{g.moveTo(x,y);g.lineTo(x+30+i%4*14,y-2)});g.stroke()}
 if(s==='zucker')F(26,-14,40,(x,y,i)=>{g.save();g.translate(x,y);g.rotate(time+i);g.fillStyle=['#ff5d8f','#ffd23f','#6fe3ff','#9b6bff'][i%4];g.fillRect(-4,-1.5,8,3);g.restore()});
 if(s==='vulkan')F(34,-24,-52,(x,y,i)=>{g.globalAlpha=.4+.6*Math.abs(Math.sin(time*3+i));dot(x+Math.sin(time*2+i)*9,y,1.4+i%3,i%2?'#ffb52e':'#ff5a1f');g.globalAlpha=1});
 if(s==='meer')F(20,0,-46,(x,y,i)=>{g.beginPath();g.arc(x+Math.sin(time*2+i)*7,y,3+i%4*1.6,0,TAU);ink('#d8fffaaa',1.6)});
 if(s==='bambus')F(16,-34,36,(x,y,i)=>{g.save();g.translate(x,y);g.rotate(time*1.2+i);g.beginPath();g.ellipse(0,0,8,2.6,0,0,TAU);fill(i%2?'#b8e07a':'#7fbf5a');g.restore()});
 if(s==='galaxie')F(26,-60,16,(x,y,i)=>{g.globalAlpha=.35+.5*Math.abs(Math.sin(time*2+i));dot(x,y,1+i%3*.7,['#fff','#e09bff','#a8f3ff'][i%3]);g.globalAlpha=1});
 if(s==='all'||s==='galaxie'){const q=time*.32,n=Math.floor(q),l=q-n;if(l<.3){const x=W*(.1+seedQ(n+3,2.3)*.7)+l*500,y=30+seedQ(n+5,1.7)*110+l*180;g.globalAlpha=1-l/.3;g.beginPath();g.moveTo(x,y);g.lineTo(x-70,y-26);g.lineCap='round';ink('#fff',3);g.globalAlpha=1}}}
/* Kleines Bild eines Packs: Himmel, Wetter und ein Dach. n ist die Kantenlänge */
function packPic(i,q,n,t){const w=W,c=camX,o=g,z=time,p=gPic;try{g=q;q.save();q.setTransform(n/540,0,0,n/540,0,0);q.beginPath();q.rect(0,0,540,540);q.clip();W=540;camX=300;gPic=i;if(t!=null)time=t;sky();weather();q.translate(-camX,0);roofDraw({x:camX-60,y:438,w:700,n:1})}finally{q.restore();W=w;camX=c;g=o;time=z;gPic=p}}
function hand2(i,p){
 if(i===10){glow(6,-24,26,'#ff9fc6','55');g.beginPath();g.moveTo(-3,8);g.quadraticCurveTo(0,-12,9,-36);g.moveTo(1,-9);g.quadraticCurveTo(-7,-15,-9,-24);g.moveTo(4,-20);g.quadraticCurveTo(12,-20,16,-26);ink(INK,5);ink('#8f5a42',2.8);const w=Math.sin(time*2)*.12;bloom(9,-37,8.6,w);bloom(-9,-25,7.6,w+.5,'#ffc9dd');bloom(16.5,-26,7,w+.9,'#ffc9dd');bloom(2,-14,6.4,w+.2);dot(-1,-3,2.6,INK);dot(-1,-3,1.7,'#ff9fc6');wink(18,-40,4,0,'#fff');wink(-14,-35,3.4,2,'#fff')}
 if(i===11){g.beginPath();g.arc(0,8,9.5,Math.PI*1.08,Math.PI*1.92);ink(INK,4.6);ink('#c9a24a',2.2);pump(0,14,10.5+Math.sin(time*6)*.3);wink(13,3,4,0,'#ffe37a');wink(-12,22,3.2,2,'#ffe37a')}
 if(i===5){poly(-7.5,-9,7.5,-9,5.5,4,-5.5,4);fill('#8fc9a8');ink();g.beginPath();g.moveTo(-6.4,-2);g.quadraticCurveTo(-3,-5,0,-2);g.quadraticCurveTo(3,1,6.4,-2);ink('#3f8f6c',1.8);g.beginPath();g.ellipse(0,-9,7.5,2.4,0,0,TAU);fill('#c98f4a');ink(INK,1.6);for(const a of[-2.5,3]){g.beginPath();for(let j=0;j<=6;j++)g.lineTo(a+Math.sin(j*1.1+time*4+a)*1.8,-13-j*2);ink('#ffffffbb',1.8)}}
 if(i===6){const w=Math.sin(time*2.5)*3;g.beginPath();g.moveTo(0,2);g.quadraticCurveTo(2,-14,-7+w,-28);ink('#fff3e2',1.4);poly(-10+w,-26,-4+w,-26,-7+w,-31);fill(p.c);ink(INK,1.4);g.beginPath();g.ellipse(-7+w,-42,11,13,0,0,TAU);fill(p.c);ink();g.beginPath();g.ellipse(-11+w,-47,2.4,4,.5,0,TAU);fill('#ffffffcc')}
 if(i===7){glow(8,-12,28,'#ffcf3f','55');const A=-2.35,B=.1;g.beginPath();g.moveTo(0,0);g.arc(0,0,27,A,B);g.closePath();fill(lin(-10,-26,24,0,['#fff3b0','#ffcf3f','#e09a22','#ffe37a']));ink();g.beginPath();g.arc(0,0,20,A,B);ink('#c1121f',3);dot(11,-13,4.6,'#c1121f');g.beginPath();for(let j=1;j<7;j++){const a=A+(B-A)*j/7;g.moveTo(0,0);g.lineTo(Math.cos(a)*27,Math.sin(a)*27)}ink('#9a5a14',1.1);dot(0,0,2.6,INK);g.beginPath();g.moveTo(0,2);g.quadraticCurveTo(-4,7,-2+Math.sin(time*6)*2,12);ink('#c1121f',2.4);wink(19,-17,4.5,0);wink(-6,-22,3.6,2)}
 if(i===8){g.beginPath();g.moveTo(-3,15);g.lineTo(5,-28);ink(INK,5);ink(lin(0,15,0,-28,['#1f8f6a','#c8fff0','#1f8f6a']),2.8);const x=7,y=-39;glow(x,y,26,'#4dffb8','99');g.beginPath();g.arc(x,y,12,-.6,Math.PI+1.15);g.arc(x+2,y-4,9,Math.PI+.75,-.25,true);g.closePath();fill(lin(x-10,y-10,x+8,y+12,['#f2fffa','#7dffce','#1fae7c']));ink();const b=y-5+Math.sin(time*3)*1.5;glow(x+2,b,10,'#eafff6');dot(x+2,b,4.2,'#0b5f4a');dot(x+2,b,3.2,'#b6ffe2');dot(x+1,b-1,1.1,'#fff');wink(x-13,y-9,4,0,'#c8ffe6');wink(x+16,y+4,3.6,1,'#c8ffe6');wink(x+10,y-16,4,3,'#c8ffe6')}
 if(i===9){g.save();g.rotate(.62);glow(0,-28,30,'#ff4a1f','aa');for(let j=0;j<5;j++)blaze(-4.5+(j%2)*2,-9-j*8,9,13-j,j*2.3,['#e0243a','#ff8a2d']);
  g.beginPath();g.moveTo(-3.6,-5);g.quadraticCurveTo(-5,-30,4,-51);g.quadraticCurveTo(6,-28,3.8,-5);g.closePath();fill(lin(-4,0,5,0,['#ff3a1f','#ffd76b','#fffdf0']));ink();g.beginPath();g.moveTo(.6,-8);g.quadraticCurveTo(0,-28,3,-43);ink('#c1121f',1.3);
  g.beginPath();g.moveTo(-10,-7);g.quadraticCurveTo(0,-2,10,-7);g.lineTo(8,-1);g.quadraticCurveTo(0,1,-8,-1);g.closePath();fill(lin(-10,0,10,0,GOLD));ink(INK,1.5);dot(0,-3.4,2,INK);dot(0,-3.4,1.4,'#ff2747');rr(-2.4,-1,4.8,13,2);fill('#3a0d18');ink(INK,1.2);g.beginPath();for(const y of[2,5.5,9]){g.moveTo(-2,y);g.lineTo(2,y+2)}ink('#ffcf3f',1.2);dot(0,13,2.6,'#ffcf3f');wink(3,-46,6,0);g.restore()}}
function shoe2(i){
 if(i===4){g.beginPath();g.moveTo(-5.5,-13);g.lineTo(3.5,-13);g.lineTo(3.5,-5);g.quadraticCurveTo(12,-4,12,2);g.lineTo(-5.5,2);g.closePath();fill('#ffd23f');ink(INK,1.6);rr(-6,1,18.5,3,1);fill('#c98a2a');ink(INK,1);rr(-6,-14,10,3,1.4);fill('#fff0b8');ink(INK,1)}
 if(i===5){for(const x of[-3.5,5])poly(x,1,x+4,1,x+3.4,8,x+.6,8),fill('#c9801a'),ink(INK,1.2);rr(-7,-2.5,19,4.5,1.8);fill(lin(0,-3,0,2,['#fff3b0','#ffcf3f','#e09a22']));ink(INK,1.4);g.beginPath();g.moveTo(-2,-2);g.quadraticCurveTo(2,-8,6,-6);g.quadraticCurveTo(8,-4,9,-2);ink(INK,4);ink('#c1121f',2.4);dot(5.4,-6,1.6,'#fff');wink(11,-4,4,1)}
 if(i===6){glow(1,-3,20,'#ff5a1f','aa');for(let j=0;j<3;j++){g.save();g.translate(-5,-1-j*3.2);g.rotate(-1.35);blaze(0,0,6,15-j*2,j*2+1);g.restore()}
  g.beginPath();g.moveTo(-6,-11);g.lineTo(3,-12);g.quadraticCurveTo(4,-6,9,-5);g.quadraticCurveTo(14,-4,14,0);g.lineTo(-6,0);g.closePath();fill(lin(-6,-10,12,2,['#2b0a14','#7a0f1f','#e0243a']));ink(INK,1.6);poly(-3,-2,2,-8,2,-4.6,7,-4.4,1,-.8,1,-3);fill('#ffcf3f');rr(-7,-.6,22,4.4,2);fill(lin(-7,0,15,0,['#ff3a1f','#ffcf3f','#fff6c8']));ink(INK,1.3)}}
function back2(i){
 if(i===5){rr(-19,-17,14,6,3);fill('#ff6b57');ink(INK,1.6);rr(-20,-12,16,22,5);fill('#4769b8');ink();rr(-20,-12,16,9,4);fill('#6f93dd');ink(INK,1.5);rr(-18,0,11,7,2);fill('#31498c');ink(INK,1.3);dot(-12,-4,1.6,'#ffd76b');g.beginPath();g.moveTo(-5,-9);g.quadraticCurveTo(3,-5,-4,6);ink('#31498c',2.6)}
 if(i===6){const w=Math.sin(time*7)*3,v=Math.sin(time*7-1)*4;g.beginPath();g.moveTo(0,10);g.lineTo(-7,-42);ink(INK,4.4);ink('#ffcf3f',2.4);dot(-7,-44,3,'#ffcf3f');
  g.beginPath();g.moveTo(-8,-41);g.quadraticCurveTo(-22,-45+w,-37,-35+v);g.lineTo(-52,-43+v);g.lineTo(-47,-32+v);g.lineTo(-52,-21+v);g.lineTo(-37,-28+v);g.quadraticCurveTo(-22,-20+w,-8,-23);g.quadraticCurveTo(-4,-32,-8,-41);fill(lin(-8,0,-52,0,['#fff3e2','#ff8a3d','#e0243a','#ffcf3f']));ink();
  g.beginPath();for(const[a,b]of[[-20,-38],[-20,-31],[-26,-35],[-26,-28],[-32,-32]]){g.moveTo(a,b+w*.6);g.arc(a,b+3.5+w*.6,3.5,-Math.PI/2,Math.PI/2,true)}ink('#fff3b0',1.5);dot(-13,-35,3.6,'#fff');dot(-13,-35,1.9,INK);wink(-44,-44+v,4,1);wink(-24,-46,3.4,2)}
 if(i===7){const f=Math.sin(time*26)*.1;glow(-16,-14,30,'#3dffc0','44');for(const[a,l,h,o]of[[.42,44,8.5,0],[-.12,38,7.5,1]]){g.save();g.rotate(a+(o?-f:f));g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(-l*.4,-h*1.5,-l*.85,-h);g.quadraticCurveTo(-l*1.05,-h*.1,-l*.85,h*.55);g.quadraticCurveTo(-l*.4,h*.9,0,0);fill(lin(0,0,-l,0,['#eafff8dd','#6affd0bb','#3fb8ffbb','#b58cffdd']));ink('#0b7f64',1.5);g.beginPath();g.moveTo(-2,0);g.quadraticCurveTo(-l*.5,-h*.5,-l*.9,-h*.3);for(const q of[.3,.45,.6,.75]){g.moveTo(-l*q,-h*.45);g.lineTo(-l*(q+.08),-h*.98);g.moveTo(-l*q,-h*.35);g.lineTo(-l*(q+.08),h*.5)}ink('#0b7f6499',1);dot(-l*.84,-h*.62,2,'#ffffffdd');g.restore()}wink(-33,-24,4.4,0,'#eafff8');wink(-28,1,3.6,2,'#eafff8')}
 if(i===8){g.rotate(Math.sin(time*7)*.13);glow(-20,-14,38,'#ff2a1f','88');g.beginPath();g.moveTo(1,2);g.quadraticCurveTo(-6,-26,-20,-38);g.quadraticCurveTo(-34,-38,-43,-26);g.quadraticCurveTo(-37,-19,-40,-5);g.quadraticCurveTo(-31,-9,-29,5);g.quadraticCurveTo(-21,-3,-16,11);g.quadraticCurveTo(-9,2,1,8);g.closePath();fill(lin(-6,-36,-24,10,['#3a0616','#a30f28','#ff5a1f','#ffc23f']));ink();
  g.beginPath();for(const[a,b]of[[-43,-26],[-40,-5],[-29,5],[-16,11]]){g.moveTo(-20,-37);g.quadraticCurveTo(-22,-20,a,b)}ink('#2c0510',2);g.beginPath();g.moveTo(1,4);g.quadraticCurveTo(-6,-26,-20,-38);g.quadraticCurveTo(-34,-38,-43,-26);ink(INK,5);ink('#ffcf3f',2.4);poly(-22,-37,-17,-49,-16,-36);fill('#fff3b0');ink(INK,1.3);for(let j=0;j<4;j++){const q=(time*.9+j*.27)%1;if(!flat)dot(-12-j*8,8-q*38,1.8*(1-q),'#ffcf3f')}wink(-36,-31,5,0,'#fff3b0');wink(-24,-10,4,2,'#fff3b0')}
 if(i===9){const x=-1,y=-9,R=30,o=time*.5;glow(x,y,46,'#7b5cff','77');g.beginPath();g.arc(x,y,R,0,TAU);ink(INK,6.5);ink(lin(x-R,y-R,x+R,y+R,['#fff3b0','#ffcf3f','#c9801a','#fff3b0']),3.6);for(let j=0;j<6;j++){const a=o+j*TAU/6,b=o+(j+1)*TAU/6;if(j%2===0)zap(x+Math.cos(a)*R,y+Math.sin(a)*R,x+Math.cos(b)*R,y+Math.sin(b)*R,j*3,'#fff6a8',2.2)}
  for(let j=0;j<6;j++){const a=o+j*TAU/6,u=x+Math.cos(a)*R,v=y+Math.sin(a)*R;dot(u,v,8.4,INK);dot(u,v,7,'#c1121f');dot(u,v,5.2,'#fff3e2');g.beginPath();for(let k=0;k<3;k++){const q=a+k*TAU/3;g.moveTo(u,v);g.arc(u+Math.cos(q)*1.8,v+Math.sin(q)*1.8,1.8,q,q+2.6)}ink('#7b2cff',1.6)}}}
function neck2(i){
 if(i===3){for(const d of[-1,1]){poly(0,1,d*8,-4,d*8,6);fill('#e0243a');ink(INK,1.5)}rr(-2,-1.4,4,4.8,1.4);fill('#ff8a8f');ink(INK,1.2)}
 if(i===4){for(let j=0;j<9;j++){const a=Math.PI*(.02+j*.12),u=Math.cos(a)*9.5,v=Math.sin(a)*8-1;dot(u,v,2.9,'#9a5a14');dot(u,v,2.3,j%2?'#ffe9f2':'#fff');dot(u-.7,v-.8,.8,'#fff')}poly(0,7,4.4,11.5,0,18,-4.4,11.5);fill(lin(0,7,0,18,['#fff3b0','#ffcf3f','#c9801a']));ink(INK,1.4);dot(0,12,2,'#c1121f');dot(-.6,11.4,.7,'#fff');wink(5,8,4,1)}
 if(i===5){const w=Math.sin(time*6)*4,v=Math.sin(time*6-1.2)*5;glow(-20,14,34,'#7b3cff','77');const way=()=>{g.beginPath();g.moveTo(6,-3);g.quadraticCurveTo(-14,1+w*.4,-31,10+w);g.quadraticCurveTo(-39,17+w,-47,16+v);g.quadraticCurveTo(-41,24+v,-43,33+v);g.quadraticCurveTo(-34,29+w,-29,36+w);g.quadraticCurveTo(-23,30,-16,37);g.quadraticCurveTo(-10,22,2,5);g.closePath()};way();fill(lin(2,-2,-42,32,['#120a3a','#3a1a9a','#a02ad8','#ff5fb0','#ffb86b']));g.save();g.clip();g.beginPath();g.ellipse(-22,17+w*.6,20,5,.55,0,TAU);fill('#7fe9ff44');g.beginPath();g.ellipse(-24,18+w*.6,12,2.6,.55,0,TAU);fill('#ffffff66');for(let j=0;j<16;j++){const a=-3-(j*17%41),b=2+(j*23%33);dot(a,b,j%4?.7:1.3,'#fff')}g.restore();way();ink('#ffcf3f',2);wink(-14,10,5,0);wink(-31,20+w,6,1);wink(-22,29,4,2,'#ffd6f0');dot(3,0,3.2,INK);dot(3,0,2.3,'#7fe9ff')}}
function hat(i,x,y){if(!i)return;g.save();g.translate(x,y);g.lineCap=g.lineJoin='round';hat2(i);hat3(i);g.lineWidth=2;g.strokeStyle='#2c0d22';g.beginPath();
 if(i===1){g.moveTo(-15,2);g.lineTo(0,-16);g.lineTo(15,2);g.closePath();fill('#fff3e2');g.stroke();g.beginPath();g.moveTo(0,-16);g.lineTo(0,2);g.stroke()}
 if(i===2){g.arc(0,2,11,Math.PI,TAU);g.closePath();fill('#7ff0d2');g.stroke();g.beginPath();g.arc(0,-11,4.5,0,TAU);fill('#fff3e2')}
 if(i===3){g.lineWidth=4;for(const[a,b,c]of[[-7,-10,7],[7,-10,7],[0,-14,8]]){g.beginPath();g.arc(a,b,c,0,TAU);g.stroke()}g.lineWidth=2;rr(-9,-7,18,9,2);fill('#fff');g.stroke();g.beginPath();g.arc(-7,-10,7,0,TAU);g.arc(7,-10,7,0,TAU);g.closePath();g.fillStyle='#fff';for(const[a,b,c]of[[-7,-10,7],[7,-10,7],[0,-14,8]]){g.beginPath();g.arc(a,b,c,0,TAU);g.fill()}}
 if(i===4){g.moveTo(-11,2);g.lineTo(-13,-11);g.lineTo(-5,-4);g.lineTo(0,-14);g.lineTo(5,-4);g.lineTo(13,-11);g.lineTo(11,2);g.closePath();fill('#ffd76b');g.stroke()}
 if(i===5){g.moveTo(-11,3);for(const[a,b]of[[-13,-9],[-7,-3],[-4,-16],[0,-4],[4,-16],[7,-3],[13,-9],[11,3]])g.lineTo(a,b);g.closePath();fill('#bfeaff');g.stroke();g.beginPath();g.moveTo(-4,-10);g.lineTo(-4,0);g.moveTo(4,-10);g.lineTo(4,0);g.strokeStyle='#fff';g.stroke()}
 if(i===6)for(let j=0;j<5;j++){const a=-10+j*5,b=1-Math.sin(j*Math.PI/4)*4;g.beginPath();g.arc(a,b,4,0,TAU);fill(j%2?'#fff3e2':'#ffc9dd');g.beginPath();g.arc(a,b,1.5,0,TAU);fill('#ff6b57')}
 g.restore()}
function back(i,x,y){if(!i)return;g.save();g.translate(x,y);g.lineCap=g.lineJoin='round';back2(i);back3(i);g.lineWidth=2;g.strokeStyle='#2c0d22';g.beginPath();
 if(i===1){g.rotate(-.7);rr(-16,-5,32,10,4);fill('#fff3e2');g.stroke();rr(-5,-6,10,12,2);fill('#ff6b57');g.stroke()}
 if(i===2){const w=Math.sin(time*5)*3;g.moveTo(-14,-18+w);g.lineTo(-30,-8+w);g.lineTo(-24,-30+w);g.lineTo(-6,-32+w);g.closePath();fill('#7ff0d2');g.stroke();g.beginPath();g.moveTo(-30,-8+w);g.lineTo(-6,-32+w);g.moveTo(0,0);g.lineTo(-15,-20+w);g.stroke()}
 if(i===3){const w=Math.sin(time*14)*.18;g.rotate(w);g.ellipse(-15,-9,17,10,.6,0,TAU);fill('#ffe3a8');g.stroke();g.beginPath();g.ellipse(-12,6,11,7,-.4,0,TAU);fill('#ffc9dd');g.stroke();g.beginPath();g.arc(-19,-11,3.5,0,TAU);fill('#a8446a')}
 if(i===4){g.rotate(Math.sin(time*9)*.16);glow(-18,-14,38,'#ff8a1f','88');for(const[a,b,c]of[[34,-40,'#a30f28'],[42,-29,'#e0243a'],[41,-16,'#ff5a1f'],[34,-5,'#ff9a2d'],[25,4,'#ffd76b']]){g.beginPath();g.moveTo(2,2);g.quadraticCurveTo(-a*.45,b-14,-a,b);g.quadraticCurveTo(-a*.6,b+9,2,8);g.closePath();fill(c);g.lineWidth=1.6;g.stroke();dot(-a*.86,b+1.5,1.7,'#fff6c8')}wink(-37,-30,5,0,'#fff3b0');wink(-26,-6,4,2,'#fff3b0')}
 g.restore()}
function shoe(i,x,y){if(!i)return;g.save();g.translate(x,y);g.lineCap=g.lineJoin='round';shoe2(i);shoe3(i);g.lineWidth=1.5;g.strokeStyle='#2c0d22';
 if(i===1){g.fillStyle='#c98a6a';g.fillRect(-5,0,15,3);g.fillRect(-3,3,3,4);g.fillRect(5,3,3,4);g.strokeStyle='#ff6b57';g.lineWidth=2;g.beginPath();g.moveTo(-1,0);g.lineTo(4,-4);g.lineTo(8,0);g.stroke()}
 if(i===2){rr(-5,-5,15,8,[3,6,2,2]);fill('#e8333f');g.stroke();g.fillStyle='#fff3e2';g.fillRect(-5,1,15,3)}
 if(i===3){g.beginPath();g.arc(-3,0,5,0,TAU);g.arc(3,-2,6,0,TAU);g.arc(9,0,5,0,TAU);fill('#fff')}
 g.restore()}
function hand(i,x,y,p){if(i===1)return;g.save();g.translate(x,y);g.lineCap=g.lineJoin='round';hand2(i,p);hand3(i);g.lineWidth=2;g.strokeStyle='#2c0d22';g.beginPath();
 if(!i){g.arc(2,8,17+Math.min(8,(p.combo||0)*.6),0,TAU);fill('#ffe3a844');rr(-3,2,10,12,4);fill(kc(p.c,-3,7));rr(0,5,4,6,2);fill('#fff0b8')}
 if(i===2){g.moveTo(0,0);g.arc(0,0,18,-1.9,-.1);g.closePath();fill(p.c);g.stroke();g.beginPath();for(const a of[-1.45,-1,-.55]){g.moveTo(0,0);g.lineTo(Math.cos(a)*18,Math.sin(a)*18)}g.stroke()}
 if(i===3){g.strokeStyle='#c98a6a';g.moveTo(-2,6);g.lineTo(9,-20);g.stroke();for(const[a,b,c]of[[3,-6,'#ffc9dd'],[6,-12,'#fff3e2'],[8.5,-18,'#a9dba0']]){g.beginPath();g.arc(a,b,4.2,0,TAU);fill(c)}}
 if(i===4){g.moveTo(0,4);g.lineTo(0,-28);g.stroke();g.beginPath();g.moveTo(-23,-24);g.quadraticCurveTo(0,-50,23,-24);g.closePath();fill(p.c);g.stroke();g.beginPath();for(const a of[-9,9]){g.moveTo(0,-37);g.lineTo(a,-24)}g.stroke()}
 g.restore()}
function neckwear(i,x,y){if(i<3)return;g.save();g.translate(x,y);g.lineCap=g.lineJoin='round';neck2(i);neck3(i);g.restore()}
function face(e,m,x,y){g.save();g.translate(x,y);g.lineCap=g.lineJoin='round';face2(m);face3(m);eyes2(e);eyes3(e);g.lineWidth=1.4;
 if(m===2){g.beginPath();g.moveTo(-8,-6);g.lineTo(-6,-14);g.lineTo(-1,-8);g.lineTo(5,-8);g.lineTo(9,-14);g.lineTo(10,-4);g.quadraticCurveTo(11,5,4,10);g.quadraticCurveTo(-6,6,-8,-6);fill('#fff3e2');g.strokeStyle='#2c0d22';g.stroke();g.strokeStyle='#ff6b57';g.lineWidth=2;g.beginPath();g.moveTo(-4,-2);g.lineTo(0,0);g.moveTo(9,-2);g.lineTo(5,0);g.stroke();g.beginPath();g.arc(4,7,1.6,0,TAU);fill('#2c0d22')}
 if(m===4){glow(3,-3,26,'#ff3a1f','88');for(let j=0;j<3;j++){g.save();g.translate(-7,-5+j*5);g.rotate(-1.2);blaze(0,0,6,13,j*2);g.restore()}g.lineWidth=1.4;g.strokeStyle='#2c0d22';g.beginPath();g.moveTo(-6,-7);g.quadraticCurveTo(-14,-12,-12,-19);g.quadraticCurveTo(-5,-15,0,-9);g.lineTo(7,-7);g.quadraticCurveTo(16,-2,15,4);g.lineTo(5,9);g.quadraticCurveTo(-7,8,-6,-7);fill('#e0243a');g.stroke();g.beginPath();g.moveTo(4,4);g.lineTo(15,3);g.lineTo(12,7);g.lineTo(10,4);g.lineTo(7,8);g.closePath();fill('#fff');g.beginPath();g.arc(4,-2,2.6,0,TAU);fill('#ffd76b');g.beginPath();g.arc(5,-2,1.1,0,TAU);fill('#2c0d22');g.strokeStyle='#ffd76b';g.lineWidth=1.6;g.beginPath();g.moveTo(13,0);g.quadraticCurveTo(21,-1,20,-8);g.stroke()}
 if(m===1){g.beginPath();g.arc(4,2,5,.1,Math.PI-.3);g.closePath();fill('#fff')}
 if(m===3){g.strokeStyle='#ffe3cf';g.lineWidth=2.4;g.beginPath();g.moveTo(-3,5);g.quadraticCurveTo(1,1,4,4);g.quadraticCurveTo(7,1,11,5);g.stroke()}
 if(e===1){g.strokeStyle='#fff0b8';for(const a of[1,8]){g.beginPath();g.arc(a,-2,3.1,0,TAU);g.stroke()}}
 if(e===2)for(const a of[1,7.5]){g.beginPath();g.arc(a,-2,3.3,0,TAU);fill('#fff');g.beginPath();g.arc(a+1,-2,1.5,0,TAU);fill('#2c0d22')}
 if(e===3){g.strokeStyle='#ff6b57';g.beginPath();g.moveTo(-8,-6);g.lineTo(9,-2);g.stroke();g.beginPath();g.arc(5,-2,3.6,0,TAU);fill('#ff6b57')}
 if(e===4)for(const a of[0,8]){g.beginPath();for(let j=0;j<10;j++){const q=j%2?2:4.6,w=j*Math.PI/5-Math.PI/2;g.lineTo(a+Math.cos(w)*q,-2+Math.sin(w)*q)}g.closePath();fill('#ffd76b')}
 g.restore()}
/* Schöpfer-Skin: der Läufer aus Porzellan, mit Gold geflickt, dazu ein drittes Auge */
function porz(hip,neck,head,legs,arms,o){const k=flat?1:.75+.25*Math.sin(time*3);g.beginPath();for(const l of[...legs,...arms]){const[a,b]=l,u=[(a[0]+b[0])/2,(a[1]+b[1])/2];g.moveTo(a[0]-1.6,a[1]-1.6);g.lineTo(a[0]+1.4,a[1]+.4);g.lineTo(u[0]-1,u[1]+1)}const m=[(hip[0]+neck[0])/2,(hip[1]+neck[1])/2];g.moveTo(m[0]-1.8,m[1]-5);g.lineTo(m[0]+1.6,m[1]-1);g.lineTo(m[0]-1.4,m[1]+3);g.lineTo(m[0]+1,m[1]+7);ink('#e0a432',1.5);dot(...hip,2,'#e0a432');
 const[x,y]=head;g.beginPath();g.moveTo(x-8,y-3);g.lineTo(x-4.4,y-1.6);g.lineTo(x-5.4,y+2);g.lineTo(x-2,y+6);g.moveTo(x-4.4,y-1.6);g.lineTo(x-2.4,y-5);ink('#e0a432',1.3);if(!o.e&&!o.m){g.beginPath();g.arc(x+1,y-.4,2,.2,Math.PI-.2);g.moveTo(x+8,y);g.arc(x+6.4,y-.4,1.6,.2,Math.PI-.2);g.moveTo(x+2.6,y+5);g.lineTo(x+6,y+4.6);ink('#5a3a1a',1.2)}
 glow(x+3.6,y-4.6,11,'#ffb52e',k>.8?'cc':'88');g.beginPath();g.moveTo(x+3.6,y-8.4);g.quadraticCurveTo(x+6.4,y-4.8,x+3.6,y-1.6);g.quadraticCurveTo(x+.8,y-4.8,x+3.6,y-8.4);fill('#ffb52e');ink('#7a4a12',.9);dot(x+3.6,y-5,1,'#3a1405')}
/* Raumzeit-Skin: Drachenhaut mit goldenem Bauch, Schuppen, Sternen und einem Drachenauge */
function schupp(hip,neck,head,legs,arms,o){const t=flat?.6:time,an=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k];g.lineCap='round';g.beginPath();g.moveTo(neck[0]+1.4,neck[1]+3);g.lineTo(hip[0]+1.4,hip[1]-1);ink('#ffb04a',2);for(const l of[...legs,...arms])for(const k of[.25,.7]){const[x,y]=an(l[0],l[1],k);g.beginPath();g.arc(x,y,1.7,.4,2.8);ink('#a98bff',1)}for(let i=0;i<4;i++){const[x,y]=an(neck,hip,.2+i*.22);dot(x-1.2,y,.8,i%2?'#9ff6ff':'#fff')}
 const[x,y]=head;g.beginPath();g.arc(x-1,y,6.6,2,4.2);ink('#7a5ff0',1.6);for(let i=0;i<3;i++){const a=2.6+i*.5;poly(x+Math.cos(a-.16)*8,y+Math.sin(a-.16)*8,x+Math.cos(a)*(13+i),y+Math.sin(a)*(13+i),x+Math.cos(a+.16)*8,y+Math.sin(a+.16)*8);fill('#ffcf6a')}if(!o.e){const k=.75+.25*Math.sin(t*4);glow(x+4,y-1.5,12,'#5ff6ff',k>.8?'dd':'99');g.beginPath();g.moveTo(x-.6,y-3.6);g.quadraticCurveTo(x+4,y-5,x+8.4,y-.6);g.quadraticCurveTo(x+3,y+1.6,x-.6,y-3.6);fill('#d8ffff');dot(x+4,y-2,1.2,'#0b0530')}}
/* Strichläufer: schwarze Linien mit hellem Rand, Schal und Handlaterne */
function stick(p,al){g.save();g.globalAlpha=al;g.translate(p.x,p.y);const o=p.o||{},low=p.h<40,air=!p.ground,a=p.run||p.x/26,s=Math.sin(a),c=Math.cos(a);
 let hip,neck,head,legs,arms;
 if(p.pose===1){hip=[-2,-9];neck=[0,-27];head=[2,-37];legs=[[[12,-15],[20,-3]],[[10,-6],[18,-2]]];arms=[[[-6,-17],[-9,-7]],[[8,-18],[14,-13]]]}
 else if(p.pose!=null){hip=[0,-25];neck=[1,-43];head=[2,-53];legs=[[[-2,-13],[-5,-1]],[[4,-13],[7,-1]]];arms=[p.pose===2?[[-10,-45],[-14+Math.sin(time*13)*5,-59]]:[[-5,-34],[-6,-25]],[[7,-34],[12,-28]]]}
 else if(low){hip=[-2,-9];neck=[-17,-19];head=[-22,-27];legs=[[[10,-13],[22,-4]],[[8,-5],[25,-2]]];arms=[[[-22,-9],[-27,-3]],[[-6,-20],[5,-19]]]}
 else if(air){const up=(p.vy||0)<0;hip=[0,-25];neck=[4,-43];head=[7,-52];legs=up?[[[11,-26],[7,-14]],[[-6,-15],[-17,-11]]]:[[[9,-16],[14,-5]],[[-3,-14],[-9,-4]]];arms=up?[[[-7,-37],[-13,-46]],[[14,-42],[21,-50]]]:[[[-8,-46],[-16,-52]],[[15,-44],[22,-36]]]}
 else{hip=[0,-25];neck=[6,-42];head=[9,-51];const leg=(s,c)=>[[s*10+3,-14-Math.max(0,c)*4],[s*16-Math.max(0,c)*5,-1-Math.max(0,c)*10]],arm=s=>[[4+s*9,-33],[11+s*11,-31-s*5]];legs=[leg(s,c),leg(-s,-c)];arms=[arm(-s),arm(s*.5+.4)]}
 g.lineCap=g.lineJoin='round';back(o.r,neck[0]-5,neck[1]+8);if(o.n===5)neckwear(5,neck[0],neck[1]);
 const lines=()=>{g.beginPath();g.moveTo(...neck);g.lineTo(...hip);for(const l of legs){g.moveTo(...hip);g.lineTo(...l[0]);g.lineTo(...l[1])}const sh=[neck[0]*.9,neck[1]+4];for(const l of arms){g.moveTo(...sh);g.lineTo(...l[0]);g.lineTo(...l[1])}g.stroke()};
 const sch=p.c===SCHC,rz=p.c===RZC;if(sch)glow(3,-30,50,'#ffe6a6','66');if(rz)glow(3,-30,54,'#8f4fff','77');if(p.hat===24)kranz(head[0],head[1]-7);g.strokeStyle=g.fillStyle=sch?'#7a4a12':rz?lin(0,-60,0,0,['#ffcf6a','#ff5fa8','#7fe8ff']):'#ffe3cf';g.lineWidth=sch||rz?9:8.5;lines();g.beginPath();g.arc(...head,11,0,TAU);g.fill();
 g.strokeStyle=g.fillStyle=sch?'#fffaf0':rz?'#22106a':'#0d0711';g.lineWidth=5;lines();g.beginPath();g.arc(...head,9,0,TAU);g.fill();if(sch)porz(hip,neck,head,legs,arms,o);if(rz)schupp(hip,neck,head,legs,arms,o);
 for(const l of legs)shoe(o.s,l[1][0],l[1][1]);
 const w=Math.sin(time*11+p.x*.01)*4;
 if(o.n===2){g.beginPath();g.moveTo(neck[0]+3,neck[1]);g.quadraticCurveTo(neck[0]-14,neck[1]+8+w,neck[0]-27,neck[1]+24+w);g.lineTo(neck[0]-9,neck[1]+27);g.closePath();fill(kc(p.c,neck[0]-27,neck[0]+3))}
 if(!o.n){g.strokeStyle=kc(p.c,neck[0]-27,neck[0]+4);g.lineWidth=5;g.beginPath();g.moveTo(neck[0]+3,neck[1]+1);g.lineTo(neck[0]-4,neck[1]+1);g.quadraticCurveTo(neck[0]-13,neck[1]-5+w,neck[0]-25,neck[1]+w);g.stroke();if(p.c===GOLDC)wink(neck[0]-20,neck[1]-2+w,4.4,1)}
 if(o.n>2&&o.n!==5)neckwear(o.n,neck[0]+1,neck[1]+2);
 hand(o.i|0,...arms[1][1],p);face(o.e,o.m,...head);
 hat(p.hat,head[0],head[1]-7);
 if(p.bell>0){g.beginPath();g.ellipse(2,-30,33,38,0,0,TAU);fill('#c8fff033');g.strokeStyle='#dffff6';g.lineWidth=3;g.stroke()}g.restore()}
/* Boss zeichnen: b {l,x,y,run,low,air,up,out}. Der schwere trägt Hörner, Glutaugen und eine brennende Aura */
function bossFig(b,al=1){if(b.l===3)return bossGal(b,al);const B=BOS[b.l],z=B.z,t=flat?1.3:time;g.save();g.globalAlpha=al;g.translate(b.x,b.y);if(b.out)g.rotate(b.out*3.2);g.scale(z,z);const low=b.low&&!b.out,po=b.pose!=null,hx=po?2:low?-22:b.air?7:9,hy=po?b.pose===1?-37:-53:low?-27:b.air?-52:-51;
 if(b.l===1&&!flat){glow(2,-28,58,'#8d5cff','55');for(let i=0;i<4;i++){const q=(t*.8+i/4)%1;g.globalAlpha=al*(1-q)*.7;dot(-14-q*34+Math.sin(i*9)*8,-8-q*46-i*5,3.2*(1-q)+1,'#c3a5ff')}g.globalAlpha=al}
 if(b.l===2){if(!b.nass)glow(0,-30,82,'#ff2a2a','66');if(!b.nass)for(let i=0;i<9;i++){const q=(t*(.7+i%3*.17)+i/9)%1,x=-26+i*6.2+Math.sin(t*3+i)*4;lick(x-q*10,-2-q*30,12*(1-q*.6),(26+i%3*10)*(1-q*.5),-8,i%3===0?'#ffb52ecc':i%3===1?'#ff4a2fbb':'#7a0f2fcc')}
  g.beginPath();g.moveTo(hx-3,hy+10);g.quadraticCurveTo(hx-34,hy+16+Math.sin(t*9)*4,hx-46,hy+44+Math.sin(t*9+1)*5);g.lineTo(hx-37,hy+39);g.lineTo(hx-33,hy+50);g.lineTo(hx-24,hy+42);g.lineTo(hx-17,hy+50);g.lineTo(hx-7,hy+36);g.closePath();fill('#3a0716');ink('#ff4a2f',1.4)}
 stick({x:0,y:0,h:low?28:52,ground:!b.air&&!b.out,vy:b.up||0,run:b.run||.9,pose:b.pose,combo:0,bell:0,...B.look,...(b.nass?{o:{...B.look.o,i:1,s:1}}:{})},al);
 if(b.l===2){g.lineJoin=g.lineCap='round';if(!low&&b.pose!==1)for(const d of[-1,1]){g.beginPath();g.moveTo(3+d*3,-44);g.lineTo(3+d*15,-49);g.lineTo(3+d*12,-39);g.closePath();fill('#5a0f22');ink('#ffcf3f',1.2)}
  dot(hx,hy,10.5,'#1a0510');for(const d of[-1,1]){g.beginPath();g.moveTo(hx+d*4,hy-8);g.quadraticCurveTo(hx+d*19,hy-9,hx+d*15,hy-29);g.quadraticCurveTo(hx+d*9,hy-17,hx+d*1,hy-10);g.closePath();fill(lin(hx,hy-30,hx,hy-8,['#fff1b0','#ffb52e','#a3202f']));ink('#14060c',1.4)}
  poly(hx-5,hy-9,hx,hy-21,hx+5,hy-9);fill('#ffcf3f');ink('#14060c',1.3);dot(hx,hy-12.5,1.9,'#e0243a');glow(hx+4,hy-1,13,'#ff3a1f','aa');for(const x of[0,7]){poly(hx+x-2.4,hy-4,hx+x+3,hy-1.6,hx+x-1.6,hy+.8);fill('#fff2a8');ink('#ff4a1f',.9)}
  g.beginPath();g.moveTo(hx-4,hy+4);for(let i=0;i<=6;i++)g.lineTo(hx-3+i*2,hy+(i%2?7:4));ink('#ff8a4a',1.5);
  if(!flat&&!b.nass)for(let i=0;i<3;i++){const a=t*2.1+i*TAU/3,x=2+Math.cos(a)*42,y=-34+Math.sin(a)*15;glow(x,y,11,'#ff7a2d','bb');dot(x,y,3.4,'#ffe08a')}}
 g.restore()}
/* Zielfahne, wo der Boss gestürzt ist */
function bossFlag(){const b=BOSS,x=b.d*12;if(EK||!b.out||x<camX-60||x>camX+W+60)return;const y=Math.max(320,bossAt(x).y);g.fillStyle='#ffe3cf';g.fillRect(x-2,y-128,4,128);poly(x,y-128,x+64,y-116,x,y-100);fill('#ffd76b');ink('#2c0d22',2);txt(tsd(b.d)+' m',x,y-138,16,'#ffd76b','center')}
/* Hinter Dächern und Hindernissen, damit er nie etwas verdeckt, dem man ausweichen muss */
function bossDraw(){if(EK)return ekBack();const b=BOSS;if(b.y>H+200)return;
 bossFig(b);if(!b.out&&time<5)txt(boN(b.l),b.x,b.y-[78,112,170,-68][b.l],15,BC[b.l],'center')}
const BC=['#7ff0d2','#ffd76b','#ff8a70','#e9b8ff','#ffe08a','#d3a8ff'];
function bossHud(){if(EK)return ekHud();const b=BOSS,B=BOS[b.l],c=BC[b.l],sm=W<1000,y=sm?90:28,x=sm?W-18:W/2,al=sm?'right':'center';txt(boN(b.l),x,y,sm?16:19,c,al);txt(b.won?'Besiegt!':b.out?'Gestürzt bei '+tsd(b.d)+' m':tsd(mOf(b))+' m',x,y+20,sm?14:15,b.won?'#7ff0d2':'#fff3e2',al);
 if(b.say>0&&count<=0){g.globalAlpha=Math.min(1,b.say*2);const z=W<700?.55:1;txt(b.won?'Boss besiegt!':b.out?'Er ist gestürzt!':'Er wird müde!',W/2,150,54*z,b.won?'#ffd76b':c,'center');txt(b.won?'+'+tsd(B.r)+' Funken':b.out?'Lauf weiter als '+tsd(b.d)+' m!':'Halt noch durch!',W/2,184,26*z,'#fff3e2','center');g.globalAlpha=1}}
/* ---------- Bilder zum Endkampf ----------
   Umriss: Die Figur wird auf einer eigenen Fläche gemalt und geschwärzt, danach leuchtet nur sein Auge */
let shC=null;function shade(x,y,z,al=1,sq=1){shC||=document.createElement('canvas');if(shC.width!==640)shC.width=shC.height=640;const o=g,q=shC.getContext('2d');q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='source-over';q.globalAlpha=1;q.clearRect(0,0,640,640);
 g=q;dim=true;try{q.setTransform(2.3,0,0,2.3,320,430);bossGal({x:0,y:0,out:0,st:1},1);q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='source-atop';q.fillStyle='#030108';q.fillRect(0,0,640,640);q.globalCompositeOperation='source-over'}finally{dim=false;g=o}
 g.save();g.globalAlpha=al;g.translate(x,y);g.scale(z*sq,z);glow(0,-32,105,'#6a3aa8','99');g.drawImage(shC,-320/4.945,-430/4.945,640/4.945,640/4.945);
 const w=Math.max(.08,Math.min(1,Math.abs(Math.sin(time*.9))*9)),k=.75+.25*Math.sin(time*3);g.translate(0,-64);g.globalAlpha=al*k;glow(0,0,34,'#c8f8ff','66');glow(0,0,17,'#ffffff','99');g.globalAlpha=al;g.scale(1,w);g.beginPath();g.moveTo(-10,0);g.quadraticCurveTo(0,-9,10,0);g.quadraticCurveTo(0,9,-10,0);fill('#e8fdff');g.beginPath();g.ellipse(0,0,2,5,0,0,TAU);fill('#030108');g.restore()}
/* Portal: ein aufgerissener Spalt, dahinter dreht sich seine Galaxie */
function portal(q){const go=EK?.dr||EK?.br&&EK.k>2;const k=1-(1-Math.min(1,q.t/.8))**3,x=q.x,y=q.y-118,a=74*k,b=126*k;if(k<=0)return;glow(x,y,250*k,go?'#ffb52e':'#b44fff','88');g.save();g.beginPath();g.ellipse(x,y,a,b,0,0,TAU);g.clip();g.fillStyle='#07010f';g.fillRect(x-a,y-b,a*2,b*2);galPut(x,y,.5,time*1.6,.9);g.restore();
 for(const[u,w,c]of[[1.08,9,go?'#c9701f':'#7a2fd8'],[1.02,5,go?'#ffd76b':'#ff6fb8'],[.97,2.5,'#fff']]){g.beginPath();for(let i=0;i<=40;i++){const v=i/40*TAU,z=u+.035*Math.sin(v*7+time*9)+.025*Math.sin(v*11-time*7);g.lineTo(x+Math.cos(v)*a*z,y+Math.sin(v)*b*z)}g.closePath();ink(c,w)}
 for(let i=0;i<14;i++){const v=i*2.4+time*(1.6+i%3*.5),z=1.1+.5*((time*.7+i*.37)%1);g.globalAlpha=1-(z-1.1)*1.9;dot(x+Math.cos(v)*a*z,y+Math.sin(v)*b*z,2.4,i%2?'#ffe3a8':'#a8f3ff')}g.globalAlpha=1}
/* Kuromus Ende: Risse aus Licht, Strahlen, dann stürzt er in sich zusammen und zerspringt */
const RISS=[[[-2,-50],[-12,-34],[-5,-24],[-15,-8]],[[4,-46],[14,-30],[7,-18],[16,-2]],[[-4,-70],[3,-62],[-3,-56]],[[-5,-24],[4,-12],[-3,4],[3,14]],[[7,-18],[-2,-6],[8,8]]];
function ekTod(){const e=EK,b=BOSS,t=e.t,cx=b.x,cy=b.y-70;
 if(t>=WEX){const u=t-WEX;for(let i=0;i<4;i++){const q=(u-i*.2)*760;if(q>0&&q<W*1.5){g.globalAlpha=(1-q/(W*1.5))*.9;g.beginPath();g.arc(cx,cy,q,0,TAU);ink(['#fff','#ff9ad8','#a8f3ff','#ffe3a8'][i],26*(1-q/(W*1.5))+2)}}
  if(u<3)for(let i=0;i<18;i++){const a=i*2.399,v=150+i%5*70,k=1-u/3,z=9+i%4*7;g.globalAlpha=k;g.save();g.translate(cx+Math.cos(a)*v*u,cy+Math.sin(a)*v*u*.8+70*u*u);g.rotate(a+u*(2+i%3)*(i%2?1:-1));poly(-z,z*.6,z*.2,-z,z,z*.4,z*.1,z*.9);fill(i%3?'#1a0a3a':'#4a1f8a');ink('#e9c8ff',1.6);g.restore()}
  if(u<1.6)glow(cx,cy,420*(1-u/1.6)+30,'#fff3d6',u<.5?'ee':'88');g.globalAlpha=1;return}
 const k=Math.max(0,Math.min(1,(t-1.4)/(WIM-1.4))),v=t>WIM?(t-WIM)/(WEX-WIM):0,z=Math.max(.05,1-v*v*.95);
 glow(cx,cy,90+230*k,'#ffe3f4','66');for(let i=0;i<Math.round(k*13);i++){const a=i*2.399+time*(calm?0:.25),l=(110+i%4*60+230*k)*(1-v*.8),w=.05+.02*(i%3);g.globalAlpha=.16+.2*k*(calm?.6:.5+.5*Math.sin(time*5+i*2));g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.cos(a-w)*l,cy+Math.sin(a-w)*l);g.lineTo(cx+Math.cos(a+w)*l,cy+Math.sin(a+w)*l);g.closePath();fill(i%3?'#fff3d6':'#ff9ad8')}g.globalAlpha=1;
 if(v)for(let i=0;i<40;i++){const a=i*2.399,q=1-(time*1.5+i*.37)%1,d=40+q*W*.5;g.globalAlpha=(1-q)*.9;g.beginPath();g.moveTo(cx+Math.cos(a)*d,cy+Math.sin(a)*d);g.lineTo(cx+Math.cos(a)*(d+34),cy+Math.sin(a)*(d+34));ink(i%2?'#fff':'#e09bff',2.5)}g.globalAlpha=1;
 g.save();g.translate(cx,cy);g.rotate(v*v*3);g.scale(z,z);g.translate(-cx,-cy);bossGal(b,1);
 g.translate(b.x+(b.hurt>0?Math.sin(time*70)*7*b.hurt:0),b.y+(b.hurt>0?Math.cos(time*61)*5*b.hurt:0));g.scale(2.15,2.15);g.lineCap=g.lineJoin='round';const n=[2.9,5.3,5.3,8,8.8];RISS.forEach((l,i)=>{const q=Math.min(1,(t-n[i])/.25);if(q<=0)return;g.beginPath();l.forEach(([x,y],j)=>j/(l.length-1)<=q&&g.lineTo(x,y));ink('#ff6fb8aa',5);ink('#fff',2.2)});g.restore();
 if(v)glow(cx,cy,60+120*v,'#ffffff','ee')}
/* Kinobalken, seine letzten Worte Buchstabe für Buchstabe und am Ende der Sieg */
/* Gesprochenes im Film: Buchstabe für Buchstabe. l Liste [Zeit, Text], e bis wann, n Name, c Farbe, d wie lange ein Satz steht */
function filmWort(l,t,e,n,c,d=2.5){const w=l.findLast(q=>t>=q[0]);if(!w||t>=e||t>=w[0]+d)return;const sm=W<700,big=w===l[l.length-1],a=Math.min(1,(w[0]+d-t)*3),s=sm?big?36:32:big?50:46,all=w[1],b=all.split(' '),q=[];
 if(sm&&all.length>16||all.length>34){let i=1;while(b.slice(0,i).join(' ').length<all.length/2-2)i++;q.push(b.slice(0,i).join(' '),b.slice(i).join(' '))}else q.push(all);
 let m=Math.floor((t-w[0])*24);g.globalAlpha=a;const y0=sm?114:128;txt(n,W/2,y0-s-2,sm?17:20,c,'center');q.forEach((r,i)=>{g.font='800 '+s+'px Grandstander,"Trebuchet MS",sans-serif';const u=g.measureText(r).width,f=Math.min(1,(W-36)/u),z=s*f;if(m>0)txt(r.slice(0,m),W/2-u*f/2,y0+i*(s+6),z,big?c:'#fff3e2');m-=r.length+1});g.globalAlpha=1}
const balken=(t,e)=>{const o=H-cv.height/sc,c=Math.min(1,Math.max(0,t-.5)/.6)*Math.min(1,Math.max(0,e-t)/.4);g.fillStyle='#05020a';g.fillRect(0,o,W,46*c);g.fillRect(0,H-46*c,W,46*c)};
/* Kinobalken, Kuromus letzte Worte, der Sieg. Dann geht das Licht aus, und der Gott schlägt die Augen auf */
function ekFilm(){const t=EK.t,sm=W<700;if(t>WDK)godKommt(t);balken(t,WEND);filmWort(WORT,t,WIM,'Kuromu',BC[3]);filmWort(WGO,t,WEND-1,'???',BC[4],3);
 if(t>WEX+1.2&&t<WDK+.5){const k=Math.min(1,(t-WEX-1.2)/.45),z=(sm?.6:1)*(1+.5*(1-k)**2);g.globalAlpha=k*Math.min(1,Math.max(0,WDK+.4-t)*2.5);txt('Kuromu ist besiegt!',W/2,150,58*z,'#ffd76b','center');if(t>WEX+2)txt('+'+tsd(BOS[3].r)+' Funken',W/2,190,(sm?22:30),'#fff3e2','center');g.globalAlpha=1}
 if(save.bo.w[3]>1&&t>2&&t<WEYE)txt('Springen: Szene überspringen',W/2,H-16,14,'#b9a2ff','center')}
function godKommt(t){const u=t-WDK,top=H-cv.height/sc,k=Math.min(1,u/1.4),p=P[0],r=Math.max(0,Math.min(1,(u-.9)/2.1)),s=1-(1-r)**3,o=Math.max(0,Math.min(1,(t-WEYE)/.18,(WEND-1.1-t)/.16)),aus=Math.max(0,Math.min(1,(t-WEND+1)/.7));
 g.fillStyle='rgba(3,1,8,'+.97*k+')';g.fillRect(0,top,W,H-top);
 for(let i=0;i<34;i++){const v=(u*(.03+i%4*.012)+i*.29)%1;g.globalAlpha=k*(1-v)*.55;dot((i*151.3)%W,H*1.05-v*H*1.1,i%5?1.3:2.6,['#ff9ad8','#ffe3a8','#a8f3ff'][i%3])}g.globalAlpha=1;
 const z=.56*Math.max(.86,Math.min(1.15,W/960)),l=Math.max(0,1-(t-WEYE)/1.6)*(t>WEYE?1:0);GOD.dunkel(W*.58,205+(1-s)*90,z*(.94+.06*s+.03*Math.max(0,t-WEYE)/4),s*(1-aus),o,.12*o+.5*l*(calm?.5:1));
 if(l>0&&!calm){g.globalAlpha=l*.5;g.fillStyle='#ffcf6a';g.fillRect(0,top,W,H-top);g.globalAlpha=1}
 g.save();g.globalAlpha=1;g.translate(-camX,0);const q=L.roofs.find(a=>p.x>=a.x-20&&p.x<=a.x+a.w+20);if(q){g.beginPath();g.rect(camX,p.y,W,3);fill('rgba(255,207,106,'+(.25*k+.5*o)*(1-aus)+')')}g.globalAlpha=1-aus;glow(p.x,p.y-30,70,'#ffcf6a',o>0?'66':'22');figure(p,1-aus);g.restore();
 if(aus){g.fillStyle='rgba(3,1,8,'+aus+')';g.fillRect(0,top,W,H-top)}}
/* Dasselbe für Sozorus Ende */
function brFilm(){const t=EK.t,sm=W<700;balken(t,FEND);filmWort(FWO,t,FIM,'Sozoru',BC[4],2.9);
 if(t>FEX+1){const k=Math.min(1,(t-FEX-1)/.45),z=(sm?.58:1)*(1+.5*(1-k)**2);g.globalAlpha=k*Math.min(1,Math.max(0,FEND-.3-t)*3);txt('Boss Rush geschafft!',W/2,150,60*z,'#ffd76b','center');if(t>FEX+1.8)txt('+'+tsd(EK.win)+' Funken',W/2,192,sm?24:32,'#fff3e2','center');if(t>FEX+2.6)txt('Zeit: '+brZeit(EK.tt)+(EK.rec?', deine beste!':''),W/2,226,sm?19:24,'#7ff0d2','center');if(EK.set&&t>FEX+3.4)txt('Kein Herz verloren: Set des Schöpfers!',W/2,264,sm?20:30,'#ffe08a','center');g.globalAlpha=1}
 if(save.br.w>1&&t>2&&t<FEX)txt('Springen: Szene überspringen',W/2,H-16,14,'#ffe3a8','center')}
/* Hinter der Strecke */
function ekBack(){const e=EK,b=BOSS;if(e.dr){if(e.por)portal(e.por);return}if(e.st==='win')return ekTod();if(e.br&&e.k<3){if(e.por)portal(e.por);if(b.y<H+200)bossFig(b);if(!b.out&&time<5)txt(BSN[b.l],b.x,b.y-[78,112,170][b.l],15,BC[b.l],'center');return}if(!e.br&&(e.st==='trio'||e.st==='dark')){for(const q of[...e.bs].reverse()){if(q.y>H+200)continue;const wild=q.l===2&&e.rage&&!q.out;
   if(wild){const k=Math.min(1,e.rage),f=.7+.3*Math.sin(time*11);glow(q.x,q.y-60,170*k,'#ff2f1f','99');for(let i=0;i<9;i++){const u=(time*1.7+i/9)%1,x=q.x-62+i*37%124+Math.sin(time*5+i)*8;g.globalAlpha=(1-u)*k;g.beginPath();g.moveTo(x,q.y-20-u*170);g.quadraticCurveTo(x+13,q.y-u*140,x,q.y+6-u*130);g.quadraticCurveTo(x-13,q.y-u*140,x,q.y-20-u*170);fill(['#ff5a1f','#ffb52e','#e0243a'][i%3])}g.globalAlpha=f}g.globalAlpha=1;
   bossFig(q);if(!q.out&&time<5)txt(BSN[q.l],q.x,q.y-[78,112,170][q.l],15,BC[q.l],'center')}return}
 let c=0;for(const o of L.obs)if(!o.gone&&(o.t==='komet'||o.t==='welle')){const u=eta(o);if(u>.3&&u<1.3)c=Math.max(c,Math.min(1,(1.3-u)*3,(u-.3)*4))}b.cast=e.ab&&e.ab.t<ABW?1:c;
 if(e.por)portal(e.por);if(b.out>1.3)return;if(e.br&&e.k>3);else if(e.por){const k=Math.max(0,1-Math.max(0,e.por.t-1)/.7);if(k>0){g.save();g.translate(b.x,b.y-60);g.scale(k,k);g.translate(-b.x,60-b.y);bossGal(b,1);g.restore()}}else bossGal(b,1);
 for(const q of e.gh){const k=q.l?1-q.l*2:1;if(q.k>2){marion(q,k);continue}g.save();g.globalAlpha=Math.max(0,k)*(.42+.2*Math.sin(time*13+q.x));for(let i=0;i<(q.k===2?2:1);i++){const x=q.x+i*34;poly(x-19,q.y,x-19,q.y-q.h*.68,x,q.y-q.h,x+19,q.y-q.h*.6,x+19,q.y);fill('#b48cff');g.setLineDash([5,5]);ink('#fff',2);g.setLineDash([])}g.restore()}}
const BSN=['Taro','Hayato','Kagemaru','Kuromu','Sozoru','Jikuryu'];
/* Über der Strecke: Dunkelheit, Portal, Umriss und die Farben der Fähigkeiten */
function ekFront(){const e=EK,p=P[0];if(e.st==='trio'&&e.rage){const k=Math.min(1,e.rage/2)*(.75+.25*Math.sin(time*4)),v=g.createRadialGradient(W/2,H/2,H*.5,W/2,H/2,Math.max(W*.72,H*.7));v.addColorStop(0,'#ff200000');v.addColorStop(1,'rgba(200,16,20,'+.42*k+')');g.fillStyle=v;g.fillRect(0,-cv.height/sc,W,cv.height/sc+H)}
 const n=ekEnv('dunkel');if(n)nacht(n,120,Math.max(430,W*.55),.35,.8);
 const z=ekEnv('zeit'),h=ekEnv('hast');if(z||h){g.fillStyle=z?'rgba(70,150,255,'+.17*z+')':'rgba(255,60,90,'+.13*h+')';g.fillRect(0,-cv.height/sc,W,cv.height/sc+H);if(h){g.beginPath();for(let i=0;i<16;i++){const x=W-(time*1900+i*263)%(W+300),y=(i*97+31)%H;g.moveTo(x,y);g.lineTo(x+120,y)}ink('rgba(255,255,255,'+.3*h+')',2)}else for(let i=0;i<3;i++){const u=(time*.5+i/3)%1;g.globalAlpha=(1-u)*.4*z;g.beginPath();g.arc(p.x-camX,p.y-30,30+u*330,0,TAU);ink('#c8f3ff',3);g.globalAlpha=1}}
 brFront(e,p);if(e.dr)drFront(e,p);if(e.dk>0&&e.st==='dark'){nacht(e.dk,46,330,.86,.985);if(e.br)godNah(e);g.save();g.translate(-camX,0);if(e.por)portal(e.por);if(e.kb){const k=e.por?Math.max(0,1-Math.max(0,e.por.t-.9)/.7):1;if(k>0)shade(e.kb.x,e.kb.y+(1-k)*40,2.15*k,1)}figure(p);g.restore()}
 if(e.fl>0){e.fl-=1/50;g.fillStyle='rgba(255,240,255,'+Math.max(0,Math.min(1,e.fl*1.2))+')';g.fillRect(0,-cv.height/sc,W,cv.height/sc+H)}}
/* Leben als Sterne, damit man nur sieht, wie viele noch übrig sind */
function ekHud(){const e=EK,sm=W<1000;if(e.dr)drHud(e,sm);else if(e.br)brHud(e,sm);else if(e.st==='trio')e.bs.forEach((b,i)=>{const x=sm?18:W/2+(i-1)*190,y=sm?102+i*35:28,al=sm?'left':'center',on=!b.won;g.globalAlpha=on?1:.55;txt(BSN[i],x,y,sm?15:18,i===2&&e.rage&&on?'#ff4a3a':BC[i],al);txt(!on?'Besiegt!':b.out?'Gestürzt!':tsd(mOf(b))+' m',x,y+(sm?16:19),sm?13:14,on?'#fff3e2':'#7ff0d2',al);g.globalAlpha=1});
 else if(e.n){const x=sm?W-18:W/2,y=sm?90:28,al=sm?'right':'center',l=e.st==='gal'?4-e.n:3-e.n;txt('Kuromu',x,y,sm?17:20,BC[3],al);for(let i=0;i<3;i++){star(sm?W-74+i*24:W/2-26+i*26,y+18,10,4.6,5);fill(i<l?'#ff6fb8':'#2a1160');ink('#14041f',2);}
  if(count>0)txt(['Runde 1 von 3','Runde 2 von 3','Runde 3 von 3'][e.n-1],W/2,W<700?92:84,W<700?26:34,e.n===3?'#ff6fb8':'#ffe3a8','center')}
 if(count>0)return;const q=e.say,z=W<700?.52:1;if(q){g.globalAlpha=Math.min(1,q.t*2);const x=e.st==='dark'&&!e.br?W*.34:W/2,f=(e.st==='dark'?42:50)*z;g.font='800 '+f+'px Grandstander,"Trebuchet MS",sans-serif';txt(q.a,x,150,e.br||e.dr?f*Math.min(1,(W-40)/g.measureText(q.a).width):f,q.c,'center');if(q.b)txt(q.b,x,184,Math.max(15,(e.dr?32:25)*z),'#fff3e2','center');g.globalAlpha=1}
 else if(e.ab&&e.ab.t<ABW+.6){g.globalAlpha=Math.min(1,e.ab.t*6,(ABW+.6-e.ab.t)*4);{const a=e.ab,F={dunkel:'#b48cff',zeit:'#8fd8ff',trug:'#e09bff',hast:'#ff6f8a',schoepf:'#ffe08a',feder:'#a8f3ff',puppen:'#ffd76b',beben:'#ff8a4a',spiegel:'#fff3c8',kippe:'#ff8ad8'},s=40*Math.max(.7,z);txt(AB[a.k][0]+'!',W/2,140,s,F[a.k],'center');if(a.k2)txt('+ '+AB[a.k2][0]+'!',W/2,140+s*1.05,s*.85,F[a.k2],'center')}g.globalAlpha=1}}
/* Bühne der Kampfansage: links du, rechts der Boss. Vor dem Endkampf sieht man nur einen Umriss im Nebel (un) */
function drawBossIntro(n){if(!boAsk)return;const c=$('bocv'),q=c.getContext('2d'),l=boAsk.l,un=l===3&&!boAsk.meet,a=(performance.now()-boAsk.at)/1000,e=k=>calm?1:1-(1-Math.max(0,Math.min(1,(a-k)/.6)))**3,o=time,w=1040,h=500;g=q;time=n/1000;try{q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,w,h);q.save();q.beginPath();q.roundRect(0,0,w,h,34);q.clip();
 q.fillStyle=lin(0,0,0,h,[['#1f5f66','#2f8f8a','#7ff0d2'],['#2a1458','#6a3aa8','#ffb86b'],['#08020c','#3a0714','#b0202a'],['#04010d','#1c0840','#5a1f8f'],['#020106','#140d22','#3a2a55']][un?4:l>3?3:l]);q.fillRect(0,0,w,h);
 if(un){const k=.8+.2*Math.sin(time*1.1);glow(740,250,430,'#7a5fae',k>.85?'77':'66');for(let i=0;i<9;i++){const u=calm?0:time*(14+i*5);q.globalAlpha=.16;q.beginPath();q.ellipse(((i*197+u)%1400)-180,300+i*37%190,260,46+i%3*16,0,0,TAU);fill('#b9a8d8')}q.globalAlpha=1}
 else if(l>3){q.fillStyle=lin(0,0,0,h,['#0f4a78','#3aa6b0','#ffe0a0']);q.fillRect(0,0,w,h);{const b=REICH.bau(HIM);q.drawImage(b.f,-90,0,1500,470);q.drawImage(b.n,-40,-60,1300,500);q.drawImage(b.w[0],0,h-190,w,190);q.drawImage(b.w[1],0,h-130,w,190)}GOD.ruhig(700+(1-e(1))*500,190,.62)}
 else if(l===3){for(let i=0;i<120;i++)dot(i*137.5%w,i*83.3%h,i%6?1.6:3,i%3?'#fff':'#e09bff');galPut(700,225,1.35,calm?.4:time*.12,.55)}
 else{q.save();q.translate(740,250);q.rotate(calm?0:time*.12);q.fillStyle=l===2?'#ff3a2f26':'#ffffff1c';for(let i=0;i<14;i++){q.beginPath();q.moveTo(0,0);q.arc(0,0,900,i*TAU/14,(i+.5)*TAU/14);q.fill()}q.restore()}
 if(!un)q.fillStyle='#0000003a';if(!un)for(let i=0;i<9;i++){const x=(i*171-(calm?0:time*620))%1500,X=(x+1500)%1500-230;q.fillRect(X,40+i*47,190,5)}
 const plat=(x,y,k,c1,c2)=>{q.beginPath();q.ellipse(x,y+12*k,170*k,34*k,0,0,TAU);fill('#0005');q.beginPath();q.ellipse(x,y,166*k,32*k,0,0,TAU);fill(c1);ink(c2,6)};
 const bx=740+(1-e(1))*700,px=255-(1-e(1.05))*620;if(l<4)plat(bx,408,1.2,['#8ef5da','#ffd98a','#5a0f1c','#1c0840','#0b0614'][un?4:l],['#1f6f6a','#5a2f8f','#ff4a2f','#e09bff','#2a1d42'][un?4:l]);plat(px,430,.95,'#ffe3cf','#5a2350');
 q.save();q.translate(bx,404);const z=[4.9,3.25,2.5,2][l];if(l>3);else if(un)shade(0,-60+(calm?0:Math.sin(time*1.3)*9),3.75,1,-1);else q.scale(-z,z),bossFig({l,x:l===2?4:0,y:l===3?-30+(calm?0:Math.sin(time*2)*5):0,run:calm?.9:n/130});q.restore();
 q.save();q.translate(px,426);q.scale(3.7,3.7);figure({x:0,y:0,h:52,ground:true,run:calm?.9:n/120,combo:0,...dress({})});q.restore();
 const v=e(1.45);if(v>0){q.save();q.translate(490,215);q.rotate(-.1);q.scale(2.4-1.4*v,2.4-1.4*v);q.globalAlpha=v;txt('VS',0,34,104,'#fff3e2','center');q.restore()}
 q.restore()}finally{g=G;time=o}}
/* Ein Flügel, von der Schulter nach rechts: große Schwungfedern hängen von einem gebogenen Arm. a dreht ihn, z ist die Größe */
function wing1(a,z=1){g.save();g.rotate(-a);g.scale(z,z);g.lineJoin='round';g.lineWidth=1.6;g.strokeStyle='#2c0d22';
 g.beginPath();g.moveTo(-1,3);g.quadraticCurveTo(4,-16,20,-19);g.quadraticCurveTo(31,-20,39,-13);g.quadraticCurveTo(36,-6,31,-6);g.quadraticCurveTo(33,0,26,1);g.quadraticCurveTo(27,7,19,6);g.quadraticCurveTo(18,11,11,9);g.quadraticCurveTo(5,11,-1,3);g.closePath();fill('#ffd98a');g.stroke();
 g.beginPath();g.moveTo(-1,2);g.quadraticCurveTo(4,-15,20,-18);g.quadraticCurveTo(28,-18,30,-13);g.quadraticCurveTo(27,-8,23,-8);g.quadraticCurveTo(23,-2,17,-3);g.quadraticCurveTo(15,3,9,1);g.quadraticCurveTo(5,5,-1,2);g.closePath();fill('#fffaf0');g.stroke();g.restore()}
function wings(p,al){const t=WING-p.wing,u=t<.36?Math.cos(t/.36*Math.PI*2)*.5-.3:.12+Math.sin(time*7)*.16;g.save();g.globalAlpha=al*Math.min(1,p.wing*5);g.translate(p.x-3,p.y-35);g.save();g.translate(7,0);g.scale(-1,1);wing1(u+.45,1.1);g.restore();g.scale(-1,1);wing1(u,1.35);g.restore()}
const figure=(p,al=1)=>{if(p.wing>0)wings(p,al);p.f===1?lantern(p,al):stick(p,al)};
function lantern(p,al=1){g.save();g.globalAlpha=al;g.translate(p.x,p.y);const low=p.h<40,run=p.run||p.x/26,air=!p.ground;
 g.strokeStyle='#2c0d22';g.lineWidth=5;g.lineCap='round';g.lineJoin='round';
 if(p.pose===1)g.translate(0,11);else for(const s of[0,Math.PI]){const a=air?(s?.9:-.6):Math.sin(run+s)*1.0;g.beginPath();g.moveTo(0,-14);if(low)g.lineTo(18+s*3,-4);else{g.lineTo(Math.sin(a)*9+4,-8);g.lineTo(Math.sin(a)*15,-2-Math.max(0,Math.cos(run+s))*(air?0:7))}g.stroke()}
 g.rotate(low?-.5:air?Math.max(-.25,Math.min(.35,(p.vy||0)/2200)):.1);if(low)g.scale(1.1,.6);
 const b=low?-24:-32;back(p.o?.r,-14,b+6);if(p.hat===24)kranz(0,b-20);if(!flat){g.beginPath();g.arc(0,b,34,0,TAU);fill(p.c+'33')}
 g.beginPath();g.ellipse(0,b,20,18,0,0,TAU);fill(kc(p.c,-20,20));g.save();g.clip();g.fillStyle='#00000026';g.fillRect(-22,b-20,13,40);g.strokeStyle='#00000030';g.lineWidth=1.5;for(const x of[7,14]){g.beginPath();g.ellipse(0,b,x,18,0,0,TAU);g.stroke()}g.restore();
 const f=8+Math.min(7,(p.combo||0)*.5)+Math.sin(time*18)*1.5;g.beginPath();g.moveTo(0,b-19-f);g.quadraticCurveTo(8,b-18,0,b-13);g.quadraticCurveTo(-8,b-18,0,b-19-f);fill('#fff0b8');
 rr(-9,b-20,18,5,2);fill('#2c0d22');hat(p.hat,0,b-20);const o=p.o||{};face(o.e,o.m,7,b);if(o.i>1)hand(o.i,20,b+8,p);rr(-8,b+15,16,5,2);fill('#2c0d22');
 g.fillStyle='#2c0d22';g.beginPath();g.arc(6,b-1,2.6,0,TAU);g.arc(14,b-1,2.6,0,TAU);g.fill();
 if(p.bell>0){g.beginPath();g.ellipse(0,-30,33,38,0,0,TAU);fill('#c8fff033');g.strokeStyle='#dffff6';g.lineWidth=3;g.stroke()}g.restore()}
let spieg=false,kopfu=false;const txt=(t,x,y,s,c='#fff3e2',a='left')=>{if(spieg||kopfu){const m=spieg,k=kopfu;spieg=kopfu=false;g.save();g.translate(x,y-(k?s*.7:0));g.scale(m?-1:1,k?-1:1);txt(t,0,0,s,c,!m?a:a==='left'?'right':a==='right'?'left':a);g.restore();spieg=m;kopfu=k;return}g.font=`800 ${s}px Grandstander,"Trebuchet MS",sans-serif`;g.textAlign=a;g.lineWidth=s/6;g.lineJoin='round';g.strokeStyle='#2c1338';g.strokeText(t,x,y);g.fillStyle=c;g.fillText(t,x,y)};
function draw(){g.setTransform(sc,0,0,sc,0,cv.height-H*sc);if(cv.height>H*sc+1){g.fillStyle=PAL[gNow()][0];g.fillRect(0,-cv.height/sc,W,cv.height/sc)}
 const sp=mode==='menu'?1:calm?spX()<0?-1:1:spX();if(sp<1){g.fillStyle='#120610';g.fillRect(0,-cv.height/sc,W,cv.height/sc+H);g.save();g.translate(W/2,0);g.scale(Math.abs(sp)<.02?.02:sp,1);g.translate(-W/2,0);spieg=sp<0;g.fillStyle=PAL[gNow()][0];g.fillRect(0,-cv.height/sc,W,cv.height/sc)}
 {const t0=time;if(EK?.dr&&mode!=='menu')time=EK.zs?EK.zt:time-(EK.zo||0);try{sky()}finally{time=t0}}{const v=mode==='menu'||P.length>1?EV:RUNEV;if(v)evSky(v.t)}weather();if(mode!=='menu'&&L.l<3){const q=deep(camX+W*.16);if(q){g.fillStyle=`rgba(150,12,40,${.26*q})`;g.fillRect(0,0,W,H)}}g.save();{const t=ekT(),k=calm||!t?0:t<1?1-t:t>WEX&&t<WEX+1.6?(WEX+1.6-t)*1.3:t>WIM&&t<WEX?(t-WIM)*.4:t>WEYE&&t<WEYE+1?(WEYE+1-t)*.9:0,q=brBeb(),u=mode==='menu'?1:calm?spY()<0?-1:1:spY();if(u<1){g.translate(0,300);g.scale(1,Math.abs(u)<.03?.03:u);g.translate(0,-300);kopfu=u<0}g.translate(-camX+Math.sin(time*83)*9*(k+q),Math.cos(time*71)*7*(k+q))}if(BOSS&&mode!=='menu')bossDraw();world();if(BOSS&&mode!=='menu')bossFlag();
 if(kind==='net'&&mode!=='menu')for(const o of others())if(o.r===round&&o.a){const s=ghosts[o.id]||={x:o.x,y:o.y};s.x+=(o.x-s.x)*.3;s.y+=(o.y-s.y)*.4;figure({...o,...s,ground:true},.6);txt(o.n,s.x,s.y-72,14,o.c,'center')}
 for(const p of P)if(p.alive){figure(p);if(P.length>1)txt(p.name,p.x,p.y-72,14,p.c,'center')}
 for(const f of fx){g.globalAlpha=Math.min(1,f.l*2);if(f.t)txt(f.t,f.x,f.y,20,f.c,'center');else if(f.k)bit(f);else if(f.z){g.save();g.translate(f.x,f.y);g.rotate(f.a+f.l*7);g.beginPath();g.moveTo(-f.z,f.z*.5);g.lineTo(f.z*.7,f.z*.6);g.lineTo(0,-f.z);g.closePath();fill(f.c);g.restore()}else{g.fillStyle=f.c;g.fillRect(f.x-3,f.y-3,6,6)}}g.globalAlpha=1;g.restore();kopfu=false;if(EK&&mode!=='menu')ekFront();if(sp<1){g.restore();spieg=false;spRand(sp)}
 if(mode==='menu')return;if(EK?.st==='win'&&mode==='play')return ekFilm();if((EK?.st==='fin'||EK?.st==='an')&&mode==='play')return EK.dr?drFilm():brFilm();
 P.forEach((p,i)=>{const x=18+i*W/Math.max(1,P.length);const solo=kind==='solo'&&!DU&&P.length===1,big=(P.length>1?p.name+'  ':'')+tsd(mOf(p))+' m';txt(big,x,38,P.length>1?20:30,p.alive?'#fff3e2':'#b58aa5');txt((DU?'':'Wind '+p.dashN+'   Glocke '+p.bellN+'   Flügel '+p.wingN+'   ')+'Funken '+earn(p),x,60,14,p.c);if(solo)txt(tsd(score(p))+' Punkte',x+Math.max(74,big.length*17+16),38,18,p.x>=DEEP?'#ff8a70':'#ffe3cf');
  if(p.combo>2){rr(x,70,120,8,4);fill('#2c133899');rr(x,70,120*Math.max(0,p.ct/1.6),8,4);fill('#ffc9dd');txt('Kombo '+p.combo,x+128,79,14,'#ffc9dd')}});
 if(RUNEV){evTok(RUNEV.t,32,112,1);txt(evAmt(P[0])+'',52,119,20,'#ffd76b')}
 if(RUNCH&&P.length===1){const v=chVal(RUNCH,P[0]),ok=v>=RUNCH.n;txt('Challenge: '+(ok?'geschafft!':tsd(v)+' von '+tsd(RUNCH.n)+(CHK[RUNCH.k].u||'')),18,RUNEV?146:112,14,ok?'#7ff0d2':'#ffd76b')}
 if(P.length===1&&W>700)txt('Tempo '+Math.round(P[0].vx/12)+' m/s',W-18,34,16,'#fff3e2','right');if(W>700)txt(EK?EK.dr?'Raum und Zeit':EK.br?'Boss Rush':'Endkampf':lvN(L.l),W-18,P.length===1?56:34,14,EK?LC[3]:LC[L.l],'right');
 if(DU&&mode==='play'){const[a,b]=duWins(DU.me,DU.ot),o=duLive();txt('Duell '+a+' : '+b,W/2,30,20,'#ffd76b','center');txt(DU.d.n+': '+(DU.ot.r[DU.run]!=null?tsd(DU.ot.r[DU.run])+(DU.d.m?' m':'')+' (fertig)':o&&o.r===round?tsd(mOf({x:num(o.x,0,2e6)}))+' m':'startet'),W/2,50,14,'#ffc9dd','center')}
 if(BOSS)bossHud();
 if(deepT>0){deepT-=1/60;g.globalAlpha=Math.min(1,deepT*2);txt(tsd(5000)+' m!',W/2,140,64,'#ff6b57','center');txt('Ab jetzt wird es richtig schwer',W/2,176,24,'#ffd76b','center');g.globalAlpha=1}
 if(count>0)txt(Math.ceil(count),W/2,190,110,'#ff6b57','center');else if(time<.8&&mode==='play')txt('Los!',W/2,150,80,'#7ff0d2','center');
 if(paused)txt('Pause: Klick oder Taste',W/2,H/2,40,'#fff3e2','center')}
/* ---------- Schleife ---------- */
/* ===== STORY MODE ANFANG =====
   Eigener Modus (mode 'story') mit eigener Steuerung, eigenen Szenen und eigenem Bild. Er benutzt vom Spiel nur Figur, Zeichenhelfer und Ton.
   Zum Ausbauen: diesen Block bis "STORY MODE ENDE" löschen, dazu #vsto, #stgo und alle Stellen mit STO.
   STF 1: alle sehen ihn auf der Startseite. STF 0: nur der Mod, zum Ausprobieren */
const STF=0;
/* save.st: z höchste freie Szene, d wie oft geschafft (je Kapitel), s gefundene Sternsplitter je Szene (Bits), a Belohnung für alle Splitter bekommen (je Kapitel).
   Ganz am Anfang gab es nur Kapitel 1, da waren d und a einzelne Zahlen. Danach gab es 23 Szenen, bis die Bosse dazukamen: STM sagt, wohin jede davon gerutscht ist */
const STN=26,STK=4;
{const q=save.st&&typeof save.st==='object'?save.st:{},n=(v,m)=>Math.max(0,Math.min(m,Math.floor(+v||0))),STM=[0,1,2,3,4,5,6,7,8,9,10,12,13,14,15,16,17,19,20,21,22,23,25],l=(v,m)=>Array.from({length:STK},(_,i)=>n(Array.isArray(v)?v[i]:i?0:v?+v||1:0,m));if(Array.isArray(q.s)&&q.s.length===23){const s=[];q.s.forEach((v,i)=>{s[STM[i]]=v});q.s=s;q.z=STM[n(q.z,22)]}save.st={z:n(q.z,STN-1),d:l(q.d,1e6),s:Array.from({length:STN},(_,i)=>n(q.s?.[i],7)),a:l(q.a,1)};if(save.st.d[0]&&save.st.z<8)save.st.z=8}
const STO=(()=>{
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),mix=(a,b,k)=>a+(b-a)*k,ea=q=>1-(1-cl(q,0,1))**3,io=q=>{q=cl(q,0,1);return q*q*(3-2*q)},R=(a,b)=>a+Math.random()*(b-a);
const hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),mc=(a,b,k)=>{const x=hex(a),y=hex(b);return'#'+x.map((v,i)=>Math.round(mix(v,y[i],cl(k,0,1))).toString(16).padStart(2,'0')).join('')};
let Z=null,zi=-1,p=null,cx=0,cy=0,dl=null,fa=1,fz=0,fn=null,panel='',K={},T=0,shk=0,fl=0,pt=[],inv=0,hp=3,cp=[0,0],falls=0,tip=null,sz=0,run0=0,hb={x:0,y:0,on:false,say:null,l:1},kt='';
/* Am Handy liegen unten die Knöpfe: Dort rutscht das Bild so weit hoch, dass der Boden frei bleibt */
const hebe=()=>touch?Math.max(0,94*vh()/innerHeight-104):0;const vt=()=>H-cv.height/sc,vh=()=>cv.height/sc,ob=()=>vt()+62*vh()/innerHeight,touch=matchMedia('(pointer:coarse)').matches;
/* ---------- Bausteine zum Zeichnen ---------- */
const GS={};function gl(x,y,r,c,a=1){let s=GS[c];if(!s){s=GS[c]=document.createElement('canvas');s.width=s.height=128;const q=s.getContext('2d'),e=q.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,c+'ff');e.addColorStop(.3,c+'77');e.addColorStop(1,c+'00');q.fillStyle=e;q.fillRect(0,0,128,128)}const o=g.globalAlpha;g.globalAlpha=o*cl(a,0,1);g.drawImage(s,x-r,y-r,r*2,r*2);g.globalAlpha=o}
const mkC=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const o=g;g=c.getContext('2d');try{f(g)}finally{g=o}return c};
const al=(a,f)=>{if(a<=0)return;const o=g.globalAlpha;g.globalAlpha=o*Math.min(1,a);f();g.globalAlpha=o};
/* Die Stadt im Hintergrund: drei Ebenen, jede bei Abendrot und bei Nacht, die Fenster liegen einzeln darüber und können ausgehen */
const TB=1600,TL=[[.1,150,3,['#8a4a78','#151a44']],[.22,190,7,['#5e2f64','#10143a']],[.42,230,5,['#3d1d4e','#0b0d2a']]];let TW=null;
function town(){return TW||=TL.map(([f,h,s,cols],k)=>{const b=[];let x=0,i=0;while(x<TB-60){const w=70+seedQ(i,s)*80,q=seedQ(i+9,s);b.push([x,Math.min(w,TB-x),h*(.45+q*.55),i%4,q]);x+=w+4;i++}
 const sil=c=>mkC(TB,420,()=>{g.fillStyle=c;for(const[x,w,t,a,q]of b){const y=300-t;g.fillRect(x,y,w,420);const dach=(u,v,z)=>{g.beginPath();g.moveTo(u-14,v+4);g.quadraticCurveTo(u+z*.12,v-4,u+z*.24,v-24);g.lineTo(u+z*.76,v-24);g.quadraticCurveTo(u+z*.88,v-4,u+z+14,v+4);g.closePath();g.fill()};
   if(a===1){let v=y,z=w;for(let j=0;j<3;j++){dach(x+(w-z)/2,v,z);v-=30;z*=.72;g.fillRect(x+(w-z)/2,v,z,34)}dach(x+(w-z)/2,v,z);g.fillRect(x+w/2-2,v-58,4,40)}else if(a===2){dach(x,y,w);g.fillRect(x+w*.6,y-40,10,24)}else if(a===3){g.beginPath();g.moveTo(x-6,y+3);g.lineTo(x+w/2,y-34);g.lineTo(x+w+6,y+3);g.fill()}else dach(x,y,w)}});
 const li=mkC(TB,420,()=>{for(const[x,w,t,a,q]of b){const y=300-t;for(let u=x+12,j=0;u<x+w-16;u+=22)for(let v=y+20;v<330;v+=30,j++)if(seedQ(j+x,s)>.45){g.fillStyle=j%5?'#ffcf7a':'#ff9a5a';g.globalAlpha=.55+.45*seedQ(j,3);g.fillRect(u,v,9,13)}g.globalAlpha=1;if(k>0&&q>.3){const u=x+w/2,v=y+8;const e=g.createRadialGradient(u,v,0,u,v,26);e.addColorStop(0,'#ff8a4acc');e.addColorStop(1,'#ff8a4a00');g.fillStyle=e;g.fillRect(u-26,v-26,52,52);g.beginPath();g.ellipse(u,v,5,7,0,0,TAU);g.fillStyle='#ffe0a0';g.fill()}}});
 return{f,s:cols.map(sil),li}})}
/* n 0 Abendrot bis 1 Nacht, l Helligkeit der Fenster, y Verschiebung nach unten */
function himmel(n,l=1,y0=0,m0=120){const t=vt(),h=vh();const e=g.createLinearGradient(0,Math.max(t,-260),0,440);[['#241653','#05061a'],['#7a3576','#10133c'],['#e9786a','#232a63'],['#ffd09a','#46407c']].forEach((c,i)=>e.addColorStop(i/3,mc(c[0],c[1],n)));g.fillStyle=e;g.fillRect(0,t,W,h);
 const sa=cl(n*1.4-.2,0,1);if(sa>0)for(let i=0;i<70;i++){const x=(i*137.5+20-cx*.02%W+W*4)%W,y=t+(i*83.3)%(h*.62);g.globalAlpha=sa*(.35+.6*Math.abs(Math.sin(T*.7+i*1.7)));dot(x,y,i%6?1.2:2.1,i%9?'#fff':'#ffe0a8')}g.globalAlpha=1;
 const mx=W*.78,my=Math.min(m0,t+(h-H)*.55+m0);gl(mx,my,170,'#ffe3b8',.35);g.beginPath();g.arc(mx,my,54,0,TAU);g.arc(mx+22,my-12,46,0,TAU,true);g.fillStyle='#fff1d2';g.fill('evenodd');
 for(const L of town()){const o=((cx*L.f)%TB+TB)%TB,y=130+y0-cy*L.f;for(let x=-o;x<W;x+=TB){if(n<1)g.drawImage(L.s[0],x,y);if(n>0)al(n,()=>g.drawImage(L.s[1],x,y));al(l*(.35+.65*n),()=>g.drawImage(L.li,x,y))}}
 const v=g.createLinearGradient(0,380,0,H);const c=mc('#5e2a5e','#0a0c28',n);v.addColorStop(0,c+'00');v.addColorStop(1,c+'ff');g.fillStyle=v;g.fillRect(0,380,W,H-380)}
/* Papierlaterne: on 0 bis 1 */
function lat(x,y,z,on,c='#ff6b4a'){if(on>0)gl(x,y,78*z,'#ffb04a',on*.75);g.save();g.translate(x,y);g.scale(z,z);g.fillStyle='#22112c';g.fillRect(-2,-30,4,12);g.beginPath();g.ellipse(0,0,17,20,0,0,TAU);fill(mc('#3c2a4a',c,on));ink('#22112c',2.4);g.beginPath();for(const u of[-10,-3.5,3.5,10]){const w=Math.sqrt(1-(u/20)**2)*17;g.moveTo(-w,u);g.quadraticCurveTo(0,u+3,w,u)}ink(mc('#22112c','#a8263a',on),1.3);if(on>0){g.globalAlpha*=on;g.beginPath();g.ellipse(0,2,8,12,0,0,TAU);fill('#fff0b8aa')}g.globalAlpha=1;rr(-9,-23,18,5,2);fill('#22112c');rr(-9,18,18,5,2);fill('#22112c');g.restore()}
/* Flamme mit Gesicht: Hibi */
function flamme(x,y,z,t,l=1,face=1,c=['#ff7a2a','#ffc23f','#fff4c0']){gl(x,y,54*z*(.9+.1*Math.sin(t*7)),'#ffb04a',.8*l);g.save();g.translate(x,y);g.scale(z,z);const w=Math.sin(t*8)*2.2;for(const[i,q]of[[0,1],[1,.74],[2,.46]]){g.beginPath();g.moveTo(w*1.4,-19*q-1);g.quadraticCurveTo(11*q+w*.4,-7*q,10*q,3*q);g.arc(0,3*q,10*q,0,Math.PI);g.quadraticCurveTo(-10*q+w*.3,-6*q,w*1.4,-19*q-1);fill(l<.5?['#7a4a6a','#a87a8a','#d8c0b0'][i]:c[i])}
 if(face){const b=(t*.31)%1>.96;for(const u of[-3.6,3.6]){if(b){g.fillStyle='#3a1020';g.fillRect(u-1.7,.6,3.4,1.2)}else{g.beginPath();g.ellipse(u,1,1.6,2.3,0,0,TAU);fill('#3a1020')}}g.beginPath();g.arc(0,3.6,2.1,.2,Math.PI-.2);ink('#3a1020',1.1)}g.restore()}
/* Oma Kiku, die Hüterin der Laternen */
function kiku(x,y,d,t,o={}){g.save();g.translate(x,y);g.scale(d*1.08,1.08);const b=Math.sin(t*2)*.8;g.beginPath();g.ellipse(0,1,20,4,0,0,TAU);fill('#0a061833');
 g.lineCap='round';g.beginPath();g.moveTo(19,0);g.lineTo(17,-54);g.quadraticCurveTo(17,-62,25,-60);ink('#22112c',5);ink('#a8744a',3);lat(27,-44+Math.sin(t*1.6),.42,o.aus?0:1);
 g.beginPath();g.moveTo(-15,0);g.quadraticCurveTo(-17,-24,-7,-35+b);g.lineTo(6,-35+b);g.quadraticCurveTo(13,-20,14,0);g.closePath();fill('#5a3f8c');ink('#1c0f2a',2.4);g.beginPath();g.moveTo(-15.5,-8);g.quadraticCurveTo(0,-4,14,-8);g.lineTo(14,0);g.lineTo(-15,0);g.closePath();fill('#7d5fb8');rr(-13,-23+b,24,7,2);fill('#ffb04a');ink('#1c0f2a',1.6);for(const[u,v]of[[-8,-13],[2,-12],[8,-16],[-3,-29]])dot(u,v,1.8,'#ffd0e0');
 g.beginPath();g.moveTo(4,-30+b);g.quadraticCurveTo(12,-29,17,-33);ink('#1c0f2a',8);ink('#5a3f8c',5.4);dot(18,-33,3.2,'#f2c9a4');
 dot(2,-46+b,11.5,'#1c0f2a');dot(2,-46+b,9.8,'#f2c9a4');g.beginPath();g.arc(1,-48+b,10.4,Math.PI*.95,TAU*1.0);g.quadraticCurveTo(4,-50+b,-8,-45+b);g.closePath();fill('#e4e0ee');ink('#1c0f2a',1.6);dot(-3,-60+b,5.6,'#1c0f2a');dot(-3,-60+b,4.2,'#e4e0ee');g.beginPath();g.moveTo(-10,-63+b);g.lineTo(5,-58+b);ink('#ff6b57',2.4);
 g.beginPath();g.arc(5,-45+b,1.8,Math.PI,TAU);g.moveTo(11,-45+b);g.arc(9.5,-45+b,1.6,Math.PI,TAU);ink('#1c0f2a',1.5);g.beginPath();g.arc(7,-41+b,2.4,.2,Math.PI-.3);ink('#8a3f4a',1.3);dot(2.4,-42+b,1.7,'#ff9a8a88');g.restore()}
/* Mika, das Kind mit den Papierdrachen */
function mika(x,y,d,t,o={}){g.save();g.translate(x,y);g.scale(d*.8,.8);figure({x:0,y:0,h:52,ground:true,run:.01,pose:o.wink?2:0,combo:0,c:'#ffd76b',f:0,hat:7,o:{i:1,n:0,e:2}});g.restore()}
/* Kapuzen: Taros Helfer */
function kapuze(x,y,d,run,o={}){g.save();g.translate(x,y);g.scale(d,1);figure({x:0,y:0,h:52,ground:true,run:run||.01,pose:run?null:0,combo:0,c:'#5a5f86',f:0,hat:0,o:{m:10,i:1,n:2,s:1}});const u=run?9:2,v=run?-51:-53;g.beginPath();g.moveTo(u+7,v-9);g.quadraticCurveTo(u-6,v-20,u-13,v-3);g.quadraticCurveTo(u-14,v+10,u-6,v+12);g.lineTo(u-1,v+7);g.quadraticCurveTo(u-8,v,u+7,v-9);fill('#454a70');ink('#141230',2);if(!o.ohne){const a=run?22:12,b=run?-31:-28;lat(a+4,b+15,.4,1,'#ffd76b')}g.restore()}
function taro(x,y,d,o={}){g.save();g.translate(x,y);g.scale(d,1);if(o.rot)g.rotate(o.rot);if(o.steht){g.scale(1.08,1.08);stick({x:0,y:0,h:52,ground:true,run:.01,pose:o.steht===2?2:o.steht===3?1:0,combo:0,bell:0,...BOS[0].look},1)}else bossFig({l:0,x:0,y:0,run:o.run||.9,air:o.air,up:o.up,low:o.low});if(o.glas){const a=o.glas===2?[-20,-34]:[20,-34];glas(a[0],a[1],.62)}g.restore()}
/* Das Glas mit der Großen Flamme */
function glas(x,y,z=1){gl(x,y,64*z,'#ffb04a',.9);g.save();g.translate(x,y);g.scale(z,z);rr(-13,-14,26,30,8);fill('#bfe8ff33');flamme(0,4,.72,T,1,0);rr(-13,-14,26,30,8);ink('#d8f4ff',2.2);rr(-10,-20,20,7,3);fill('#8a5a3a');ink('#22112c',1.6);g.restore()}
/* Ein Splitter vom Himmel */
function splitter(x,y,t){gl(x,y,40,'#8fd8ff',.7);g.save();g.translate(x,y+Math.sin(t*2.4+x)*4);g.rotate(Math.sin(t*1.7+x)*.25);star(0,0,13,5.6,5);fill('#dff6ff');ink('#3f8fd0',2.2);star(0,0,6,2.6,5);fill('#fff');g.restore()}
function blase(t,x,y,c='#fff3e2'){g.font='700 15px Grandstander,"Trebuchet MS",sans-serif';const ln=[''];for(const w of t.split(' ')){const q=ln[ln.length-1],n=q?q+' '+w:w;if(g.measureText(n).width>200)ln.push(w);else ln[ln.length-1]=n}const w=Math.max(...ln.map(q=>g.measureText(q).width))+22,h=ln.length*18+13,u=cl(x,cx+w/2+6,cx+W-w/2-6),v=Math.max(y,cy+vt()+h+66);rr(u-w/2,v-h,w,h,12);fill(c);poly(x-7,v-1,x+7,v-1,x,v+9);fill(c);g.fillStyle='#2c0d22';g.textAlign='center';ln.forEach((q,i)=>g.fillText(q,u,v-h+20+i*18))}
/* Alles dunkel, nur wo Licht hinfällt nicht. li: [x,y,Radius,Stärke] oder {k:[[x,y],…],x,y,r} für einen Lichtkegel */
let DC=null;function dunkel(a,li,c='#04030f'){if(a<=0)return;const q=.25,w=Math.ceil(W*q),h=Math.ceil(vh()*q),t=vt();DC||=document.createElement('canvas');if(DC.width!==w||DC.height!==h){DC.width=w;DC.height=h}const o=g;g=DC.getContext('2d');try{g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.clearRect(0,0,w,h);g.globalAlpha=a;g.fillStyle=c;g.fillRect(0,0,w,h);g.globalAlpha=1;g.setTransform(q,0,0,q,-cx*q,(-t-cy)*q);g.globalCompositeOperation='destination-out';
  for(const l of li){if(l.k){const e=g.createRadialGradient(l.x,l.y,0,l.x,l.y,l.r);e.addColorStop(0,'#000000dd');e.addColorStop(.7,'#00000088');e.addColorStop(1,'#00000000');g.fillStyle=e;poly(...l.k.flat());g.fill()}else gl(l[0],l[1],l[2]*1.3,'#000000',l[3]??1)}}finally{g=o}
 g.drawImage(DC,0,t,W,vh())}
const teil=(x,y,o)=>pt.push({x,y,vx:0,vy:0,l:1,m:o.l||1,c:'#fff',z:3,...o});
const funken=(x,y,n,c='#ffd76b',v=200)=>{for(let i=0;i<n;i++){const a=R(0,TAU),q=R(.3,1)*v;teil(x,y,{vx:Math.cos(a)*q,vy:Math.sin(a)*q-60,l:R(.5,1),c:i%3?c:'#fff',z:R(2,4.5),gr:320})}},staub=(x,y,n=8,c='#c9b8d8')=>{for(let i=0;i<n;i++)teil(x+R(-16,16),y-R(0,6),{vx:R(-90,90),vy:R(-70,-10),l:R(.35,.7),c,z:R(4,9),k:'r'})};
function ptStep(d){for(const f of pt){f.l-=d;f.x+=f.vx*d;f.y+=f.vy*d;if(f.gr)f.vy+=f.gr*d;if(f.k==='r'){f.vx*=1-2*d}}if(pt.length>420)pt.splice(0,pt.length-420);pt=pt.filter(f=>f.l>0)}
function ptDraw(){for(const f of pt){const a=cl(f.l/f.m*1.6,0,1);g.globalAlpha=a*(f.k==='r'?.5:1);if(f.t){if(Z?.kipp>.5){g.save();g.translate(f.x,f.y);g.scale(1,-1);txt(f.t,0,0,f.z,f.c,'center');g.restore()}else txt(f.t,f.x,f.y,f.z,f.c,'center')}else dot(f.x,f.y,f.k==='r'?f.z*(2-a):f.z*a,f.c)}g.globalAlpha=1}
const wort=(x,y,t,c='#ffd76b',z=20)=>teil(x,y,{t,c,z,vy:-46,l:1.3});
/* ---------- Dächer und Bretter ---------- */
const TX={s:'',w1:'#4b2756',w2:'#3a1c47',win:'#ffc46a',off:'#2c1338',top:'#b5475a',tile:'#8e3149',edge:'#ffcf9a',fog:'#0000'},TXN={...TX,w1:'#1d1a44',w2:'#151236',win:'#262452',off:'#14112f',top:'#3b3a74',tile:'#2b2a5c',edge:'#8f92d8'};
const dach=(x,y,w,n=0,o={})=>({x,y,w,h:900,n,k:'dach',...o});
function platt(q,li=1){if(q.k==='balken')return;const{x,y,w}=q;if(q.k==='dach'){if(x>cx+W+30||x+w<cx-30)return;roofDraw(q,li>.5?TX:TXN);return}
 if(x>cx+W+80||x+w<cx-80)return;g.save();if(q.k==='brett'){const t=q.t||0;if(t>.45)g.globalAlpha=cl(1-(t-.45)*3,0,1);g.translate(x+w/2+(t>0&&t<.45?Math.sin(T*70)*2:0),y+(t>.45?(t-.45)**2*900:0));rr(-w/2,0,w,11,3);fill('#8a5a3a');ink('#22112c',2.4);g.beginPath();g.moveTo(-w*.2,1);g.lineTo(-w*.12,10);g.moveTo(w*.15,1);g.lineTo(w*.24,10);ink('#4a2c22',2);g.restore();return}
 if(q.k==='korb'){g.beginPath();g.moveTo(x+8,y+4);g.lineTo(x+w/2,y-110);g.lineTo(x+w-8,y+4);ink('#22112c',3);g.beginPath();g.moveTo(x+w/2,y-110);g.lineTo(x+w/2,y-116);ink('#22112c',8);rr(x,y,w,16,5);fill('#c98a4a');ink('#22112c',2.6);g.beginPath();for(let u=x+14;u<x+w-4;u+=16){g.moveTo(u,y+2);g.lineTo(u-6,y+14)}ink('#7a4a22',2);g.restore();return}
 if(q.k==='trom'){const h=q.hit>0?Math.sin(q.hit*30)*5*q.hit*3:0;rr(x+4,y+6+h,w-8,30-h,8);fill('#a8263a');ink('#22112c',2.6);for(let u=x+14;u<x+w-8;u+=14)dot(u,y+14+h,2.2,'#ffd76b');g.beginPath();g.ellipse(x+w/2,y+6+h,w/2,8,0,0,TAU);fill('#fff0d8');ink('#22112c',2.6);g.beginPath();g.ellipse(x+w/2,y+6+h,w*.2,3.2,0,0,TAU);fill('#ff8a5a');g.restore();return}
 if(q.k==='seil'){g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+w/2,y+(p&&p.on===q?14:7),x+w,y);ink('#22112c',4);g.restore();return}
 if(q.k==='kiste'){rr(x,y,w,q.kh,4);fill('#8a5a3a');ink('#22112c',3);rr(x+7,y+7,w-14,q.kh-14,2);ink('#5a3622',3);g.beginPath();g.moveTo(x+8,y+q.kh-8);g.lineTo(x+w-8,y+8);ink('#5a3622',4);g.restore();return}
 rr(x,y,w,13,4);fill('#a8683a');ink('#22112c',2.6);g.beginPath();g.moveTo(x+8,y+5);g.lineTo(x+w-8,y+5);ink('#d89a5a',2);g.restore()}
/* ---------- Bewegung ---------- */
const mkP=(x,y,d=1)=>({x,y,vx:0,vy:0,h:52,d,gr:false,on:null,j:0,coy:0,buf:0,run:.01,auto:null,sq:0,pose:null});
const frei=()=>!dl&&!Z.co&&!panel;
function lauf(d){const L=frei(),ax=L?((K.right|0)-(K.left|0))*(Z.dreh?-1:1):0;let w=ax*(p.h<40&&p.gr?Z.eng?150:0:Z.v||290);if(p.auto!=null){const q=p.auto-p.x;if(Math.abs(q)<6){p.auto=null;p.vx=0}else{w=Math.sign(q)*(p.av||190);p.d=Math.sign(q)}}else if(ax)p.d=ax;
 p.vx+=(w-p.vx)*Math.min(1,d*(p.gr?13:7));if(!w&&Math.abs(p.vx)<4)p.vx=0;p.h=L&&K.down&&p.gr&&!Z.nd||Z.eng?.()?28:52;p.buf-=d;p.coy=p.gr?.1:p.coy-d;p.sq=Math.max(0,p.sq-d*5);
 if(L&&p.buf>0&&(p.coy>0||p.j<2)){const one=p.coy>0;p.vy=(one?-JUMP:-JUMP2)*(p.jk||1);p.j=one?1:2;p.coy=p.buf=0;p.gr=false;p.fly=0;sfx('jump');if(!one)staub(p.x,p.y,6,'#fff3e2')}
 if(!K.up&&p.vy<-330&&!p.fly&&L)p.vy+=GRAV*1.3*d;p.vy=Math.min(1100,p.vy+GRAV*d*(L&&K.down&&!p.gr?1.6:1));
 if(p.on&&p.on.dx)p.x+=p.on.dx;p.x+=p.vx*d;for(const s of Z.so)if(p.x+13>s.x&&p.x-13<s.x+s.w&&p.y>s.y+16&&p.y-p.h<s.y+s.h){if(p.x<s.x+s.w/2)p.x=s.x-13;else p.x=s.x+s.w+13;p.vx=0}
 p.x=cl(p.x,(Z.x0||0)+14,Z.w-14);const oy=p.y;p.y+=p.vy*d+(p.on?.dy||0);const war=p.gr,vy=p.vy;p.gr=false;p.on=null;
 for(const s of[...Z.so,...Z.pl]){if(s.weg||p.x+11<s.x||p.x-11>s.x+s.w)continue;if(p.vy>=0&&oy<=s.y+(s.dy?18:15)&&p.y>=s.y-(s.dy>0&&war?6:0)){if(s.k==='trom'){p.y=s.y;p.vy=-(s.v||1060);p.fly=1;p.j=1;s.hit=.35;sfx('drum');p.sq=1;break}p.y=s.y;p.vy=0;p.gr=true;p.j=0;p.fly=0;p.on=s;if(s.k==='brett'&&!s.t){s.t=.001;sfx('crack')}if(!war&&vy>420){p.sq=1;staub(p.x,p.y,5);if(A)tone(A.currentTime,110,.09,.12,'sine',60)}break}}
 for(const s of Z.so)if(p.vy<0&&p.x+9>s.x&&p.x-9<s.x+s.w&&p.y-p.h<s.y+s.h&&p.y-p.h>s.y+s.h-30){p.vy=30;p.y=s.y+s.h+p.h}
 p.run+=Math.abs(p.vx)*d/26}
function plStep(d){for(const s of Z.pl){if(s.t>0){s.t+=d;if(s.t>.45)s.weg=true;if(s.t>2.8){s.t=0;s.weg=false}}if(s.hit>0)s.hit-=d;if(s.mv){const ox=s.x,oy=s.y;s.x=s.bx+(s.mx||0)*Math.sin(T*(s.f||1)+(s.ph||0));s.y=s.by+(s.my||0)*Math.sin(T*(s.f||1)+(s.ph||0));s.dx=s.x-ox;s.dy=s.y-oy}}}
const bew=(q,o)=>({...q,mv:1,bx:q.x,by:q.y,...o});
function du(){if(!p||p.weg)return;if(Z.du)return Z.du();if(inv>0&&(T*14|0)%2&&!calm)return;const still=p.gr&&Math.abs(p.vx)<14&&p.h>40;g.save();g.translate(p.x,p.y);g.scale(p.d*(1+.12*p.sq),1-.12*p.sq);if(p.rot)g.rotate(p.rot);figure(dress({x:0,y:0,h:p.h,ground:p.gr,vy:p.vy,run:still?.01:p.run,pose:p.pose!=null?p.pose:still?0:null,combo:0}));g.restore()}
/* Hibi fliegt hinterher */
function hibi(d){if(!hb.on||!p)return;const a=T*2,x=p.x-p.d*30+Math.sin(a)*6,y=p.y-66+Math.cos(a*1.3)*6;if(hb.zu){const[u,v]=hb.zu;hb.x+=(u-hb.x)*Math.min(1,d*4);hb.y+=(v-hb.y)*Math.min(1,d*4)}else{hb.x+=(x-hb.x)*Math.min(1,d*6);hb.y+=(y-hb.y)*Math.min(1,d*6)}if(hb.say&&(hb.say.l-=d)<=0)hb.say=null}
const hibiDraw=()=>{if(hb.on){flamme(hb.x,hb.y,.8,T,hb.l);if(hb.say)blase(hb.say.t,hb.x,hb.y-26,'#ffe9b0')}};const ruft=(t,l=3.4)=>{hb.say={t,l};blip(1.5)};
/* ---------- Gespräche und Abläufe ----------
   co(function*(){…}): yield Zahl wartet so viele Sekunden, yield Funktion wartet, bis sie wahr ist */
const co=f=>{const k=f();Z.co={k,w:0};coStep(0)};
function coStep(d){const c=Z.co;if(!c)return;if(typeof c.w==='number'){c.w-=d;if(c.w>0)return}else if(!c.w())return;const z=Z,r=c.k.next();if(Z!==z||Z.co!==c)return;if(r.done){Z.co=null;K.up=K.down=0;p&&(p.buf=0)}else c.w=r.value??0}
const geh=(x,v=190)=>{p.auto=x;p.av=v;return()=>p.auto==null};
const blip=(k=1)=>{if(A)tone(A.currentTime,R(300,340)*k,.05,.05,'triangle')};
const LEU={kiku:['Oma Kiku','#d9b8ff',.9],hibi:['Hibi','#ffc46a',2.1],taro:['Taro','#a9b8e0',.62],mika:['Mika','#ffe07a',1.7],tor:['Das alte Tor','#9fe0c8',.4],kap:['Kapuze','#b8bce8',.8],nie:['???','#ff8ad8',.3]};
function rede(l){dl={l,i:-1,n:0,t:'',ch:null};if(sz>.3)dl.sp=1;else weiter();return()=>!dl}
function weiter(){if(!dl)return;if(dl.sp){dl.sp=0;sz=0}if(dl.ch)return;if(dl.n<dl.t.length){dl.n=dl.t.length;zeig();return}dl.i++;const q=dl.l[dl.i];if(!q){dl=null;$('sdlg').hidden=true;bed();return}
 if(q.q){dl.ch=q;$('sch').innerHTML=q.q.map((t,i)=>`<button data-i="${i}">${t}</button>`).join('');$('snx').hidden=true;bed();$('sch').firstChild.focus({preventScroll:true});return}
 const[w,t,m]=q,L=LEU[w];dl.w=w;dl.m=m||'';dl.t=t;dl.n=0;dl.a=0;$('swho').textContent=L[0];$('sdlg').style.setProperty('--c',L[1]);$('sch').innerHTML='';$('snx').hidden=false;$('sdlg').hidden=false;kopf();zeig();bed()}
const zeig=()=>{$('stx').innerHTML=esc(dl.t.slice(0,dl.n))+'<i>'+esc(dl.t.slice(dl.n))+'</i>'};
function redeStep(d){if(!dl||dl.ch)return;if(dl.sp){if(sz<=.3)weiter();return}if(dl.n<dl.t.length){const o=dl.n;dl.a+=d*46;dl.n=Math.min(dl.t.length,Math.floor(dl.a));if(dl.n!==o){if((dl.n>>1)!==(o>>1)&&dl.t[dl.n-1]!==' ')blip(LEU[dl.w][2]);zeig()}}}
$('sch').onclick=e=>{const b=e.target.closest('button');if(!b||!dl?.ch)return;const r=dl.ch.r?.[+b.dataset.i]||[];dl.ch.f?.(+b.dataset.i);dl.l.splice(dl.i+1,0,...r);dl.ch=null;dl.t='';dl.n=0;K={};document.activeElement?.blur();weiter()};
/* Porträt neben dem Text */
function kopf(){const c=$('sface'),o=g,t=T;g=c.getContext('2d');try{g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,180,180);const w=dl.w;g.fillStyle=lin(0,0,0,180,w==='nie'?['#1a0530','#05010f']:w==='tor'||w==='gama'?['#1f4a4a','#0f2430']:w==='karasu'||w==='ich'?['#4a2a8a','#160a3a']:w==='yoru'?['#3a4ab0','#141a4a']:['#5b2a7a','#2a1452']);g.fillRect(0,0,180,180);
  if(w==='kiku'){g.translate(78,268);g.scale(3.5,3.5);kiku(0,0,1,t)}if(w==='hibi'){g.translate(90,104);g.scale(3.3,3.3);flamme(0,0,1,t)}if(w==='taro'){g.translate(76,292);g.scale(3.9,3.9);taro(0,0,1,{steht:1})}if(w==='mika'){g.translate(80,262);g.scale(4.2,4.2);mika(0,0,1,t)}if(w==='kap'){g.translate(84,290);g.scale(4,4);kapuze(0,0,1,0,{ohne:1})}if(w==='tor'){g.translate(90,92);g.scale(.8,.8);torKopf(0,0,t,.6)}if(KO[w])KO[w](t);if(w==='nie'){gl(90,90,90,'#c03fff',.5);for(const u of[-30,30]){g.beginPath();g.ellipse(90+u,88,17,7,u>0?-.35:.35,0,TAU);fill('#ff8ad8');dot(90+u,88,3.4,'#fff')}}}finally{g=o}}
/* Kopf am alten Tor */
function torKopf(x,y,t,a=0){g.save();g.translate(x,y);g.beginPath();g.moveTo(-62,-50);g.quadraticCurveTo(0,-84,62,-50);g.quadraticCurveTo(76,20,34,60);g.quadraticCurveTo(0,76,-34,60);g.quadraticCurveTo(-76,20,-62,-50);fill('#4a7a72');ink('#13282c',5);for(const s of[-1,1]){g.beginPath();g.moveTo(s*14,-26);g.quadraticCurveTo(s*34,-44,s*54,-28);ink('#13282c',7);g.beginPath();g.ellipse(s*32,-10,13,3+7*a,0,0,TAU);fill('#0c1a1e');if(a>.1){gl(s*32,-10,30,'#7fffd0',a*.8);dot(s*32,-10,4*a+1,'#c8fff0')}}
 g.beginPath();g.moveTo(-9,2);g.quadraticCurveTo(0,20,9,2);ink('#13282c',4);g.beginPath();g.ellipse(0,38,22,6+5*a*Math.abs(Math.sin(t*6)),0,0,TAU);fill('#0c1a1e');g.beginPath();for(const s of[-1,1]){g.moveTo(s*18,24);g.quadraticCurveTo(s*48,34,s*52,58)}ink('#a8d8c0',5);g.restore()}
/* ---------- Ablauf ---------- */
const blende=(f,l=.45)=>{if(fn)return;fn=f;fz=1/l};
function los(i,neu){zi=i;panel='';dl=null;$('sdlg').hidden=true;pt=[];inv=0;hp=3;shk=fl=0;tip=null;sz=0;K={};hb={x:0,y:0,on:i>0,say:null,l:1};Z=SZ[i].mk();/* kein Kopieren, manche Werte sind berechnet */Z.so??=[];Z.pl??=[];Z.w??=1000;Z.st??=[];Z.co??=null;p=Z.p||mkP(60,400);cp=[p.x,p.y];hb.x=p.x-30;hb.y=p.y-60;cy=0;cx=camZ()[0];if(i>save.st.z){save.st.z=i;store()}fa=1;fz=-2.2;fn=null;kt='';Z.auf?.();pan();$('sname').textContent=SZ[i].n;if(neu!==1)sz=3.4}
function camZ(){const w=Z.w,x0=Z.x0||0,m=w-x0;let x=m<=W?x0+(m-W)/2:cl(p.x-W*(Z.cq||.42)+p.d*30,x0,w-W);const t=vt();let y=Z.camY?Z.camY(t):Math.min(0,p.y-180-t);if(Z.cam){const c=Z.cam;x=c[0]-W/2;if(c[1]!=null)y=c[1]}return[x,y]}
function sturz(why){if(fn)return;falls++;sfx('out');funken(p.x,Math.min(p.y-20,cy+H-20),16,'#ff8a6a');p.weg=1;Z.vor?.(why);blende(()=>{p=Object.assign(mkP(...cp),{});inv=.8;hp=Math.max(hp,1);hb.x=p.x-30;hb.y=p.y-60;Z.neu?.(why);[cx,cy]=camZ()},.4)}
const treffer=(n=1)=>{if(inv>0||fn)return false;hp-=n;inv=1.5;shk=.35;sfx('out');fl=calm?0:.25;return true};
const kapi=i=>KAP.findIndex(k=>i<=k.e);function next(){blende(()=>zi<KAP[kapi(zi)].e?los(zi+1):ende(),.8)}
const tipp=(t,l=6)=>{tip={t,l,m:l}};
function sterne(d){Z.st.forEach((s,i)=>{if(save.st.s[zi]>>i&1||s.weg)return;if(p&&!p.weg&&Math.hypot(s.x-p.x,s.y-(p.y-28))<36){s.weg=1;save.st.s[zi]|=1<<i;store();sfx('bell');sfx('spark',8);funken(s.x,s.y,22,'#8fd8ff');wort(s.x,s.y-24,'Sternsplitter!','#bfeaff')}})}
function tick(d){d=Math.min(d,.04);if(!Z){T+=calm?0:d;return}if(panel)return;T+=d;if(fn){fa=Math.min(1,fa+d*fz);if(fa>=1){const f=fn;fn=null;fz=-2.6;f();if(!Z)return}}else if(fa>0)fa=Math.max(0,fa+d*fz);
 redeStep(d);if(sz>0)sz-=d;if(tip&&sz<=0&&(tip.l-=d)<=0)tip=null;if(shk>0)shk-=d;if(fl>0)fl-=d*1.6;if(inv>0)inv-=d;hibi(d);ptStep(d);
 /* Feste kleine Schritte, damit auf jedem Gerät derselbe Sprung herauskommt */
 Z.ac=(Z.ac||0)+d;while(Z&&Z.ac>=S){Z.ac-=S;const z=Z;coStep(S);if(Z!==z||panel)return;if(!Z.eigen){plStep(S);if(!p.weg)lauf(S);if(!p.weg&&p.y>(Z.tief||720))sturz('tief')}Z.step?.(S);if(Z!==z||panel)return}
 if(!Z.eigen||Z.stern)sterne(d);const[u,v]=camZ(),q=Z.camH||5;cx+=(u-cx)*Math.min(1,d*q);cy+=(v-cy)*Math.min(1,d*q)}
function bild(){g=G;g.setTransform(sc,0,0,sc,0,cv.height-H*sc);const t=vt(),h=vh();if(!Z){bildMenu();return}const s=shk>0&&!calm?shk*22:0,ox=cx,oy=cy;cx+=Math.sin(T*83)*s;cy+=Math.cos(T*71)*s*.7+hebe();
 Z.fern?.();g.save();const kp=Z.kipp||0;if(kp){g.translate(0,Z.km);g.scale(1,Math.abs(1-2*kp)<.06?.06:1-2*kp);g.translate(0,-Z.km)}g.translate(-cx,-cy);Z.hinten?.();for(const q of Z.so)if(q.k==='dach')platt(q,Z.licht??1);for(const q of Z.pl)platt(q,Z.licht??1);Z.mitte?.();Z.st.forEach((s,i)=>{if(!(save.st.s[zi]>>i&1)&&!s.weg)splitter(s.x,s.y,T);else if(!s.weg)al(.25,()=>splitter(s.x,s.y,T))});if(!Z.eigen){hibiDraw();du()}Z.vorn?.();ptDraw();g.restore();Z.schatten?.();Z.oben?.();
 cx=ox;cy=oy;if(fl>0&&!calm){g.fillStyle='#fff6e0';al(fl,()=>g.fillRect(0,t,W,h))}
 if(Z.co&&!Z.offen||dl)balk(1);else balk(0);
 if(Z.herz&&!Z.co)for(let i=0;i<Z.herz;i++)herz(28+i*34,ob()+22,i<hp);Z.hud?.();
 if(tip&&sz<=0){const a=Math.min(1,tip.l*2,(tip.m-tip.l)*4+.2);al(a,()=>{const f=W<700?19:21;g.font=`800 ${f}px Grandstander,"Trebuchet MS",sans-serif`;const w=Math.min(W-24,g.measureText(tip.t).width+40);const y=Z.tu?H*.62:Math.max(ob()+92,t+Math.min(150,h*.24));rr(W/2-w/2,y-28,w,42,21);fill('#1a0c2ecc');txt(tip.t,W/2,y,Math.min(f,f*(W-64)/g.measureText(tip.t).width||f),'#fff3e2','center')})}
 if(sz>0){const a=Math.min(1,sz*1.4,(3.4-sz)*3);al(a,()=>{const y=t+h*.32,z=W<700?40:56;txt(SZ[zi].n,W/2,y,z*Math.min(1,(W-40)/(SZ[zi].n.length*z*.56)),'#ffe3a8','center');{const k=KAP[kapi(zi)];txt('Kapitel '+(kapi(zi)+1)+', Szene '+(zi-k.a+1)+' von '+(k.e-k.a+1),W/2,y+34,20,'#d9b8ff','center')}})}
 if(fa>0){g.fillStyle='#04020c';al(fa,()=>g.fillRect(0,t,W,h))}}
let bk=0;function balk(a){bk+=(a-bk)*.12;if(bk<.01)return;const h=44*bk;g.fillStyle='#04020c';g.fillRect(0,vt(),W,h);g.fillRect(0,H-h,W,h)}
function herz(x,y,on){g.save();g.translate(x,y);g.beginPath();g.moveTo(0,10);g.bezierCurveTo(-18,-4,-10,-16,0,-7);g.bezierCurveTo(10,-16,18,-4,0,10);fill(on?'#ff5a6a':'#3a2450');ink('#1a0a24',2.6);if(on){g.beginPath();g.arc(-5,-6,2.4,0,TAU);fill('#ffd0d8')}g.restore()}
/* Balken für den Fortschritt einer Szene */
function messer(k,t,c='#ffb04a'){const w=Math.min(360,W*.5),x=W/2-w/2,y=Z.mu&&vt()>-150?H-58:ob()+8;rr(x-4,y-4,w+8,20,10);fill('#1a0c2ecc');rr(x,y,Math.max(12,w*cl(k,0,1)),12,6);fill(c);txt(t,W/2,y+34,16,'#fff3e2','center')}
/* ---------- Szene 1: Laternen anzünden, frei herumlaufen, dann der Diebstahl ---------- */
const SZ=[];
SZ[0]={n:'Der letzte Sonnenstrahl',mk(){
 const pl=[{x:1580,y:322,w:110},{x:1734,y:236,w:96},{x:1572,y:150,w:136},bew({x:2150,y:388,w:92,k:'korb'},{mx:138,f:1.4}),{x:3140,y:384,w:92,k:'trom'},{x:3262,y:160,w:170},{x:3440,y:252,w:80},
   {x:3834,y:322,w:70,k:'brett'},{x:3990,y:282,w:70,k:'brett'},{x:4146,y:326,w:70,k:'brett'}],so=[dach(-200,410,1000,1),dach(890,380,430,2),dach(1420,410,520,3),dach(2480,400,470,4),dach(3060,420,300,5),dach(3500,340,270,6),dach(4280,390,270,7),dach(4640,410,1200,8)];
 const la=[[1160,380],[1640,150],[2720,400],[3372,160],[4430,390]].map(([x,y])=>({x,y,on:0})),gr={x:5240,y:410,on:0};/* Krähen: ein Stoß, kein Herzverlust */const kr=[[1110,344,150,1.3],[2690,372,150,1.7],[3650,292,90,1.9],[4430,358,110,2.1]].map(([x,y,r,f],i)=>({bx:x,y,r,f,i,x,d:1,z:0}));let n=0,da=0,licht=1,wind=0,dieb=null,zu=0,kx=560,war={};
 const nah=(x,w=90)=>p.gr&&Math.abs(p.x-x)<w;
 const szene={w:5800,so,pl,st:[{x:2198,y:176},{x:3186,y:62},{x:4030,y:176}],mus:'a',
 auf(){hb.on=false;co(function*(){Z.cam=[900,vt()<-100?-40:0];Z.camH=1.1;[cx,cy]=[1500,0];yield 2.6;Z.cam=null;Z.camH=2;yield 1.2;yield geh(470);yield .2;
  yield rede([['kiku','Da bist du ja! Schnell, die Sonne ist gleich weg.'],['kiku','In unserem Viertel sind noch fünf Laternen dunkel. Meine Knie machen das nicht mehr mit, all die Dächer …'],{q:['Ich mach das schon!','Warum ist das so wichtig?'],r:[[['kiku','Ha! Genau das wollte ich hören.']],[['kiku','Weil die Dunkelheit wartet. Nur unser Licht hält sie von der Stadt fern. So war es schon immer.']]]},['kiku','Und nimm Hibi mit. Allein fürchtet sich die kleine Flamme im Dunkeln.']]);
  hb.on=true;hb.x=580;hb.y=360;sfx('spark',6);funken(580,360,16);yield .7;yield rede([['hibi','Ich fürchte mich gar nicht!'],['hibi','… Nur ein kleines bisschen. Komm, los!']]);Z.camH=5;tipp(touch?'Mit den Pfeilen laufen und springen. Zweimal springen geht höher!':'Pfeiltasten oder A und D: laufen. Leertaste: springen, auch zweimal!',8)})},
 step(d){for(const q of kr){const o=q.x;q.x=q.bx+Math.sin(T*q.f+q.i*2)*q.r;q.d=Math.sign(q.x-o)||1;q.z-=d;if(licht===1&&q.z<=0&&frei()&&!p.weg&&Math.hypot(q.x-p.x,q.y-(p.y-26))<36){q.z=1.2;p.vx=(Math.sign(p.x-q.x)||1)*520;p.vy=-300;p.gr=false;sfx('out');shk=.2;puff(q.x,q.y,5);if(!war.kr){war.kr=1;ruft('Aua! Diese Krähe hat eine kleine Krone auf!')}}}da=mix(da,cl(p.x/4600,0,1),d*.7);kx=n>=5||p.x>4300?5080:560;
  for(const l of la){if(l.on&&l.on<1)l.on=Math.min(1,l.on+d*2.5);if(!l.on&&!p.weg&&Math.hypot(p.x-l.x,(p.y-l.y))<46){l.on=.01;n++;sfx('bell');sfx('spark',n*2);funken(l.x,l.y-74,26);cp=[l.x,l.y];wort(l.x,l.y-120,n+' von 5');if(n===1)ruft('Ja! Schau, wie sie leuchtet!');if(n===3)ruft('Schon drei! Von hier oben sieht man die ganze Stadt.');if(n===5){ruft('Das waren alle! Zurück zu Oma Kiku, zum großen Platz!');tipp('Lauf nach rechts zur Großen Laterne',7)}}}
  if(p.gr&&p.on&&p.on.k==='dach'&&p.x>p.on.x+30&&p.x<p.on.x+p.on.w-30&&!p.on.t)cp=[p.x,p.on.y];
  if(!war.tee&&nah(1475,70)&&frei()){war.tee=1;co(function*(){yield rede([['kap','Psst. Hast du den Turm heute schon gesehen? Da oben brennt Licht. Dabei wohnt dort seit hundert Jahren niemand mehr.'],['hibi','Wer war das denn? Mit so einer Kapuze …']])})}
  if(!war.mika&&nah(2860,80)&&frei()){war.mika=1;co(function*(){yield rede([['mika','Hallo! Ich baue gerade den größten Papierdrachen der Stadt! Der trägt sogar einen Menschen!'],{q:['Das will ich sehen!','Klingt gefährlich …'],r:[[['mika','Wenn er fertig ist, darfst du mitfliegen. Versprochen!']],[['mika','Ach was! Man darf nur nicht nach unten schauen.']]]}])})}
  if(!war.platz&&p.x>4960&&p.gr&&frei()){if(n<5){if(!war.t||T-war.t>6){war.t=T;tipp('Noch '+(5-n)+(n===4?' Laterne ist dunkel.':' Laternen sind dunkel.')+' Der Pfeil zeigt dir den Weg.')}}else{war.platz=1;co(raub)}}
  if(wind>0){wind-=d;if(Math.random()<.5)teil(cx+W+20,R(120,420),{vx:R(-1500,-900),vy:R(-30,30),l:.9,c:'#d9c8f0',z:R(1.5,3)})}},
 fern(){himmel(Math.max(da*.92,1-licht),licht)},
 hinten(){
  /* Zuhause */
  {const x=60,y=410;rr(x,y-150,230,150,4);fill('#6a3a5a');rr(x+30,y-96,54,96,[27,27,0,0]);fill('#2c1338');rr(x+120,y-104,76,56,6);fill(licht>.5?'#ffcf8a':'#1a1236');g.beginPath();g.moveTo(x+158,y-104);g.lineTo(x+158,y-48);g.moveTo(x+120,y-76);g.lineTo(x+196,y-76);ink('#4a2440',4);g.beginPath();g.moveTo(x-34,y-142);g.quadraticCurveTo(x+16,y-160,x+40,y-206);g.lineTo(x+190,y-206);g.quadraticCurveTo(x+214,y-160,x+264,y-142);g.closePath();fill('#2f7f86');ink('#1a3a48',3);lat(x+100,y-106,.6,licht)}
  /* Teehaus mit drei Stockwerken */
  {const y=410,c=['#7a3a4a','#8a4452','#9a4e5a'];for(let i=0;i<3;i++){const w=250-i*34,x=1540+i*17,v=y-88*(i+1);g.fillStyle=c[i];g.fillRect(x,v,w,90);for(let u=x+22,j=0;u<x+w-30;u+=44,j++){rr(u,v+30,24,34,[12,12,2,2]);fill(licht>.5?'#ffc46a':'#231638')}g.beginPath();g.moveTo(x-24,v+8);g.quadraticCurveTo(x,v+2,x+10,v-12);g.lineTo(x+w-10,v-12);g.quadraticCurveTo(x+w,v+2,x+w+24,v+8);g.closePath();fill('#2a5a66');ink('#14303c',2.4)}lat(1536,346,.55,licht);lat(1796,346,.55,licht)}
  if(!war.tee||p.x<1900)kapuze(1500,410,p.x<1500?-1:1,0,{ohne:1});
  g.beginPath();g.moveTo(1880,-60);g.quadraticCurveTo(2200,280,2500,-40);ink('#22112c',3);
  /* Mikas Werkstatt */
  {const x=2880,y=400;g.save();g.translate(x,y-104);g.rotate(-.12+Math.sin(T)*.03);poly(0,-66,46,0,0,74,-46,0);fill('#ff6b57');ink('#3a1026',3);poly(0,-66,46,0,0,8);fill('#ffd76b');poly(0,74,-46,0,0,8);fill('#7ff0d2');g.beginPath();g.moveTo(0,-66);g.lineTo(0,74);g.moveTo(-46,0);g.lineTo(46,0);ink('#3a1026',2.4);g.restore()}mika(2850,400,p.x<2850?-1:1,T,{wink:Math.abs(p.x-2850)<260});
  g.fillStyle='#4a2c3c';g.fillRect(3300,172,10,250);g.fillRect(3390,172,10,900);
  g.beginPath();g.moveTo(3760,240);g.quadraticCurveTo(4030,290,4300,240);ink('#22112c',2.4);for(const[u,c]of[[.2,'#ffc9dd'],[.42,'#7ff0d2'],[.64,'#ffd76b'],[.84,'#b9a2ff']]){const x=3760+540*u,y=240+100*u*(1-u);rr(x-17,y,34,44+Math.sin(T*2+u*9)*2,3);fill(mc('#2a2450',c,licht));ink('#22112c',2)}
  /* Die Große Laterne */
  {const{x,y}=gr;g.fillStyle='#4a2c3c';g.fillRect(x-92,y-290,14,290);g.fillRect(x+78,y-290,14,290);rr(x-130,y-306,260,20,6);fill('#a8263a');ink('#22112c',3);rr(x-112,y-268,224,12,4);fill('#a8263a');ink('#22112c',2.4);g.beginPath();g.moveTo(x,y-286);g.lineTo(x,y-250);ink('#22112c',5);lat(x,y-158,4.3,gr.on,'#ff7a3a');if(gr.on)gl(x,y-160,420,'#ffb04a',gr.on*.4)}
  for(let i=0;i<9;i++)lat(4700+i*130-(i>3?20:0),i%2?250:270,.5,i===4?0:licht>.5?.8:0,['#ff6b4a','#ffd76b','#7ff0d2'][i%3]);
  for(const l of la){const y=l.y;g.fillStyle='#2f1a34';g.fillRect(l.x-3,y-120,6,120);g.fillRect(l.x-3,y-122,34,6);lat(l.x+26,y-84,1.15,l.on*licht)}
  if(licht===1&&!war.platz)for(const q of kr){const f=Math.sin(T*13+q.i)*13;g.save();g.translate(q.x,q.y);g.scale(q.d*1.25,1.25);g.beginPath();g.moveTo(-4,0);g.quadraticCurveTo(-14,-14-f,-30,-6-f);g.quadraticCurveTo(-14,2,-4,6);g.moveTo(4,0);g.quadraticCurveTo(14,-14-f,30,-6-f);g.quadraticCurveTo(14,2,4,6);fill('#0b0920');ink('#e8dcff',2);g.beginPath();g.ellipse(0,2,11,9,0,0,TAU);fill('#0b0920');ink('#e8dcff',2);poly(9,1,20,4,9,7);fill('#ffb04a');poly(-3,-6,-1,-14,3,-9,7,-14,8,-5);fill('#ffd76b');dot(5,-1,2,'#ff5a4a');g.restore()}
  kiku(kx,410,p.x<kx?-1:1,T,{aus:licht<.5});if(dieb)taro(dieb.x,dieb.y,dieb.d,dieb)},
 hud(){if(n<5&&!Z.co){txt(n+' von 5 Laternen',W-18,ob()+26,17,'#ffd76b','right');const l=la.filter(q=>!q.on).sort((a,b)=>Math.abs(a.x-p.x)-Math.abs(b.x-p.x))[0];if(l&&p.x>700){const u=l.x-cx,v=l.y-90-cy;if(u<40||u>W-40||v<ob()+30){const a=cl(u,44,W-44),b=cl(v,ob()+80,330);g.save();g.translate(a,b+Math.sin(T*5)*4);g.rotate(Math.atan2(v-b,u-a));gl(0,0,40,'#ffb04a',.6);poly(16,0,-8,-12,-3,0,-8,12);fill('#ffd76b');ink('#3a1026',2.4);g.restore()}}}},
 get licht(){return licht},get test(){return{la,n,war}}};
 function*raub(){yield geh(5150);p.d=1;yield rede([['kiku','Wunderbar! Das ganze Viertel leuchtet wieder.'],['kiku','Und jetzt das Schönste: die Große Laterne. Ihre Flamme brennt seit tausend Jahren. Mach du es heute, ja?'],['hibi','Oh, darf ich? Darf ich?']]);
  hb.zu=[gr.x,gr.y-150];yield 1;for(let i=0;i<30;i++){gr.on=(i+1)/30;yield .03}sfx('bell');sfx('por');fl=calm?0:.5;funken(gr.x,gr.y-150,60,'#ffd76b',420);Z.cam=[gr.x-60,Math.min(0,-60)];Z.camH=1.6;yield 2.4;hb.zu=null;
  yield rede([['kiku','Siehst du? Solange sie brennt, kann uns nichts geschehen.']]);Z.mus='c';wind=1.6;sfx('wing');sfx('boss');shk=.3;yield 1;
  dieb={x:gr.x+330,y:-120,d:-1,air:1,up:200};for(let i=0;i<34;i++){dieb.y=mix(-120,gr.y-306,(i+1)/34);dieb.x=mix(gr.x+330,gr.x+60,(i+1)/34);yield .016}dieb.air=0;dieb.steht=1;sfx('drum');yield .5;
  yield rede([['taro','Hübsches Feuer. Das nehme ich mit.'],['kiku','Taro! Ohne die große Flamme wird es hier nie wieder hell!'],['taro','Ich weiß.']]);
  sfx('raun');dieb.glas=1;for(let i=0;i<24;i++){gr.on=1-(i+1)/24;teil(gr.x+R(-40,40),gr.y-150+R(-40,40),{vx:(dieb.x-gr.x)*2.2,vy:-280,l:.5,c:'#ffd76b',z:4});yield .03}
  for(let i=0;i<40;i++){licht=1-(i+1)/40;if(i%8===0)sfx('tick');yield .045}sfx('raun');yield .8;yield rede([['taro','Tut mir leid, Oma. Aber es gibt jemanden, vor dem ich mehr Angst habe als vor dir.']]);
  dieb.steht=0;dieb.air=1;dieb.up=-200;dieb.d=1;sfx('jump');for(let i=0;i<40;i++){const k=(i+1)/40;dieb.x=gr.x+60+k*900;dieb.y=gr.y-306-Math.sin(k*2.4)*150;yield .016}dieb=null;Z.cam=null;Z.camH=4;yield .4;
  yield rede([['kiku','Die Flamme … Wenn sie bis zum Morgen nicht zurück ist, erlischt sie für immer.'],{q:['Ich hole sie zurück.','Hinterher!'],r:[[['kiku','Pass auf dich auf, Kind.']],[]]},['hibi','Da vorn läuft Taro! Los, los, los!']]);yield geh(5700,420);next()}
 return szene}};
/* ---------- Szene 2: Verfolgung. Erst über die Dächer, dann an drei Seilen, dann bricht alles ein ---------- */
SZ[1]={n:'Haltet den Dieb!',hr:1,sp:0,mk(){
 let ph=0,m=0,V=430,rx=0,ob=[],sp=[],gap=420,tx=0,ty=410,tv=0,tair=0,ruh=1.2,wurf=0,spur=1,sy=0,cut=[0,0,0],cn=0,poles=0,grab=0,war={},zeit=0,pat=0;const ZIEL=[60,60,42],so=[];
 const LN=[0,-92,-184],base=()=>300,ly=(l,x)=>base()+LN[l]+Math.sin(x*.004)*10;
 const wachs=()=>{while(rx<cx+W+1100){const a=so[so.length-1],br=ph===2,w=R(br?370:440,br?520:780),lu=ph===2?R(110,150):R(90,190),y=cl(a.y+R(-60,60),340,440),q=dach(rx+lu,y,w,so.length%4);so.push(q);const x0=q.x,k=pat++%5;rx=q.x+w;
   /* nie genau da, wo man nach der Lücke landet */const fa=br?.66:.57;if(k===0||k===3)ob.push({t:'kiste',x:x0+w*fa,y,w:44,h:44});if(k===1)ob.push({t:'leine',x:x0+w*(br?.62:.5),y:y-104,w:120,h:66});if(k===4&&w>520){ob.push({t:'kiste',x:x0+w*.36,y,w:44,h:44});ob.push({t:'leine',x:x0+w*.72,y:y-104,w:110,h:66})}
   const n=5,hoch=k===0||k===3?w*fa+22:0;for(let i=0;i<n;i++){const u=hoch?hoch-120+i*60:w*.2+i*44;sp.push({x:x0+u,y:y-(hoch?62+Math.sin((i+.5)/n*Math.PI)*96:k===1?26:40)})}
   for(let i=0;i<2;i++)sp.push({x:x0-lu/2-30+i*60,y:Math.min(y,a.y)-110})}};
 const seile=()=>{while(rx<cx+W+900){const l=Math.floor(R(0,3)),k=pat++%4;const frei=[0,1,2].filter(i=>i!==l);ob.push({t:k%2?'kraehe':'lampe',x:rx,l,w:44,h:44});if(k===2||zeit>14)ob.push({t:'lampe',x:rx,l:frei[k%2],w:44,h:44});const f=k===2||zeit>14?frei[1-k%2]:frei[Math.floor(R(0,2))];for(let i=0;i<4;i++)sp.push({x:rx-60+i*44,l:f});rx+=R(330,430)}};
 const start=k=>{ph=k;m=0;ob=[];sp=[];zeit=0;pat=0;wurf=2.5;hp=3;so.length=0;cx=0;grab=0;war.ein=0;
  if(k!==1){V=k?480:460;so.push(dach(-300,410,1150,1));rx=850;p=Object.assign(mkP(200,410),{vx:V});gap=430;tx=630;ty=410;wachs()}else{V=535;rx=1000;spur=1;p=Object.assign(mkP(200,ly(1,200)+74),{});sy=LN[1];cut=[0,0,0];tx=700;seile()}cx=p.x-Math.min(230,W*.24);hb.x=p.x-40;hb.y=p.y-60};
 const s={get test(){return{ph,m,V,ob,sp,so,spur,cut,grab,LN,ly,tx,ty}},eigen:1,herz:3,w:1e9,mus:'d',cq:.24,camH:40,so,get licht(){return 0},camY:()=>0,auf(){start(0);Z.co=null;tipp(touch?'Sammle die Funken aus dem Glas! Pfeil hoch: springen. Pfeil runter: rutschen':'Sammle die Funken aus dem Glas! Springen und ducken wie immer',6)},neu(w){if(w==='aus')start(ph);else{const q=so.find(q=>q.x+q.w>p.x+260&&q.x>cx-200)||so[0];p=Object.assign(mkP(Math.max(q.x+40,p.x),q.y),{vx:V});ob=ob.filter(o=>o.x>p.x+320||o.x<p.x-100);tx=Math.max(tx,p.x+gap)}},
 step(d){zeit+=d;if(grab){griff(d);return}if(ph===1)bahn(d);else renn(d);
  for(const q of sp){if(q.w)continue;const y=ph===1?ly(q.l,q.x)+44:q.y;if(Math.abs(q.x-p.x)<32&&Math.abs(y-(p.y-26))<46){q.w=1;m++;sfx('spark',m);funken(q.x,y,5);if(m>=ZIEL[ph]&&!grab){grab=.001;sfx('dash')}}}
  ob=ob.filter(o=>o.x>cx-300);sp=sp.filter(q=>!q.w&&q.x>cx-100);while(so.length>2&&so[0].x+so[0].w<cx-300)so.shift()},
 vor(){},
 fern(){himmel(1,.06)},
 hinten(){if(ph===1){for(let l=0;l<3;l++){g.beginPath();for(let x=cx-20;x<=cx+W+20;x+=30)g.lineTo(x,ly(l,x));if(cut[l]>0){g.globalAlpha=cut[l]>1.1?1:.25;ink(cut[l]>1.1&&(T*12|0)%2?'#ff5a4a':'#5a4a7a',4)}else ink('#8f86c8',4);g.globalAlpha=1}
   for(let x=Math.floor(cx/760)*760;x<cx+W+100;x+=760){g.fillStyle='#1a1540';g.fillRect(x,60,18,600);rr(x-34,84,86,12,4);fill('#2b2a5c')}}
  for(const q of sp)if(!q.w){const y=ph===1?ly(q.l,q.x)+44:q.y;gl(q.x,y,26,'#ffb04a',.9);flamme(q.x,y+3,.42,T+q.x,1,0)}
  for(const o of ob){const y=ph===1?ly(o.l,o.x):o.y;if(o.t==='kiste')platt({k:'kiste',x:o.x,y:y-o.h,w:o.w,kh:o.h});
   if(o.t==='leine'){g.fillStyle='#1a1540';g.fillRect(o.x-8,y-20,6,126);g.fillRect(o.x+o.w+2,y-20,6,126);g.beginPath();g.moveTo(o.x-6,y-14);g.lineTo(o.x+o.w+6,y-14);ink('#cfc8ff',2);for(let i=0;i<3;i++){const u=o.x+4+i*(o.w-8)/3;rr(u,y-13,(o.w-18)/3,o.h+Math.sin(T*5+i)*3,3);fill(['#ff8fb0','#8fe0d0','#ffd98a'][i]);ink('#22112c',2)}}
   if(o.t==='rolle'){g.save();g.translate(o.x+20,y-20);g.rotate(-o.x*.05);dot(0,0,21,'#22112c');dot(0,0,18,'#a8683a');g.beginPath();g.arc(0,0,11,0,TAU);ink('#5a3622',3);g.beginPath();g.moveTo(-17,0);g.lineTo(17,0);ink('#5a3622',3);g.restore()}
   if(o.t==='lampe'){lat(o.x+22,y+34,1.25,0);g.beginPath();g.arc(o.x+22,y+34,27+Math.sin(T*6)*2,0,TAU);ink('#ff6b8a',2.4)}
   if(o.t==='kraehe'){const f=Math.sin(T*13+o.x)*13;g.save();g.translate(o.x+22,y+22);g.beginPath();g.moveTo(-4,0);g.quadraticCurveTo(-14,-14-f,-30,-6-f);g.quadraticCurveTo(-14,2,-4,6);g.moveTo(4,0);g.quadraticCurveTo(14,-14-f,30,-6-f);g.quadraticCurveTo(14,2,4,6);fill('#0b0920');ink('#8f86c8',2);g.beginPath();g.ellipse(0,2,11,9,0,0,TAU);fill('#0b0920');ink('#8f86c8',2);poly(-9,1,-20,4,-9,7);fill('#ffb04a');dot(-5,-1,2,'#ff5a4a');g.restore()}}
  if(ph===1){taro(tx,ty+62,1,{air:1,up:200,glas:1});g.beginPath();g.moveTo(tx+10,ty+2);g.lineTo(tx+24,ty+18);ink('#cfc8ff',3)}else taro(tx,ty,1,{air:tair>0,up:tv,run:tx/26,glas:1})},
 vorn(){if(p.weg)return;hibiDraw();if(ph===1&&!grab){g.beginPath();g.moveTo(p.x+12,p.y-46);g.lineTo(p.x+4,p.y-74);ink('#cfc8ff',3);gl(p.x+4,p.y-74,18,'#ffd76b',.8)}du()},
 hud(){messer(m/ZIEL[ph],['Bleib dran!','Weiter, immer weiter!','Gleich hast du ihn!'][ph])}};
 const schlag=()=>{if(!treffer())return;m=Math.max(0,m-3);if(hp<=0){tipp('Er hängt dich ab! Gleich noch einmal.',3);sturz('aus')}else ruft(['Autsch!','Vorsicht!','Weiter, weiter!'][hp]||'Autsch!',1.6)};
 function renn(d){wachs();if(p.weg)return;p.vx=mix(p.vx,V,d*4);const oy=p.y;p.buf-=d;p.coy=p.gr?.1:p.coy-d;p.h=K.down?28:52;if(p.buf>0&&(p.coy>0||p.j<2)&&!fn){const e=p.coy>0;p.vy=e?-JUMP:-JUMP2;p.j=e?1:2;p.coy=p.buf=0;p.gr=false;sfx('jump')}if(!K.up&&p.vy<-330)p.vy+=GRAV*1.3*d;p.vy+=GRAV*d*(K.down&&!p.gr?1.7:1);p.x+=p.vx*d;p.y+=p.vy*d;p.gr=false;
  for(const q of so){if(p.x+13<q.x||p.x-13>q.x+q.w)continue;if(p.vy>=0&&oy<=q.y+16&&p.y>=q.y){p.y=q.y;p.vy=0;p.gr=true;p.j=0}else if(p.y>q.y+16&&p.x<q.x+30&&p.y<q.y+90){p.y=q.y;p.vy=-300;p.gr=false;staub(p.x,p.y)}}
  p.run+=p.vx*d/26;if(p.y>640){hp--;if(hp<=0){tipp('Er hängt dich ab! Gleich noch einmal.',3);sturz('aus')}else{inv=1.5;sturz('loch')}return}
  /* Taro läuft voraus, springt über jede Lücke und wirft Fässer */
  tx+=(p.x+gap-tx)*Math.min(1,d*3)+V*d*.0;const q=so.find(q=>tx>=q.x-6&&tx<=q.x+q.w+6),nx=so.find(q=>q.x>tx),zi=q?q.y:(nx?nx.y:410);if(tair>0){tv+=GRAV*d;ty+=tv*d;if(q&&tv>0&&ty>=q.y){ty=q.y;tair=0}else if(ty>zi+30){ty=zi}}else{ty=q?q.y:ty;const lk=q?q.x+q.w-tx:0;if(!q||lk<24||ob.some(o=>o.t==='kiste'&&o.x-tx>0&&o.x-tx<60)){tair=1;tv=-640}}
  if((wurf-=d)<=0&&!tair&&q){wurf=ph?1.8:2.1;ob.push({t:'rolle',x:tx-20,y:q.y,w:40,h:40,v:-150});sfx('drum')}
  for(const o of ob){if(o.v){o.x+=o.v*d;const r=so.find(q=>o.x+20>q.x&&o.x+20<q.x+q.w);if(r&&(o.vy||0)>=0&&o.y>=r.y-4){o.y=r.y;o.vy=0}else{o.vy=(o.vy||0)+GRAV*d;o.y+=o.vy*d}}
   const top=o.t==='leine'?o.y-12:o.y-o.h+4,bo=o.t==='leine'?o.y+o.h:o.y;if(p.x+11>o.x+4&&p.x-11<o.x+o.w-4&&p.y>top+4&&p.y-p.h<bo-3)schlag()}}
 function bahn(d){seile();if(p.weg)return;if(K.up&&!war.u&&spur<2){spur++;sfx('wing')}if(K.down&&!war.d&&spur>0){spur--;sfx('wing')}war.u=K.up;war.d=K.down;sy+=(LN[spur]-sy)*Math.min(1,d*13);p.x+=V*d;p.y=base()+sy+Math.sin(p.x*.004)*10+74;p.gr=false;p.vy=-10;p.h=52;p.run+=d*3;
  tx+=(p.x+Math.min(470,W*.55)-tx)*Math.min(1,d*3);const tl=1+Math.round(Math.sin(zeit*.8));ty+=(ly(tl,tx)-ty)*Math.min(1,d*5);if(Math.random()<.3)funken(p.x+6,p.y-74,1,'#ffd76b',90);
  if((cn-=d)<=0&&zeit>5){cn=4.4;cut[tl]=3;sfx('glass');ruft('Er schneidet das Seil durch! Wechseln!',1.8)}for(let i=0;i<3;i++)if(cut[i]>0){cut[i]-=d;if(cut[i]<1.1&&cut[i]>.2&&spur===i&&Math.abs(sy-LN[i])<20)schlag()}
  for(const o of ob)if(Math.abs(o.x+22-p.x)<30&&Math.abs(LN[o.l]-sy)<36)schlag()}
 /* Der Balken ist voll: ein Satz nach vorn, kurz sieht es aus, als hättest du ihn */
 function griff(d){if(war.ein)return;grab+=d;p.vx=V;const k=cl(grab/.7,0,1);p.x+=(tx-46-p.x)*Math.min(1,d*5)+V*d*.5;tx+=V*d*.5;if(ph!==1){p.y=mix(p.y,ty-20,d*5);p.vy=-100;p.gr=false}else p.y=mix(p.y,ty+74,d*5);
  if(k>=1&&!war.ein){war.ein=1;if(ph!==1){p.y=ty;p.gr=true;p.vy=0;p.vx=0}p.x=tx-52;sfx('expl');shk=.4;fl=calm?0:.4;funken(tx,ty-30,40);const a=ph;if(a===0)co(function*(){yield rede([['hibi','Fast! Du hattest ihn schon am Ärmel!'],['taro','Nicht schlecht, Laternenkind! Aber kannst du auch fliegen?'],['hibi','Er springt ans Seil! Festhalten!']]);blende(()=>{start(1);tipp('Pfeil hoch und runter: das Seil wechseln',5)})});
   if(a===1)co(function*(){yield rede([['taro','Du gibst wohl nie auf, was?'],['hibi','Niemals! Gib uns die Flamme zurück!']]);blende(()=>{start(2);tipp('Hier oben ist alles morsch. Nicht stehen bleiben!',4)})});
   if(a===2)co(function*(){yield rede([['hibi','Wir haben ihn! Wir ha… Moment. Hörst du das auch? Dieses Knacken?'],['taro','Oh nein.']]);sfx('crack');sfx('drum');shk=1.2;for(let i=0;i<26;i++){staub(p.x+R(-160,160),ty+R(-10,20),3,'#8f86c8');p.y+=9+i*1.6;p.rot=(p.rot||0)+.07;ty+=9+i*1.4;so.forEach(q=>q.y+=4+i);yield .03}next()})}}
 return s}};
/* ---------- Szene 3: Schleichen. Kapuzen mit Laternen, Suchlichter, hinter Kisten ducken ---------- */
SZ[2]={n:'Im dunklen Lagerhaus',mk(){
 const F=430,kist=(x,w=78,h=58)=>({k:'kiste',x,y:F-h,w,kh:h}),pl=[kist(380),kist(640),kist(880),kist(1290),kist(1540),kist(1800),kist(2060),kist(2400),kist(2650),kist(2900),kist(3150),
   {x:1390,y:330,w:110},{x:1530,y:236,w:120},{x:1720,y:172,w:120},{x:2960,y:330,w:120},{x:3080,y:236,w:150}];
 const boden={x:-200,y:F,w:4200,h:500,k:'boden'},tor={x:3420,y:-300,w:34,h:F+300,k:'tor'},so=[boden,{x:-60,y:-900,w:60,h:1500,k:'wand'},tor];
 const wa=[{x:520,a:470,b:850,d:1},{x:2560,a:2480,b:2790,d:1},{x:3120,a:2850,b:3330,d:-1}].map(q=>({...q,al:0,wt:0,run:0,y:F})),su=[[1420,150,1,0],[1700,150,1.2,2],[1960,140,1.35,4]].map(([x,r,f,o])=>({x,r,f,o,al:0,u:x}));let hebel=0,war={},ges=0;
 const versteckt=()=>p.gr&&p.h<40&&pl.some(q=>q.k==='kiste'&&p.x>q.x-4&&p.x<q.x+q.w+4&&p.y>q.y+20);
 return{get test(){return{wa,su,pl,hebel,versteckt,war}},w:3700,so,pl,mus:'s',v:230,camY:t=>Math.min(0,p.y-200-t),st:[{x:1780,y:126},{x:960,y:300},{x:3300,y:190}],
 auf(){p=mkP(130,-200);p.rot=0;Z.v=230;co(function*(){yield()=>p.gr;shk=.5;staub(p.x,p.y,24);sfx('drum');p.pose=1;yield 1.1;yield rede([['hibi','Autsch … Wo sind wir?'],['hibi','Und warum ist es hier so dunkel? Moment, ich mach mich ein bisschen heller.']]);p.pose=null;hb.l=1.25;sfx('spark',5);yield .4;
   yield rede([['kap','Hast du das gehört?'],['kap','Ratten. Schau trotzdem nach. Der Chef will keine Überraschungen.'],['hibi','Psst! Das sind Taros Leute. Wenn sie uns sehen, ist alles vorbei.']]);hb.l=1;tipp('Pfeil runter: Hinter einer Kiste ducken, dann sieht dich keiner',8)})},
 step(d){const v=versteckt();hb.l=mix(hb.l,v?.35:1,d*6);if(p.weg||fn)return;
  for(const w of wa){if(w.st>0){w.st-=d}else if(w.wt>0){w.wt-=d;if(w.wt<=0)w.d*=-1}else if(w.al<.15){w.x+=w.d*92*d;w.run+=92*d/22;if(w.d>0&&w.x>w.b||w.d<0&&w.x<w.a)w.wt=1.1}
   const dx=(p.x-w.x)*w.d,sieht=!v&&dx>-14&&dx<300&&Math.abs(p.y-w.y)<96&&frei();w.al=cl(w.al+(sieht?d*(dx<140?5:3.1):-d*1.2),0,1);if(w.al>=1){erwischt(w.x,w.y-90);return}}
  for(const s of su){s.u=s.x+s.r*Math.sin(T*s.f+s.o);const sieht=!v&&Math.abs(p.x-s.u)<50&&p.y>F-150&&frei();s.al=cl(s.al+(sieht?d*3.4:-d*1.5),0,1);if(s.al>=1){erwischt(p.x,p.y-90);return}}
  for(const x of[1150,2180])if(p.x>x&&cp[0]<x){cp=[x+10,F];wort(p.x,p.y-90,'Hier geht es weiter','#7ff0d2',16)}
  if(!war.b&&p.x>1150&&p.gr&&frei()){war.b=1;co(function*(){yield rede([['kap','Warum klaut der Chef eigentlich Licht? Wer kauft denn so was?'],['kap','Der verkauft das nicht. Da war so eine Stimme. Von oben. Von ganz oben.'],['kap','Vom Dach?'],['kap','Höher.'],['hibi','Eine Stimme von ganz oben … Mir wird kalt. Und ich bin eine Flamme!']]);tipp('Achte auf die Suchlichter',5)})}
  if(!war.c&&p.x>2250&&p.gr&&frei()){war.c=1;co(function*(){Z.cam=[3300,null];Z.camH=2;yield 1.6;yield rede([['hibi','Das Tor da hinten ist zu. Aber siehst du den Hebel, oben auf dem Balken?']]);Z.cam=null;yield .8;Z.camH=5})}
  if(!hebel&&Math.abs(p.x-3190)<34&&p.y<246&&p.gr){hebel=.01;sfx('drum');co(function*(){Z.cam=[3380,null];for(let i=0;i<50;i++){hebel=(i+1)/50;tor.h=F+300-hebel*330;shk=.08;yield .02}sfx('gong');for(const w of wa.slice(1))w.st=2.4;ruft('Offen! Jetzt aber schnell!');yield .5;Z.cam=null})}
  if(p.x>3560&&!war.e){war.e=1;co(function*(){yield geh(3680,260);next()})}},
 neu(){for(const w of wa){w.al=0;w.st=0;w.wt=0;w.x=w.b;w.d=-1}for(const s of su)s.al=0},
 fern(){const t=vt();g.fillStyle='#0d0a22';g.fillRect(0,t,W,vh());for(const[f,c]of[[.3,'#15112f'],[.6,'#1b1539']]){const o=(cx*f)%240;g.fillStyle=c;for(let x=-o;x<W+60;x+=240){g.fillRect(x,t,f>.5?26:18,vh());for(let y=F-120;y>t;y-=150)g.fillRect(x-40,y,130,12)}}},
 hinten(){const t=cy+vt();g.save();for(let x=Math.floor(cx/420)*420;x<cx+W+100;x+=420){const y=F-250;rr(x+60,y,150,96,4);fill('#241c48');ink('#0b0820',4);rr(x+70,y+10,130,76,2);fill('#0f1638');for(let i=0;i<5;i++)dot(x+84+i*25,y+20+seedQ(i+x,3)*50,1.5,'#cfd8ff');g.beginPath();g.moveTo(x+135,y);g.lineTo(x+135,y+96);ink('#0b0820',4);
   for(let i=0;i<3;i++){const h=40+seedQ(i+x/60,5)*70;rr(x+250+i*48,F-h,42,h,4);fill(['#2a1f4c','#231a44','#30245a'][i]);ink('#0b0820',2.4)}}g.restore();
  g.fillStyle='#3a2a4a';g.fillRect(cx-10,F,W+20,400);g.fillStyle='#4f3a5e';g.fillRect(cx-10,F,W+20,9);g.beginPath();for(let x=Math.floor(cx/70)*70;x<cx+W;x+=70){g.moveTo(x,F+9);g.lineTo(x-10,H+60)}ink('#241832',3);
  g.fillStyle='#120d28';g.fillRect(-400,t,400,vh());
  /* Loch im Dach, durch das ihr gefallen seid */
  gl(130,F-20,150,'#6f8fff',.3);al(.13,()=>{poly(90,t-60,170,t-60,230,F,40,F);fill('#a8c0ff')});
  {const x=3190,y=236;g.save();g.translate(x,y);rr(-14,-8,28,10,3);fill('#5a4a7a');g.rotate(-.7+hebel*1.4);g.beginPath();g.moveTo(0,0);g.lineTo(0,-34);ink('#22112c',8);ink('#c9b8e8',5);dot(0,-36,7,hebel?'#7ff0d2':'#ff5a6a');g.restore();gl(x,y-30,50,hebel?'#7ff0d2':'#ff5a6a',.5)}
  {const y=tor.y,b=tor.y+tor.h;if(b>t){g.fillStyle='#4a3a6a';g.fillRect(tor.x,Math.max(y,t),tor.w,b-Math.max(y,t));g.beginPath();for(let v=b-30;v>t;v-=44){g.moveTo(tor.x,v);g.lineTo(tor.x+tor.w,v)}ink('#1a1236',5);g.strokeStyle='#1a1236';g.strokeRect(tor.x,Math.max(y,t-9),tor.w,b-Math.max(y,t-9))}}
  gl(3680,F-60,200,'#7fa8ff',.5)},
 mitte(){for(const w of wa){if(w.x<cx-300||w.x>cx+W+300)continue;kapuze(w.x,w.y,w.d,w.wt>0||w.al>.15?0:w.run);if(w.al>.05)txt(w.al>.6?'!':'?',w.x,w.y-80,20+w.al*18,w.al>.6?'#ff5a5a':'#ffd76b','center')}},
 vorn(){/* Wer sich hinter der Kiste duckt, verschwindet dahinter */if(versteckt())for(const q of pl)if(q.k==='kiste'&&Math.abs(q.x+q.w/2-p.x)<70)al(.86,()=>platt(q))},
 schatten(){const li=[[hb.x,hb.y,170*hb.l,.85],[p.x,p.y-26,90,.6],[130,F-60,120,.6],[3190,206,60,.6],[3680,F-60,190,.8]];for(const w of wa){const y=w.y-20,x=w.x+w.d*20;li.push([x,y,70,.9],{k:[[x,y-6],[x+w.d*318,F-108],[x+w.d*318,F+16],[x,y+8]],x,y,r:334})}for(const s of su){const t=F-420;li.push({k:[[s.x-10,t],[s.x+10,t],[s.u+62,F+8],[s.u-62,F+8]],x:s.x,y:t,r:520},[s.u,F-6,74,.8])}for(const s of Z.st)li.push([s.x,s.y,54,.6]);dunkel(.78,li);
  g.save();g.translate(-cx,-cy);for(const w of wa){const y=w.y-20,x=w.x+w.d*20;al(.16+.3*w.al,()=>{poly(x,y-6,x+w.d*300,F-104,x+w.d*300,F+8,x,y+8);fill(w.al>.6?'#ff5a4a':'#ffd76b')})}for(const s of su){const t=F-420;al(.14+.3*s.al,()=>{poly(s.x-10,t,s.x+10,t,s.u+54,F,s.u-54,F);fill(s.al>.5?'#ff5a4a':'#cfe0ff')});rr(s.x-16,t-14,32,16,5);fill('#5a4a7a')}for(const w of wa)if(w.al>.05)txt(w.al>.6?'!':'?',w.x,w.y-80,20+w.al*18,w.al>.6?'#ff5a5a':'#ffd76b','center');g.restore()},
 hud(){if(versteckt())txt('Versteckt',W/2,ob()+30,17,'#7ff0d2','center')}};
 function erwischt(x,y){ges++;sfx('boss');shk=.3;wort(x,y,'Erwischt!','#ff5a5a',26);sturz('gesehen')}}};
/* ---------- Szene 4: Das alte Tor singt vor, du spielst es mit den Glocken nach ---------- */
SZ[3]={n:'Das Lied des alten Tores',mk(){
 const F=410,GL=[[250,'#ff7a6b',62],[370,'#ffd76b',67],[490,'#7ff0d2',69],[610,'#b9a2ff',74]].map(([x,c,t],i)=>({x,y:258,c,t,i,h:0})),tor={x:830,y:-400,w:120,h:F+400,k:'tor'},so=[{x:-300,y:F,w:2060,h:600,k:'fels'},tor];
 let ph=0,lied=[],pos=0,zeig=-1,auf=0,ohr=0,fehl=0,war={},wach=0,dr=0,vh0=0;const neuLied=n=>{lied=[];while(lied.length<n){const k=Math.floor(R(0,4));if(lied.length<2||k!==lied[lied.length-1]||k!==lied[lied.length-2])lied.push(k)}pos=0};
 const ton=(q,v=1)=>{q.h=1;if(A){const t=A.currentTime,f=mid(q.t);tone(t,f,1.7,.22*v,'sine');tone(t,f*2.01,1,.08*v,'sine');tone(t,f*2.76,.7,.05*v,'sine')}gl(q.x,q.y,10,q.c)};
 const vorspiel=function*(){zeig=1;yield .5;for(const k of lied){ton(GL[k]);funken(GL[k].x,GL[k].y,5,GL[k].c,110);yield fehl>1?.8:.5}zeig=0;pos=0;Z.co=null;tipp('Jetzt du! Spring von unten gegen die Glocken',4)};
 const runde=n=>{neuLied([0,4,5,7][n]);ph=n;fehl=0};
 return{get test(){return{lied,pos,zeig,GL,war,ph}},w:1760,so,mus:'g',st:[{x:215,y:92},{x:60,y:170},{x:1064,y:196}],pl:[{x:20,y:316,w:92},{x:706,y:222,w:94},{x:172,y:144,w:516,k:'balken'}],
 auf(){co(function*(){yield geh(150);wach=.01;for(let i=0;i<30;i++){wach=(i+1)/30;shk=.05;yield .03}yield rede([['tor','Wer kommt da so spät durch meinen Hof?'],{q:['Wir jagen einen Dieb!','Ein Freund des Lichts.'],r:[[['tor','Jagen, rennen, eilen. Alle rennen. Und niemand hört mehr zu.']],[['tor','So? Das behaupten viele. Dann hörst du sicher auch gut zu.']]]},['tor','Ich singe dir ein Lied vor. Spiel es mir auf meinen Glocken nach, dann lasse ich dich durch.'],['hibi','Ein Lied? Wir haben es wirklich eilig …'],['tor','Dann hör gut zu.']]);runde(1);yield*vorspiel()})},
 step(d){for(const q of GL){q.h=Math.max(0,q.h-d*1.6);if(p.vy<0&&vh0<0&&!p.weg&&Math.abs(p.x-q.x)<36&&p.y-p.h<q.y+6&&p.y-p.h>q.y-34&&q.z!==1){p.vy=60;q.z=1;schlag(q)}if(p.gr)q.z=0}vh0=p.vy;auf=mix(auf,war.auf?1:0,d*1.4);tor.y=-400-auf*470;
  if(war.auf&&!war.m&&p.x>1170&&p.gr&&frei()){war.m=1;co(function*(){yield geh(1230);yield rede([['mika','Da seid ihr ja! Er ist fertig! Der größte Papierdrachen der Stadt!'],['hibi','Mika! Wie bist du denn hier hochgekommen?'],['mika','Geflogen, natürlich! Alle Laternen sind aus. Aber schaut mal: Oben auf dem Turm brennt noch ein Licht.'],['hibi','Die Große Flamme! Da ist Taro!'],{q:['Leihst du uns deinen Drachen?','Ich hab ein bisschen Angst …'],r:[[['mika','Er gehört euch! Aber bringt ihn heil zurück, ja?']],[['mika','Der Wind trägt dich, wenn du ihn lässt. Das sagt Oma Kiku immer.']]]}]);yield geh(1400);p.d=1;sfx('wing');dr=.01;for(let i=0;i<50;i++){dr=(i+1)/50;p.x=1400+dr*dr*420;p.y=F-90*dr-dr*dr*160;p.gr=false;p.vy=-30;yield .024}next()})}},
 fern(){himmel(1,.05);},
 hinten(){g.fillStyle='#1a1d44';g.fillRect(-300,F,2060,700);g.fillStyle='#2a3a66';g.fillRect(-300,F,2060,8);for(let x=-280,i=0;x<1750;x+=58,i++){rr(x,F+14+i%3*24,46,16,5);fill('#232a55')}
  g.beginPath();g.moveTo(1760,F);g.lineTo(1700,F+80);g.lineTo(1735,F+160);g.lineTo(1690,H+300);g.lineTo(1800,H+300);g.closePath();fill('#12143a');
  for(const[x,s]of[[-20,1],[150,.8],[1080,1.1]]){g.save();g.translate(x,F);g.scale(s,s);g.lineCap='round';g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(-14,-60,8,-120);g.moveTo(-3,-60);g.quadraticCurveTo(-30,-84,-44,-90);ink('#12143a',14);for(const[u,v,q]of[[8,-140,40],[-34,-104,30],[36,-116,28],[-8,-168,30]]){dot(u,v,q,'#1c2f55');dot(u-6,v-7,q*.7,'#26406a')}g.restore()}
  g.beginPath();g.moveTo(170,150);g.lineTo(690,150);ink('#12102e',14);ink('#5a3f6a',9);for(const x of[180,680]){g.fillStyle='#12102e';g.fillRect(x-9,140,18,F-140);g.fillStyle='#5a3f6a';g.fillRect(x-6,140,12,F-140)}
  for(const q of GL){const s=q.h>0?Math.sin(q.h*26)*.24*q.h:0;if(q.h>0)gl(q.x,q.y-20,120*q.h+30,q.c,q.h);g.save();g.translate(q.x,152);g.rotate(s);g.beginPath();g.moveTo(0,0);g.lineTo(0,44);ink('#12102e',5);g.beginPath();g.moveTo(-14,48);g.quadraticCurveTo(-20,80,-31,100);g.lineTo(31,100);g.quadraticCurveTo(20,80,14,48);g.quadraticCurveTo(0,38,-14,48);g.closePath();fill(mc(mc(q.c,'#1a1638',.42),q.c,q.h));ink('#12102e',3);rr(-34,98,68,9,4);fill(q.c);ink('#12102e',2.4);/* Zeichen, damit man die Glocken auch ohne Farben unterscheidet */g.fillStyle='#12102e';if(q.i===0)dot(0,76,7,'#12102e');if(q.i===1){poly(0,67,9,83,-9,83);g.fill()}if(q.i===2)g.fillRect(-7,69,14,14);if(q.i===3){star(0,76,10,4.4,5);g.fill()}g.restore()}
  {const y=tor.y+400;g.save();g.beginPath();g.rect(700,-900,420,F+900);g.clip();rr(tor.x,y-20,tor.w,F+20,6);fill('#2d5a5a');ink('#0f2226',4);for(let v=70;v<F;v+=62){g.beginPath();g.moveTo(tor.x,y+v+190);g.lineTo(tor.x+tor.w,y+v+190);ink('#1b3f42',4)}torKopf(890,y+150,T,wach*(ohr>0?1.3:1));g.restore();for(const x of[798,952]){rr(x,30,32,F-30,4);fill('#3a2a5a');ink('#12102e',3)}g.beginPath();g.moveTo(740,70);g.quadraticCurveTo(790,52,810,6);g.lineTo(970,6);g.quadraticCurveTo(990,52,1040,70);g.closePath();fill('#7a2a4a');ink('#12102e',4)}
  if(!war.auf&&ph)for(let i=0;i<3;i++){const on=i<ph-1;lat(850+i*40,96,.55,on?1:0)}
  /* Mikas großer Drachen */
  if(war.auf){mika(1290,F,p.x<1290?-1:1,T,{wink:!war.m});drachen(1400+dr*dr*420,F-96-90*dr-dr*dr*160,1,-.2*dr);if(!dr){g.beginPath();g.moveTo(1400,F-60);g.lineTo(1400,F);ink('#cfc8ff',2)}}},
 oben(){},hud(){if(ph&&!war.auf&&!Z.co)for(let i=0;i<lied.length;i++){const x=W/2+(i-(lied.length-1)/2)*34,y=ob()+34;dot(x,y,11,'#12102e');dot(x,y,8,i<pos?GL[lied[i]].c:'#3a3560')}}};
 function schlag(q){if(Z.co||zeig>0||war.auf||!ph){ton(q,.6);return}ton(q);if(q.i===lied[pos]){pos++;funken(q.x,q.y,10,q.c);if(pos===lied.length){sfx('win');if(ph<3)co(function*(){ohr=1;yield .9;yield rede([['tor',ph===1?'Mhm. Und jetzt ein bisschen länger.':'Schön. So schön hat lange keiner mehr gespielt. Eins noch.']]);ohr=0;runde(ph+1);yield*vorspiel()});
    else co(function*(){yield 1;yield rede([['tor','Ja … genau so klang es damals, als die Sterne noch alle da waren.'],['hibi','Alle? Fehlen denn welche?'],['tor','Schau nach oben, kleine Flamme. Zähl sie. Jede Nacht ist es einer weniger.']]);war.auf=1;sfx('gong');shk=.6;yield 1.6;ruft('Es werden weniger? Das hat bestimmt nichts zu bedeuten … oder?',5)})}}
  else{fehl++;pos=0;sfx('crack');shk=.15;co(function*(){yield .5;yield rede([['tor',fehl>2?'Ich singe es dir langsamer vor. Hör auf den Wind.':'Nicht ganz. Hör noch einmal hin.']]);yield*vorspiel()})}}}};
/* Mikas Papierdrachen, groß genug für einen Menschen */
function drachen(x,y,z,r=0){g.save();g.translate(x,y);g.rotate(r);g.scale(z,z);const w=Math.sin(T*5)*3;g.beginPath();g.moveTo(-52,8);for(let i=1;i<7;i++)g.quadraticCurveTo(-52-i*16+8,8+Math.sin(T*6-i)*10,-52-i*18,14+Math.sin(T*6-i)*9);ink('#ffd76b',3);for(let i=1;i<6;i+=2){const u=-52-i*18,v=14+Math.sin(T*6-i)*9;poly(u-9,v-7,u,v,u-9,v+7);fill('#ff6b57');poly(u+9,v-7,u,v,u+9,v+7);fill('#7ff0d2')}
 for(const[a,b,c]of[['#ff6b57','#ffd76b',-1],['#7ff0d2','#b9a2ff',1]]){g.beginPath();g.moveTo(64,0);g.quadraticCurveTo(10,c*(62+w),-44,c*(48+w));g.lineTo(-52,6);g.closePath();fill(a);ink('#22112c',3);g.beginPath();g.moveTo(64,0);g.quadraticCurveTo(4,c*(30+w),-48,c*(26+w));g.lineTo(-52,6);g.closePath();fill(b)}g.beginPath();g.moveTo(66,0);g.lineTo(-54,6);ink('#22112c',5);g.restore()}
/* ---------- Szene 5: Flug auf dem Papierdrachen ---------- */
SZ[4]={n:'Der Wind trägt dich',mk(){
 const LANG=17600,CP=[0,6200,12000];let s=0,V=390,vy=0,x0=0,ob=[],li=[],bo=[],war={},n=0,ge=0,blitz=0,ende=0,y=260,vx=0,dx=0,rot=0;
 const bau=ab=>{ob=[];li=[];bo=[];let r=rng(77);for(let u=900;u<LANG-900;u+=1){const A=u<6200?0:u<12000?1:2,k=Math.floor(r()*4);
   if(A===0){if(k<2)ob.push({t:'schwarm',x:u,y:130+r()*230,n:3+Math.floor(r()*2)});else if(k===2)bo.push({x:u,w:230,a:-1});for(let i=0;i<4;i++)li.push({x:u+240+i*76,y:150+Math.sin(u+i*.8)*70+r()*40+60});u+=570+r()*140}
   if(A===1){const v=110+r()*150;ob.push({t:'wolke',x:u,y:v,ph:r()*3});if(k>1)ob.push({t:'schwarm',x:u+330,y:140+r()*230,n:4});if(k===0)bo.push({x:u+240,w:220,a:r()>.5?-1:1});for(let i=0;i<3;i++)li.push({x:u+230+i*70,y:v+(v<190?170:-60)+i*12});u+=590+r()*120}
   if(A===2){const v=100+r()*90;ob.push({t:'wolke',x:u,y:v,ph:r()*2.4});ob.push({t:'hand',x:u+300,y:0,ph:r()*2,u:k%2});if(k===1)ob.push({t:'schwarm',x:u+500,y:150+r()*200,n:5});li.push({x:u+170,y:380},{x:u+440,y:k%2?170:330},{x:u+500,y:k%2?180:320});u+=620+r()*90}}
  ob=ob.filter(o=>o.x>ab+500);li=li.filter(o=>o.x>ab+300)};
 const start=k=>{s=CP[k];bau(s);y=260;vy=vx=dx=rot=0;hp=3;x0=0;p=mkP(s+220,y);p.weg=0;cx=s;war['c'+k]=1};let ck=0;
 const Z5={get test(){return{s,ob,li,y,vy,ck,LANG,n,bo,ende}},eigen:1,stern:1,mu:1,herz:3,w:1e9,mus:'f',st:[{x:4300,y:96},{x:9100,y:420},{x:14770,y:230}],auf(){start(0);tipp('Pfeil hoch halten: steigen. Pfeil runter: sinken',6)},neu(){start(ck)},camY:()=>0,
 step(d){if(ende){ende+=d;schluss(d);return}if(p.weg)return;const up=K.up?1:0,dn=K.down?1:0;s+=V*d;ge=Math.max(0,ge-d);
  let zug=0;for(const b of bo)if(p.x>b.x&&p.x<b.x+b.w)zug=b.a*900;vy+=(up*-1350+dn*1250+170+zug)*d;vy*=1-1.9*d;y+=vy*d;if(y<64){y=64;vy=Math.max(0,vy)}if(y>452){y=452;vy=Math.min(0,vy)}
  const h=(K.right|0)-(K.left|0);vx+=(h*230-vx)*d*4;dx=cl(dx+vx*d,-90,Math.min(320,W*.4));p.x=s+Math.min(230,W*.28)+dx;p.y=y+26;p.vy=vy;rot=mix(rot,cl(vy/900,-.4,.4),d*6);hb.x=mix(hb.x,p.x-10,d*9);hb.y=mix(hb.y,y-52,d*9);
  for(const l of li)if(!l.an&&Math.hypot(l.x-p.x,l.y-y)<52){l.an=.01;n++;sfx('spark',n);funken(l.x,l.y,7)}for(const l of li)if(l.an&&l.an<1)l.an=Math.min(1,l.an+d*3);
  for(const o of ob){const a=o.x-s;if(a>W+260||a<-260)continue;if(o.t==='schwarm'){o.x-=95*d;for(let i=0;i<o.n;i++){const u=o.x+i*42,v=o.y+Math.sin(T*2.6+i*.7+o.x*.002)*52;if(Math.hypot(u-p.x,(v-y)*1.2)<36)schlag()}}
   if(o.t==='wolke'){const c=(T+o.ph)%2.7;o.b=c>1.9&&c<2.3;o.w=c>1.1&&c<=1.9;if(o.b&&!o.bb&&Math.abs(a-W/2)<W*.6){sfx('crack');sfx('drum');blitz=.12}o.bb=o.b;if(Math.hypot((o.x-p.x)/88,(o.y-y)/44)<1||o.b&&Math.abs(o.x-p.x)<30&&y>o.y)schlag()}
   if(o.t==='hand'){const c=Math.sin(T*1.25+o.ph)*.5+.5;o.l=70+c*190;if(Math.abs(o.x-p.x)<34&&(o.u?y<o.l+8:y>H-o.l-20))schlag()}}
  if(blitz>0)blitz-=d;for(let k=1;k<3;k++)if(s>CP[k]&&!war['c'+k]){war['c'+k]=1;ck=k;hp=3;wort(p.x,y-80,'Alle Herzen zurück!','#7ff0d2');sfx('win')}
  for(const[a,k,t]of[[700,'a','Wir fliegen! Wir fliegen wirklich!'],[3300,'b','Schau, unser Viertel. Alles ist dunkel …'],[6600,'c','Gewitter! Pass auf, wenn die Wolken leuchten!'],[9900,'d','Du … der helle Stern da oben ist gerade ausgegangen.'],[12400,'e','Was sind das für Hände?! Bloß nicht anfassen!'],[15900,'f','Da ist der Turm! Halt dich fest!']])if(s>a&&!war[k]){war[k]=1;if(s<a+500)ruft(t,3.6)}
  if(s>LANG-W*.62&&!ende){ende=.01;co(function*(){Z.offen=0;yield 1.1;yield rede([['hibi','Der Wind ist zu stark! Wir stürzen auf den Turm!'],{q:['Festhalten!','Spring!'],r:[[],[]]}]);sfx('dash');war.sprung=1;yield 1.25;sfx('expl');shk=.6;fl=calm?0:.5;yield .3;next()})}},
 fern(){himmel(1,.05,130);const st=cl((s-5800)/1500,0,1);if(st>0){const t=vt();g.fillStyle='#0a0a20';al(st*.5,()=>g.fillRect(0,t,W,vh()));for(let i=0;i<9;i++){const u=((i*260-s*.25)%(W+500)+W+500)%(W+500)-250;al(st*.8,()=>{g.beginPath();g.ellipse(u,40+i%3*34,210,54,0,0,TAU);fill(i%2?'#171736':'#1e1e44')})}}},
 hinten(){for(const b of bo){if(b.x>cx+W||b.x+b.w<cx)continue;al(.5,()=>{g.beginPath();for(let i=0;i<9;i++){const u=b.x+14+i*b.w/9,q=((T*.9+i*.31)%1),v=b.a<0?H-q*H:q*H;g.moveTo(u,v);g.lineTo(u+Math.sin(v*.03)*5,v-70*b.a)}ink('#bfe8ff',2.4)})}
  for(const l of li)if(l.x>cx-60&&l.x<cx+W+60)lat(l.x,l.y+Math.sin(T*1.7+l.x)*7,.86,l.an||0,['#ff6b4a','#ffd76b','#ff8fb0'][Math.round(l.x)%3]);
  {const x=LANG+260;g.fillStyle='#0d0c26';g.fillRect(x-130,40,300,600);for(let i=0;i<4;i++){const v=60+i*150;g.beginPath();g.moveTo(x-200,v+20);g.quadraticCurveTo(x-140,v+6,x-120,v-34);g.lineTo(x+170,v-34);g.lineTo(x+250,v+20);g.closePath();fill('#191a44');ink('#3a3a7a',2.4);for(let k=0;k<3;k++){rr(x-80+k*70,v+50,30,50,15);fill('#ffb04a55')}}gl(x+20,-10,260,'#ffb04a',.8)}
  for(const o of ob){if(o.x>cx+W+200||o.x<cx-200)continue;if(o.t==='schwarm')for(let i=0;i<o.n;i++){const u=o.x+i*42,v=o.y+Math.sin(T*2.6+i*.7+o.x*.002)*52,f=Math.sin(T*14+i*2)*11;g.beginPath();g.moveTo(u-3,v);g.quadraticCurveTo(u-13,v-12-f,u-25,v-5-f);g.quadraticCurveTo(u-11,v+3,u,v+7);g.quadraticCurveTo(u+11,v+3,u+25,v-5-f);g.quadraticCurveTo(u+13,v-12-f,u+3,v);g.closePath();fill('#0b0920');ink('#a49be0',2);dot(u-4,v+1,2,'#ff5a4a')}
   if(o.t==='wolke'){if(o.b){g.beginPath();let v=o.y+20,u=o.x;g.moveTo(u,v);for(let i=1;v<H+90;i++){u=o.x+(i%2?16:-16)+Math.sin(i*7)*6;v+=44;g.lineTo(u,v)}gl(o.x,o.y+160,200,'#cfe6ff',.6);ink('#8fb8ff',11);ink('#fff',4.5)}else if(o.w)al(.25+.3*Math.sin(T*30),()=>{g.fillStyle='#cfe6ff';g.fillRect(o.x-16,o.y+20,32,H)});const c=o.w||o.b?'#4a4f8c':'#2a2c58';if(o.w)gl(o.x,o.y,130,'#cfe6ff',.5);for(const[u,v,q]of[[-52,8,30],[-22,-12,38],[20,-14,40],[54,6,31],[0,14,36]])dot(o.x+u,o.y+v,q+3,'#0c0b26');for(const[u,v,q]of[[-52,8,30],[-22,-12,38],[20,-14,40],[54,6,31],[0,14,36]])dot(o.x+u,o.y+v,q,c);for(const u of[-20,20]){g.beginPath();g.moveTo(o.x+u-9,o.y-7+(u>0?0:-5));g.lineTo(o.x+u+9,o.y-7+(u>0?-5:0));ink('#0c0b26',4);dot(o.x+u,o.y+2,3.4,o.w||o.b?'#fff':'#0c0b26')}}
   if(o.t==='hand'){g.save();g.translate(o.x,o.u?0:H);g.scale(1,o.u?1:-1);const l=o.l||90;gl(0,l-20,80,'#a03fff',.45);g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(-26,-vh());g.lineTo(-17,l-50);g.lineTo(17,l-50);g.lineTo(26,-vh());g.closePath();fill('#0a0418');ink('#7a3fd0',2.4);dot(0,l-40,24,'#0a0418');for(const[a,q]of[[-.75,34],[-.3,44],[.12,46],[.55,38]]){g.beginPath();g.moveTo(0,l-40);g.quadraticCurveTo(Math.sin(a)*q*.9,l-40+Math.cos(a)*q*.4,Math.sin(a+Math.sin(T*3+a)*.15)*q,l-40+Math.cos(a)*q);ink('#7a3fd0',13);ink('#0a0418',9.5)}g.restore()}}},
 vorn(){if(p.weg)return;g.save();g.globalAlpha=inv>0&&!calm&&(T*14|0)%2?.35:1;const q=war.sprung?0:1;if(q)drachen(p.x,y-6,1.05,rot);else drachen(p.x-160,y+60+ende*30,1,.9);g.translate(p.x+(war.sprung?spr*240:0),y+44-(war.sprung?Math.sin(spr*2.6)*110:0));g.rotate(rot*.8+(q?.12:spr*6));if(q){g.beginPath();g.moveTo(3,-46);g.lineTo(-20,-52);g.moveTo(8,-46);g.lineTo(28,-54);ink('#cfc8ff',2.4)}figure(dress({x:-2,y:0,h:52,ground:false,vy:-60,run:.5,combo:0}));g.restore();hibiDraw();if(blitz>0&&!calm){g.fillStyle='#dfeaff';al(blitz*2.4,()=>g.fillRect(cx,vt(),W,vh()))}},
 hud(){if(!ende)messer(s/(LANG-W*.62),n+' Laternen wieder angezündet')}};let spr=0;
 function schlag(){if(ge>0||ende||!treffer())return;ge=.4;vy+=y>250?-260:260;if(hp<=0){tipp('Abgestürzt! Weiter geht es am letzten Rettungspunkt.',3);sturz('aus')}else ruft(['','Noch so einer, und wir fallen!','Aua! Der Drachen hat ein Loch!'][hp],1.8)}
 function schluss(d){if(!war.sprung)y=mix(y,250+Math.sin(T*9)*14,d*2);else spr=Math.min(1.4,spr+d*.95);s=Math.min(LANG-W*.5,s+V*.35*d);p.x+=(s+W*.42-p.x)*d*1.4;p.y=y+26;rot=mix(rot,Math.sin(T*7)*.16,d*5);hb.x=mix(hb.x,p.x-10,d*9);hb.y=mix(hb.y,y-52,d*9)}
 return Z5}};
/* ---------- Szene 6: Den Turm hinauf, von unten steigt die Dunkelheit ---------- */
SZ[5]={n:'Der Turm ohne Ende',mk(){
 const pl=[],so=[{x:-40,y:-9000,w:60,h:9800,k:'wand'},{x:620,y:-9000,w:60,h:9800,k:'wand'},{x:-40,y:410,w:720,h:600,k:'boden'}],sch=[],pe=[];
 /* Etagen: [x, Breite, Art]. h Brett, b morsch, m fährt hin und her, t Trommel, l Lichtschale (Rettungspunkt), p mit Pendel darüber */
 const E=[[90,150],[330,140],[470,120],[270,130,'p'],[60,150],[250,110,'b'],[420,120],[440,150,'l'],[210,110,'m',110],[60,120],[210,100,'b'],[360,100,'b'],[500,110],[290,130,'p'],[70,130],[240,90,'t'],[0,0,'x'],[60,150],[260,160,'l'],[430,100,'m',90],[180,100,'m',100],[60,120],[230,90,'b'],[370,90,'b'],[490,110],[250,140,'p'],[60,110],[220,90,'m',120],[440,130,'l'],[260,90,'b'],[100,90,'b'],[60,110],[220,130,'p'],[420,90,'m',80],[470,90,'t'],[0,0,'x'],[250,150],[80,110],[230,120,'p'],[300,240,'z']];
 let y=410;const TOP=[];E.forEach(([x,w,k,m],i)=>{y-=92;if(k==='x')return;const q={x,y,w,i};if(k==='b')q.k='brett';if(k==='t'){q.k='trom';q.v=1010}if(k==='m')pl.push(bew(q,{mx:m,f:1.15,ph:i}));else pl.push(q);if(k==='l')sch.push({x:x+w/2,y,an:0});if(k==='p')pe.push({x:320,y:y-250,l:170,ph:i});if(k==='z')TOP.push(y)});
 const ziel=TOP[0];let dk=720,war={},lz=0;
 return{get test(){return{dk,pe,ziel,war,lz}},w:640,so,pl,mus:'t',v:285,st:[{x:560,y:-330},{x:100,y:-1420},{x:560,y:-2420}],tief:1e9,camY:t=>Math.min(0,p.y-(vh()>800?H-420:330)-(vh()>800?0:0)),camH:6,
 auf(){p=mkP(200,410);co(function*(){p.pose=1;hb.zu=[250,360];yield .8;yield rede([['hibi','Lebst du noch? Gut. Mikas Drachen … nicht so ganz.'],['hibi','Hörst du das auch? Da unten kriecht etwas. Etwas Kaltes.'],['nie','Mehr … Licht …'],['hibi','NACH OBEN! SCHNELL!']]);p.pose=null;hb.zu=null;shk=.5;sfx('raun');dk=660;war.los=1;tipp('Klettern! Lichtschalen halten die Dunkelheit auf',5)})},
 step(d){if(p.weg||fn)return;if(war.los&&!war.oben){const ab=dk-p.y;lz=Math.max(0,lz-d);dk-=(lz>0?6:cl(62+(ab-300)*.32,56,260))*d;if(p.y>dk-14)return sturz('dunkel')}
  for(const l of sch)if(!l.an&&p.gr&&Math.abs(p.x-l.x)<60&&Math.abs(p.y-l.y)<8){l.an=1;lz=2;cp=[l.x,l.y];sfx('bell');sfx('spark',9);funken(l.x,l.y-30,36);wort(l.x,l.y-70,'Licht!','#ffd76b',24)}
  for(const q of pe){const a=Math.sin(T*2.15+q.ph)*.95,u=q.x+Math.sin(a)*q.l,v=q.y+Math.cos(a)*q.l;q.u=u;q.v=v;q.a=a;if(!p.weg&&Math.hypot(u-p.x,v-(p.y-28))<44&&inv<=0){inv=.7;p.vx=Math.sign(p.x-u||1)*520;p.vy=-240;p.gr=false;sfx('bell');shk=.15}}
  if(p.gr&&p.y<=ziel+1&&!war.oben){war.oben=1;co(function*(){yield geh(420);yield rede([['hibi','Wir … haben es … geschafft.'],['hibi','Siehst du die Tür? Dahinter ist es hell.'],{q:['Bist du bereit?','Bleib hinter mir.'],r:[[['hibi','Nein. Aber los!']],[['hibi','Das wollte ich gerade sagen!']]]}]);yield geh(500);next()})}},
 neu(){dk=Math.min(700,cp[1]+330);lz=1.4;for(const q of pl){q.t=0;q.weg=false}},
 fern(){himmel(1,.05,cl(-cy*.12,0,260))},
 hinten(){const t=cy+vt(),b=cy+H;g.fillStyle='#17153a';g.fillRect(0,t,640,b-t);for(let v=Math.floor(t/184)*184;v<b;v+=184){const k=seedQ(v/184,3);for(const x of[110,320,530]){if((v/184+x)%3===0)continue;rr(x-34,v+30,68,104,[34,34,4,4]);fill('#0c1030');g.save();g.clip();g.fillStyle='#232a63';g.fillRect(x-34,v+30,68,104);dot(x+10,v+60,2,'#fff');dot(x-14,v+84,1.4,'#ffe0a8');dot(x+(k*30-15),v+110,1.6,'#fff');g.restore();rr(x-34,v+30,68,104,[34,34,4,4]);ink('#3a357a',4);g.beginPath();g.moveTo(x,v+30);g.lineTo(x,v+134);g.moveTo(x-34,v+84);g.lineTo(x+34,v+84);ink('#3a357a',3)}g.fillStyle='#221f52';g.fillRect(0,v,640,14)}
  for(const x of[-46,620]){g.fillStyle='#2b2766';g.fillRect(x,t,66,b-t);g.fillStyle='#1d1a4a';g.fillRect(x<0?x+52:x,t,14,b-t);for(let v=Math.floor(t/92)*92;v<b;v+=92){g.fillStyle='#3a357a';g.fillRect(x,v,66,8)}}
  g.fillStyle='#3a357a';g.fillRect(-46,410,732,500);g.fillStyle='#524ca0';g.fillRect(-46,410,732,8);
  if(410>t-60)drachen(120,392,.8,2.6);
  for(const l of sch){g.beginPath();g.moveTo(l.x-24,l.y-26);g.quadraticCurveTo(l.x,l.y+4,l.x+24,l.y-26);g.closePath();fill('#8a5a3a');ink('#12102e',3);g.fillStyle='#12102e';g.fillRect(l.x-3,l.y-12,6,12);if(l.an)flamme(l.x,l.y-34,1.25,T,1,0);else al(.4+.3*Math.sin(T*4),()=>gl(l.x,l.y-30,40,'#ffb04a'))}
  {const x=560,v=ziel;rr(x-38,v-112,76,112,[38,38,0,0]);fill('#ffb04a');gl(x,v-56,130,'#ffb04a',.8);rr(x-38,v-112,76,112,[38,38,0,0]);ink('#12102e',5)}},
 mitte(){for(const q of pe){if(q.u==null)continue;g.beginPath();g.moveTo(q.x,q.y);g.lineTo(q.u,q.v);ink('#12102e',6);ink('#6a62b0',3);g.save();g.translate(q.u,q.v);g.rotate(-q.a);g.beginPath();g.moveTo(-14,-26);g.quadraticCurveTo(-20,6,-32,22);g.lineTo(32,22);g.quadraticCurveTo(20,6,14,-26);g.closePath();fill('#c98a3a');ink('#12102e',3);rr(-35,20,70,9,4);fill('#ffcf6a');ink('#12102e',2.4);g.restore()}},
 vorn(){if(dk>cy+H+160)return;const b=cy+H+40;g.save();g.beginPath();g.rect(-46,cy+vt(),732,vh()+80);g.clip();g.beginPath();g.moveTo(-60,b+500);for(let x=-60;x<=700;x+=20)g.lineTo(x,dk+Math.sin(x*.03+T*2.4)*12+Math.sin(x*.071-T*3.1)*8);g.lineTo(700,b+500);g.closePath();fill('#05020f');ink('#7a3fd0',4);
  for(let i=0;i<7;i++){const x=50+i*90+Math.sin(T*.9+i)*22,h=44+34*Math.sin(T*2.1+i*1.9);g.lineCap='round';g.beginPath();g.moveTo(x,dk+30);g.quadraticCurveTo(x+Math.sin(T*2+i)*20,dk-h*.4,x+Math.sin(T*1.6+i)*26,dk-h);ink('#7a3fd0',17);ink('#05020f',13)}
  for(let i=0;i<5;i++){const x=90+i*118,v=dk+64+i%2*44,o=Math.abs(Math.sin(T*.8+i*2));for(const u of[-13,13]){g.beginPath();g.ellipse(x+u,v,8,5*o+.4,u>0?-.4:.4,0,TAU);fill('#ff8ad8')}}g.restore()},
 schatten(){const li=[[hb.x,hb.y,230,1],[p.x,p.y-26,150,.8],[560,ziel-60,220,1]];for(const l of sch)li.push([l.x,l.y-30,l.an?260:80,l.an?1:.6]);dunkel(.55,li)},
 hud(){if(war.los&&!war.oben)messer((410-p.y)/(410-ziel),'Bis nach oben')}}}};
/* ---------- Szene 7: Taro ---------- */
SZ[6]={n:'Taro, der Dachdieb',mk(){
 const F=430,WD=960,so=[{x:-400,y:F,w:1760,h:600,k:'boden'}],t={x:720,y:F,d:-1,st:'warten',z:0,air:0,vy:0,run:0,n:0},bo=[],we=[],kl=[];let ph=0,war={},dun=0,nr=0,tr=0;hp=3;
 const setz=(s,z=0)=>{t.st=s;t.z=z;t.ang=0};
 const plan=()=>{nr++;if(ph===0)return nr%2?'zielen':'anlauf';if(ph===1)return['zielen','anlauf','sprung'][nr%3];return['spuk','zielen','sprung'][nr%3===1?0:nr%3===2?1:2]};
 const start=k=>{ph=k;tr=0;hp=3;bo.length=we.length=kl.length=0;nr=0;Object.assign(t,{x:760,y:F,d:-1,air:0,vy:0,n:0});setz('warten',1.1);war.k=1};
 return{get test(){return{ph,t,bo,we,kl,war}},w:WD,so,pl:[{x:60,y:320,w:120},{x:780,y:320,w:120}],mus:'b',herz:3,v:320,st:[{x:120,y:170},{x:480,y:150},{x:840,y:170}],camY:()=>0,
 get wild(){return ph===2},
 auf(){hp=3;p=mkP(90,F);t.steht=1;co(function*(){yield geh(230);yield rede([['taro','Du bist mir bis hierher gefolgt? Über die Dächer, durch das Lager, durch den Sturm?'],['hibi','Und durch ein gruseliges Dunkel mit Händen!'],['taro','Dann hast du es also gesehen. Dann weißt du ja, warum ich nicht zurück kann.'],{q:['Gib uns die Flamme!','Wovor hast du Angst?'],r:[[['taro','Hol sie dir doch, Laternenkind.']],[['taro','… Das willst du nicht wissen. Glaub mir.']]]}]);t.steht=0;Z.mus='b';sfx('boss');start(0);tipp('Weich seinem Anlauf aus. Ist er schwindlig, spring ihm auf den Kopf!',7)})},
 neu(){/* Der erste Treffer bleibt */const o=tr;start(ph);tr=o;dun=ph===2?1:0},
 step(d){dun=mix(dun,ph===2&&!war.aus?1:0,d*1.5);if(!war.k||p.weg||fn)return;const di=p.x-t.x;if(Z.co){for(const l of[bo,we,kl])l.length=0;return}t.z-=d;
  if(t.st==='warten'){t.d=di<0?-1:1;if(t.z<=0){const n=plan();setz(n,n==='zielen'?.5:n==='anlauf'?.75:n==='sprung'?.5:1);if(n==='anlauf')t.n=ph;if(n==='zielen')t.n=[3,5,5][ph];if(n==='spuk'){sfx('raun');kl.length=0;const e=Math.floor(R(0,3));for(let i=0;i<3;i++){const s=i%2?1:-1;kl.push({x:s>0?WD-60:60,d:-s,w:.9+i*.95,e:i===e,l:1})}t.y=-400}}}
  else if(t.st==='zielen'){t.d=di<0?-1:1;if(t.z<=0){if(t.n-->0){const zx=cl(p.x+p.vx*.35+R(-70,70),40,WD-40),fl=.86;bo.push({x:t.x,y:t.y-60,vx:(zx-t.x)/fl,vy:-(.5*1500*fl*fl-54)/fl,zx,l:fl});sfx('wing');t.z=ph?.36:.5}else setz('warten',ph?.6:.9)}}
  else if(t.st==='anlauf'){t.d=t.z>.2?(di<0?-1:1):t.d;if(Math.random()<.3)staub(t.x-t.d*14,F,1);if(t.z<=0){setz('sturm',3);sfx('dash')}}
  else if(t.st==='sturm'){t.x+=t.d*(610+ph*65)*d;t.run+=d*24;if(Math.random()<.5)staub(t.x,F,1);if(t.x<44||t.x>WD-44){t.x=cl(t.x,44,WD-44);shk=.3;sfx('drum');sfx('crack');staub(t.x,F-20,14);if(t.n-->0){t.d*=-1;setz('anlauf',.5)}else{setz('dreh',2.5);t.d*=-1}}}
  else if(t.st==='dreh'){if(t.z<=0)setz('warten',.5)}
  else if(t.st==='sprung'){if(!t.air&&t.z<=0){t.air=1;t.vy=-900;t.vx=cl(p.x-t.x,-420,420);sfx('jump')}if(t.air){t.vy+=GRAV*d;t.y+=t.vy*d;t.x=cl(t.x+t.vx*d,44,WD-44);if(t.y>=F){t.y=F;t.air=0;shk=.35;sfx('expl');staub(t.x,F,18);for(const s of[-1,1])we.push({x:t.x+s*20,d:s,l:1.7});setz(ph===2?'dreh':'warten',ph===2?1.9:1)}}}
  else if(t.st==='spuk'){let off=0;for(const k of kl){if(k.l<=0)continue;off=1;k.w-=d;if(k.w<=0){k.x+=k.d*640*d;k.run=(k.run||0)+d*24;if(k.x<20||k.x>WD-20){k.l=0;if(k.e){t.x=cl(k.x,60,WD-60);t.d=-k.d;t.y=F;shk=.3;sfx('drum');staub(t.x,F-20,14);war.echt=1}else for(let i=0;i<10;i++)teil(k.x,F-R(0,60),{vx:R(-60,60),vy:R(-90,0),c:'#5a3fa0',z:5,l:.6,k:'r'})}}}if(!off){war.echt=0;setz('dreh',2.1)}}
  for(const b of bo){b.l-=d;b.vy+=1500*d;b.x+=b.vx*d;b.y+=b.vy*d;if(b.y>=F-6){b.weg=1;sfx('crack');shk=Math.max(shk,.12);funken(b.x,F-10,18,'#ff8a4a',260);if(Math.hypot(b.x-p.x,(F-30)-(p.y-26))<74)schlag()}}
  for(const w of we){w.x+=w.d*430*d;w.l-=d;if(Math.abs(w.x-p.x)<20&&p.y>F-26)schlag()}for(const l of[bo,we])for(let i=l.length;i--;)if(l[i].weg||l[i].l<-.6||l===we&&l[i].l<=0)l.splice(i,1);
  const kopf=(x,y)=>Math.abs(p.x-x)<40&&p.vy>0&&p.y>y-78&&p.y<y-34;
  if(t.st==='dreh'&&kopf(t.x,t.y)){p.vy=-620;p.fly=1;p.j=1;return hit()}
  if(t.st==='sturm'&&Math.abs(p.x-t.x)<30&&p.y>F-46)schlag();if(t.air&&t.vy>0&&Math.abs(p.x-t.x)<32&&Math.abs(p.y-t.y)<56)schlag();
  for(const k of kl)if(k.l>0&&k.w<=0&&Math.abs(p.x-k.x)<28&&p.y>F-46)schlag()},
 fern(){himmel(1,.05,240)},
 hinten(){const T0=vt();g.fillStyle='#191640';g.fillRect(-400,F,1760,500);g.fillStyle='#3a357a';g.fillRect(-60,F,WD+120,10);for(let x=-50;x<WD+50;x+=48){g.fillStyle='#24205a';g.fillRect(x,F+14,42,16)}
  for(const x of[-30,WD+4]){g.fillStyle='#7a2a4a';g.fillRect(x,60,26,F-60);g.fillStyle='#4a1836';g.fillRect(x+18,60,8,F-60)}g.beginPath();g.moveTo(-120,80);g.quadraticCurveTo(-40,60,0,0);g.lineTo(WD,0);g.quadraticCurveTo(WD+40,60,WD+120,80);g.closePath();fill('#7a2a4a');ink('#12102e',5);g.fillStyle='#5a1f3a';g.fillRect(-20,58,WD+40,14);
  for(let i=0;i<7;i++)lat(90+i*130,112+i%2*12,.7,ph===2?.12:.8);
  /* Die Flamme steht im Glas hinter ihm */
  {const x=480;rr(x-46,F-54,92,54,6);fill('#4a3a7a');ink('#12102e',3);glas(x,F-74,1.5)}
  for(const b of bo){al(.35+.3*Math.sin(T*20),()=>{g.beginPath();g.ellipse(b.zx,F+4,46,9,0,0,TAU);fill('#ff5a4a')});g.save();g.translate(b.x,b.y);g.rotate(b.x*.03);dot(0,0,13,'#12102e');dot(0,0,10.5,'#3a3560');g.beginPath();g.moveTo(0,-11);g.quadraticCurveTo(6,-18,12,-16);ink('#c9b8e8',2.4);g.restore();gl(b.x+10,b.y-15,18,'#ffb04a',1)}
  for(const w of we){const a=cl(w.l*2,0,1);al(a,()=>{gl(w.x,F-14,46,'#ff8a4a',.8);g.beginPath();g.moveTo(w.x-24,F);g.quadraticCurveTo(w.x-w.d*4,F-6,w.x+w.d*6,F-34);g.quadraticCurveTo(w.x+w.d*20,F-12,w.x+24,F);g.closePath();fill('#ffb04a');ink('#fff0c8',2)})}},
 mitte(){if(war.weg)return;const s=t.st;if(s!=='spuk'){const wa=s==='anlauf'||s==='sprung'&&!t.air;taro(t.x+(wa&&!calm?Math.sin(T*50)*2:0),t.y,t.d,{steht:t.steht||s==='warten'||s==='zielen'?s==='zielen'?2:1:s==='dreh'||s==='aus'?3:0,run:t.run,air:t.air,up:t.vy,low:wa});if(wa)txt('!',t.x,t.y-84,34,'#ff5a5a','center');if(s==='dreh'){for(let i=0;i<4;i++){const a=T*4+i*TAU/4;g.save();g.translate(t.x+Math.cos(a)*26,t.y-62+Math.sin(a)*8);star(0,0,7,3,5);fill('#ffd76b');ink('#3a1026',1.6);g.restore()}const h=t.y-104+Math.sin(T*8)*6;poly(t.x-13,h-14,t.x+13,h-14,t.x,h+6);fill('#7ff0d2');ink('#0d2a2a',2.6)}}
  for(const k of kl)if(k.l>0)al(k.w>0?cl(1.3-k.w,0,.75):1,()=>{taro(k.x,F,k.d,{run:k.run||.9,low:k.w>0,glas:k.e?1:0});if(k.w>0&&k.w<.8)txt('!',k.x,F-84,30,'#ff5a5a','center')})},
 schatten(){if(dun<.02)return;const li=[[p.x,p.y-26,150,.9],[hb.x,hb.y,150,1],[480,F-74,170,.7]];for(const k of kl)if(k.l>0)li.push([k.x,F-34,k.e?120:60,k.e?1:.6]);if(t.st!=='spuk')li.push([t.x,t.y-30,110,.9]);for(const b of bo)li.push([b.x,b.y,70,1],[b.zx,F,60,.8]);for(const w of we)li.push([w.x,F-10,70,.9]);dunkel(.8*dun,li)},
 hud(){const y=ob()+20;if(!war.k||war.aus)return;txt('Taro',W/2,y,20,'#a9b8e0','center');for(let i=0;i<6;i++){star(W/2-60+i*24,y+20,10,4.5,5);fill(i<6-ph*2-tr?'#ffd76b':'#2a2450');ink('#12102e',2.4)}}};
 function schlag(){if(!treffer())return;p.vy=-300;p.vx=(p.x<480?1:-1)*260;p.gr=false;if(hp<=0){tipp('Noch einmal! Du machst da weiter, wo du warst.',3.5);sturz('aus')}}
 function hit(){sfx('win');sfx('drum');shk=.4;fl=calm?0:.25;funken(t.x,t.y-50,34,'#ffd76b',320);bo.length=we.length=kl.length=0;inv=1.6;const k=ph;if(++tr<2){setz('warten',.9);t.y=F;t.air=0;wort(t.x,t.y-96,'Noch einmal!','#ffe9b0');return}
  if(k===0)co(function*(){setz('warten',9);yield .5;yield rede([['taro','Au! Mein Kopf! Na warte, jetzt meine ich es ernst!'],['hibi','Das hat er schon auf den Dächern gesagt.']]);start(1)});
  else if(k===1)co(function*(){setz('warten',9);yield .5;yield rede([['taro','Du verstehst das nicht! Wenn ich ohne Flamme zurückkomme, dann holt er …'],['nie','Genug geredet.'],['taro','Nein … nicht jetzt! Nicht das Licht!']]);sfx('raun');shk=.6;ph=2;yield 1.2;yield rede([['hibi','Ich sehe drei von ihm! Nur einer trägt die Flamme!']]);start(2);tipp('Der echte Taro hat die Flamme dabei',5)});
  else co(function*(){war.aus=1;setz('aus',9);t.y=F;Z.mus='0';yield 1.2;next()})}}};
/* ---------- Szene 8: Das Licht kehrt zurück ---------- */
SZ[7]={n:'Die letzte Laterne',sp:0,mk(){
 const F=430,lf=[];let li=0,war={},st=1,au=0,ta={x:560,d:-1,s:3},hell=0,glasda=1,zug=0,nacht=0;
 return{get test(){return{war,lf}},w:900,so:[{x:-500,y:F,w:2000,h:600,k:'boden'}],mus:'0',v:200,camY:()=>-zug*360,camH:2.2,
 auf(){p=mkP(330,F);p.d=1;co(function*(){yield 1;yield rede([['taro','Du hast gewonnen. Nimm sie. Nimm die Flamme.'],{q:['Warum hast du das getan?','Alles in Ordnung?'],r:[[['taro','Weil ich feige bin.']],[['taro','… Das fragst du mich? Nach allem?']]]},['taro','Eines Nachts hat etwas zu mir gesprochen. Es kam von zwischen den Sternen. Es hat Hunger, hat es gesagt.'],['taro','Bring mir das hellste Licht deiner Stadt. Dann esse ich euch zuletzt.'],['hibi','Es … isst Licht?'],['taro','Zähl die Sterne, kleine Flamme. Es hat längst angefangen.']]);
   yield rede([['taro','Aber du bist trotzdem gekommen. Obwohl du Angst hattest. Vielleicht … geht es ja auch so.'],['taro','Hier. Lass sie von ganz oben leuchten. Dann sieht sie die ganze Stadt.']]);ta.s=1;yield .4;glasda=2;sfx('bell');sfx('spark',8);funken(p.x+20,F-40,24);yield .6;tipp('Trag die Flamme zur Feuerschale, ganz nach rechts',8);Z.mus='z'})},
 step(d){if(war.an){hell=Math.min(1,hell+d*.16);if(lf.length<90&&Math.random()<d*26*hell)lf.push({x:R(-W*.6,W*1.2)+300,y:F+R(60,260),v:R(34,82),z:R(.3,1),p:R(0,9),c:['#ff6b4a','#ffd76b','#ff8fb0','#7ff0d2'][lf.length%4]});for(const l of lf)l.y-=l.v*d}
  if(!war.an&&glasda===2&&p.x>735&&frei()){war.an=1;co(schluss)}},
 fern(){himmel(1,.05+hell*1.15,150-zug*60);const t=vt();if(st<1||au){const x=W*.3,y=t+Math.min(120,vh()*.18);gl(x,y,46*st,'#fff0c8',st);if(st>0){g.save();g.translate(x,y);star(0,0,11*st,4.5*st,4);fill('#fff');g.restore()}}if(au>0)al(au,()=>{const x=W/2,y=t+vh()*.3,q=W<700?.62:1;gl(x,y,330*q,'#7a1fc0',.55);for(const s of[-1,1]){g.beginPath();g.moveTo(x+s*42*q,y+10*q);g.quadraticCurveTo(x+s*110*q,y-52*q*au,x+s*188*q,y-26*q);g.quadraticCurveTo(x+s*116*q,y+30*q*au,x+s*42*q,y+10*q);fill('#ff8ad8');gl(x+s*112*q,y-6*q,90*q,'#ff8ad8',.7);g.beginPath();g.ellipse(x+s*(108+p.d*0)*q,y-6*q,7*q,24*q*au,0,0,TAU);fill('#1a0220')}})},
 hinten(){for(const l of lf)if(l.z<.62)lat(l.x+Math.sin(T*.8+l.p)*14,l.y,l.z,1,l.c);g.fillStyle='#191640';g.fillRect(-600,F,2200,700);g.fillStyle='#3a357a';g.fillRect(-600,F,2200,9);for(let x=-590;x<1500;x+=48){g.fillStyle='#24205a';g.fillRect(x,F+14,42,16)}for(let x=-560;x<1500;x+=120){g.fillStyle='#4a1836';g.fillRect(x,F-46,9,46)}g.fillStyle='#7a2a4a';g.fillRect(-600,F-52,2200,9);
  {const x=780;g.beginPath();g.moveTo(x-20,F);g.lineTo(x-13,F-60);g.lineTo(x+13,F-60);g.lineTo(x+20,F);g.closePath();fill('#4a3a7a');ink('#12102e',3);g.beginPath();g.moveTo(x-58,F-92);g.quadraticCurveTo(x,F-30,x+58,F-92);g.closePath();fill('#c98a3a');ink('#12102e',4);if(war.an){const k=ea(hell*5);gl(x,F-150,560*k,'#ffb04a',.55);flamme(x,F-104,3.4*k,T,1,0)}else al(.4+.3*Math.sin(T*4),()=>gl(x,F-96,70,'#ffb04a'))}
  taro(ta.x,F,ta.d,{steht:ta.s})},
 mitte(){if(glasda===1)glas(ta.x-34,F-16,.9)},
 vorn(){if(glasda===2)glas(p.x+p.d*16,p.y-32,.6);for(const l of lf)if(l.z>=.62)lat(l.x+Math.sin(T*.8+l.p)*14,l.y,l.z,1,l.c)},
 schatten(){const a=nacht;if(a>0){g.fillStyle='#02010a';al(a,()=>g.fillRect(0,vt(),W,vh()))}},
 hud(){if(war.titel>0){const y=vt()+vh()*.3,z=W<700?36:56,a=cl(war.titel,0,1);al(a,()=>{txt('Kapitel 1 geschafft',W/2,y,z,'#ffe3a8','center');txt('Die Lichter sind zurück. Für heute.',W/2,y+40,W<700?18:24,'#fff3e2','center')})}}};
 function*schluss(){yield geh(738);p.d=1;yield .3;hb.zu=[780,F-140];yield rede([['hibi','Darf ich diesmal? Und bitte lass dich nicht wieder erschrecken.']]);glasda=3;war.an=1;sfx('por');sfx('bell');fl=calm?0:.7;funken(780,F-110,70,'#ffd76b',480);shk=.3;yield 1.4;Z.cam=[620,null];for(let i=0;i<70;i++){zug=io((i+1)/70);yield .035}
  yield 1.4;yield rede([['hibi','Schau! Die Laternen! Sie steigen alle zu uns hoch!'],['taro','So hell … Das habe ich fast ausgemacht.'],['hibi','Oma Kiku und Mika winken! Da unten, siehst du?']]);yield 2.2;war.titel=.01;for(let i=0;i<30;i++){war.titel=(i+1)/30;yield .03}sfx('win');yield 3;for(let i=0;i<20;i++){war.titel=1-(i+1)/20;yield .03}
  st=.99;yield 1.2;Z.mus='c';for(let i=0;i<50;i++){st=1-(i+1)/50;yield .03}sfx('glass');yield 1;yield rede([['hibi','Du? Der Stern da eben … hast du den auch gesehen?']]);for(let i=0;i<50;i++){nacht=.0+(i+1)/50*.55;hell=Math.min(hell,1-(i+1)/50*.7);yield .03}sfx('raun');for(let i=0;i<40;i++){au=(i+1)/40;yield .03}
  yield rede([['nie','So hell. So warm. So viele Lichter …'],['nie','Jetzt habe ich erst recht Hunger.']]);sfx('boss3');shk=.6;yield .4;for(let i=0;i<30;i++){au=1-(i+1)/30;nacht=.55+(i+1)/30*.45;yield .03}yield .8;ende()}}};
/* ========== Figuren und Bausteine ab Kapitel 2 ========== */
const NA='#0a0626',LILA='#8f7ae0',PINK='#ff8ad8';
/* Treffer mit Rückstoß, bei null Herzen zurück zum letzten Punkt */
const aua=(dx=0)=>{if(!treffer())return false;p.vy=-330;p.vx=dx*300;p.gr=false;if(hp<=0)sturz('aus');return true};
/* Sternsplitter in Szenen mit eigener Bewegung */
const fund=(i,x,y)=>{if(save.st.s[zi]>>i&1)return;save.st.s[zi]|=1<<i;store();sfx('bell');sfx('spark',8);funken(x,y,22,'#8fd8ff');wort(x,y-24,'Sternsplitter!','#bfeaff')};
/* Pfeil am Bildrand, der auf ein Ziel zeigt */
function pfeil(x,y,c='#ffd76b'){const u=x-cx,v=y-cy;if(u>40&&u<W-40&&v>ob()+30)return;const a=cl(u,44,W-44),b=cl(v,ob()+80,330);g.save();g.translate(a,b+Math.sin(T*5)*4);g.rotate(Math.atan2(v-b,u-a));gl(0,0,40,'#ffb04a',.6);poly(16,0,-8,-12,-3,0,-8,12);fill(c);ink('#3a1026',2.4);g.restore()}
/* Schattenling: ein Klecks Nacht mit Augen */
function ling(x,y,t,o={}){const h=1+.12*Math.sin(t*6+x),z=o.z||1;gl(x,y-16*z,44*z,'#a03fff',.4);g.save();g.translate(x,y);g.scale(z/h,z*h);g.beginPath();g.moveTo(-22,0);g.quadraticCurveTo(-26,-22,-10,-32);g.quadraticCurveTo(-8,-42,-2+Math.sin(t*5)*3,-46);g.quadraticCurveTo(4,-40,10,-32);g.quadraticCurveTo(26,-22,22,0);for(let i=0;i<4;i++)g.quadraticCurveTo(17-i*11,-7-Math.sin(t*7+i)*3,11-i*11,0);g.closePath();fill(NA);ink('#7a3fd0',2.6);const b=(t*.4+x*.01)%1>.95?.15:1;for(const u of[-7,7]){g.beginPath();g.ellipse(u+(o.d||0)*4,-20,4,5.5*b,0,0,TAU);fill(o.wach?'#ff5a7a':PINK)}g.restore()}
const puff=(x,y,n=12)=>{for(let i=0;i<n;i++)teil(x+R(-14,14),y-R(0,34),{vx:R(-90,90),vy:R(-130,-20),c:i%3?'#5a3fa0':'#ffd76b',z:R(4,9),l:R(.4,.8),k:'r'})};
/* Eine Hand aus Dunkelheit. (x,y) ist die Handfläche, der Arm kommt aus Richtung a */
function nhand(x,y,a,z=1,o={}){g.save();g.translate(x,y);g.rotate(a);g.scale(z,z);g.lineCap=g.lineJoin='round';gl(0,0,90,'#a03fff',.45);g.beginPath();g.moveTo(-26,-1400);g.lineTo(-17,-14);g.lineTo(17,-14);g.lineTo(26,-1400);g.closePath();fill(NA);ink('#7a3fd0',2.6);dot(0,0,25,NA);const f=o.zu?.45:1;for(const[u,q]of[[-.95,36],[-.35,48],[.12,50],[.6,42]]){g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(Math.sin(u)*q*.9,Math.cos(u)*q*.5,Math.sin(u*f+Math.sin(T*3+u)*.12)*q,Math.cos(u)*q*(o.zu?.7:1));ink('#7a3fd0',14);ink(NA,10.5)}if(o.knoten){gl(0,-6,40,PINK,.9);dot(0,-6,10,PINK);dot(0,-6,5,'#fff')}g.restore()}
/* Dein Schatten: dieselbe Figur, nur aus Nacht */
let SC=null;function schatt(x,y,q,a=1){SC||=mkC(160,160,()=>{});const o=g;g=SC.getContext('2d');try{g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.clearRect(0,0,160,160);g.translate(80,110);g.scale(q.d||1,1);figure(dress({x:0,y:0,h:q.h||52,ground:q.gr,vy:q.vy||0,run:q.run||.01,pose:q.pose??null,combo:0}));g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-atop';g.globalAlpha=.86;g.fillStyle='#3a1a80';g.fillRect(0,0,160,160);g.globalAlpha=1;g.globalCompositeOperation='source-over'}finally{g=o}gl(x,y-26,56,'#a03fff',.5*a);al(a,()=>g.drawImage(SC,x-80,y-110));if(q.pose==null||q.auge)for(const u of[3,11])dot(x+(q.d||1)*u,y-(q.h<40?27:52),2.3,PINK)}
/* Gama, der Fährfrosch */
function gama(x,y,d,t,o={}){g.save();g.translate(x,y);g.scale(d,1);const b=Math.sin(t*2)*1.2;g.beginPath();g.ellipse(0,1,30,5,0,0,TAU);fill('#0a061833');for(const s of[-1,1]){g.beginPath();g.ellipse(s*19,-4,13,6,s*.2,0,TAU);fill('#3f8a5a');ink('#12241c',2.4)}g.beginPath();g.ellipse(0,-22+b*.4,25,24,0,0,TAU);fill('#5aa86a');ink('#12241c',2.8);g.beginPath();g.ellipse(4,-17+b*.4,16,17,0,0,TAU);fill('#d8e8a8');g.beginPath();g.ellipse(3,-48+b,23,16,0,0,TAU);fill('#5aa86a');ink('#12241c',2.6);for(const u of[-9,14]){dot(u,-61+b,8,'#5aa86a');g.beginPath();g.arc(u,-61+b,8,0,TAU);ink('#12241c',2.2);if((t*.27)%1>.95){g.fillStyle='#12241c';g.fillRect(u-5,-62+b,10,2)}else{dot(u+1,-61+b,5,'#fff8d8');dot(u+2.4,-61+b,2.6,'#12241c')}}g.beginPath();g.moveTo(-14,-44+b);g.quadraticCurveTo(4,-34+b,21,-45+b);ink('#12241c',2.2);g.beginPath();g.moveTo(-32,-62+b);g.quadraticCurveTo(3,-104+b,38,-62+b);g.quadraticCurveTo(3,-72+b,-32,-62+b);g.closePath();fill('#d9a94a');ink('#3a2412',2.6);g.beginPath();g.moveTo(-16,-68+b);g.lineTo(2,-86+b);g.lineTo(22,-68+b);ink('#a87a2a',1.8);g.beginPath();g.moveTo(-22,-30);g.quadraticCurveTo(-4,-22,18,-30);ink('#c8443a',5);if(!o.ohne){g.beginPath();g.moveTo(26,-92);g.lineTo(30,6);ink('#22112c',6);ink('#a8744a',3.6);g.beginPath();g.moveTo(18,-26);g.lineTo(28,-34);ink('#12241c',8);ink('#5aa86a',5)}g.restore()}
/* Fumi, die Eule in der Sternwarte */
function fumi(x,y,d,t,o={}){g.save();g.translate(x,y);g.scale(d,1);const b=Math.sin(t*1.8);g.beginPath();g.ellipse(0,1,22,4,0,0,TAU);fill('#0a061833');for(const u of[-8,8]){g.beginPath();g.moveTo(u-5,0);g.lineTo(u,-5);g.lineTo(u+5,0);ink('#ffb04a',3)}g.beginPath();g.ellipse(0,-28,23,28+b*.6,0,0,TAU);fill('#8a6a9a');ink('#22112c',2.8);g.beginPath();g.ellipse(2,-20,14,18,0,0,TAU);fill('#e8d8ec');for(const[u,v]of[[-3,-26],[7,-26],[2,-18],[-3,-11],[7,-11]]){g.beginPath();g.arc(u,v,3.4,0,Math.PI);ink('#a88ab4',1.6)}for(const s of[-1,1]){g.beginPath();g.moveTo(s*20,-40);g.quadraticCurveTo(s*32,-20,s*18,-6);g.quadraticCurveTo(s*16,-24,s*20,-40);fill('#6a4a7c');ink('#22112c',2.2)}poly(-22,-52,-15,-72,-5,-58);fill('#8a6a9a');ink('#22112c',2.4);poly(22,-52,15,-72,5,-58);fill('#8a6a9a');ink('#22112c',2.4);const zu=(t*.23)%1>.95;for(const u of[-10,10]){dot(u,-47,11.5,'#22112c');dot(u,-47,9.6,'#fff3e2');if(zu){g.fillStyle='#22112c';g.fillRect(u-7,-48,14,2.4)}else{dot(u+1.5,-47,5,'#ffb04a');dot(u+1.5,-47,2.8,'#22112c')}g.beginPath();g.arc(u,-47,11,0,TAU);ink('#ffd76b',2)}poly(-4,-42,4,-42,0,-34);fill('#ffb04a');ink('#22112c',1.8);if(o.buch){rr(-15,-24,30,20,3);fill('#7a2a4a');ink('#22112c',2.2);star(0,-14,6,2.6,5);fill('#ffd76b')}g.restore()}
/* Karasu, die Krähenkönigin. o: f Flügelschlag, sturz Sturzflug, blind, matt */
function karasu(x,y,d,z=1,o={}){g.save();g.translate(x,y);g.scale(d*z,z);if(o.rot)g.rotate(o.rot);const f=o.sitz?0:Math.sin((o.f??T*6))*1;gl(0,0,120,'#7a3fd0',.35);const fl=(s,h)=>{g.beginPath();g.moveTo(-6,-10);if(o.sturz){g.quadraticCurveTo(-60,-46*s-10,-124,-30*s-18);for(let i=0;i<5;i++)g.lineTo(-108+i*20,-12*s+6-(i%2)*9)}else if(o.sitz){g.quadraticCurveTo(-46,-18,-58,34);for(let i=0;i<4;i++)g.lineTo(-44+i*11,30-(i%2)*8)}else{const u=-70*f*h;g.quadraticCurveTo(-46*s,-40+u*.5,-118*s,-22+u);for(let i=0;i<6;i++)g.lineTo((-104+i*19)*s,14+u*(.8-i*.13)-(i%2)*11)}g.closePath();fill(s>0?'#120c30':'#1d1548');ink(LILA,3)};
 if(!o.sitz)fl(-1,.86);g.beginPath();g.moveTo(-34,4);g.lineTo(-88,14);g.lineTo(-74,24);g.lineTo(-92,32);g.lineTo(-30,20);g.closePath();fill('#120c30');ink(LILA,2.6);g.beginPath();g.ellipse(0,4,42,26,-.12,0,TAU);fill('#0d0826');ink(LILA,3);g.beginPath();g.ellipse(36,-18,23,20,0,0,TAU);fill('#0d0826');ink(LILA,3);g.beginPath();g.moveTo(20,-2);g.quadraticCurveTo(36,10,52,-2);ink('#ffd76b',4);dot(37,6,5,'#ff5a7a');
 poly(55,-24,92,-10,56,-6);fill('#e8a83a');ink('#22112c',2.6);g.beginPath();g.moveTo(56,-14);g.lineTo(82,-11);ink('#22112c',1.8);if(o.matt||o.blind){g.beginPath();g.moveTo(37,-25);g.lineTo(49,-17);g.moveTo(49,-25);g.lineTo(37,-17);ink(PINK,3)}else{gl(44,-22,26,PINK,.8);g.beginPath();g.ellipse(44,-22,6,4.6,.2,0,TAU);fill(o.gut?'#9fe0ff':PINK);dot(45.5,-22,2,'#22112c')}
 g.beginPath();g.moveTo(20,-34);g.lineTo(16,-56);g.lineTo(27,-46);g.lineTo(34,-62);g.lineTo(41,-46);g.lineTo(52,-54);g.lineTo(50,-33);g.quadraticCurveTo(35,-42,20,-34);g.closePath();fill('#ffd76b');ink('#3a1026',2.6);dot(34,-46,3,'#ff5a7a');if(o.sitz)for(const u of[-6,8]){g.beginPath();g.moveTo(u,26);g.lineTo(u,38);g.moveTo(u-7,40);g.lineTo(u,36);g.lineTo(u+7,40);ink('#e8a83a',4)}fl(1,1);g.restore()}
/* Die Nacht selbst. a offen die Augen, m Mund, gut 0 hungrig bis 1 sie selbst */
function nacht(x,y,z,o={}){const t=T,G1=o.gut||0,A0=o.a??1,m=o.m||0;g.save();g.translate(x,y);g.scale(z,z);gl(0,0,380,G1>.5?'#5a6ae0':'#7a1fc0',.5);
 for(let k=0;k<2;k++)for(let i=0;i<9;i++){const s=i-4,w=Math.sin(t*.9+i*1.3+k)*18;g.beginPath();g.moveTo(s*24-16,-92+Math.abs(s)*10);g.bezierCurveTo(s*64,-60+Math.abs(s)*20,s*84+w,110,s*(96+k*14)+w*1.6,300+k*40-Math.abs(s)*16);g.bezierCurveTo(s*70+w,190,s*42,70,s*18+16,-80+Math.abs(s)*10);g.closePath();fill(k?mc('#0d0730','#141a52',G1):mc('#160c44','#20307a',G1))}
 for(let i=0;i<26;i++){const u=(seedQ(i+1,3)-.5)*560,v=-60+seedQ(i+4,7)*330;if(Math.abs(u)<84&&v<96)continue;g.globalAlpha=(.25+.6*Math.abs(Math.sin(t*1.1+i*2)))*(.35+.65*G1);dot(u*(.5+v/600),v,1.6+seedQ(i,5)*1.6,i%4?'#fff':'#ffe0a8')}g.globalAlpha=1;
 g.beginPath();g.moveTo(-74,-34);g.bezierCurveTo(-78,-104,78,-104,74,-34);g.bezierCurveTo(74,36,34,86,0,92);g.bezierCurveTo(-34,86,-74,36,-74,-34);g.closePath();fill(lin(0,-90,0,90,[mc('#34207a','#5a6ad0',G1),mc('#1a0f4a','#3a4aa8',G1)]));ink(mc('#7a3fd0','#a8c0ff',G1),3.4);
 g.beginPath();g.moveTo(-78,-26);g.bezierCurveTo(-88,-128,88,-128,78,-26);g.bezierCurveTo(54,-70,22,-78,0,-58);g.bezierCurveTo(-22,-78,-54,-70,-78,-26);g.closePath();fill(mc('#160c44','#20307a',G1));
 {const c=mc('#8a5ad0','#ffe9b8',G1);gl(0,-70,36,'#ffe3b8',.3+.6*G1);g.beginPath();g.arc(0,-70,13,0,TAU);g.arc(6,-74,11,0,TAU,true);g.fillStyle=c;g.fill('evenodd')}
 const e=mc(PINK,'#ffe9b8',G1);for(const s of[-1,1]){gl(s*33,-6,44*A0+6,e,.75*A0);g.beginPath();if(A0<.12){g.moveTo(s*16,-4);g.quadraticCurveTo(s*33,6,s*52,-4);ink(e,3.6)}else{const k=(1-G1)*9;g.moveTo(s*13,2+k*.4);g.quadraticCurveTo(s*30,-20*A0+k*.2,s*54,-10-k*.5);g.quadraticCurveTo(s*38,16*A0,s*13,2+k*.4);g.closePath();fill(e);g.beginPath();g.ellipse(s*(33+(o.bx||0)*4),-3,5-2.4*(1-G1),9*A0,0,0,TAU);fill('#160634')}if(o.weint){const q=(t*.5+(s>0?.4:0))%1;al(1-q,()=>dot(s*36,12+q*64,5,'#bfe8ff'))}}
 if(m>.03){g.beginPath();g.ellipse(0,46,10+22*m,3+30*m,0,0,TAU);fill('#05020f');ink(PINK,3)}else{g.beginPath();g.moveTo(-14,46);g.quadraticCurveTo(0,46+(G1*2-1)*12,14,46);ink(e,3.4)}g.restore()}
/* Die Vergessenen: 0 Kasa der Regenschirm, 1 Bunbu die Teekanne, 2 Ito die Puppe */
function verg(k,x,y,d,t,o={}){g.save();g.translate(x,y);g.scale(d,1);const b=Math.sin(t*2.6+k)*2;g.beginPath();g.ellipse(0,1,20,4,0,0,TAU);fill('#0a061844');
 if(k===0){g.beginPath();g.moveTo(0,-6);g.lineTo(0,-22);ink('#22112c',8);ink('#a8744a',5);g.beginPath();g.moveTo(-6,0);g.lineTo(10,0);ink('#22112c',7);ink('#7a4a22',4.4);g.beginPath();g.moveTo(-34,-22+b);g.quadraticCurveTo(-24,-74+b,0,-92+b);g.quadraticCurveTo(24,-74+b,34,-22+b);for(let i=0;i<4;i++)g.quadraticCurveTo(25-i*17,-32+b,17-i*17,-22+b);g.closePath();fill('#a8475a');ink('#22112c',3);for(const u of[-17,0,17]){g.beginPath();g.moveTo(0,-92+b);g.quadraticCurveTo(u*.9,-60+b,u,-24+b);ink('#7a2a4a',2)}dot(4,-52+b,12,'#22112c');dot(4,-52+b,10,'#fff3e2');dot(7,-52+b,4.6,'#22112c');g.beginPath();g.moveTo(-6,-34+b);g.quadraticCurveTo(4,-26+b,14,-34+b);ink('#22112c',3)}
 if(k===1){g.beginPath();g.ellipse(0,-24+b*.4,30,24,0,0,TAU);fill('#5a8a9a');ink('#22112c',3);g.beginPath();g.moveTo(26,-30);g.quadraticCurveTo(44,-34,50,-52);g.lineTo(58,-48);g.quadraticCurveTo(52,-20,24,-14);fill('#5a8a9a');ink('#22112c',3);g.beginPath();g.arc(-34,-26,13,1.4,4.9);ink('#22112c',9);ink('#5a8a9a',5);if(!o.ohne){g.beginPath();g.ellipse(0,-46+b,19,7,0,0,TAU);fill('#3f6a7c');ink('#22112c',2.6);dot(0,-54+b,5,'#ffd76b')}else{g.beginPath();g.ellipse(0,-45+b*.4,16,4,0,0,TAU);fill('#12202c')}for(const u of[-6,10]){dot(u,-28,5,'#fff3e2');dot(u+1.4,-28,2.5,'#22112c')}g.beginPath();if(o.ohne)g.arc(2,-12,5,Math.PI,TAU);else g.arc(2,-18,5,0,Math.PI);ink('#22112c',2.4);g.beginPath();g.moveTo(-18,-40);g.lineTo(-12,-32);g.lineTo(-17,-26);ink('#2f4a5c',2)}
 if(k===2){g.beginPath();g.moveTo(-15,0);g.lineTo(-9,-32);g.lineTo(9,-32);g.lineTo(15,0);g.closePath();fill('#c8688a');ink('#22112c',2.8);g.beginPath();g.moveTo(-9,-28);g.lineTo(-20,-14+b);g.moveTo(9,-28);g.lineTo(20,-14-b);ink('#22112c',7);ink('#f0d8c0',4);dot(0,-46,15,'#22112c');dot(0,-46,13,'#f0d8c0');g.beginPath();g.arc(0,-49,13.4,Math.PI,TAU);g.quadraticCurveTo(0,-54,-13,-46);fill('#3a2044');dot(-13,-42,5,'#3a2044');dot(13,-42,5,'#3a2044');dot(5,-44,3.4,'#22112c');if(o.knopf)dot(-5,-44,3.4,'#22112c');else{g.beginPath();g.moveTo(-8,-47);g.lineTo(-2,-41);g.moveTo(-2,-47);g.lineTo(-8,-41);ink('#a8475a',2)}g.beginPath();g.arc(0,-39,3,.2,Math.PI-.2);ink('#a8475a',1.8)}g.restore()}
/* Leute aus dem Viertel */
const VOLK=[['#ff8fb0',3],['#7ff0d2',0],['#ffd76b',7],['#b9a2ff',0],['#ff8a5a',3]];
function leut(i,x,y,d,o={}){const v=VOLK[i%5];g.save();g.translate(x,y);g.scale(d*(i===2?.8:1),i===2?.8:1);figure({x:0,y:o.hop?-Math.abs(Math.sin(T*6+i))*12:0,h:52,ground:true,run:o.run||.01,pose:o.run?null:o.schlaf?1:o.jubel?2:0,combo:0,c:v[0],f:0,hat:v[1],o:{i:0,n:i%2?2:0,e:2,s:1}});g.restore();if(o.schlaf){g.beginPath();for(let k=0;k<5;k++){g.moveTo(x-26,y-4-k*8);g.quadraticCurveTo(x,y-14-k*8+Math.sin(T*2+k)*4,x+30,y-2-k*8)}ink('#7a3fd0',4);txt('z',x+16+Math.sin(T)*4,y-48-(T*14)%22,16,'#d9b8ff')}}
Object.assign(LEU,{gama:['Gama','#9fe08a',.55],fumi:['Fumi','#ffd9a0',1.25],karasu:['Karasu','#b8a0ff',.75],ich:['Dein Schatten','#c08aff',.7],yoru:['Yoru','#a8c0ff',.8],kasa:['Kasa','#ff9ab0',1.1],bunbu:['Bunbu','#9fd8e8',.7],ito:['Ito','#ffb0cc',1.6],volk:['Nachbarn','#ffe0a8',1.2]});
/* Porträts: Bild hinter dem Kopf, dann der Kopf */
const KO={gama:t=>{g.translate(84,234);g.scale(2.5,2.5);gama(0,0,1,t,{ohne:1})},fumi:t=>{g.translate(90,214);g.scale(2.8,2.8);fumi(0,0,1,t)},karasu:()=>{g.translate(18,142);karasu(0,0,1,2.1,{sitz:1,gut:karaGut})},ich:()=>{g.translate(62,262);g.scale(3.7,3.7);schatt(0,0,{d:1,h:52,gr:1,pose:0,auge:1})},yoru:()=>{g.translate(90,96);nacht(0,0,.92,{gut:1,a:.9})},kasa:t=>{g.translate(86,214);g.scale(2.4,2.4);verg(0,0,0,1,t)},bunbu:t=>{g.translate(80,164);g.scale(2.3,2.3);verg(1,0,0,1,t,{ohne:!deckel})},ito:t=>{g.translate(90,228);g.scale(3.2,3.2);verg(2,0,0,1,t,{knopf:deckel===2})},volk:()=>{g.translate(52,250);g.scale(3.3,3.3);leut(1,0,0,1);leut(0,20,4,1)}};let karaGut=0,deckel=0;
/* ========== Kapitel 2: Der Fluss der Sterne ========== */
/* ---------- Szene 9: Die Sonne kommt nicht. Mit Hibis Leuchten die Schattenlinge vertreiben und Leute wecken ---------- */
SZ[8]={n:'Ein Morgen ohne Sonne',mk(){
 const so=[dach(-200,410,980,1),dach(880,380,400,2),dach(1400,420,560,3),dach(2110,350,300,4),dach(2640,410,620,5),dach(3440,380,330,6),dach(4080,350,230,7),dach(4460,410,1500,8)],
  pl=[{x:1500,y:318,w:104},{x:1650,y:218,w:128},{x:2030,y:300,w:70,k:'brett'},bew({x:2490,y:330,w:92},{mx:52,f:1.3}),{x:2900,y:300,w:100},{x:3040,y:204,w:120},{x:3290,y:330,w:74,k:'brett'},{x:3820,y:320,w:74,k:'brett'},{x:3950,y:262,w:74,k:'brett'}];
 const leu=[[1190,380],[1714,218],[2340,350],[3100,204],[4200,350]].map(([x,y],i)=>({x,y,i,w:0})),lam=[[560,410],[1450,420],[2700,410],[3480,380],[4520,410]].map(([x,y])=>({x,y}));
 const LI=[[960,1250,380],[1560,1900,420],[1800,1930,420],[2140,2380,350],[2780,3000,410],[3020,3230,410],[3530,3740,380],[4110,4290,350],[4640,4800,410]],mo=[[790,300,60,70],[1330,300,40,80],[2560,240,70,60],[3390,250,40,80],[3860,180,90,50]];
 let li=[],L=3,puls=0,px=0,py=0,war={},n=0;const setz=()=>{li=[...LI.map(([a,b,y],i)=>({a,b,y,x:(a+b)/2,d:i%2?1:-1,w:0})),...mo.map(([x,y,u,v],i)=>({f:1,bx:x,by:y,u,v,i,x,y,w:0}))]};setz();
 function strahl(){if(L<1){sfx('tick');ruft('Mir ist so kalt … Ich brauche eine Laterne!',2);return}L--;puls=.01;px=hb.x=p.x;py=p.y-60;hb.y=py;sfx('bell');sfx('spark',10);
  for(const q of li)if(!q.weg&&Math.hypot(q.x-p.x,(q.y-16)-(p.y-26))<215){q.weg=9;puff(q.x,q.y)}for(const q of leu)if(!q.w&&Math.hypot(q.x-p.x,q.y-p.y)<120){q.w=1;n++;sfx('win');wort(q.x,q.y-84,n+' von 5');cp=[q.x,q.y];if(n===5){ruft('Alle sind wach! Aber wo bleibt die Sonne?');tipp('Lauf nach rechts, hinunter zum Fluss',6)}else ruft(['','Aufwachen! Alles gut!','Noch jemand! Weiter!','Diese Dinger klauen einem die Träume.','Einer fehlt noch!'][n],2.6)}}
 return{get test(){return{leu,li,lam,L,n,war}},w:5700,so,pl,mus:'h',nd:1,herz:3,st:[{x:1714,y:104},{x:3100,y:84},{x:3990,y:140}],get licht(){return 0},
 taste(k){if(k==='down'&&p.gr&&!p.weg)strahl()},
 auf(){co(function*(){yield geh(330);yield rede([['kiku','Du bist schon wach? Gut. Schau mal auf die Uhr.'],['hibi','Es ist zehn Uhr morgens! Und stockdunkel!'],['kiku','Die Sonne ist heute nicht aufgegangen. Dafür kriechen seltsame Dinger durch die Straßen. Wer sie berührt, schläft ein und wacht nicht mehr auf.'],{q:['Wir wecken alle auf!','Schattenlinge?'],r:[[['kiku','Fünf Nachbarn fehlen noch. Beeil dich!']],[['kiku','So nennt Taro sie. Er sagt, sie sind die Finger der Hungrigen. Fünf Nachbarn hat es schon erwischt.']]]},['hibi','Ich kann hell leuchten, ganz kurz! Aber danach brauche ich eine Laterne.']]);tipp(touch?'Pfeil runter: Hibi leuchtet auf. Laternen füllen das Licht nach':'Pfeil runter: Hibi leuchtet auf. An Laternen lädt das Licht nach',8)})},
 neu(){hp=3;L=Math.max(L,1);setz()},
 step(d){if(puls>0&&(puls+=d*2.4)>1)puls=0;if(p.weg||fn)return;
  for(const l of lam)if(L<3&&Math.abs(p.x-l.x)<34&&Math.abs(p.y-l.y)<20){L=3;sfx('bell');funken(l.x+26,l.y-84,14);wort(l.x,l.y-120,'Licht voll!','#ffd76b',17)}
  for(const q of li){if(q.weg){if((q.weg-=d)<=0&&Math.abs(q.x-p.x)>260){q.weg=0;q.w=0}else if(q.weg<=0)q.weg=.5;continue}
   if(q.f){const a=T*1.5+q.i*2;q.x=q.bx+Math.cos(a)*q.u;q.y=q.by+Math.sin(a*1.4)*q.v+16}
   else{const dx=p.x-q.x,jagt=Math.abs(dx)<330&&Math.abs(p.y-q.y)<150&&frei();q.w=jagt;if(jagt)q.d=Math.sign(dx)||1;q.x+=q.d*(jagt?172:46)*d;if(q.x<q.a){q.x=q.a;q.d=1}if(q.x>q.b){q.x=q.b;q.d=-1}}
   if(frei()&&Math.abs(q.x-p.x)<28&&p.y>q.y-38&&p.y-p.h<q.y+2)aua(Math.sign(p.x-q.x)||1)}
  if(p.gr&&p.on&&p.on.k==='dach'&&p.x>p.on.x+30&&p.x<p.on.x+60&&cp[0]<p.on.x)cp=[p.x,p.on.y];
  if(p.x>4900&&p.gr&&frei()){if(n<5){if(!war.t||T-war.t>6){war.t=T;tipp('Es schlafen noch Leute! Der Pfeil zeigt dir den Weg.')}}else if(!war.z){war.z=1;co(function*(){yield geh(5180);p.d=1;yield rede([['taro','Da bist du ja. Ich habe die ganze Nacht nach oben gestarrt. Es sind nur noch elf Sterne.'],['gama','Quak. Und wo, glaubt ihr, sind die anderen hin?'],['hibi','Ein … Frosch? Mit Hut?'],['gama','Fährmann Gama. Was am Himmel verloren geht, fällt in meinen Fluss. Ich bringe euch zu einer, die sich mit Sternen auskennt.'],{q:['Dann los!','Ist der Fluss gefährlich?'],r:[[['gama','Einsteigen. Und nicht ins Wasser fassen.']],[['gama','Früher nicht. Aber seit die Hungrige trinkt, hat er Hände.']]]}]);yield geh(5560,240);next()})}}},
 fern(){himmel(1,.04,60)},
 hinten(){for(const l of lam){g.fillStyle='#2f1a34';g.fillRect(l.x-3,l.y-120,6,120);g.fillRect(l.x-3,l.y-122,34,6);lat(l.x+26,l.y-84,1.1,1)}
  kiku(400,410,p.x<400?-1:1,T);{const x=5290,y=410;taro(x-40,y,-1,{steht:1});g.fillStyle='#22112c';g.fillRect(x+120,y-86,10,86);g.fillRect(x+300,y-86,10,86);lat(x+125,y-104,.7,1,'#7ff0d2');lat(x+305,y-104,.7,1,'#7ff0d2');gama(x+60,y,-1,T)}
  for(const q of leu)leut(q.i,q.x,q.y,p.x<q.x?-1:1,q.w?{jubel:1,hop:1}:{schlaf:1})},
 mitte(){for(const q of li)if(!q.weg&&q.x>cx-80&&q.x<cx+W+80)ling(q.x,q.y,T+q.x,{wach:q.w,d:q.d,z:q.f?.85:1})},
 vorn(){if(puls>0){const r=215*ea(puls);gl(px,py+30,r*1.2,'#ffd76b',1-puls);g.beginPath();g.arc(px,py+30,r,0,TAU);al(1-puls,()=>ink('#fff0c0',6))}},
 schatten(){const l=[[hb.x,hb.y,110+45*L,1],[p.x,p.y-26,120,.8]];for(const q of lam)l.push([q.x+26,q.y-84,170,.9]);for(const q of leu)l.push([q.x,q.y-26,q.w?130:60,.8]);for(const q of li)if(!q.weg)l.push([q.x,q.y-18,50,.7]);if(puls>0)l.push([px,py+30,330,1-puls*.6]);for(const q of Z.st)l.push([q.x,q.y,50,.6]);l.push([5400,300,200,.8]);dunkel(.66,l)},
 hud(){if(Z.co)return;const y=ob()+58;for(let i=0;i<3;i++)al(i<L?1:.25,()=>flamme(26+i*32,y+6,.9,T+i,i<L?1:0,0));txt(n+' von 5 geweckt',W-18,ob()+26,17,'#ffd76b','right');const l=leu.filter(q=>!q.w).sort((a,b)=>Math.abs(a.x-p.x)-Math.abs(b.x-p.x))[0];if(l&&p.x>700)pfeil(l.x,l.y-60)}}}};
/* ---------- Szene 10: Bootsfahrt, von hinten gesehen ---------- */
SZ[9]={n:'Der Fluss der Sterne',mk(){
 const LANG=27500,CP=[0,9200,18400],HO=190,B=455;let s=0,V=600,bx=0,vx=0,hy=0,hv=0,ob=[],li=[],sp=[],n=0,ck=0,ende=0,war={},kv=0;
 const bau=ab=>{ob=[];li=[];const r=rng(41);let z=1100,x=0;/* x ist der freie Weg. Er springt nie weiter, als man in der Zeit steuern kann */while(z<LANG-1200){const A=z<CP[1]?0:z<CP[2]?1:2,q=Math.floor(r()*(A?6:4)),w=[190,215,225][A];x=cl(x+(r()*2-1)*w,-205,205);
   if(q===0){ob.push({t:'fels',z,x:x-132},{t:'fels',z,x:x+132});li.push(...[0,1,2].map(i=>({z:z-90+i*90,x})))}
   if(q===1){ob.push({t:'stamm',z});li.push(...[0,1,2].map(i=>({z:z-60+i*60,x,h:1})))}
   if(q===2){ob.push({t:'strudel',z,x:x>0?x-215:x+215});if(A)ob.push({t:'fels',z:z+60,x:x>0?x+130:x-130});li.push({z:z-60,x},{z:z+40,x})}
   if(q===3){ob.push({t:'tor',z,x});li.push(...[0,1,2].map(i=>({z:z-120+i*100,x})))}
   if(q>=4){const l=x<-95?0:x>95?2:1;x=-190+l*190;for(let i=0;i<3;i++)if(i!==l)ob.push({t:'hand',z:z+(A===2?i*50:0),x:-190+i*190});li.push({z,x},{z:z+110,x})}
   z+=[500,470,450][A]+r()*100}
  ob=ob.filter(o=>o.z>ab+700);li=li.filter(o=>o.z>ab+500);sp=[[5200,190],[13700,-200],[23200,0]].map(([z,x],i)=>({z,x,i})).filter(q=>q.z>ab)};
 const start=k=>{ck=k;s=CP[k];bau(s);bx=vx=hy=hv=0;hp=3;V=600+k*60};
 const pr=(z,x,h=0)=>{const k=1/(1+Math.max(-140,z-s)/270);return[W/2+(x-bx*.4)*k+kv*(1-k)*(1-k)*260,HO+(B-HO)*k-h*k,k]};
 return{get test(){return{s,bx,hy,ob,li,ck,LANG,ende,sp}},eigen:1,nd:1,herz:3,w:1e9,mus:'r',get cam(){return[W/2,0]},auf(){p=mkP(0,0);p.weg=0;hb.on=false;start(0);tipp('Links und rechts: steuern. Pfeil hoch: über Baumstämme springen',7)},neu(){start(ck)},
 step(d){if(ende){ende+=d;s+=V*.4*d;bx=mix(bx,0,d);return}if(p.weg||Z.co)return;const h=(K.right|0)-(K.left|0);vx+=(h*470-vx)*d*5.5;bx+=vx*d;if(Math.abs(bx)>262){bx=cl(bx,-262,262);vx*=-.3}s+=V*d;kv=Math.sin(s*.00042)*1.2+Math.sin(s*.0011)*.5;
  if(K.up&&hy<=0&&!war.u){hv=520;sfx('jump')}war.u=K.up;if(hv||hy>0){hv-=1350*d;hy+=hv*d;if(hy<=0){hy=0;hv=0;spritz(12);sfx('dash')}}
  for(const o of ob){const z=o.z-s;if(o.t==='strudel'&&z<430&&z>-60&&Math.abs(o.x-bx)<210&&hy<=0)vx+=(o.x-bx)*3.4*d;if(o.t==='hand')o.u=cl(o.u||0,0,1)+(z<900?d*1.5:0);if(o.w||z>14)continue;o.w=1;
   if(o.t==='fels'&&Math.abs(o.x-bx)<74||o.t==='stamm'&&hy<20||o.t==='strudel'&&Math.abs(o.x-bx)<62&&hy<20||o.t==='tor'&&Math.abs(o.x-bx)>78||o.t==='hand'&&Math.abs(o.x-bx)<72)schlag(o)}
  for(const l of li)if(!l.w&&l.z-s<16){l.w=1;if(Math.abs(l.x-bx)<74&&(!l.h||hy>14)){n++;sfx('spark',n);const[x,y]=pr(s,l.x,l.h?60:14);funken(x,y,6,'#cfe8ff')}}for(const l of sp)if(!l.w&&l.z-s<16){l.w=1;if(Math.abs(l.x-bx)<86)fund(l.i,...pr(s,l.x,40).slice(0,2))}
  ob=ob.filter(o=>o.z>s-130);li=li.filter(o=>o.z>s-60);
  for(let k=1;k<3;k++)if(s>CP[k]&&ck<k){ck=k;hp=3;V=600+k*60;wort(W/2,B-120,'Alle Herzen zurück!','#7ff0d2');sfx('win')}
  for(const[a,w,t]of[[900,'gama','Siehst du das Glitzern? Das waren alles einmal Sterne.'],[4600,'hibi','Sie sind so still … Tut ihnen das weh?'],[9600,'gama','Halt dich fest. Ab hier wohnt der Hunger im Wasser.'],[14200,'hibi','Hände! Schon wieder Hände!'],[18800,'gama','Quak! Jetzt wird es schnell!'],[24800,'hibi','Da vorn leuchtet etwas! Ein Turm mit einem riesigen Fernrohr!']])if(s>a&&!war[a]){war[a]=1;if(s<a+400)Z.sag={w,t,l:3.8}}if(Z.sag&&(Z.sag.l-=d)<=0)Z.sag=null;
  if(s>LANG-300){ende=.01;co(function*(){yield 1.4;yield rede([['gama','Festhalten, wir legen an. Der See hier ist so glatt wie ein Spiegel.'],['gama','Ein guter Rat, Kind: Trau nicht dem, was du siehst. Trau dem, was sich spiegelt.']]);next()})}},
 fern(){const t=vt();himmel(1,.03,-70,58);g.save();g.translate(0,-cy);const e=g.createLinearGradient(0,HO,0,H);e.addColorStop(0,'#1b2f6a');e.addColorStop(.5,'#12205a');e.addColorStop(1,'#0a1238');g.fillStyle=e;g.fillRect(0,HO,W,H-HO+300);
  /* Sterne im Wasser */
  for(let i=0;i<90;i++){const z=s+((i*211.7-s)%2600+2600)%2600,[x,y,k]=pr(z,(seedQ(i+1,3)-.5)*640);al(cl(k*1.4,0,1)*(.4+.6*Math.abs(Math.sin(T*2+i))),()=>{if(i%5)dot(x,y,1+2.6*k,'#cfe0ff');else{star(x,y,9*k,3*k,4);fill('#fff3c8')}})}
  al(.3,()=>{for(let i=0;i<14;i++){const z=s+((i*190-s*1)%2660+2660)%2660,[x,y,k]=pr(z,0);g.beginPath();g.moveTo(x-250*k,y);g.quadraticCurveTo(x-90*k,y+7*k*Math.sin(T*2+i),x+40*k,y);ink('#7fa8ff',2.4*k)}});
  /* Ufer mit Schilf und Laternen */
  for(const q of[-1,1]){g.beginPath();for(let z=-130;z<=2600;z+=z<300?40:140){const[x,y]=pr(s+z,q*330);g.lineTo(x,y)}g.lineTo(...pr(s+9e4,0).slice(0,2));g.lineTo(W/2+q*W*2,HO);g.lineTo(W/2+q*W*2,H+300);const[a,b]=pr(s-130,q*330);g.lineTo(a,b);g.closePath();fill('#0b1030');ink('#2f3a7a',3)}
  const sch=[];for(let i=0;i<16;i++){const z=Math.ceil(s/170)*170+i*170,q=(z/170)%2?1:-1;sch.push({t:'ufer',z:z-120,x:q*380,q})}for(const o of[...ob,...li.map(l=>({...l,t:l.w?'':'li'})),...sp.map(l=>({...l,t:l.w?'':'sp'})),...sch].sort((a,b)=>b.z-a.z)){if(o.z-s>2500||o.z<s-120)continue;const[x,y,k]=pr(o.z,o.x||0);al(cl((2500-(o.z-s))/500,0,1),()=>zeich(o,x,y,k))}
  if(Z.fernt!==0){const k=cl((s-LANG+7000)/7000,0,1);if(k>0)al(k,()=>{const x=W/2+kv*150,z=.35+k*.35;gl(x,HO-60*z,130*z,'#ffd76b',.6);g.save();g.translate(x,HO+4);g.scale(z,z);warte(0,0);g.restore()})}
  boot();if(Z.sag){blase(Z.sag.t,W/2+(Z.sag.w==='gama'?-46:44)+bx*.6,B-108-hy,Z.sag.w==='gama'?'#d8f0b8':'#ffe9b0')}g.restore()},
 hud(){if(!ende)messer(s/LANG,n+' Lichter aufgefischt','#8fd8ff')}};
 function schlag(o){if(!treffer())return;spritz(18);if(o.x!=null&&o.t!=='tor')vx+=(bx>=o.x?1:-1)*420;if(hp<=0){tipp('Gekentert! Gama hat dich wieder herausgefischt.',3);p.x=W/2;p.y=B;sturz('aus')}else Z.sag={w:hp===1?'hibi':'gama',t:hp===1?'Noch einmal, und wir schwimmen!':'Quak! Mein schönes Boot!',l:1.8}}
 function spritz(m){for(let i=0;i<m;i++)teil(W/2+bx*.6+R(-50,50),B+8,{vx:R(-160,160),vy:R(-260,-60),c:i%2?'#cfe8ff':'#7fa8ff',z:R(2,5),l:R(.4,.7),gr:700})}
 function boot(){if(p.weg)return;const x=W/2+bx*.6,y=B-hy,r=cl(vx/900,-.3,.3);al(.4,()=>{g.beginPath();g.ellipse(x,B+16,74-hy*.2,11,0,0,TAU);fill('#050a24')});if(!hy)al(.5,()=>{for(const q of[-1,1]){g.beginPath();g.moveTo(x+q*50,B+14);g.quadraticCurveTo(x+q*(92+8*Math.sin(T*9)),B+30,x+q*130,B+72);ink('#cfe8ff',3)}});if(inv>0&&(T*14|0)%2&&!calm)return;g.save();g.translate(x,y+Math.sin(T*2.4)*2);g.rotate(r);lat(0,-26,.8,1);g.beginPath();g.moveTo(-60,-14);g.quadraticCurveTo(0,-34,60,-14);g.quadraticCurveTo(46,26,0,28);g.quadraticCurveTo(-46,26,-60,-14);g.closePath();fill('#8a5a3a');ink('#22112c',3.4);g.beginPath();g.moveTo(-54,0);g.quadraticCurveTo(0,14,54,0);ink('#5a3622',3);g.save();g.translate(-22,2);g.scale(.82,.82);gama(0,0,1,T);g.restore();g.save();g.translate(24,4);figure(dress({x:0,y:0,h:52,ground:true,run:.01,pose:hy>0?2:0,combo:0}));g.restore();flamme(48,-62,.75,T,1);g.beginPath();g.moveTo(-62,-14);g.quadraticCurveTo(0,8,62,-14);g.quadraticCurveTo(46,26,0,28);g.quadraticCurveTo(-46,26,-62,-14);g.closePath();fill('#a8683a');ink('#22112c',3.4);g.restore()}
 function zeich(o,x,y,k){g.save();g.translate(x,y);g.scale(k,k);if(o.t==='li'){gl(0,o.h?-66:-16,34,'#8fd8ff',.9);star(0,o.h?-66:-16,11,4.4,4);fill('#fff');}if(o.t==='sp'){splitter(0,-44,T)}
  if(o.t==='fels'){g.beginPath();g.moveTo(-60,6);g.lineTo(-44,-44);g.lineTo(-12,-82);g.lineTo(22,-64);g.lineTo(50,-30);g.lineTo(62,6);g.closePath();fill('#3a3f78');ink('#0a0c28',4);g.beginPath();g.moveTo(-12,-82);g.lineTo(-4,-34);g.lineTo(-20,6);ink('#5a62a8',4);al(.6,()=>{g.beginPath();g.ellipse(0,6,74,9,0,0,TAU);ink('#cfe8ff',3)})}
  if(o.t==='stamm'){rr(-330,-24,660,30,14);fill('#6a4430');ink('#1a0f14',4);for(let i=-280;i<300;i+=80){g.beginPath();g.moveTo(i,-16);g.lineTo(i+40,-14);ink('#3f2618',3)}for(const u of[-200,20,190]){g.beginPath();g.moveTo(u,-22);g.lineTo(u+16,-44);ink('#6a4430',7)}}
  if(o.t==='strudel')for(let i=0;i<4;i++){g.beginPath();g.ellipse(0,0,(86-i*20),(24-i*5.6),0,T*5+i,T*5+i+4.6);ink(i%2?'#cfe8ff':'#4a5ad0',5)}
  if(o.t==='tor')for(const q of[-1,1]){const a=o.x*0+q*96,b=q*(330-q*o.x);const l=Math.min(a,b),w=Math.abs(b-a);if(w<8)continue;for(let u=l;u<l+w-10;u+=46){rr(u,-104,34,112,5);fill('#2a2050');ink('#8f7ae0',3)}g.fillStyle='#8f7ae0';g.fillRect(l,-84,w,8);g.fillRect(l,-34,w,8);lat(a,-120,.9,1,q>0?'#7ff0d2':'#7ff0d2')}
  if(o.t==='hand'){const u=ea((o.u||0)*1.2);al(.8,()=>{g.beginPath();g.ellipse(0,4,46+8*Math.sin(T*8),12,0,0,TAU);ink(PINK,4)});if(u>.02){g.save();g.beginPath();g.rect(-120,-300,240,306);g.clip();nhand(0,70-u*150,Math.PI,1.1,{});g.restore()}}
  if(o.t==='ufer'){g.beginPath();for(let i=0;i<6;i++){g.moveTo(i*13-30,8);g.quadraticCurveTo(i*13-30+Math.sin(T+i)*6,-40-i%3*16,i*13-24+Math.sin(T+i)*12,-74-i%3*18)}ink('#26305f',5);if((o.z+120)%510===0){g.fillStyle='#22112c';g.fillRect(o.q*46-3,-120,6,126);lat(o.q*46,-134,1.2,1,'#7ff0d2')}}g.restore()}}};
/* Die Sternwarte von außen */
function warte(x,y){g.save();g.translate(x,y);g.beginPath();g.moveTo(-60,0);g.lineTo(-44,-120);g.lineTo(44,-120);g.lineTo(60,0);g.closePath();fill('#2a2458');ink('#0a0826',4);for(const v of[-96,-56]){rr(-10,v,20,28,10);fill('#ffcf7a')}g.beginPath();g.arc(0,-120,54,Math.PI,TAU);g.closePath();fill('#4a3f8c');ink('#0a0826',4);g.save();g.translate(6,-146);g.rotate(-.7);rr(-10,-13,84,26,5);fill('#c98a3a');ink('#0a0826',4);rr(68,-17,14,34,3);fill('#ffd76b');ink('#0a0826',3);g.restore();g.restore()}
/* ---------- Szene 11: Nur was sich spiegelt, ist echt ---------- */
SZ[10]={n:'Der Spiegelsee',mk(){
 const WL=352,Q=.52,ins=(x,w)=>({x,y:330,w,h:500,k:'insel'}),so=[ins(-200,620),ins(1420,210),ins(2790,220),ins(4330,900)];
 /* [x,y,Breite,Art]: e echt und sichtbar, u nur im Spiegel zu sehen, t Trugbild, m echt, unsichtbar und in Bewegung */
 const BR=[[480,300,110,'e'],[660,262,100,'e'],[660,330,90,'t'],[840,250,100,'u'],[850,320,110,'t'],[1010,300,100,'u'],[1010,210,110,'t'],[1170,262,100,'e'],[1290,300,80,'t'],
  [1690,290,90,'u'],[1690,220,100,'t'],[1850,230,90,'u'],[1860,310,100,'t'],[2010,170,90,'e'],[2160,240,90,'u'],[2170,150,100,'t'],[2320,300,90,'t'],[2330,206,90,'u'],[2490,280,90,'m'],[2650,230,90,'t'],[2670,300,80,'u'],
  [3070,290,84,'m'],[3080,220,90,'t'],[3240,230,84,'u'],[3240,310,90,'t'],[3390,160,84,'u'],[3400,250,90,'t'],[3560,230,84,'m'],[3700,160,90,'t'],[3720,280,84,'u'],[3880,210,84,'u'],[3890,300,90,'t'],[4050,150,84,'e'],[4050,270,90,'t'],[4200,250,84,'u']];
 const pl=BR.filter(b=>b[3]!=='t').map(([x,y,w,a])=>a==='m'?bew({x,y,w,k:'balken',a},{mx:46,f:1.25,ph:x}):{x,y,w,k:'balken',a}),tr=BR.filter(b=>b[3]==='t').map(([x,y,w])=>({x,y,w}));
 const aal=[[1090,250,70,1.3],[2090,190,70,1.5],[2570,210,60,1.7],[3320,170,80,1.6],[3800,190,70,1.8],[4130,200,60,1.7]].map(([x,y,r,f],i)=>({bx:x,by:y,r,f,i,x,y}));let war={},auf=0;
 const brett=(q,a)=>al(a,()=>{g.save();g.translate(q.x+q.w/2,q.y);rr(-q.w/2,0,q.w,13,6);fill('#8fa8e8');ink('#22285a',2.6);g.beginPath();g.moveTo(-q.w/2+9,4.5);g.lineTo(q.w/2-9,4.5);ink('#dfe9ff',2.2);g.restore()});
 const insel=q=>{if(q.x>cx+W+60||q.x+q.w<cx-60)return;g.beginPath();g.moveTo(q.x-14,WL+4);g.quadraticCurveTo(q.x-6,q.y,q.x+14,q.y);g.lineTo(q.x+q.w-14,q.y);g.quadraticCurveTo(q.x+q.w+6,q.y,q.x+q.w+14,WL+4);g.closePath();fill('#3a4a86');ink('#0a1030',3.4);g.fillStyle='#6a7ec8';g.fillRect(q.x+12,q.y,q.w-24,6)};
 const deko=()=>{for(const x of[1525,2900]){g.fillStyle='#22112c';g.fillRect(x-3,230,6,100);lat(x,214,.9,1,'#7ff0d2')}{g.save();g.translate(4760,332);g.scale(1.5,1.5);warte(0,0);g.restore()}};
 const aale=()=>{for(const q of aal){if(q.x<cx-80||q.x>cx+W+80)continue;gl(q.x,q.y,50,PINK,.5);g.beginPath();for(let i=0;i<9;i++)g.lineTo(q.x-32+i*8,q.y+Math.sin(T*8+i*.8+q.i)*9);g.lineCap='round';ink('#ff8ad8',15);ink('#1a0634',10);dot(q.x+30,q.y+Math.sin(T*8+6.4+q.i)*9,8,'#1a0634');dot(q.x+33,q.y-2+Math.sin(T*8+6.4+q.i)*9,2.6,PINK)}};
 return{get test(){return{pl,tr,aal,war}},w:5000,so,pl,mus:'m',tief:WL+26,herz:3,camY:()=>0,st:[{x:1220,y:130},{x:2460,y:96},{x:3440,y:70}],
 auf(){p=mkP(60,330);cp=[60,330];co(function*(){yield geh(250);yield rede([['hibi','Der See ist ganz glatt. Schau, man sieht alles doppelt!'],['hibi','Moment. Da unten im Spiegel sind Bretter, die es oben gar nicht gibt.'],['hibi','Und manche hier oben haben kein Spiegelbild. Das ist gruselig.'],{q:['Trau dem, was sich spiegelt.','Einfach drauflos!'],r:[[['hibi','Wie Gama gesagt hat! Also immer aufs Wasser schauen.']],[['hibi','Und dabei aufs Wasser schauen, ja? Wie Gama gesagt hat!']]]}]);tipp('Nur was sich im Wasser spiegelt, trägt dich',7)})},
 vor(w){if(w==='tief'){sfx('dash');for(let i=0;i<24;i++)teil(p.x+R(-20,20),WL,{vx:R(-160,160),vy:R(-420,-120),c:i%2?'#cfe8ff':'#8fa8ff',z:R(2,5),l:R(.5,.9),gr:900})}},neu(){hp=3},
 step(d){for(const q of aal){q.x=q.bx+Math.cos(T*q.f+q.i)*q.r;q.y=q.by+Math.sin(T*q.f*1.3+q.i)*46;if(!p.weg&&frei()&&Math.hypot(q.x-p.x,q.y-(p.y-24))<34){if(aua(Math.sign(p.x-q.x)||1)&&hp>0&&!war.aal){war.aal=1;ruft('Au! Da war etwas! Man sieht es nur im Spiegel!')}}}
  if(p.on&&p.gr){p.on.g=1}for(const q of pl)q.g=Math.max(0,(q.g||0)-d*.8);
  for(const q of so)if(p.gr&&p.on===q&&q.x>0&&cp[0]<q.x){cp=[q.x+60,q.y];hp=3;sfx('bell');wort(p.x,p.y-90,'Hier geht es weiter','#7ff0d2',16)}
  if(!war.a&&p.x>1500&&p.gr&&p.on?.k==='insel'&&frei()){war.a=1;co(function*(){yield geh(1525);yield rede([['hibi','Du … schau mal ins Wasser. Da, wo ich sein müsste.'],['hibi','Da ist gar keine Flamme. Da ist ein Stern.'],{q:['Vielleicht trügt der See?','Das bist du.'],r:[[['hibi','Aber alles, was sich spiegelt, ist echt. Hast du selbst gesagt.']],[['hibi','Ich? Ein Stern? Ich passe doch in eine Laterne!']]]},['hibi','Komm, weiter. Ich will nicht mehr hinschauen.']])})}
  if(p.x>4560&&p.gr&&!war.z&&frei()){war.z=1;co(function*(){yield geh(4700);yield rede([['hibi','Eine Tür mit einem Schild. „Sternwarte. Bitte leise. Die Bücher schlafen.“']]);yield geh(4760,160);next()})}},
 fern(){himmel(1,.03,-60,64)},
 hinten(){deko();for(const q of so)insel(q);for(const q of tr)brett(q,.95);for(const q of pl)brett(q,q.a==='e'?1:.05+.8*(q.g||0))},
 vorn(){/* Der See: alles noch einmal, gestaucht und auf dem Kopf. Trugbilder fehlen, Unsichtbares ist da */
  const a=cx-10,b=W+20;g.fillStyle=lin(0,WL,0,H+60,['#1c2c74','#0c1444']);g.fillRect(a,WL,b,H-WL+200);g.save();g.beginPath();g.rect(a,WL+1,b,H-WL+200);g.clip();g.translate(0,WL*(1+Q));g.scale(1,-Q);al(.92,()=>{for(let i=0;i<40;i++){const x=cx+((i*137.5-cx*.1)%W+W)%W;dot(x,WL-(i*53%340),1.6,'#cfe0ff')}deko();for(const q of so)insel(q);for(const q of pl)brett(q,1);aale();Z.st.forEach((s,i)=>{if(!(save.st.s[zi]>>i&1)&&!s.weg)splitter(s.x,s.y,T)});du();if(hb.on){gl(hb.x,hb.y,70,'#fff3c8',.9);star(hb.x,hb.y,17,6.5,5);fill('#fff');ink('#ffd76b',2.4)}});g.restore();
  al(.35,()=>{for(let i=0;i<9;i++){const y=WL+10+i*i*2.6,o=(T*26*(i%2?1:-1)+i*90)%260;for(let x=a-260+o;x<a+b;x+=260){g.beginPath();g.moveTo(x,y);g.lineTo(x+60+i*9,y);ink('#cfe0ff',1.4)}}});g.fillStyle='#cfe0ffaa';g.fillRect(a,WL-1,b,2.4)}}}};
/* ---------- Szene 13: Spiegelrätsel in der Sternwarte ---------- */
/* Ein Raum hat 10 mal 6 Felder. q Quelle [Reihe], z Ziele [Spalte, Reihe], s Spiegel [Spalte, Reihe, Stellung, Teiler], w Wände, b Bretter [x,y,Breite], st Splitter */
const RAUM=[
 {q:2,z:[[6,1]],s:[[1,1,0,0],[1,5,0,0],[3,5,1,0],[3,2,0,0]],w:[[2,0],[5,3],[6,4]],b:[[170,300,150],[36,172,130],[420,232,110]],st:[600,40]},
 {q:5,z:[[8,0],[4,5]],s:[[0,5,1,1],[3,3,1,0],[0,0,1,0],[8,2,1,0],[2,2,0,0],[2,0,1,0]],w:[[4,3],[7,1],[5,3],[6,1]],b:[[110,300,170],[10,172,200],[486,300,116]],st:[340,54]},
 {q:4,z:[[1,1],[0,3],[7,0]],s:[[7,2,0,1],[2,4,1,1],[0,5,0,0],[2,1,0,0],[7,4,1,0],[5,5,0,0],[5,2,1,0]],w:[],b:[[300,300,232],[100,172,130]],st:[600,54]}];
const strahlen=(r,sp)=>{const seg=[],tr=new Set,ge=new Set;const zug=(c,v,dx,dy)=>{let a=[c,v];for(let i=0;i<60;i++){const k=c+','+v+','+dx+','+dy;if(ge.has(k)){seg.push([...a,c,v]);return}ge.add(k);c+=dx;v+=dy;if(c<0||c>9||v<0||v>5||r.w.some(w=>w[0]===c&&w[1]===v)){seg.push([...a,c-dx*.4,v-dy*.4]);return}const t=r.z.findIndex(z=>z[0]===c&&z[1]===v);if(t>=0){tr.add(t);seg.push([...a,c,v]);return}const m=r.s.findIndex(q=>q[0]===c&&q[1]===v);if(m>=0){seg.push([...a,c,v]);const o=[dx,dy];if(sp[m])[dx,dy]=[o[1],o[0]];else[dx,dy]=[-o[1],-o[0]];if(r.s[m][3])zug(c,v,...o);a=[c,v]}}};zug(-1,r.q,1,0);return{seg,tr}};
SZ[12]={n:'Die Sternwarte',mk(){
 const F=430,X=c=>c*64+32,Y=v=>70+v*64;let nr=0,sp=[],st=null,halt=0,nah=-1,war={},dr=[],fertig=0,flug=0;const so=[{x:-300,y:F,w:1300,h:600,k:'boden'},{x:-46,y:-900,w:46,h:1400,k:'wand'},{x:640,y:-900,w:46,h:1400,k:'wand'}];
 const ste=RAUM.map((r,i)=>({x:r.st[0],y:r.st[1],weg:i?1:0}));
 const raum=k=>{nr=k;const r=RAUM[k];sp=r.s.map(q=>q[2]);dr=sp.map(v=>v?1:0);Z.pl=r.b.map(([x,y,w])=>({x,y,w}));ste.forEach((s,i)=>s.weg=i===k?0:1);halt=fertig=0;st=strahlen(r,sp);p=mkP(60,F);cp=[60,F]};
 return{get test(){return{nr,sp,nah,st,RAUM,X,Y,fertig}},w:640,so,pl:[],mus:'g',nd:1,st:ste,camY:()=>0,
 auf(){raum(0);p.x=90;co(function*(){yield geh(150);yield rede([['fumi','Psst! Willst du die Bücher wecken? … Oh. Eine Flamme. In MEINER Bibliothek?!'],['hibi','Ich passe auf! Versprochen!'],['fumi','Hm. Du siehst nicht aus wie eine Flamme. Aber eins nach dem anderen. Wer schickt euch?'],{q:['Die Sterne verschwinden!','Fährmann Gama.'],r:[[['fumi','Das weiß ich, Kind. Ich zähle sie jede Nacht. Es dauert nicht mehr lange.']],[['fumi','Der alte Quaker. Dann muss es ernst sein.']]]},['fumi','Die Antwort steht auf der Sternkarte. Aber die Karte schläft, bis man sie weckt. Lenkt das Licht mit den Spiegeln auf den Kristall.']]);tipp('Geh zu einem Spiegel und drück Pfeil runter: Er dreht sich',8)})},
 taste(k){if(k==='down'&&nah>=0&&!fertig){sp[nah]^=1;sfx('tick');sfx('spark',nah*2);st=strahlen(RAUM[nr],sp)}},
 step(d){if(!st)return;const r=RAUM[nr];let b=1e9;nah=-1;r.s.forEach((q,i)=>{const dx=Math.abs(X(q[0])-p.x),dy=p.y-28-Y(q[1]);if(dx<46&&dy>-20&&dy<112){const e=dx+Math.abs(dy)*.8;if(e<b){b=e;nah=i}}});dr=dr.map((v,i)=>mix(v,sp[i],d*14));
  if(fertig){return}if(st.tr.size===r.z.length){halt+=d;if(halt>.5){fertig=1;sfx('win');sfx('por');for(const z of r.z)funken(X(z[0]),Y(z[1]),30,'#9fe0ff',300);co(weiter1)}}else halt=0},
 fern(){const t=vt();g.fillStyle=lin(0,t,0,H,['#0c0a2c','#1a1648']);g.fillRect(0,t,W,vh())},
 hinten(){const t=cy+vt();/* Regale */for(let x=-300,i=0;x<960;x+=106,i++){g.fillStyle='#241c4c';g.fillRect(x,t,100,F-t);for(let y=F-74,j=0;y>t-70;y-=74,j++){g.fillStyle='#120e30';g.fillRect(x+7,y,86,62);for(let u=0;u<7;u++){const h=34+seedQ(u+i*7+j*3,3)*24;g.fillStyle=['#5a2f5e','#2f4a72','#6a4430','#3f6a5a','#54407e'][Math.floor(seedQ(u+j*5+i,7)*5)];g.fillRect(x+10+u*11.6,y+62-h,9.6,h)}}}g.fillStyle='#0a081fbb';g.fillRect(-46,t,732,F-t);
  g.fillStyle='#4a3a6a';g.fillRect(-300,F,1300,600);g.fillStyle='#6a5290';g.fillRect(-300,F,1300,9);for(const x of[-46,640]){g.fillStyle='#332860';g.fillRect(x,t,46,F-t);g.fillStyle='#4f4088';g.fillRect(x<0?x+38:x,t,8,F-t)}
  /* Die Karte an der Decke wacht Raum für Raum auf */
  al(.25+.25*(nr+fertig),()=>{g.save();g.translate(320,40);for(const q of[60,110,165]){g.beginPath();g.ellipse(0,0,q*1.5,q*.5,0,0,TAU);ink('#8f7ae0',2)}for(let i=0;i<12;i++){const a=i*.9+T*.05,q=[60,110,165][i%3];if(i<(nr+fertig)*4){gl(Math.cos(a)*q*1.5,Math.sin(a)*q*.5,24,'#ffe9b0',.9)}dot(Math.cos(a)*q*1.5,Math.sin(a)*q*.5,3,'#ffe9b0')}g.restore()})},
 mitte(){const r=RAUM[nr];if(!st)return;for(const[c,v]of r.w){rr(X(c)-29,Y(v)-29,58,58,8);fill('#3a2f66');ink('#0a0826',3);g.beginPath();g.moveTo(X(c)-18,Y(v)-10);g.lineTo(X(c)+18,Y(v)-10);g.moveTo(X(c)-18,Y(v)+8);g.lineTo(X(c)+18,Y(v)+8);ink('#54478e',4)}
  g.lineCap='round';for(const[k,c]of[[13,'#8fd8ff33'],[7,'#8fd8ffaa'],[2.6,'#fff']]){g.beginPath();for(const s of st.seg){g.moveTo(X(s[0]),Y(s[1]));g.lineTo(X(s[2]),Y(s[3]))}ink(c,k+(k>6?Math.sin(T*9)*1.2:0))}
  gl(-6,Y(r.q),50,'#8fd8ff',1);rr(-30,Y(r.q)-18,32,36,6);fill('#c98a3a');ink('#0a0826',3);
  r.z.forEach((z,i)=>{const x=X(z[0]),y=Y(z[1]),on=st.tr.has(i);gl(x,y,on?90:40,on?'#7ff0d2':'#8f7ae0',on?1:.5);poly(x,y-28,x+19,y-4,x,y+28,x-19,y-4);fill(on?'#c8fff0':'#5a4a9a');ink('#0a0826',3);g.beginPath();g.moveTo(x-19,y-4);g.lineTo(x+19,y-4);g.moveTo(x,y-28);g.lineTo(x-5,y-4);g.lineTo(x,y+28);ink(on?'#fff':'#8f7ae0',2)});
  r.s.forEach((q,i)=>{const x=X(q[0]),y=Y(q[1]);if(i===nah&&!fertig){g.beginPath();g.arc(x,y,33+Math.sin(T*7)*2,0,TAU);ink('#ffd76b',3.6)}dot(x,y,8,'#0a0826');g.save();g.translate(x,y);g.rotate(mix(-Math.PI/4,Math.PI/4,dr[i]));rr(-29,-5,58,10,4);fill(q[3]?'#b9f0ff88':'#dff2ff');ink('#22285a',2.8);if(q[3]){g.beginPath();g.moveTo(-20,0);g.lineTo(20,0);g.setLineDash([5,5]);ink('#fff',2);g.setLineDash([])}g.restore()});fumi(590,F,-1,T,{buch:1})},
 hud(){if(!Z.co)txt('Raum '+(nr+1)+' von 3',W-18,ob()+26,17,'#ffd76b','right')}};
 function*weiter1(){yield .9;if(nr===0){yield rede([['fumi','Seht ihr? Die ersten Sterne auf der Karte. So sah der Himmel aus, als ich ein Küken war.'],['hibi','So viele! Wer hat sie alle weggenommen?'],['fumi','Die, die zwischen ihnen wohnt. Die Nacht.']]);blende(()=>{raum(1)});yield 1;tipp('Halbdurchsichtige Spiegel teilen das Licht',5)}
  else if(nr===1){yield rede([['fumi','Das hier ist seltsam. An dieser Stelle stand einmal ein Name. Jemand hat ihn aus allen Büchern gekratzt.'],{q:['Wessen Name?','Wer macht denn so was?'],r:[[['fumi','Ihrer. Die Nacht hatte einen Namen. Und wer einen Namen hat, den kann man rufen.']],[['fumi','Leute, die Angst hatten. Sie dachten: Was keinen Namen hat, geht vielleicht weg.']]]},['fumi','Noch ein Raum. Der letzte ist schwer.']]);blende(()=>{raum(2)});yield 1}
  else{yield rede([['fumi','Die ganze Karte! Und da, ganz am Rand … der kleinste von allen. Er fehlt am Himmel, seit tausend Jahren.'],['hibi','Warum schaust du mich so an?'],['fumi','Weil die Große Flamme eurer Stadt seit genau tausend Jahren brennt. Und weil du im Spiegel keine Flamme bist, Hibi.'],['hibi','…']]);sfx('raun');shk=.5;Z.mus='c';yield .6;yield rede([['karasu','Tausend Jahre habe ich diesen Stern gesucht. Und eine Eule plaudert es einfach aus.'],['fumi','Karasu! Die Krähenkönigin! Lauft, hinauf aufs Dach!'],['fumi','Und merkt euch: Der Name liegt dort, wo alles Vergessene liegt. Hinter der Nacht!']]);yield geh(600,330);next()}}}};
/* ---------- Szene 14: Karasu ---------- */
SZ[13]={n:'Die Krähenkönigin',mk(){
 const F=430,WD=960,so=[{x:-400,y:F,w:1760,h:600,k:'boden'}],pl=[{x:60,y:318,w:130},{x:770,y:318,w:130},{x:405,y:262,w:150}],LA=[[125,318],[300,F],[660,F],[835,318],[480,262]];
 let ph=0,la=[],k={x:480,y:60,d:-1,st:'flug',z:2,f:0,rot:0},fe=[],wi=0,wd=0,nr=0,war={},an=0;
 const start=n=>{ph=n;hp=3;nr=0;fe.length=0;wi=0;la=LA.slice(0,[3,4,5][n]);if(n===0)la=[LA[0],LA[2],LA[3]];if(n===1)la=[LA[0],LA[1],LA[2],LA[3]];la=la.map(([x,y])=>({x,y,on:0,l:0}));Object.assign(k,{x:480,y:60,st:'flug',z:1.6,rot:0});war.k=1};
 return{get test(){return{ph,la,k,fe,wi,wd,war}},w:WD,so,pl,mus:'c',herz:3,v:310,camY:()=>0,st:[{x:125,y:150},{x:480,y:110},{x:835,y:150}],
 auf(){p=mkP(90,F);k.x=640;k.y=F-46;k.sitz=1;co(function*(){yield geh(260);yield rede([['karasu','Gib mir den Stern. Er gehört nicht dir. Er gehört an den Himmel. Zu ihr.'],['hibi','Ich gehöre niemandem! Und wer ist überhaupt „sie“?'],['karasu','Meine Königin. Meine einzige Freundin. Sie verhungert, und ihr macht Laternen an, damit ihr sie nicht sehen müsst.'],{q:['Dann lass uns helfen!','Hibi bleibt bei mir.'],r:[[['karasu','Helfen? Menschen? Das letzte Mal, als Menschen geholfen haben, hat sie ihren Namen verloren.']],[['karasu','Dann nehme ich ihn mir.']]]}]);k.sitz=0;Z.mus='k';sfx('boss');start(0);tipp('Zünde alle Laternen gleichzeitig an! Bleib kurz daneben stehen',7)})},
 neu(){start(ph)},
 step(d){k.f+=d*(k.st==='sturz'?16:7);if(!war.k||p.weg||fn||Z.co)return;k.z-=d;wi=Math.max(0,wi-d);const di=p.x-k.x;
  if(wi>0){p.x=cl(p.x+wd*(ph===2?185:150)*d*(p.h<40?.25:1),20,WD-20);if(Math.random()<.5)teil(wd>0?-20:WD+20,R(120,F),{vx:wd*R(700,1100),vy:R(-20,20),c:'#b9a2ff',z:R(1.5,3),l:1.2})}
  if(k.st==='flug'){k.x+=(480+Math.sin(T*1.1)*330-k.x)*d*2.2;k.y+=(78+Math.sin(T*2.3)*18-k.y)*d*3;k.d=di<0?-1:1;k.rot=mix(k.rot,0,d*6);if(k.z<=0){const a=['sturz','feder','wind'][ph===0?nr%2:nr%3];nr++;k.st=a+'0';k.z=a==='sturz'?.62:.7;if(a==='sturz'){k.zx=cl(p.x,60,WD-60);k.sx=cl(k.zx+(k.zx<480?1:-1)*320,60,WD-60)}if(a==='wind'){wd=p.x<480?1:-1;if(Math.random()<.5)wd*=-1}sfx('wing');k.n=a==='sturz'?ph:0}}
  else if(k.st==='sturz0'){k.x+=(k.sx-k.x)*d*8;k.y+=(120-k.y)*d*6;k.d=Math.sign(k.zx-k.x)||1;if(k.z<=0){k.st='sturz';const l=Math.hypot(k.zx-k.x,F-30-k.y);k.vx=(k.zx-k.x)/l*900;k.vy=(F-30-k.y)/l*900;sfx('dash')}}
  else if(k.st==='sturz'){k.x+=k.vx*d;k.y+=k.vy*d;k.rot=Math.atan2(k.vy,Math.abs(k.vx));if(k.y>F-34){k.y=F-34;k.st='rutsch';k.z=.5;shk=.25;sfx('drum');staub(k.x,F,14)}}
  else if(k.st==='rutsch'){k.x+=k.d*620*k.z*d*1.6;k.rot=mix(k.rot,0,d*9);if(k.z<=0){if(k.n-->0){k.st='sturz0';k.z=.5;k.zx=cl(p.x+p.vx*.3,60,WD-60);k.sx=cl(k.zx+(k.zx<480?1:-1)*280,60,WD-60)}else{k.st='flug';k.z=[2,1.6,1.3][ph]}}}
  else if(k.st==='feder0'){if(k.z<=0){const n=[5,7,9][ph];for(let i=0;i<n;i++){const a=Math.PI/2+(i-(n-1)/2)*.24,o=Math.atan2(p.y-30-k.y,di)-Math.PI/2;fe.push({x:k.x,y:k.y,vx:Math.cos(a+o)*(330+ph*30),vy:Math.sin(a+o)*(330+ph*30)})}sfx('wing');sfx('dash');k.st='flug';k.z=[2,1.7,1.4][ph]}}
  else if(k.st==='wind0'){if(k.z<=0){wi=ph===2?2.2:1.8;sfx('raun');const l=la.filter(q=>q.on);if(l.length){const q=l[Math.floor(Math.random()*l.length)];q.on=0;q.l=0;sfx('tick');wort(q.x,q.y-110,'Ausgeblasen!','#b9a2ff',17)}k.st='flug';k.z=[3,2.6,2.4][ph]}}
  for(const f of fe){f.x+=f.vx*d;f.y+=f.vy*d;if(f.y>F-6||f.x<-40||f.x>WD+40){f.w=1;if(f.y>F-6)teil(f.x,F-4,{vy:-60,c:'#8f7ae0',z:5,l:.4,k:'r'})}else if(Math.hypot(f.x-p.x,f.y-(p.y-p.h/2))<24){f.w=1;aua(Math.sign(f.vx)||1)}}fe=fe.filter(f=>!f.w);
  if((k.st==='sturz'||k.st==='rutsch')&&Math.abs(k.x-p.x)<56&&Math.abs(k.y-(p.y-p.h/2))<44)aua(Math.sign(p.x-k.x)||1);
  an=0;for(const l of la){if(l.on){an++;continue}if(p.gr&&Math.abs(p.x-l.x)<36&&Math.abs(p.y-l.y)<8){l.l+=d/(.5+ph*.08);hb.zu=[l.x,l.y-96];if(l.l>=1){l.on=1;hb.zu=null;sfx('bell');sfx('spark',an*3);funken(l.x,l.y-92,20)}}else l.l=Math.max(0,l.l-d*2)}if(!la.some(l=>!l.on&&l.l>0))hb.zu=null;if(an===la.length)hit()},
 fern(){himmel(1,.03,200)},
 hinten(){g.fillStyle='#1d1a4a';g.fillRect(-500,F,2000,600);g.fillStyle='#4a3f8c';g.fillRect(-500,F,2000,10);for(let x=-490;x<1460;x+=52){g.fillStyle='#2a2560';g.fillRect(x,F+14,46,17)}g.beginPath();g.ellipse(480,F+4,420,66,0,Math.PI,TAU);al(.35,()=>fill('#4a3f8c'));g.save();g.translate(480,F-40);g.rotate(-.62);al(.8,()=>{rr(-60,-40,420,80,12);fill('#3a2f70');ink('#0a0826',4);rr(330,-54,40,108,8);fill('#4f4290');ink('#0a0826',4)});g.restore();
  for(const l of la){const y=l.y;g.fillStyle='#22112c';g.fillRect(l.x-3,y-76,6,76);lat(l.x,y-92,1.1,l.on);if(!l.on&&l.l>0){g.beginPath();g.arc(l.x,y-92,34,-Math.PI/2,-Math.PI/2+TAU*l.l);ink('#ffd76b',5)}}},
 mitte(){if(k.st==='sturz0')al(.5+.4*Math.sin(T*24),()=>{g.beginPath();g.moveTo(k.x,k.y);g.lineTo(k.zx,F-20);g.setLineDash([14,10]);ink('#ff5a7a',5);g.setLineDash([]);g.beginPath();g.ellipse(k.zx,F+4,60,10,0,0,TAU);ink('#ff5a7a',4)});if(k.st.endsWith('0'))txt('!',k.x,k.y-92,36,'#ff5a5a','center');if(k.st==='wind0')al(.7,()=>{for(let i=0;i<3;i++){const x=480+wd*(i*46-46),y=200;poly(x-wd*14,y-18,x+wd*16,y,x-wd*14,y+18);fill('#b9a2ff')}});
  if(!war.weg)karasu(k.x,k.y,k.d,1.12,{f:k.f,sitz:k.sitz,sturz:k.st==='sturz'||k.st==='rutsch',rot:k.rot,matt:k.st==='matt'});
  for(const f of fe){g.save();g.translate(f.x,f.y);g.rotate(Math.atan2(f.vy,f.vx));g.beginPath();g.moveTo(16,0);g.quadraticCurveTo(-4,-9,-18,-3);g.lineTo(-24,0);g.lineTo(-18,3);g.quadraticCurveTo(-4,9,16,0);g.closePath();fill('#120c30');ink('#c8b0ff',2.4);g.restore()}
  if(war.hand)nhand(war.hx,war.hy,0,1.7,{zu:war.zu});if(war.zu)flamme(war.hx,war.hy+14,.8,T,.6)},
 vorn(){if(war.zu)hb.on=false},
 schatten(){const l=[[p.x,p.y-26,150,.9],[hb.x,hb.y,150,1],[k.x,k.y,110,.8]];for(const q of la)l.push([q.x,q.y-92,q.on?230:60,q.on?1:.7]);for(const f of fe)l.push([f.x,f.y,50,.9]);dunkel(.5-.08*an,l)},
 hud(){const y=ob()+20;if(!war.k||war.aus)return;txt('Karasu',W/2,y,20,'#b8a0ff','center');for(let i=0;i<3;i++){star(W/2-28+i*28,y+20,11,5,5);fill(i<3-ph?'#ffd76b':'#2a2450');ink('#12102e',2.4)}txt(an+' von '+la.length+' Laternen',W-18,ob()+26,16,'#ffd76b','right')}};
 function hit(){sfx('win');sfx('por');shk=.4;fl=calm?0:.4;fe.length=0;wi=0;k.st='matt';k.rot=0;inv=1.5;hb.zu=null;funken(k.x,k.y,40,'#ffd76b',340);const a=ph;for(const l of la)l.on=1;
  if(a<2)co(function*(){for(let i=0;i<26;i++){k.y=mix(k.y,F-40,.2);yield .02}yield .4;yield rede(a?[['karasu','Du … leuchtest wie früher. Wie damals, als sie noch gelacht hat.'],['hibi','Sie hat gelacht?'],['karasu','Hör auf zu fragen! Gib auf!']]:[['karasu','Argh! Meine Augen! Dieses Licht!'],['hibi','Siehst du? Ich bin klein, aber hell!']]);start(a+1);tipp(a?'Alle fünf! Karasu gibt alles':'Karasu bläst Laternen aus. Beeil dich!',4)});
  else co(function*(){war.aus=1;Z.mus='c';for(let i=0;i<30;i++){k.y=mix(k.y,F-40,.18);yield .02}yield .5;yield rede([['karasu','Genug … Ich kann nicht mehr. Ich habe so lange für sie gesucht.'],{q:['Erzähl uns von ihr.','Wir wollen ihr nichts tun.'],r:[[['karasu','Sie hat euch früher jeden Abend zugedeckt. Und ihr habt sie vergessen.']],[['karasu','Das … hat noch nie jemand gesagt.']]]}]);sfx('boss3');shk=.8;for(const l of la)l.on=0;war.hand=1;war.hx=hb.x;war.hy=-140;hb.zu=[p.x+60,p.y-90];for(let i=0;i<50;i++){war.hx=mix(war.hx,hb.x,.1);war.hy=mix(-140,hb.y-10,io((i+1)/50));yield .02}
   yield rede([['nie','DIESES Licht.'],['hibi','Nein! Lass mich los! LASS MICH LOS!']]);war.zu=1;sfx('raun');yield .3;for(let i=0;i<50;i++){war.hy=mix(p.y-100,-420,io((i+1)/50));yield .02}war.hand=0;war.zu=0;hb.on=false;yield 1.2;yield rede([['karasu','Sie … hat ihn einfach genommen. Sie hat mich nicht einmal angesehen.'],['taro','Ich habe es vom Boot aus gesehen. Kind, es tut mir so leid.'],{q:['Wo ist sie hin?','Ich hole Hibi zurück.'],r:[[['karasu','Hinter die Nacht. Dorthin, wo alles Vergessene liegt.']],[['taro','Dann gehst du nicht allein. Diesmal laufe ich nicht weg.']]]}]);next()})}}};
/* ========== Kapitel 3: Hinter der Nacht ========== */
/* Hintergrund hinter der Nacht: schwebende, vergessene Dinge */
function leere(k=0){const t=vt(),h=vh();g.fillStyle=lin(0,t,0,H,k?['#120428','#2a0f4e','#140a34']:['#03020c','#0c0726','#120a30']);g.fillRect(0,t,W,h);for(let i=0;i<16;i++){const f=.08+seedQ(i+1,3)*.2,x=((i*263-cx*f)%(W+300)+W+300)%(W+300)-150,y=t+(seedQ(i+2,5)*.8+.05)*h+Math.sin(T*.5+i)*10,z=.6+f*3;al(k?.5:.28,()=>{g.save();g.translate(x,y);g.rotate(Math.sin(T*.3+i)*.4+i);g.scale(z,z);g.lineJoin='round';const c=k?'#4a2a86':'#2a1c5a',q=i%6;if(q===0){rr(-14,-18,28,36,3);ink(c,3);g.beginPath();g.moveTo(-8,-8);g.lineTo(8,-8);g.moveTo(-8,0);g.lineTo(8,0);ink(c,2)}if(q===1){dot(0,0,15,c+'');dot(0,0,11,k?'#2a0f4e':'#0c0726');g.beginPath();g.moveTo(0,-8);g.lineTo(0,0);g.lineTo(6,3);ink(c,2.4)}if(q===2){g.beginPath();g.arc(0,-8,8,0,TAU);g.moveTo(0,0);g.lineTo(0,22);g.moveTo(0,14);g.lineTo(8,14);g.moveTo(0,20);g.lineTo(6,20);ink(c,3)}if(q===3){g.beginPath();g.moveTo(-14,8);g.lineTo(-10,-10);g.lineTo(6,-10);g.lineTo(18,4);g.lineTo(18,10);g.lineTo(-14,10);g.closePath();ink(c,3)}if(q===4){star(0,0,15,6,5);ink(c,3)}if(q===5){rr(-16,-4,32,14,2);ink(c,3);g.beginPath();g.moveTo(-16,-4);g.lineTo(0,-16);g.lineTo(16,-4);ink(c,3)}g.restore()})}}
const stein=(q,a,c=['#2a2058','#5a48a0'])=>{if(a<.01||q.x>cx+W+30||q.x+q.w<cx-30)return;al(a,()=>{rr(q.x,q.y,q.w,Math.min(q.h||16,700),6);fill(c[0]);ink('#0a0620',3);g.fillStyle=c[1];g.fillRect(q.x+3,q.y+2,q.w-6,6)})};
/* ---------- Szene 15: Nichts zu sehen. Die Glocke zeigt kurz den Weg, weckt aber die Lauscher ---------- */
SZ[14]={n:'Allein im Dunkeln',mk(){
 const st=(x,y,w)=>({x,y,w,h:600,k:'stein',g:0}),b=(x,y,w)=>({x,y,w,k:'balken',g:0}),so=[st(-200,410,760),st(900,410,250),st(1760,410,340),st(2840,400,300),st(3780,400,1100)],
  pl=[b(660,350,96),b(790,292,78),b(1250,330,86),b(1400,246,86),b(1560,310,86),b(1660,206,86),b(2210,340,80),b(2340,250,80),b(2480,166,96),b(2640,262,78),bew(b(3260,326,80),{mx:46,f:1.2}),b(3430,240,74),b(3560,150,80),bew(b(3660,300,74),{my:44,f:1.4})];
 const oh=[[1010,300],[1480,150],[1900,300],[2400,130],[2960,290],[3340,170],[3520,330]].map(([x,y],i)=>({hx:x,hy:y,x,y,i,st:0,z:0,g:0}));let ri=[],cd=0,war={},schr=0;
 function laeut(){if(cd>0)return;cd=.65;ri.push({x:p.x,y:p.y-26,r:0});sfx('bell');if(A)tone(A.currentTime,mid(74),1.8,.12,'sine')}
 return{get test(){return{oh,ri,war,cd}},w:4500,so,pl,mus:'h',nd:1,herz:3,st:[{x:1704,y:96},{x:2528,y:52},{x:3600,y:36}],
 taste(k){if(k==='down'&&!p.weg)laeut()},
 auf(){hb.on=false;p=mkP(90,410);cp=[90,410];co(function*(){yield geh(220);yield 1;yield rede([['taro','Kind? Bist du da? Ich sehe meine eigene Nase nicht.'],['taro','Karasu hat uns den Riss gezeigt, aber gesagt hat sie nicht, dass es hier so … leer ist.'],{q:['Ohne Hibi ist es so dunkel.','Wo bist du, Taro?'],r:[[['taro','Ich weiß. Deshalb holen wir sie ja.']],[['taro','Irgendwo weiter vorn. Glaube ich. Ich bin gefallen.']]]},['taro','In deiner Tasche ist meine alte Diebesglocke. Läute sie, dann hörst du, wo ein Boden ist. Aber Vorsicht: Hier hört noch jemand anderes zu.']]);tipp('Pfeil runter: läuten. Der Klang zeigt kurz den Weg',8)})},
 neu(){hp=3;ri=[];for(const q of oh)Object.assign(q,{x:q.hx,y:q.hy,st:0})},
 step(d){cd-=d;for(const r of ri){const a=r.r;r.r+=680*d;const tr=(x,y)=>{const q=Math.hypot(x-r.x,y-r.y);return q>a-4&&q<=r.r+4&&r.r<560};for(const q of[...so,...pl])for(let x=q.x;x<=q.x+q.w;x+=40)if(tr(x,q.y))q.g=1;for(const q of oh)if(tr(q.x,q.y)){q.g=1;if(Math.hypot(q.x-r.x,q.y-r.y)<430){q.st=1;q.zx=r.x;q.zy=r.y;q.z=.28}}}
  ri=ri.filter(r=>r.r<560);for(const q of[...so,...pl])q.g=Math.max(0,q.g-d*(q.g>.5?.24:.4));
  for(const q of oh){q.g=Math.max(q.st?.55:0,q.g-d*.5);if(q.z>0){q.z-=d;continue}const zu=(x,y,v)=>{const u=x-q.x,w=y-q.y,l=Math.hypot(u,w)||1,m=Math.min(l,v*d);q.x+=u/l*m;q.y+=w/l*m;q.d=Math.sign(u)||1;return l<5};if(q.st===1&&zu(q.zx,q.zy,330)){q.st=2;q.z=1}else if(q.st===2){q.st=3}else if(q.st===3&&zu(q.hx,q.hy,150))q.st=0;
   if(frei()&&!p.weg&&Math.hypot(q.x-p.x,(q.y-(p.y-26))*.9)<34){if(aua(Math.sign(p.x-q.x)||1)){q.st=3;q.z=.4;if(!schr){schr=1;tipp('Die Lauscher fliegen dorthin, wo es geläutet hat. Geh schnell weiter!',5)}}}}
  for(const q of so)if(p.gr&&p.on===q&&q.x>0&&cp[0]<q.x){cp=[q.x+50,q.y];hp=3;wort(p.x,p.y-90,'Hier geht es weiter','#7ff0d2',16)}
  if(!war.a&&p.x>1860&&p.gr&&frei()){war.a=1;co(function*(){yield rede([['ich','Ganz allein. Wie immer.'],{q:['Wer ist da?','Taro?'],r:[[['ich','Niemand. Du weißt doch, dass hier niemand ist.']],[['ich','Nein. Der ist längst weggelaufen. Das macht er doch immer.']]]},['ich','Dreh um. Es merkt sowieso keiner, wenn du aufgibst.']]);sfx('raun')})}
  if(p.x>4000&&p.gr&&!war.z&&frei()){war.z=1;co(function*(){yield geh(4090);yield rede([['taro','Da bist du! Ich habe die Glocke gehört. Ich bin nicht weggelaufen, falls du das gedacht hast.'],{q:['Keinen Moment lang.','Ein kleines bisschen schon.'],r:[[['taro','Danke. Das … hat schon lange keiner mehr zu mir gesagt.']],[['taro','Verdient. Aber heute nicht. Und morgen auch nicht.']]]}]);yield geh(4380,230);next()})}},
 fern(){leere()},
 hinten(){for(const q of[...so,...pl])stein(q,.035+.95*q.g);{const q=so[4];al(cl((p.x-3300)/500,0,1),()=>{stein(q,.9);gl(4380,300,200,'#8f7ae0',.7);rr(4340,270,80,130,[40,40,0,0]);fill('#8f7ae0');taro(4170,400,-1,{steht:1});gl(4170,370,90,'#8f7ae0',.4)})}
  for(const r of ri){al(cl(1-r.r/560,0,1),()=>{g.beginPath();g.arc(r.x,r.y,r.r,0,TAU);ink('#ffd76b',4);g.beginPath();g.arc(r.x,r.y,r.r*.86,0,TAU);ink('#ffd76b55',2)})}},
 mitte(){for(const q of oh)if(q.g>.02)al(q.g,()=>{g.save();g.translate(q.x,q.y);g.scale(q.d||1,1);gl(0,0,60,'#a03fff',.5);const f=Math.sin(T*(q.st?20:4)+q.i)*(q.st?12:4);for(const s of[-1,1]){g.beginPath();g.moveTo(s*7,-8);g.quadraticCurveTo(s*26,-40-f*.4,s*38,-20+f);g.quadraticCurveTo(s*26,-6,s*9,4);g.closePath();fill('#1a0e44');ink('#a07aff',2.6);g.beginPath();g.moveTo(s*13,-10);g.quadraticCurveTo(s*24,-26-f*.4,s*31,-18+f);ink(PINK,2)}g.beginPath();g.ellipse(0,0,15,17,0,0,TAU);fill('#1a0e44');ink('#a07aff',2.6);g.beginPath();g.moveTo(-6,7);for(let i=0;i<4;i++)g.lineTo(-3+i*4,i%2?7:11);ink(PINK,2);g.restore()})},
 schatten(){},vorn(){gl(p.x,p.y-26,90,'#6a5ad0',.28)},hud(){}}}};
/* ---------- Szene 16: Zu zweit. Wechseln zwischen dir und Taro ---------- */
SZ[15]={n:'Zwei Diebe',mk(){
 const F=430,wand=(x,w,o={})=>({x,y:-700,w,h:F+700,k:'wand',...o}),t1=wand(860,34),t2=wand(1420,120,{h:F+700-42}),gi=wand(1466,26),t3=wand(3060,34),so=[{x:-300,y:F,w:2310,h:600,k:'boden'},{x:2150,y:F,w:1500,h:600,k:'boden'},wand(-60,60),t1,t2,gi,t3];
 const pl=[{x:1170,y:148,w:150},{x:2300,y:310,w:100},{x:2640,y:310,w:100}],PL=[[300,0],[980,0],[1640,1],[2930,2],[3000,2]].map(([x,k])=>({x,k,an:0})),SA=[[2205,60],[2520,60],[2800,50]];
 let q,war={},auge=0,az=0,hebel=0,off=[0,0,0],be=0,ges=0;
 const mk=(w,x)=>Object.assign(mkP(x,F),{wer:w,jk:w==='taro'?1.24:1,run:0});
 const zeig=(u,a)=>{const st=u.gr&&Math.abs(u.vx)<14;if(u.wer==='taro')taro(u.x,u.y,u.d,{steht:st?1:0,air:!u.gr,up:u.vy,run:u.run});else{g.save();g.translate(u.x,u.y);g.scale(u.d,1);figure(dress({x:0,y:0,h:u.h,ground:u.gr,vy:u.vy,run:st?.01:u.run,pose:st&&u.h>40?0:null,combo:0}));g.restore()}if(a&&!Z.co){const y=u.y-84+Math.sin(T*6)*4;poly(u.x-9,y-9,u.x+9,y-9,u.x,y+4);fill('#ffd76b');ink('#22112c',2.4)}};
 const kiste=u=>SA.some(([x,w])=>Math.abs(u.x-x)<w/2+4&&u.gr&&u.y>=F-2);
 return{get test(){return{q,PL,auge,az,hebel,off,war,SA,be}},w:3600,so,pl,mus:'s',nd:1,v:270,tief:640,camY:t=>Math.min(0,p.y-240-t),st:[{x:1245,y:-60},{x:1480,y:F-14},{x:2690,y:196}],
 eng(){if(p.wer==='taro'||!p.gr)return false;return p.x>t2.x-16&&p.x<t2.x+t2.w+16&&hebel>=1},
 taste(k){if(k==='down'&&p.gr&&!p.weg&&!(p.h<40)&&q){p.vx=0;[p,q]=[q,p];sfx('wing');wort(p.x,p.y-92,p.wer==='taro'?'Taro':'Du','#ffd76b',18)}},
 auf(){hb.on=false;p=mk('du',90);q=mk('taro',150);q.d=-1;co(function*(){yield geh(190);yield rede([['taro','Das hier ist ein altes Diebeslager. Ich kenne solche Türen. Man braucht immer zwei.'],{q:['Woher kennst du das?','Dann los, zusammen.'],r:[[['taro','Ich war einmal so alt wie du und hatte niemanden. Da wird man Dieb.']],[['taro','Zusammen. Das Wort muss ich noch üben.']]]},['taro','Ich springe hoch, du passt durch kleine Löcher. Wer auf einer Platte steht, hält die Tür für den anderen auf.']]);tipp('Pfeil runter: zwischen dir und Taro wechseln',8)})},
 vor(){war.wer=p.wer},neu(){p=Object.assign(p,{wer:war.wer,jk:war.wer==='taro'?1.24:1})},
 step(d){if(!q)return;/* der andere bleibt stehen */q.vx=0;q.run=.01;const st=[p,q];for(const l of PL){const o=l.an;l.an=st.some(u=>u&&!u.weg&&Math.abs(u.x-l.x)<34&&u.gr&&u.y>F-4)?1:0;if(l.an&&!o)sfx('tick')}
  const auf=[PL[0].an||PL[1].an,PL[2].an,PL[3].an&&PL[4].an||war.drei];off=off.map((v,i)=>cl(v+(auf[i]?d*2.6:-d*2.2),0,1));if(auf[2])war.drei=1;t1.y=-700-off[0]*230;t2.y=-700-off[1]*200;t3.y=-700-off[2]*230;gi.y=hebel>=1?-1400:-700;
  if(!hebel&&p.wer==='taro'&&p.gr&&p.y<152&&Math.abs(p.x-1245)<40){hebel=.01;sfx('drum');co(function*(){for(let i=0;i<20;i++){hebel=(i+1)/20;yield .02}sfx('gong');shk=.2;yield rede([['taro','Unten ist jetzt ein Loch in der Wand offen. Da passe ich nicht durch. Mein Rucksack …']])})}
  cp=[p.x>2160||p.x>2010?2040-60:p.x>1560?1600:p.x>910?1000:120,F];if(p.x>2150)cp=[2180,F];
  az+=d;const c=az%4.4;auge=c<2.1?0:c<2.7?(c-2.1)/.6*.45:c<4?1:0;
  if(auge===1&&frei()&&!p.weg&&p.x>2160&&p.x<2880&&!kiste(p)&&c>2.86&&(Math.abs(p.vx)>36||!p.gr)){ges++;sfx('boss');shk=.3;wort(p.x,p.y-90,'Gesehen!','#ff5a5a',26);sturz('auge')}
  if(!war.b&&p.x>920&&q.x>920&&frei()){war.b=1;co(function*(){yield rede([['taro','Oma Kiku hat mich früher jeden Abend mit zu den Laternen genommen. Ich durfte die letzte anzünden.'],['taro','Und dann habe ich ihr die Flamme gestohlen. Das ist das Schlimmste, was ich je getan habe.'],{q:['Du machst es gerade wieder gut.','Sag es ihr selbst.'],r:[[['taro','Ich versuche es.']],[['taro','Das habe ich vor. Wenn wir hier rauskommen.']]]}])})}
  if(!war.c&&Math.min(p.x,q.x)>1580&&frei()){war.c=1;co(function*(){yield rede([['taro','Da vorn schläft ein Auge. Es sieht nur, was sich bewegt.'],['taro','Wenn es offen ist: stehen bleiben. Oder hinter eine Säule. Nicht einmal atmen.']]);tipp('Ist das Auge offen, darfst du dich nicht bewegen',6)})}
  if(war.drei&&Math.min(p.x,q.x)>3120&&!war.z&&frei()){war.z=1;co(function*(){yield geh(3420,230);yield rede([['taro','Hörst du das? Stimmen. Ganz viele. Und … Musik?']]);yield geh(3580,230);next()})}},
 fern(){leere()},
 hinten(){const t=cy+vt();g.fillStyle='#1c1444';for(const u of so)if(u.k==='boden'){g.fillStyle='#221a50';g.fillRect(u.x,F,u.w,500);g.fillStyle='#4a3a90';g.fillRect(u.x,F,u.w,9)}for(let x=Math.floor(cx/160)*160;x<cx+W+100;x+=160){if(x>1960&&x<2160)continue;g.fillStyle='#140e36';g.fillRect(x+60,t,26,F-t)}
  for(const l of PL){const c=['#7ff0d2','#ffd76b','#ff8fb0'][l.k];rr(l.x-30,F-(l.an?3:9),60,12,4);fill(l.an?c:mc('#22112c',c,.5));ink('#0a0620',2.6);if(l.an)gl(l.x,F,60,c,.7)}
  for(const[u,k]of[[t1,0],[t2,1],[t3,2]]){const c=['#7ff0d2','#ffd76b','#ff8fb0'][k],b=u.y+u.h;if(b<t)continue;g.fillStyle='#3a2f70';g.fillRect(u.x,t,u.w,b-t);g.strokeStyle='#0a0620';g.lineWidth=4;g.strokeRect(u.x,t-8,u.w,b-t+8);g.fillStyle=c;g.fillRect(u.x+4,b-14,u.w-8,8);for(let v=b-50;v>t;v-=46){g.fillStyle='#2a2158';g.fillRect(u.x+4,v,u.w-8,5)}}
  if(hebel<1){g.fillStyle='#5a48a0';for(let i=0;i<6;i++)g.fillRect(t2.x+8+i*20,F-42,6,42)}
  {g.save();g.translate(1245,148);rr(-14,-8,28,10,3);fill('#5a4a7a');g.rotate(-.7+hebel*1.4);g.beginPath();g.moveTo(0,0);g.lineTo(0,-34);ink('#22112c',8);ink('#c9b8e8',5);dot(0,-36,7,hebel?'#7ff0d2':'#ff5a6a');g.restore()}
  /* Säulen und das Auge */for(const[x,w]of SA){rr(x-w/2,F-120,w,120,6);fill('#2f2668');ink('#0a0620',3);g.fillStyle='#5a48a0';g.fillRect(x-w/2+4,F-116,w-8,8)}
  {const x=2520,y=110;gl(x,y,240,auge===1?'#ff3f6a':'#7a3fd0',.35+.4*auge);if(auge>0)al(.12*auge,()=>{poly(x-30,y,x+30,y,2900,F,2150,F);fill(auge===1?'#ff5a7a':'#c08aff')});g.beginPath();g.moveTo(x-110,y);g.quadraticCurveTo(x,y-86,x+110,y);g.quadraticCurveTo(x,y+86,x-110,y);g.closePath();fill('#0d0726');ink('#8f7ae0',5);if(auge>0){g.save();g.beginPath();g.moveTo(x-100,y);g.quadraticCurveTo(x,y-78*auge,x+100,y);g.quadraticCurveTo(x,y+78*auge,x-100,y);g.closePath();g.clip();g.fillStyle='#ffd8e8';g.fillRect(x-110,y-90,220,180);const u=cl((p.x-x)*.12,-46,46);dot(x+u,y+8,30,auge===1?'#ff3f6a':'#b06ad0');dot(x+u,y+8,14,'#0d0726');g.restore()}else{g.beginPath();g.moveTo(x-104,y);g.quadraticCurveTo(x,y+50,x+104,y);ink('#8f7ae0',5)}}
  gl(3560,300,220,'#ffb04a',.6)},
 du(){if(q)zeig(q,0);if(inv>0&&(T*14|0)%2&&!calm)return;zeig(p,1)},
 schatten(){const l=[[p.x,p.y-30,250,1],[3560,340,220,.9],[1245,120,70,.7],[2520,110,200,.8]];if(q)l.push([q.x,q.y-30,190,.9]);for(const u of PL)l.push([u.x,F,60,.8]);dunkel(.62,l)},
 hud(){}}}};
/* ---------- Szene 17: Der Markt. Tauschen, suchen, und zwei Silben finden ---------- */
SZ[16]={n:'Der Markt der Vergessenen',mk(){
 const F=430,so=[{x:-300,y:F,w:3400,h:600,k:'boden'},{x:-60,y:-900,w:60,h:1400,k:'wand'}],pl=[{x:760,y:330,w:110},{x:900,y:236,w:100},{x:760,y:140,w:110},{x:920,y:46,w:230},{x:1500,y:320,w:120},{x:1700,y:226,w:130},{x:2010,y:320,w:130},{x:2160,y:214,w:110}];
 const LEUT=[{k:'kasa',x:560,i:0},{k:'bunbu',x:1330,i:1},{k:'ito',x:2380,i:2}],PUNKT=[[1560,320],[1765,226],[2075,320],[2215,214],[1900,F],[1640,F]],ne=[[1000,330,.7],[1900,280,.9],[2250,200,1.2]].map(([x,r,f],i)=>({bx:x,r,f,i,x}));
 let s={kasa:0,bunbu:0,ito:0},de={x:1560,y:320,st:0,z:0,n:0,da:0},tr={x:1000,y:-200,z:0},wirr=0,nah=null,war={},hat={},b0=0;deckel=0;
 const sag=l=>co(function*(){yield rede(l)});
 const reden={
  kasa(){if(s.kasa===0){s.kasa=1;return[['kasa','Oh! Besuch! Bleib stehen, lass dich ansehen! Du bist ja gar nicht vergessen!'],['kasa','Mich hat jemand in einer Straßenbahn liegen lassen. Vor hundertzwei Jahren. Es hat an dem Tag nicht einmal geregnet.'],...(s.ito?[{q:['Hast du einen Knopf gefunden?'],r:[[]]}]:[]),['kasa','Ich habe einen hübschen Knopf, falls du so etwas suchst. Aber umsonst gibt es nichts. Ich möchte noch einmal Regen spüren. Nur einen Tropfen!'],['kasa','Ganz oben auf dem Uhrturm tropft es manchmal.']]}
   if(s.kasa===1&&!hat.tropfen)return[['kasa','Ein Tropfen. Ein einziger! Oben auf dem Uhrturm.']];
   if(s.kasa===1){s.kasa=2;hat.tropfen=0;hat.knopf=1;return[['kasa','Ohhh … Das ist Regen. Das ist wirklich Regen.'],['kasa','Hier, der Knopf. Und weil du so lieb bist, erzähle ich dir etwas, das alle vergessen haben.'],['kasa','Weißt du, warum man früher Laternen angezündet hat? Nicht gegen die Nacht. FÜR sie. Das war ein Gruß. „Guten Abend, schön, dass du da bist.“'],{q:['Oma Kiku sagt etwas anderes.','Und dann?'],r:[[['kasa','Weil sie es selbst nie anders gehört hat. So geht Vergessen.']],[]]},['kasa','Irgendwann hatten die Leute Angst. Sie machten mehr Licht und schauten nicht mehr hoch. Und sie hat gewartet. Und gewartet.'],['kasa','Vom Warten wird man hungrig, Kind.']]}
   return[['kasa','Plitsch! Ich fühle ihn immer noch.']]},
  ito(){if(s.ito===0){s.ito=1;if(!hat.knopf)return[['ito','Hallo? Ist da jemand? Ich sehe so schlecht. Mir fehlt ein Auge.'],['ito','Es war ein Knopf. Ein ganz normaler Knopf. Aber er war meiner.'],{q:['Ich suche ihn!','Wie heißt die Nacht?'],r:[[['ito','Wirklich? Kasa sammelt Knöpfe. Der Schirm, ganz vorn am Markt.']],[['ito','Ich weiß noch ein Stück davon. Aber ohne Auge kann ich es nicht lesen. Kasa sammelt Knöpfe, vielleicht hat er meinen.']]]}]}
   if(hat.knopf){s.ito=2;hat.knopf=0;hat.yo=1;deckel=deckel?2:0;war.auge=1;return[['ito','Mein Auge! Oh, du hast ja ein nettes Gesicht!'],['ito','Als ich noch jemandem gehört habe, haben wir jeden Abend aus dem Fenster geschaut und ihren Namen gerufen. Er fing so an:'],['ito','„YO …“ Weiter weiß ich nicht mehr.']]}
   return s.ito===2?[['ito','„YO …“ So fing er an. Ganz bestimmt.']]:[['ito','Kasa sammelt Knöpfe. Der Schirm, ganz vorn am Markt.']]},
  bunbu(){if(s.bunbu===0){s.bunbu=1;return[['bunbu','Pfff. Keiner trinkt mehr Tee. Und jetzt ist mir auch noch der Deckel weggelaufen!'],['bunbu','Er hüpft da drüben herum, der Frechdachs. Fang ihn, dann erzähle ich dir, was ich weiß.'],{q:['Weggelaufen?','Bin schon unterwegs.'],r:[[['bunbu','Hier unten wird alles irgendwann lebendig. Man hat ja sonst nichts zu tun.']],[['bunbu','Er wird schnell müde. Bleib einfach dran!']]]}]}
   if(hat.deckel){s.bunbu=2;hat.deckel=0;hat.ru=1;deckel=war.auge?2:1;return[['bunbu','Ahhh. Endlich zieht es nicht mehr.'],['bunbu','Ich stand auf einem Fensterbrett. Jeden Abend hat jemand mit mir Tee getrunken und einen Namen in die Dunkelheit gerufen.'],['bunbu','Hinten klang er so: „… RU“. Und die Sterne haben geblinkt, als würden sie lachen.']]}
   return s.bunbu===2?[['bunbu','„… RU“. Ganz weich, wie Dampf.']]:[['bunbu','Der Deckel! Da drüben! Er wird schnell müde.']]}};
 return{get test(){return{s,de,tr,hat,nah,LEUT,ne,wirr,war}},w:2900,so,pl,mus:'v',nd:1,camY:t=>Math.min(0,p.y-230-t),st:[{x:1110,y:-60},{x:2215,y:76},{x:40,y:300}],
 taste(k){if(k!=='down'||!p.gr||p.weg)return;if(nah){p.vx=0;p.d=nah.x<p.x?-1:1;sfx('tick');sag(reden[nah.k]())}else if(p.x>2620)tor()},
 auf(){hb.on=false;p=mkP(110,F);cp=[110,F];co(function*(){yield geh(260);yield rede([['taro','Ein Markt. Hier unten. Lauter Sachen, die einmal jemand lieb hatte.'],['taro','Das Tor am Ende lässt nur durch, wer den Namen der Nacht kennt. Steht da dran.'],{q:['Dann fragen wir herum.','Fumi hatte recht.'],r:[[],[]]},['taro','Ich halte das Tor im Auge. Rede du mit ihnen. Du kannst das besser als ich.']]);tipp('Pfeil runter: mit jemandem reden',7)})},
 step(d){nah=LEUT.find(l=>Math.abs(l.x-p.x)<62&&p.y>F-10&&p.gr)||null;
  /* Tropfen auf dem Turm */tr.z-=d;if(tr.z<=0){tr={x:[960,1035,1110][Math.floor(Math.random()*3)],y:-190,z:1.7,v:0}}tr.v+=420*d;tr.y+=tr.v*d;if(tr.y>40)tr.y=999;if(s.kasa===1&&!hat.tropfen&&Math.hypot(tr.x-p.x,tr.y-(p.y-40))<30){hat.tropfen=1;tr.y=999;sfx('bell');funken(p.x,p.y-40,14,'#8fd8ff');ruf('Ein Regentropfen! Bring ihn zu Kasa!')}
  /* Der Deckel hüpft weg, wenn man ihm zu nahe kommt, nach fünf Sprüngen ist er müde */if(s.bunbu===1&&!hat.deckel){de.z-=d;if(de.st===1){de.t+=d*1.7;const k=Math.min(1,de.t);de.x=mix(de.ax,de.bx,k);de.y=mix(de.ay,de.by,k)-Math.sin(k*Math.PI)*110;if(k>=1){de.st=0;de.n++;sfx('tick');if(de.n%5===0){de.st=2;de.z=2.4}}}else if(de.st===2){if(de.z<=0)de.st=0}
    const e=Math.hypot(de.x-p.x,de.y-(p.y-10));if(de.st!==1&&e<34){hat.deckel=1;sfx('win');funken(de.x,de.y,20,'#9fd8e8');ruf('Hab dich! Zurück zu Bunbu!')}else if(de.st===0&&e<150){let b=null,bv=-1;for(const q of PUNKT){const v=Math.hypot(q[0]-p.x,q[1]-p.y)-(Math.abs(q[0]-de.x)<20?999:0)+R(0,160);if(v>bv&&Math.hypot(q[0]-de.x,q[1]-de.y)<520){bv=v;b=q}}if(b){Object.assign(de,{st:1,t:0,ax:de.x,ay:de.y,bx:b[0],by:b[1]});sfx('jump')}}}
  /* Nebel: Wer hineinläuft, vergisst kurz, wo links und rechts ist */if(wirr>0){wirr-=d}for(const n of ne){n.x=n.bx+Math.sin(T*n.f*.6+n.i*2)*n.r;if(frei()&&wirr<=-.8&&Math.abs(n.x-p.x)<52&&p.y>F-70){wirr=3.2;sfx('raun');wort(p.x,p.y-92,'Links ist rechts?!','#d0a8ff')}}if(wirr<=0)wirr-=d;
  if(hat.yo&&hat.ru&&!war.w){war.w=1;ruf('Zum Tor, ganz rechts!')}},
 neu(){},
 fern(){leere(1)},
 hinten(){const t=cy+vt();g.fillStyle='#2a1a5a';g.fillRect(-300,F,3400,600);g.fillStyle='#6a4ab0';g.fillRect(-300,F,3400,9);for(let x=Math.floor(cx/64)*64;x<cx+W+64;x+=64){rr(x+4,F+16,52,15,5);fill('#362270')}
  /* Uhrturm */g.fillStyle='#24164e';g.fillRect(930,46,210,F-46);g.strokeStyle='#0a0620';g.lineWidth=4;g.strokeRect(930,46,210,F-46);dot(1035,150,50,'#0a0620');dot(1035,150,45,'#e8d8c0');for(let i=0;i<12;i++)dot(1035+Math.sin(i*TAU/12)*37,150-Math.cos(i*TAU/12)*37,2.6,'#3a2044');g.beginPath();g.moveTo(1035,150);g.lineTo(1035-20,150-14);g.moveTo(1035,150);g.lineTo(1035+4,150-32);ink('#3a2044',4);
  g.beginPath();g.moveTo(900,-190);g.quadraticCurveTo(1035,-240,1170,-190);ink('#5a4aa0',12);for(let i=0;i<4;i++)rr(926,220+i*0,0,0,0);
  /* Stände */for(const[x,c,k]of[[330,'#ff8fb0',0],[1330,'#8fe0d0',1],[1840,'#ffd98a',2],[2380,'#b9a2ff',3]]){for(const u of[-84,78]){g.fillStyle='#160c38';g.fillRect(x+u,F-128,8,128)}for(let i=0;i<6;i++){g.beginPath();g.moveTo(x-96+i*32,F-150);g.lineTo(x-64+i*32,F-150);g.lineTo(x-66+i*34,F-112);g.quadraticCurveTo(x-83+i*34,F-100,x-100+i*34,F-112);g.closePath();fill(i%2?'#f0e4ff':c);ink('#160c38',2)}if(k===0||k===2){rr(x-80,F-44,160,44,4);fill('#4a2c6a');ink('#160c38',3);for(let i=0;i<5;i++){g.save();g.translate(x-60+i*30,F-52);if(i%3===0){dot(0,-6,10,'#d8a04a');ink('#160c38',2)}else if(i%3===1){rr(-8,-20,16,20,3);fill('#8fa8e8');ink('#160c38',2)}else{star(0,-8,11,5,5);fill('#ff9ab0');ink('#160c38',2)}g.restore()}}}
  for(let i=0;i<14;i++)lat(180+i*190,i%2?120:150,.5,.8,['#b9a2ff','#ff8fb0','#8fe0d0'][i%3]);
  /* Tor */{const x=2740;gl(x,F-110,230,hat.auf?'#ffd76b':'#8f7ae0',.6);rr(x-70,F-220,140,220,[70,70,0,0]);fill(hat.auf?'#ffe9b8':'#160c38');ink('#8f7ae0',7);if(!hat.auf){txt('?',x,F-84,76,'#8f7ae0','center')}}taro(2640,F,-1,{steht:1});
  verg(0,560,F,p.x<560?-1:1,T);verg(1,1330,F,p.x<1330?-1:1,T,{ohne:s.bunbu<2});verg(2,2380,F,p.x<2380?-1:1,T,{knopf:s.ito>1})},
 mitte(){if(tr.y<200){gl(tr.x,tr.y,26,'#8fd8ff',.9);g.beginPath();g.moveTo(tr.x,tr.y-14);g.quadraticCurveTo(tr.x+10,tr.y+2,tr.x,tr.y+8);g.quadraticCurveTo(tr.x-10,tr.y+2,tr.x,tr.y-14);fill('#bfeaff')}
  if(s.bunbu<2&&!hat.deckel){const h=de.st===2?0:Math.abs(Math.sin(T*7))*6;g.save();g.translate(de.x,de.y-h);if(de.st===1)g.rotate(de.t*TAU);g.beginPath();g.ellipse(0,-6,20,8,0,0,TAU);fill('#3f6a7c');ink('#0f1c28',2.6);dot(0,-15,5,'#ffd76b');for(const u of[-6,6])dot(u,-6,2.6,'#fff');g.restore();if(de.st===2)txt('puh …',de.x,de.y-34,16,'#9fd8e8','center')}
  if(nah&&!Z.co){const y=F-124+Math.sin(T*5)*3;rr(nah.x-22,y-30,44,34,12);fill('#fff3e2');poly(nah.x-7,y+3,nah.x+7,y+3,nah.x,y+12);fill('#fff3e2');poly(nah.x-8,y-20,nah.x+8,y-20,nah.x,y-6);fill('#3a1748')}},
 vorn(){for(const n of ne)al(.62,()=>{for(let i=0;i<7;i++){const a=T*.8+i;dot(n.x-52+i*17,F-24+Math.sin(a)*12,26+Math.sin(a*1.3)*6,i%2?'#7a5ab8':'#9a7ad0')}});if(wirr>0)for(let i=0;i<3;i++){const a=T*5+i*TAU/3;txt('?',p.x+Math.cos(a)*24,p.y-66+Math.sin(a)*7,18,'#d0a8ff','center')}},
 hud(){const l=[hat.tropfen&&'Regentropfen',hat.knopf&&'Knopf',hat.deckel&&'Deckel',hat.yo&&'„YO …“',hat.ru&&'„… RU“'].filter(Boolean);if(l.length)txt(l.join('   '),W-18,ob()+26,17,'#ffd76b','right')},
 get dreh(){return wirr>0}};
 function ruf(t){tipp(t,4)}
 function tor(){if(war.z)return;if(!(hat.yo&&hat.ru)){sag([['taro','Das Tor fragt nach ihrem Namen. Hör dich weiter um, ich passe hier auf.']]);return}
  const fr=()=>rede([['tor','Sag mir ihren Namen, und du darfst hindurch.'],{q:['Ruyo','Yoru','Yuro'],r:[[],[],[]],f:i=>{b0=i}}]);
  co(function*(){yield geh(2690);yield fr();while(b0!==1){sfx('crack');shk=.15;yield rede([['taro','Hm. Es rührt sich nicht. Wie fing der Name noch mal an?']]);yield fr()}war.z=1;hat.auf=1;sfx('gong');sfx('por');shk=.4;yield .8;yield rede([['taro','Yoru. So heißt sie also.'],['taro','Weißt du, was komisch ist? Jetzt, wo sie einen Namen hat, habe ich weniger Angst vor ihr.']]);yield geh(2745,200);next()})}}};
/* ---------- Szene 18: Statt zu springen, dreht man die Schwerkraft um ---------- */
SZ[17]={n:'Das verkehrte Schloss',mk(){
 const DO=446,DE=104,LANG=6900,CP=[60,1040,1960,2920,3860,4840,5860];
 /* do/de: Höhe von Boden und Decke je Abschnitt [ab x, Boden, Decke] */const FO=[[-400,DO,DE],[2860,404,150],[3800,DO,DE],[5800,392,166],[6760,DO,DE]],hoe=x=>{let r=FO[0];for(const f of FO)if(x>=f[0])r=f;return r};
 /* st: Stacheln [x, Breite, 0 Boden oder 1 Decke], ra: Räder {x,y,ay,f} oder {x,y,ax,f}, ro: Rollen */
 const SP=[],RA=[],RO=[];{let x=430,k=0;const reihe=(bis,L,ab)=>{while(x<bis){const l=L[k%L.length];SP.push([x,l,k%2]);x+=l+ab[k%ab.length];k++}};reihe(1000,[150,190,170],[70,40]);x=1240;reihe(1900,[220,170],[10,30]);
  for(const[a,f,p]of[[2130,1.9,0],[2300,2.1,2],[2470,2.3,4],[2640,2.5,1]])RA.push({x:a,y:275,ay:140,f,p});x=3080;reihe(3700,[150,140,160],[6,20]);
  for(const[a,l]of[[4060,90],[4300,90],[4560,90]])SP.push([a,l,0],[a+120,l,1]);x=5040;reihe(5700,[250,210],[-12,0]);for(const a of[5130,5350])RA.push({x:a,y:275,ay:0,f:1,p:0,r:22});x=6060;reihe(6600,[142,150],[0,12])}
 let q={x:60,y:DO,vx:0,vy:0,gr:1,s:1,rot:0,d:1,run:0},ck=0,war={},tod=0,z0=0,zr=0;
 const start=()=>{const x=CP[ck],h=hoe(x);q={x,y:h[1],vx:0,vy:0,gr:1,s:1,rot:0,d:1,run:0};p=mkP(x,h[1]);RO.length=0;z0=0};
 return{get test(){return{q,SP,RA,RO,ck,CP,hoe,LANG}},eigen:1,stern:1,nd:1,w:7100,mus:'u',camY:()=>0,camH:9,cq:.4,st:[{x:1440,y:270},{x:2560,y:140},{x:6370,y:280}],
 auf(){hb.on=false;start();tipp('Pfeil hoch dreht oben und unten um. Springen geht hier nicht!',7);co(function*(){yield .6;yield rede([['taro','Ich … bleibe hier. Mir ist schon vom Hinsehen schlecht. Alles steht auf dem Kopf!'],['ich','Siehst du? Jetzt ist er weg.'],{q:['Er wartet auf mich.','Lass mich in Ruhe!'],r:[[['ich','Das sagen sie alle.']],[['ich','Das geht nicht. Ich bin immer da, wo du bist.']]]}])})},neu(){start()},
 step(d){if(p.weg||Z.co||war.z)return;const h=(K.right|0)-(K.left|0);q.vx+=(h*315-q.vx)*d*11;if(h)q.d=h;q.x=cl(q.x+q.vx*d,20,LANG+120);const[,bo,de]=hoe(q.x),[,b2,d2]=hoe(q.x+q.d*14);/* Stufen sind Wände */if(b2<bo-2&&q.s>0&&q.y>b2+2&&q.gr||d2>de+2&&q.s<0&&q.y<d2-2&&q.gr){q.y=q.s>0?b2:d2}
  if(p.buf>0&&q.gr){p.buf=0;q.s*=-1;q.gr=0;q.vy=q.s*140;sfx('wing');staub(q.x,q.y,5,'#b9a2ff')}p.buf-=d;q.vy=cl(q.vy+q.s*2500*d,-920,920);q.y+=q.vy*d;if(q.s>0&&q.y>=bo){if(!q.gr)staub(q.x,bo,4,'#b9a2ff');q.y=bo;q.vy=0;q.gr=1}else if(q.s<0&&q.y<=de){if(!q.gr)staub(q.x,de+6,4,'#b9a2ff');q.y=de;q.vy=0;q.gr=1}
  q.rot=mix(q.rot,q.s<0?1:0,d*14);q.run+=Math.abs(q.vx)*d/26;const m=q.y-q.s*26;p.x=q.x;p.y=m+28;
  /* Rollen im vierten Abschnitt */if(q.x>3900&&q.x<4840&&(z0-=d)<=0){z0=1.5;RO.push({x:q.x+W*.7,s:[1,-1,-1,1,1,-1][zr++%6]})}for(const r of RO)r.x-=250*d;while(RO.length&&RO[0].x<q.x-600)RO.shift();
  let t=0;for(const[x,w,k]of SP)if(q.x+9>x&&q.x-9<x+w){const[,b,e]=hoe(x);if(k?q.y-(q.s>0?52:0)<e+20:q.y+(q.s<0?52:0)>b-20)t=1}for(const r of RA){r.v=r.y+r.ay*Math.sin(T*r.f+r.p);if(Math.hypot(r.x-q.x,(r.v-m)*.8)<(r.r||30)+12)t=1}for(const r of RO){const[,b,e]=hoe(r.x),y=r.s>0?b-24:e+24;if(Math.abs(r.x-q.x)<32&&Math.abs(y-m)<44)t=1}
  if(t){tod++;sturz('aus');return}
  for(let i=ck+1;i<CP.length;i++)if(q.x>CP[i]&&q.gr){ck=i;sfx('bell');wort(q.x,m-60,'Hier geht es weiter','#7ff0d2',16)}
  if(!war.a&&ck>=3&&q.gr){war.a=1;tipp('Hinter dir läuft jemand. Schau nicht hin!',4)}
  if(q.x>LANG-20&&!war.z){war.z=1;co(function*(){yield .4;yield rede([['kage','WER LÄUFT DA DURCH MEIN SCHLOSS?!'],['ich','Oh. Jetzt hast du ihn geweckt.']]);next()})}},
 fern(){leere(1)},
 hinten(){const a=cx-20,e=cx+W+20,t=cy+vt();FO.forEach((f,i)=>{const x0=Math.max(a,f[0]),x1=Math.min(e,FO[i+1]?.[0]??9e9);if(x1<=x0)return;g.fillStyle='#20124e';g.fillRect(x0,f[1],x1-x0+1,500);g.fillRect(x0,t,x1-x0+1,f[2]-t);g.fillStyle='#8f7ae0';g.fillRect(x0,f[1],x1-x0+1,6);g.fillRect(x0,f[2]-6,x1-x0+1,6)});for(let x=Math.floor(a/90)*90;x<e;x+=90){const[,b,d]=hoe(x);rr(x+8,b+18,70,24,4);fill('#2c1a66');rr(x+8,d-44,70,24,4);fill('#2c1a66')}
  for(let x=Math.floor(a/420)*420;x<e;x+=420){const[,b,d]=hoe(x+200);al(.4,()=>{g.fillStyle='#160a3c';g.fillRect(x+190,d,26,b-d)});lat(x+203,d+40,.6,.9,'#b9a2ff');g.save();g.translate(x+203+210,b-40);g.scale(1,-1);lat(0,0,.6,.9,'#ff8fb0');g.restore()}
  for(let i=1;i<CP.length;i++){const x=CP[i],[,b]=hoe(x);if(x<a||x>e)continue;g.fillStyle='#0a0620';g.fillRect(x-3,b-70,6,70);poly(x+3,b-70,x+40,b-56,x+3,b-42);fill(i<=ck?'#7ff0d2':'#4a3a8a')}
  for(const[x,w,k]of SP){if(x>e||x+w<a)continue;const[,b,d]=hoe(x),y=k?d:b,s=k?1:-1;g.beginPath();g.moveTo(x,y);const n=Math.max(2,Math.round(w/22));for(let i=0;i<n;i++){g.lineTo(x+(i+.5)*w/n,y+s*(25+Math.sin(T*3+i+x)*2.5));g.lineTo(x+(i+1)*w/n,y+s*3)}g.lineTo(x+w,y);g.closePath();fill('#0a0420');ink(PINK,3)}
  for(const r of RA)if(r.v!=null&&r.x>a-60&&r.x<e+60)rad(r.x,r.v,(r.r||30)+4,T*6);for(const r of RO){const[,b,d]=hoe(r.x);rad(r.x,r.s>0?b-24:d+24,25,-r.x*.05)}
  {const x=LANG+60;gl(x,275,220,PINK,.6);rr(x-50,150,100,250,50);fill('#0a0420');ink(PINK,6)}},
 vorn(){if(p.weg)return;if(ck>=3&&ck<6&&!war.z){const n=q.x-150-20*Math.sin(T);al(.55,()=>schatt(n,hoe(n)[1],{d:1,run:n/26,gr:1},.8))}g.save();g.translate(q.x,q.y);const u=1-2*q.rot;/* beim Drehen kurz schmal */g.translate(0,0);g.scale(q.d,Math.abs(u)<.08?.08:q.s<0?-Math.abs(u):Math.abs(u));figure(dress({x:0,y:0,h:52,ground:!!q.gr,vy:q.gr?0:-40,run:Math.abs(q.vx)<14?.01:q.run,pose:q.gr&&Math.abs(q.vx)<14?0:null,combo:0}));g.restore()},
 hud(){messer(q.x/LANG,'Verkehrtes Schloss','#b9a2ff')}}}};
function rad(x,y,r,a){g.save();g.translate(x,y);g.rotate(a);gl(0,0,r*2,'#a03fff',.5);star(0,0,r+4,r*.72,9);fill('#0a0420');ink(PINK,3);dot(0,0,r*.36,'#3a1a80');dot(0,0,r*.16,PINK);g.restore()}
/* ---------- Szene 20: Dein Schatten macht alles nach, eine Sekunde später ---------- */
SZ[19]={n:'Dein Schatten',mk(){
 const F=430,WD=960,so=[{x:-400,y:F,w:1760,h:600,k:'boden'}],pl=[{x:110,y:322,w:140},{x:710,y:322,w:140},{x:400,y:232,w:160}],NOT=[4,5,7],VERZ=[1.05,.92,.8];let ph=0,hi=[],sch=[],li=[],du0=[],tl=0,td=0,n=0,war={},kaf=1,mer=0;
 const start=k=>{ph=k;hp=3;hi=[];n=0;li=[];du0=[];tl=.8;td=3;sch=Array.from({length:k+1},(_,i)=>({v:VERZ[k]*(i+1),weg:1+i*.6,b:0}));war.k=1};
 return{get test(){return{ph,hi,sch,li,du0,n,NOT,war}},w:WD,so,pl,mus:'c',herz:3,v:320,camY:()=>0,st:[{x:180,y:150},{x:780,y:150},{x:480,y:60}],
 auf(){hb.on=false;p=mkP(90,F);co(function*(){war.s=1;yield geh(300);yield rede([['ich','Da oben ist sie. Deine kleine Flamme. Sie leuchtet kaum noch.'],['ich','Du bist zu langsam. Du bist zu klein. Und ohne sie bist du gar nichts.'],{q:['Das stimmt nicht.','Wer bist du?'],r:[[['ich','Und warum zitterst du dann?']],[['ich','Ich bin das, was du denkst, wenn das Licht aus ist.']]]},['ich','Lauf ruhig. Ich laufe mit.']]);war.s=0;Z.mus='w';sfx('boss');start(0);tipp('Er läuft dir genau nach. Lauf durch das Licht, dann läuft er hinein!',8)})},neu(){start(ph)},
 step(d){if(!war.k||p.weg||fn||Z.co)return;hi.push([p.x,p.y,p.h,p.vy,p.run,p.gr?1:0,p.d]);if(hi.length>420)hi.shift();
  tl-=d;if(tl<=0&&li.length<(ph===2?2:1)){tl=ph===2?1.5:1.9;let x;do x=R(80,WD-80);while(Math.abs(x-p.x)<170||li.some(l=>Math.abs(l.x-x)<200));li.push({x,t:0,w:[34,30,26][ph],v:ph===2?R(-50,50):0});sfx('bell')}
  for(const l of li){l.t+=d;l.x=cl(l.x+l.v*d,60,WD-60)}li=li.filter(l=>l.t<[4.6,4.2,3.8][ph]);
  if(ph>0&&(td-=d)<=0){td=ph===2?1.7:2.5;du0.push({x:cl(p.x+p.vx*.4,40,WD-40),t:0});sfx('raun')}for(const q of du0){q.t+=d;if(q.t>.75&&q.t<1.2&&Math.abs(q.x-p.x)<32)aua(Math.sign(p.x-q.x)||1)}du0=du0.filter(q=>q.t<1.3);
  for(const s of sch){if(s.weg>0){s.weg-=d;continue}const h=hi[hi.length-1-Math.round(s.v*120)];if(!h){continue}s.h=h;s.an=Math.min(1,(s.an||0)+d*2.4);if(s.an<1)continue;
   if(li.some(l=>l.t>.45&&Math.abs(l.x-h[0])<l.w)){s.weg=1.5;s.an=0;s.h=null;n++;sfx('win');sfx('spark',n*2);puff(h[0],h[1],18);funken(h[0],h[1]-26,16);shk=.2;wort(h[0],h[1]-80,n+' von '+NOT[ph],'#ffe9b0');if(n>=NOT[ph])return sieg();continue}
   if(Math.abs(h[0]-p.x)<24&&Math.abs(h[1]-p.y)<44)aua(Math.sign(p.x-h[0])||1)}},
 fern(){leere(1)},
 hinten(){g.fillStyle='#20124e';g.fillRect(-500,F,2000,600);g.fillStyle='#8f7ae0';g.fillRect(-500,F,2000,8);for(let x=-490;x<1460;x+=70){rr(x,F+18,60,20,4);fill('#2c1a66')}for(const x of[-26,WD]){g.fillStyle='#160a3c';g.fillRect(x,cy+vt(),26,F-cy-vt());}
  for(const l of li){const a=cl(l.t/.45,0,1)*cl(([4.6,4.2,3.8][ph]-l.t)*2,0,1),t=cy+vt();al(a*(l.t<.45?.5:1),()=>{g.fillStyle=lin(0,t,0,F,['#fff3c800','#fff3c866','#fff3c8cc']);poly(l.x-l.w*.6,t,l.x+l.w*.6,t,l.x+l.w,F,l.x-l.w,F);g.fill();gl(l.x,F,l.w*2.4,'#ffe9b0',.9);g.fillStyle='#fff8d8';g.fillRect(l.x-l.w,F,l.w*2,5)})}
  for(const q of du0){const t=cy+vt();if(q.t<.75)al(.4+.4*Math.sin(T*26),()=>{g.beginPath();g.ellipse(q.x,F+4,34,8,0,0,TAU);ink('#ff5a7a',4)});else{al(cl((1.3-q.t)*4,0,1),()=>{poly(q.x-24,t,q.x+24,t,q.x+31,F,q.x-31,F);fill('#07021a');ink(PINK,4)})}}
  /* Der Käfig mit Hibi */if(kaf>0){const y=118+Math.sin(T*1.4)*6;g.beginPath();g.moveTo(480,cy+vt());g.lineTo(480,y-40);ink('#4a3a8a',5);flamme(480,y+4,.8,T,war.frei?1:.3);al(kaf,()=>{g.beginPath();for(let i=-3;i<4;i++){g.moveTo(480+i*4,y-40);g.quadraticCurveTo(480+i*13,y-20,480+i*10,y+30)}ink('#8f7ae0',3.4);g.beginPath();g.ellipse(480,y+30,31,7,0,0,TAU);ink('#8f7ae0',4)})}},
 mitte(){if(war.s||war.r)schatt(war.sx??640,F,{d:-1,h:52,gr:1,pose:0,auge:1},war.r?1-mer:1);for(const s of sch)if(s.weg<=0&&s.h){const h=s.h;schatt(h[0],h[1],{d:h[6],h:h[2],vy:h[3],run:Math.max(.01,h[4]),gr:h[5]},s.an)}},
 vorn(){if(mer>0&&mer<1)gl(p.x,p.y-26,120,'#c08aff',Math.sin(mer*Math.PI))},
 schatten(){const l=[[p.x,p.y-26,190,1],[480,118,120,.8]];for(const q of li)l.push([q.x,F-60,200,1],[q.x,F-260,170,1],[q.x,F-420,150,1]);for(const s of sch)if(s.h)l.push([s.h[0],s.h[1]-26,90,.8]);dunkel(.45,l)},
 hud(){const y=ob()+20;if(!war.k||war.aus)return;txt('Dein Schatten',W/2,y,20,'#c08aff','center');for(let i=0;i<3;i++){star(W/2-28+i*28,y+20,11,5,5);fill(i<3-ph?'#ffd76b':'#2a2450');ink('#12102e',2.4)}txt(n+' von '+NOT[ph],W-18,ob()+26,17,'#ffe9b0','right')}};
 function sieg(){const k=ph;li=[];du0=[];inv=2;shk=.4;fl=calm?0:.3;for(const s of sch){if(s.h&&s.weg<=0)puff(s.h[0],s.h[1],14);s.h=null;s.weg=99}if(k<2)co(function*(){yield .8;yield rede(k?[['ich','Warum gibst du nicht auf? Du gibst doch sonst immer auf!'],{q:['Heute nicht.','Weil Hibi da oben ist.'],r:[[],[]]},['ich','Dann eben alle auf einmal!']]:[['ich','Glück gehabt. Aber einen Zweifel hat man nie allein. Es kommt immer noch einer.']]);start(k+1);tipp(k?'Drei Schatten, und das Licht wandert':'Jetzt sind es zwei. Und meide die dunklen Säulen!',5)});
  else co(function*(){war.aus=1;Z.mus='0';for(const q of pl){staub(q.x+q.w/2,q.y,8,'#b9a2ff');q.x=-4e3}pl.length=0;yield .7;war.r=1;war.sx=p.x<480?p.x+130:p.x-130;yield 1;yield rede([['ich','Ich … kann nicht mehr.'],['ich','Na los. Mach das Licht an. Dann bin ich weg. Das wolltest du doch.'],{q:['Komm mit mir.','Du gehörst zu mir.'],r:[[['ich','Mit … dir? Aber ich bin doch das, wovor du Angst hast.']],[['ich','Auch die Angst? Auch das Zittern?']]]},{q:['Auch das bin ich.'],r:[[]]},['ich','… Danke.']]);sfx('por');for(let i=0;i<50;i++){mer=(i+1)/50;war.sx=mix(war.sx,p.x,.09);yield .025}war.r=0;sfx('win');funken(p.x,p.y-30,40,'#c08aff',300);yield .6;war.frei=1;sfx('glass');for(let i=0;i<20;i++){kaf=Math.max(.001,1-(i+1)/20);yield .03}kaf=0;hb.on=true;hb.x=480;hb.y=120;hb.l=.6;Z.mus='z';yield 1.4;hb.l=1;
   yield rede([['hibi','Du bist gekommen! Durch das ganze Dunkel! Ohne mich!'],{q:['Natürlich bin ich gekommen.','Ohne dich war es furchtbar.'],r:[[['hibi','Ich wusste es. Ich hab es ihr die ganze Zeit gesagt.']],[['hibi','Für mich auch. Aber jetzt sind wir wieder zwei.']]]},['hibi','Ich erinnere mich jetzt. Ich war ein Stern. Der kleinste von allen. Ich wollte nur kurz schauen, wer da unten die schönen Laternen anzündet. Da bin ich gefallen.'],['hibi','Sie hat mich gar nicht gefressen, weißt du? Sie hat mich festgehalten. Und geweint.'],['hibi','Sie ist nicht böse. Sie ist allein.'],{q:['Wir kennen ihren Namen.','Dann besuchen wir sie.'],r:[[['hibi','Wirklich? Dann müssen wir ihn so laut rufen, dass sie ihn hört!']],[['hibi','Aber nicht allein. Wir nehmen alle mit!']]]}]);next()})}}};
/* ========== Kapitel 4: Der Name der Nacht ========== */
const TASTE=['left','down','up','right'],TF=['#ff7a6b','#ffd76b','#7ff0d2','#b9a2ff'];
const pfl=(x,y,i,z=1)=>{g.save();g.translate(x,y);g.scale(z,z);g.rotate([Math.PI,Math.PI/2,-Math.PI/2,0][i]);g.beginPath();g.moveTo(13,0);g.lineTo(-1,-12);g.lineTo(-1,-5);g.lineTo(-13,-5);g.lineTo(-13,5);g.lineTo(-1,5);g.lineTo(-1,12);g.closePath();g.restore()};
/* ---------- Szene 21: Das Fest. Musik machen, bis eine Brücke aus Licht entsteht ---------- */
/* Die drei Strophen: Tonhöhe und Länge in Sechzehnteln */
const FL=[[74,4,78,4,81,4,78,4, 76,4,74,4,71,8, 74,4,78,4,81,4,83,4, 81,8,78,8, 83,4,81,4,78,4,74,4, 76,4,78,4,74,8, 71,4,74,4,76,4,78,4, 76,8,74,8],
 [74,2,76,2,78,4,81,4,78,4, 76,2,74,2,71,4,74,8, 78,2,81,2,83,4,81,4,78,4, 76,4,78,2,76,2,74,8, 83,4,81,2,78,2,81,4,74,4, 76,2,78,2,76,2,74,2,71,8, 74,4,76,4,78,2,81,2,83,4, 81,4,78,4,74,8, 78,4,76,2,74,2,78,4,81,4, 83,2,81,2,78,4,76,8, 74,2,76,2,78,2,81,2,83,4,86,4, 81,8,74,8],
 [74,2,78,2,81,2,78,2,83,4,81,4, 76,3,78,3,76,2,74,4,71,4, 78,2,81,2,83,2,86,2,83,4,81,4, 81,3,78,3,76,2,78,8, 74,2,76,2,78,2,81,2,78,2,76,2,74,4, 71,2,74,2,76,2,78,2,81,8, 83,3,81,3,78,2,83,3,81,3,78,2, 76,2,78,2,81,4,86,8,
  81,2,78,2,74,2,78,2,81,2,83,2,81,4, 76,2,78,2,76,2,74,2,71,4,74,4, 83,2,81,2,78,2,81,2,83,4,86,4, 81,3,83,3,81,2,76,8, 74,2,76,2,78,2,81,2,83,2,81,2,78,2,76,2, 74,3,76,3,78,2,81,4,78,4, 71,2,74,2,76,2,78,2,81,2,83,2,86,4, 83,4,78,4,74,8]],
 FC=[[[38,4],[31,4],[38,4],[33,4],[31,4],[33,4],[31,4],[38,4]],[[38,4],[31,4],[35,3],[33,4],[31,4],[33,4],[31,4],[38,4],[35,3],[31,4],[38,4],[33,4]],[[38,4],[31,4],[35,3],[33,4],[38,4],[31,4],[35,3],[33,4],[38,4],[31,4],[35,3],[33,4],[38,4],[35,3],[31,4],[38,4]]],
 FB=[100,112,122],VOR=8;let FP={k:'',n:0,t:0,n0:0},festT=()=>0;
const festMus=()=>{Object.assign(MB,{1:FB[0],2:FB[1],3:FB[2]});Object.assign(ML,{1:10,2:14,3:18});
for(const v of[0,1,2])MS[v+1]=(I,e,bar)=>{for(let s=0;s<8;s+=2)I.holz(s*e,.07);FC[v].forEach((c,b)=>{const t=VOR*e+b*bar,r=c[0],Q=rzTri(c),u=r>36?12:24;I.low(t,r-(r>35?12:0),bar*.9,.12);for(let s=0;s<16;s++){const x=t+s*e;if('x..x..x.x.x.x...'[s]==='x')I.taiko(x,s?.2:.34,s%8?112:82);if(s%4===2)I.shime(x,.06);if(v&&s%2)I.shime(x,.03);if(s%4===0)I.bass(x,r+(s%8?7:0),e*2,.12);if(v&&s%8===4)I.sn(x,.09)}for(const s of[2,6,10,14])for(const n of Q)I.koto(t+s*e,n+u,.035,.35);if(v)for(const n of Q)I.str(t,n+u,bar*.96,.02,2000,.3);if(v===2){for(const n of Q)I.choir(t,n+u,bar*.96,.026);if(b%4===0)I.cym(t,.13)}if(b%2)I.holz(t+15*e,.04)})}};
/* Am Handy liegen die Spuren so wie die Knöpfe */const lage=s=>touch?[0,2,3,1][s]:s;const spur=n=>n<76?0:n<78?1:n<81?2:3;
SZ[20]={n:'Das Fest im Dunkeln',mk(){
 const F=440,LINIE=404,FALL=1.35;let v=0,no=[],st=0,an=0,glut=.5,ok=0,ges=0,tr=0,hits=[0,0,0,0],war={},serie=0,brue=0,note='',nz=0,ver=0;const e=()=>60/FB[v]/4;
 const start=k=>{v=k;st=-.6;an=1;glut=.5;ok=tr=serie=0;no=[];let t=VOR;const L=FL[k];for(let i=0;i<L.length;i+=2){const a=t*e(),s=spur(L[i]);no.push({t:a,s,n:L[i]});if(k===2&&L[i+1]>=4&&i>L.length/2)no.push({t:a,s:(s+2)%4,n:L[i]-12});t+=L[i+1]}ges=no.length;festT=()=>st/e();Z.mus=String(k+1)};
 const klang=(n,g1=1)=>{if(!A)return;const t=A.currentTime,f=mid(n);tone(t,f,.5,.17*g1);tone(t,f*2,.9,.06*g1,'sine');RZ?.koto?.(t,n,.12*g1,.9)};
 return{get test(){return{no,st,v,glut,ok,ges,an,war}},eigen:1,nd:1,w:1e9,mus:'0',get cam(){return[W/2,0]},
 taste(k){if(!an)return;const s=TASTE.indexOf(k);if(s<0)return;hits[s]=1;let b=null;for(const q of no)if(!q.w&&q.s===s&&Math.abs(q.t-st)<.15&&(!b||q.t<b.t))b=q;if(b){const gut=Math.abs(b.t-st)<.065;b.w=1;ok+=gut?1:.7;tr++;serie++;glut=Math.min(1,glut+(gut?.035:.02));klang(b.n);note=gut?'Super!':'Gut';nz=.4;funken(W/2+(lage(s)-1.5)*62,LINIE,gut?8:4,TF[s],150)}else{glut-=.025;serie=0;hits[s]=.4}},
 auf(){p=mkP(W/2,F);p.weg=1;p.weg=0;hb.on=false;co(function*(){yield .8;yield rede([['kiku','Kommt alle her! Näher! Hier auf dem Platz ist es am wenigsten dunkel.'],['mika','Ist das … Taro? Der Dachdieb? UND eine Riesenkrähe?!'],['taro','Kiku. Ich habe dir damals die Flamme gestohlen. Es tut mir leid. Es tut mir so leid.'],['kiku','Ach, Junge. Ich habe dir jeden Abend eine Laterne angelassen. Hast du das nie gesehen?'],{q:['Die Nacht heißt Yoru.','Sie ist nicht böse. Sie ist allein.'],r:[[['kiku','Yoru … Meine Großmutter hat diesen Namen gesummt. Ich dachte immer, es wäre nur ein Lied.']],[['kiku','Allein? Und wir haben all die Jahre die Fenster zugemacht …']]]},['hibi','Dann rufen wir sie! Aber sie ist so weit oben. Wir brauchen das größte, lauteste, hellste Fest aller Zeiten!'],['gama','Quak. Trommeln habe ich dabei.'],['kage','Ich mache das Feuer. Das kann ich.'],['hayato','Und ich klatsche. Laut. Heute ist das erlaubt.']]);tipp('Drück die Pfeile, wenn die Noten auf der Linie ankommen',7);yield 1;Z.co=null;start(0)})},
 neu(){start(v)},
 step(d){for(let i=0;i<4;i++)hits[i]=Math.max(0,hits[i]-d*5);nz-=d;ver+=((war.b||0)-ver)*d*1.5;if(!an||p.weg||Z.co)return;st+=d;/* an der Musik ausrichten, wenn welche läuft */if(A?.state==='running'&&FP.k===String(v+1)&&A.currentTime-FP.t<.4){const z=FP.n*e()+A.currentTime-FP.t;st=Math.abs(z-st)>.25?z:st+(z-st)*Math.min(1,d*5)}
  for(const q of no)if(!q.w&&q.t<st-.15){q.w=2;serie=0;glut-=[.05,.055,.06][v];note='Daneben';nz=.4}
  if(glut<=0){an=0;Z.mus='0';tipp('Das Licht ist ausgegangen. Gleich noch einmal!',3);p.x=W/2;sturz('aus');return}
  if(no.every(q=>q.w)&&st>no[no.length-1].t+.9)fertig()},
 fern(){himmel(1,.03+.25*(war.b||0)/3,60);const k=ver/3;if(k>.01){/* Brücke aus Licht */const x=W*.5,t=vt();for(let i=0;i<46;i++){const q=i/46;if(q>k)break;const u=x+Math.sin(q*2.6)*W*.3*q-W*.12*q,w=mix(470,t+60,q);lat(u+Math.sin(T*1.4+i)*6,w,mix(.95,.22,q),1,TF[i%4])}}
  const a=.35+.3*Math.sin(T*.8);al(a*(1-k*.4),()=>{const x=W/2,y=vt()+vh()*.16;for(const s of[-1,1]){gl(x+s*70,y,60,PINK,.6);g.beginPath();g.moveTo(x+s*30,y+6);g.quadraticCurveTo(x+s*70,y-24,x+s*120,y-12);g.quadraticCurveTo(x+s*74,y+18,x+s*30,y+6);fill(PINK)}})},
 hinten(){g.fillStyle='#1d1a44';g.fillRect(-900,F,W+1800,600);g.fillStyle='#4a4590';g.fillRect(-900,F,W+1800,8);for(let x=-880;x<W+900;x+=60)rr(x,F+16,52,16,5),fill('#292556');
  const B=an?FB[v]/60:1.4,h=Math.abs(Math.sin(T*Math.PI*B/2))*(an?9:2),x=W/2,l=W<700,D=l?.62:1,A1=[[-506,()=>hayato(0,0,1,{st:0})],[-440,()=>gama(0,0,1,T)],[-372,()=>kiku(0,0,1,T)],[-312,()=>mika(0,0,1,T,{wink:an})],[-262,()=>taro(0,0,1,{steht:an?2:1})],[262,()=>figure(dress({x:0,y:0,h:52,ground:true,run:.01,pose:an?2:0,combo:0}))],[322,()=>fumi(0,0,-1,T)],[396,()=>karasu(0,-38,-1,.8,{sitz:1,gut:1})],[492,()=>{g.scale(.8,.8);kage(0,0,-1,{steht:1})}]];
  for(let i=0;i<9;i++){const u=x+(i-4)*W/8.4,z=.72;g.save();g.translate(u,F-4-Math.abs(Math.sin(T*Math.PI*B/2+i))*(an?7:0));g.scale(z,z);leut(i+1,0,0,i%2?1:-1,{jubel:an&&glut>.6});g.restore()}
  A1.forEach(([dx,f],i)=>{const u=x+(l?Math.sign(dx)*(Math.abs(dx)-262)*.35+Math.sign(dx)*(W/2-78):dx);if(u<-20||u>W+20)return;g.save();g.translate(u,F-(i%2?h:9-h)*(an?1:.2));g.scale(D,D);f();g.restore()});for(let i=0;i<Math.ceil(W/90)+1;i++)lat(i*90+20,60+Math.sin(i*1.7)*14+(l?-90:0),.7,cl(glut*1.5-(i%5)*.12,.08,1),TF[i%4]);
  flamme(x+(l?W/2-40:232),F-86-h,.8,T,1)},
 vorn(){if(!an&&!war.zeig)return;const x0=W/2,t=Math.max(vt()+70,-60);g.fillStyle='#0a0626';al(.72,()=>{rr(x0-136,t,272,LINIE-t+38,18);g.fill()});for(let i=0;i<4;i++){const x=x0+(lage(i)-1.5)*62;if(hits[i]>0)al(hits[i]*.4,()=>{g.fillStyle=lin(0,LINIE-220,0,LINIE,[TF[i]+'00',TF[i]+'ff']);g.fillRect(x-28,LINIE-220,56,220)});pfl(x,LINIE,i,1.5+.2*hits[i]);fill('#1d1548');ink(TF[i],3)}
  for(const q of no){if(q.w===1)continue;const k=1-(q.t-st)/FALL;if(k<0||k>1.12)continue;const x=x0+(lage(q.s)-1.5)*62,y=mix(t+10,LINIE,k);al(q.w?.25:cl(k*6,0,1),()=>{gl(x,y,34,TF[q.s],.6);pfl(x,y,q.s,1.5);fill(TF[q.s]);ink('#12102e',3)})}
  if(nz>0)al(nz*3,()=>txt(note,x0,LINIE-70,24,note==='Daneben'?'#ff8a8a':'#ffe9b0','center'));if(serie>9)txt(serie+' in Folge',x0,t+34,17,'#ffd76b','center')},
 hud(){if(an)messer(glut,'Strophe '+(v+1)+' von 3',glut<.25?'#ff5a6a':'#ffb04a')}};
 function fertig(){an=0;Z.mus='0';const q=ok/ges;war.b=v+1;sfx('win');for(let i=0;i<4;i++)funken(R(W*.2,W*.8),R(120,300),20,TF[i],300);wort(W/2,230,q>.88?'Wunderbar!':q>.7?'Klasse!':'Geschafft!','#ffe9b0',34);if(q>.88)fund(v,W/2+190*(W<700?.6:1),200);
  co(function*(){yield 1.6;if(v===0){yield rede([['mika','Schaut! Die Laternen steigen hoch! Da wächst eine Treppe!'],['karasu','Lauter. Sie hört schlecht, seit sie so viel weint.']]);yield .4;Z.co=null;start(1)}else if(v===1){yield rede([['volk','Mein Fenster ist auf! Meins auch! Macht alle die Fenster auf!'],['kiku','Einmal noch, Kinder. So laut ihr könnt!']]);yield .4;Z.co=null;start(2)}
   else{yield rede([['kiku','Da ist sie. Eine Brücke aus Licht. Aber sie reicht nicht ganz bis nach oben …'],['karasu','Den Rest fliege ich. Steig auf, Kind. Und halt deine Flamme gut fest.'],['taro','Bring sie nach Hause. Alle beide.']]);next()}})}}};
/* ---------- Szene 22: Auf Karasus Rücken durch den Sturm ---------- */
SZ[21]={n:'Auf Karasus Schwingen',mk(){
 const DAU=[30,32,34],N=[/* [Zeit, Art, Höhe, Anzahl, Ausschlag] */
  [[1,'l',150,4,40],[4,'l',330,4,40],[6,'s',240],[7.5,'l',120,5,0],[7.5,'l',400,5,0],[11,'m',160],[12.5,'m',340],[15,'h',.5,1],[16.4,'h',.35,0],[17.8,'h',.6,1],[18,'k',90],[20,'l',240,8,150],[24,'s',300],[25,'m',240],[26,'l',400,5,30],[26.5,'l',100,5,30]],
  [[1,'h',.3,1],[2,'h',.6,0],[3,'l',250,6,120],[5,'r',180],[6.5,'r',360],[8,'s',260],[9,'m',110],[9,'m',390],[12,'l',250,8,170],[14,'h',.25,1],[14.8,'h',.45,0],[15.6,'h',.65,1],[18,'r',250],[18.5,'k',420],[20,'m',180],[21,'m',320],[23,'l',90,6,20],[24,'l',410,6,20],[26,'s',240],[27,'h',.4,1],[27.6,'h',.4,0]],
  [[1,'l',250,10,180],[3,'m',250],[5,'r',120],[5,'r',400],[7,'h',.3,1],[7.6,'h',.5,1],[8.2,'h',.7,1],[10,'s',200],[11,'l',140,7,60],[11.6,'l',360,7,60],[14,'m',100],[14,'m',250],[14,'m',400],[18,'h',.2,0],[18.6,'h',.35,0],[19.2,'h',.5,0],[19.8,'h',.65,0],[20.5,'k',440],[21,'r',250],[23,'l',250,12,190],[27,'s',250],[28,'m',170],[28,'m',330]]];
 let a=0,t=0,x=0,y=250,vx=0,vy=0,f=0,sch=0,pw=1,fe=[],ku=[],bo=[],s=0,war={},boss=null;const G0=()=>cl(W/800,.62,1);
 const start=k=>{a=k;t=0;fe=[];ku=[];bo=[];hp=3;boss=null;x=W*.24;y=250;vx=vy=0;pw=Math.max(pw,k?2:1);if(k===3)boss={x:W+260,y:250,hp:100,st:'an',z:1.6,tx:0,fl:0};if(p)p.weg=0};
 const wo=q=>q.y;
 return{get test(){return{a,t,x,y,fe,ku,bo,boss,pw,hp,war}},eigen:1,nd:1,herz:3,w:1e9,mus:'k',get cam(){return[W/2,0]},
 auf(){karaGut=1;p=mkP(0,0);hb.on=false;start(0);co(function*(){yield .6;yield rede([['karasu','Vor uns liegt ihr Sturm. Alles, was sie je verschluckt hat, fliegt darin herum.'],['hibi','Ich leuchte, du lenkst! Zusammen sind wir unschlagbar!']]);tipp('Mit den Pfeilen fliegen. Hibi schießt von allein. Sterne machen sie stärker',7)})},
 neu(){start(a)},
 step(d){s+=d*260;f+=d*9;if(p.weg||war.z)return;const L=frei(),h=L?(K.right|0)-(K.left|0):0,v=L?(K.down|0)-(K.up|0):0,G=G0();vx+=(h*350-vx)*d*9;vy+=(v*350-vy)*d*9;x=cl(x+vx*d,44,W-60);y=cl(y+vy*d,66,446);p.x=x;p.y=y+20;if(Z.co)return;const o=t;t+=d;
  if(a<3){for(const w of N[a])if(w[0]>o&&w[0]<=t){if(w[1]==='l')for(let i=0;i<w[3];i++)fe.push({t:'l',x:W+50+i*58,y0:w[2],a:w[4],hp:1,p:i*.45,v:230*G,r:20});if(w[1]==='m')fe.push({t:'m',x:W+60,y0:w[2],a:26,hp:7+a*2,p:0,v:170,r:30,z:1.3+Math.random()*.5,l:0});if(w[1]==='r')fe.push({t:'r',x:W+90,y0:w[2],a:18,hp:16,p:0,v:120*G,r:54});if(w[1]==='s'||w[1]==='k')fe.push({t:w[1],x:W+40,y0:w[2],a:w[1]==='s'?40:0,hp:9e9,p:0,v:150*G,r:34});if(w[1]==='h')fe.push({t:'h',x:W*(.12+w[2]*1.1),un:w[3],z:0,hp:9e9,r:0})}if(t>DAU[a]&&!fe.some(q=>q.t!=='s'&&q.t!=='k')){sfx('win');wort(W/2,200,'Weiter! Alle Herzen zurück','#7ff0d2');start(a+1);if(a===3){Z.mus='y';tipp('Die Faust der Nacht! Triff den leuchtenden Knoten',5)}}}
  sch-=d;if(sch<=0){sch=.17;const n=pw;for(let i=0;i<n;i++)ku.push({x:x+46,y:y-4+(i-(n-1)/2)*15,vx:780,vy:(i-(n-1)/2)*46})}
  for(const q of ku){q.x+=q.vx*d;q.y+=q.vy*d}
  for(const q of fe){q.p+=d;if(q.t==='h'){q.z+=d;q.x-=40*d;if(q.z>.8&&!q.ton){q.ton=1;sfx('raun')}const k=q.z<.8?0:q.z<1?(q.z-.8)/.2:q.z<1.8?1:cl(1-(q.z-1.8)/.3,0,1);q.y=q.un?mix(620,236,k):mix(-120,264,k);if(k>.3&&Math.abs(q.x-x)<34&&(q.un?y>q.y-34:y<q.y+34))weh();if(q.z>2.1)q.w=1;continue}
   q.y=q.y0+Math.sin(q.p*(q.t==='l'?2.6:1.5))*q.a;if(q.t==='m'&&q.x<W*.8&&q.l<7.5){q.l+=d;q.z-=d;if(q.z<=0){q.z=1.7-a*.2;const w=Math.atan2(y-q.y,x-q.x),n=a+1;for(let i=0;i<n;i++)schuss(q.x-20,q.y,w+(i-(n-1)/2)*.3,(215+a*20)*Math.max(.8,G))}}else q.x-=q.v*d*(q.t==='m'&&q.l>=7.5?1.8:1);if(q.x<-90)q.w=1;
   const e=Math.hypot(q.x-x,q.y-y);if(q.t==='s'||q.t==='k'){if(e<48){q.w=1;if(q.t==='k')fund(a,q.x,q.y);else{pw=Math.min(3,pw+1);if(hp<3)hp++;sfx('win');funken(q.x,q.y,18);wort(x,y-60,'Hibi wird stärker!')}}continue}if(e<q.r+20)weh();
   for(const u of ku)if(!u.w&&Math.hypot(u.x-q.x,(u.y-q.y))<q.r+8){u.w=1;q.hp--;q.fl=.1;if(q.hp<=0){q.w=1;sfx('spark',3);puff(q.x,q.y+20,q.r>40?26:10)}}q.fl-=d}
  for(const q of bo){q.x+=q.vx*d;q.y+=q.vy*d;if(Math.hypot(q.x-x,q.y-y)<21){q.w=1;weh()}if(q.x<-30||q.x>W+60||q.y<-60||q.y>560)q.w=1}
  if(boss){if((boss.g=(boss.g||0)+d)>13){boss.g=0;fe.push({t:'s',x:W+40,y0:R(130,370),a:40,hp:9e9,p:0,v:150*G,r:34})}bstep(d,G)}fe=fe.filter(q=>!q.w);ku=ku.filter(q=>!q.w&&q.x<W+40);bo=bo.filter(q=>!q.w)},
 fern(){const o=cx;cx=s;himmel(1,.0,150);cx=o;al(.5,()=>{for(let i=0;i<9;i++){const u=((i*217-s*(.8+i%3*.35))%(W+400)+W+400)%(W+400)-200,v=60+i*57%430;for(let j=0;j<4;j++)dot(u+j*44,v+Math.sin(j*2+i)*10,40-j*4,i%2?'#160c44':'#20124e')}})},
 hinten(){for(const q of fe)if(q.t==='h'){if(q.z<.8)al(.35+.35*Math.sin(T*30),()=>{g.fillStyle='#ff5a7a';g.fillRect(q.x-16,q.un?200:-60,32,320)});else nhand(q.x,q.y,q.un?Math.PI:0,1.15)}
  for(const q of fe){if(q.t==='l')ling(q.x,q.y+22,T+q.p,{d:-1,wach:q.fl>0});if(q.t==='s'){gl(q.x,q.y,60,'#ffd76b',.8);star(q.x,q.y,20+Math.sin(T*6)*2,9,5);fill('#fff3b0');ink('#c98a2a',3)}if(q.t==='k')splitter(q.x,q.y,T);if(q.t==='m')motte(q);if(q.t==='r'){g.save();g.translate(q.x,q.y);g.rotate(Math.sin(T+q.y0)*.1);gl(0,0,100,'#a03fff',.4);for(let i=0;i<7;i++){const w=i*TAU/7+T*.4;dot(Math.cos(w)*28,Math.sin(w)*28,30,'#7a3fd0');dot(Math.cos(w)*28,Math.sin(w)*28,27,q.fl>0?'#5a2fa0':NA)}for(const u of[-18,18]){g.beginPath();g.ellipse(u,-4,9,11,0,0,TAU);fill(PINK);dot(u-3,-2,4,NA)}g.beginPath();g.moveTo(-20,20);for(let i=0;i<5;i++)g.lineTo(-14+i*8,i%2?20:12);ink(PINK,3);g.restore()}}
  if(boss){al(boss.neb?.35:1,()=>nhand(boss.x,boss.y,Math.PI/2,2,{zu:boss.st==='schlag'||boss.st==='z',knoten:1}));if(boss.st==='z')al(.4+.4*Math.sin(T*28),()=>{g.fillStyle='#ff5a7a';g.fillRect(0,boss.y-34,boss.x-60,68)})}},
 vorn(){for(const q of ku){gl(q.x,q.y,18,'#ffb04a',.8);g.beginPath();g.ellipse(q.x,q.y,11,4,0,0,TAU);fill('#fff0b8')}for(const q of bo){gl(q.x,q.y,24,PINK,.8);dot(q.x,q.y,8,NA);dot(q.x,q.y,5,PINK)}if(p.weg||inv>0&&(T*14|0)%2&&!calm)return;const b=Math.sin(T*3)*3;karasu(x,y+b,1,.72,{f,gut:1,rot:cl(vy/1400,-.2,.2)});g.save();g.translate(x-10,y-12+b);g.scale(.8,.8);figure(dress({x:0,y:0,h:52,ground:true,run:.01,pose:0,combo:0}));g.restore();flamme(x+40,y-34+b,.62+pw*.12,T,1)},
 schatten(){},hud(){if(boss){const w=Math.min(320,W*.5);messer(boss.hp/100,'Die Faust der Nacht',PINK)}else messer((a+Math.min(1,t/DAU[Math.min(a,2)]))/3.0,'Durch den Sturm','#b9a2ff')}};
 function schuss(u,v,w,k){bo.push({x:u,y:v,vx:Math.cos(w)*k,vy:Math.sin(w)*k})}
 function weh(){if(!treffer())return;pw=Math.max(1,pw-1);puff(x,y,10);if(hp<=0)sturz('aus')}
 function motte(q){g.save();g.translate(q.x,q.y);gl(0,0,64,'#a03fff',.5);const w=Math.sin(T*18+q.y0);for(const u of[-1,1]){g.beginPath();g.moveTo(0,0);g.bezierCurveTo(-8,u*20,14+w*8,u*62,40,u*(44+w*8));g.bezierCurveTo(44,u*20,20,u*8,0,0);fill(q.fl>0?'#5a2fa0':'#1d1048');ink(LILA,3);dot(24,u*30,7,PINK);dot(24,u*30,3.4,NA)}g.beginPath();g.ellipse(2,0,20,11,0,0,TAU);fill(NA);ink(LILA,3);for(const u of[-4,4])dot(-10,u,3,PINK);g.beginPath();g.moveTo(-14,-6);g.quadraticCurveTo(-26,-20,-34,-18);g.moveTo(-14,6);g.quadraticCurveTo(-26,20,-34,18);ink(LILA,2.4);g.restore()}
 function bstep(d,G){const b=boss,H0=W-Math.min(170,W*.22);b.z-=d;b.fl-=d;
  if(b.st==='an'){b.x=mix(b.x,H0,d*2.5);if(b.z<=0){b.st='frei';b.z=1.4;b.n=0}}else if(b.st==='frei'){b.x=mix(b.x,H0,d*3);b.y=cl(b.y+cl(y-b.y,-1,1)*(130+b.n*4)*d,110,420);if(b.z<=0){b.n++;if(b.n%3===2){b.st='f';b.z=.5}else{b.st='z';b.z=.75;sfx('raun')}}}
  else if(b.st==='z'){if(b.z<=0){b.st='schlag';b.z=.5;b.vx=-1250;sfx('boss');shk=.2}}else if(b.st==='schlag'){b.x=Math.max(b.x+b.vx*G*d,W*.16);if(b.z<=0){b.st='ruhe';b.z=1.15}}else if(b.st==='ruhe'){if(b.z<=0){b.st='frei';b.z=b.hp<50?.8:1.3}}
  else if(b.st==='f'){if(b.z<=0){const n=b.hp<50?9:7;for(let i=0;i<n;i++)schuss(b.x-50,b.y,Math.PI+(i-(n-1)/2)*.2,250*Math.max(.8,G));sfx('dash');if(b.hp<50&&!b.dop){b.dop=1;b.z=.55}else{b.dop=0;b.st='frei';b.z=1.3}}}
  /* Beim Zurückziehen ist sie nur Nebel */b.neb=b.st==='frei'&&b.x<H0-110;if(!b.neb&&Math.hypot((b.x-x)*.8,b.y-y)<62)weh();for(const u of ku)if(!u.w&&u.x>b.x-70&&u.x<b.x+60&&Math.abs(u.y-b.y)<58){u.w=1;if(Math.abs(u.y-b.y)<46){b.hp--;b.fl=.08;if(b.hp%6===0){sfx('spark',4);funken(b.x-20,b.y,4,PINK,160)}}}
  if(b.hp<=0&&!war.z){war.z=1;bo.length=ku.length=0;for(let i=0;i<4;i++)puff(b.x+R(-60,60),b.y+R(-40,60),20);sfx('win');shk=.6;boss=null;co(function*(){Z.mus='c';yield 1;yield rede([['karasu','Da oben! Ich sehe ihre Augen! Yoru! YORU! Ich bin es!'],['nie','… Wer ruft da? Niemand ruft mich. Niemand hat mich je gerufen.']]);sfx('boss3');shk=1;fl=calm?0:.6;yield .4;yield rede([['karasu','Der Himmel bricht! Kind, spring! SPRING!']]);next()})}}}};
/* ---------- Szene 23: Der Himmel zerbricht, und du fällst mittendurch ---------- */
SZ[22]={n:'Der fallende Himmel',mk(){
 const CP=[0,8600,17600],LANG=27000,PY=Math.min(150,vt()+vh()*.3);let s=0,V=0,x=0,vx=0,ob=[],li=[],sp=[],n=0,ck=0,kr=1,auf=0,ende=0,war={};const B=()=>Math.min(300,W/2-22);
 const bau=ab=>{ob=[];li=[];const r=rng(77),b=B();let z=900,u=0,last=-1;while(z<LANG-900){const A=z<CP[1]?0:z<CP[2]?1:2;let q=Math.floor(r()*(A?5:3));if(q===last)q=(q+1)%(A?5:3);last=q;const w=[205,225,240][A]*b/300+30;
   if(q===0){u=cl(u+(r()*2-1)*w,-b+66,b-66);ob.push({t:'w',z,x:u,l:[62,57,52][A]});li.push({z:z-70,x:u},{z,x:u},{z:z+70,x:u})}
   if(q===1){ob.push({t:'d',z:z+40,x:0,l:Math.min(150,b*.52),w:r()<.5?1.5:-1.5,p:r()*6});u=(r()<.5?-1:1)*(b-44);li.push({z:z+40,x:u})}
   if(q===2){for(let i=0;i<3;i++){const v=cl(u+(r()*2-1)*w*.7,-b+50,b-50);ob.push({t:'s',z:z+i*150-60,x:v>0?v-118:v+118,l:44,m:A?26:0,p:r()*6});u=v;li.push({z:z+i*150-60,x:u})}z+=240}
   if(q===3){const h=r()<.5?-1:1;ob.push({t:'h',z,h});u=-h*b*.55;li.push({z:z-60,x:u},{z,x:u},{z:z+60,x:u})}
   if(q===4){const h=r()<.5?-1:1;ob.push({t:'h',z,h},{t:'h',z:z+330,h:-h});li.push({z,x:-h*b*.55},{z:z+330,x:h*b*.55});u=h*b*.55;z+=330}
   z+=[440,430,430][A]+r()*70}
  ob=ob.filter(o=>o.z>ab+620);li=li.filter(o=>o.z>ab+450);sp=[[4300,-.84],[13200,-.72],[22800,0]].map(([z,u],i)=>({z,x:u*b,i})).filter(q=>q.z>ab)};
 const start=k=>{ck=k;s=CP[k];x=vx=0;V=300;kr=1;hp=3;bau(s)},Y=z=>PY+z-s;
 return{get test(){return{s,x,ob,li,sp,ck,kr,LANG,B,hp,ende}},eigen:1,nd:1,herz:3,w:1e9,mus:'t',tu:1,get cam(){return[W/2,0]},
 auf(){p=mkP(W/2,PY);hb.on=false;start(0);co(function*(){Z.offen=1;yield .7;yield rede([['kasa','Huiii! Was für ein Wind! Ich wollte nur mal schauen, wohin ihr geht!'],['hibi','Kasa! Du bist ein Schirm! Du kannst uns bremsen!'],['kasa','Ich kann WAS? … Oh! Ja! Kann ich!']]);tipp('Links und rechts: lenken. Pfeil hoch: Kasa aufspannen und langsamer fallen',7)})},
 neu(){start(ck)},
 step(d){if(ende){ende+=d;s+=V*d;V=mix(V,120,d);x=mix(x,0,d);return}if(p.weg)return;if(Z.co){s+=220*d;for(const o of[...ob,...li,...sp])o.z+=220*d;return}const h=(K.right|0)-(K.left|0),b=B();auf=K.up&&kr>0&&!(kr<.15&&!auf)?1:0;kr=cl(kr+(auf?-.42:.2)*d,0,1);const zv=auf?235:K.down?640:[415,445,470][ck];V=mix(V,zv,d*(auf?7:3));s+=V*d;vx+=(h*430-vx)*d*7;x+=vx*d;if(Math.abs(x)>b){x=cl(x,-b,b);vx*=-.2}p.x=W/2+x;p.y=PY+26;
  for(const o of ob){const y=o.z-s;/* 0 heißt: auf deiner Höhe */if(o.t==='s'&&o.m)o.dx=Math.sin(T*2+o.p)*o.m;if(o.t==='h'){o.u=y<430?cl((o.u||0)+d*2.6,0,1):0}if(y>70||y<-70)continue;const u=o.x+(o.dx||0);let t=0;
   if(o.t==='w')t=Math.abs(y)<30&&Math.abs(x-o.x)>o.l-9;if(o.t==='s')t=Math.hypot(x-u,y)<o.l+13;if(o.t==='d'){const a=T*o.w+o.p,k=cl(x*Math.cos(a)-y*Math.sin(a),-o.l,o.l);t=Math.hypot(x-Math.cos(a)*k,-y-Math.sin(a)*k)<25;}if(o.t==='h'&&o.u>.5)t=Math.abs(y)<30&&(o.h<0?x<b*.12*o.u+0:x>-b*.12*o.u);
   if(t&&treffer()){puff(p.x,p.y,10);vx=(o.t==='w'?(x>o.x?-1:1):o.t==='h'?-o.h:(x>=u?1:-1))*260;if(hp<=0){sturz('aus');return}}}
  for(const l of li)if(!l.w&&Math.abs(l.z-s)<18&&Math.abs(l.x-x)<44){l.w=1;n++;sfx('spark',n%12);kr=Math.min(1,kr+.05);funken(p.x,PY,5,'#cfe8ff',140)}for(const l of sp)if(!l.w&&Math.abs(l.z-s)<24&&Math.abs(l.x-x)<50){l.w=1;fund(l.i,p.x,PY)}
  ob=ob.filter(o=>o.z>s-600);li=li.filter(o=>o.z>s-500);for(let k=1;k<3;k++)if(s>CP[k]&&ck<k){ck=k;hp=3;wort(p.x,PY-70,'Alle Herzen zurück!','#7ff0d2');sfx('win')}
  for(const[a,w,t]of[[1500,'kasa','Regen! Ist das Regen? Nein. Das sind Sterne.'],[8900,'hibi','Da sind ihre Hände! Sie sucht nach uns!'],[14000,'kasa','Ich bin ein guter Schirm. Ich bin ein sehr guter Schirm.'],[18200,'hibi','Es wird wärmer. Merkst du das?'],[24500,'hibi','Das hier … ist ihr Herz.']])if(s>a&&!war[a]){war[a]=1;if(s<a+500)Z.sag={w,t,l:3.4}}if(Z.sag&&(Z.sag.l-=d)<=0)Z.sag=null;
  if(s>LANG){ende=.01;co(function*(){yield 1.6;yield rede([['kasa','Wir landen! Ganz sanft! Hast du gesehen, wie ich das gemacht habe?'],['hibi','Pssst. Sie ist hier.']]);next()})}},
 fern(){const t=vt(),h=vh(),k=cl(s/LANG,0,1);g.fillStyle=lin(0,t,0,H,[mc('#0a0830','#2a1048',k),mc('#1a1458','#5a1f6a',k),mc('#2a1a6a','#a03f7a',k)]);g.fillRect(0,t,W,h);for(let i=0;i<60;i++){const f=.25+seedQ(i+1,3)*.7,y=t+(((i*97.3-s*f)%(h+80))+h+80)%(h+80)-40;al(.3+.5*f,()=>{g.fillStyle='#cfe0ff';g.fillRect((i*137.5)%W,y,1.6,8+V*.03*f)})}
  for(let i=0;i<12;i++){const f=.35+seedQ(i+2,5)*.4,y=t+(((i*211-s*f)%(h+300))+h+300)%(h+300)-150,u=(i*173)%W;al(.28,()=>{g.save();g.translate(u,y);g.rotate(i+T*.2);poly(-40,-20,10,-44,46,-6,20,34,-30,26);fill('#3a2f8c');ink('#8f9af0',2);g.restore()})}},
 hinten(){const b=B(),m=W/2,t=vt();for(const q of[-1,1]){g.beginPath();g.moveTo(m+q*(b+18),t);for(let y=Math.floor(t/60)*60;y<H+140;y+=30){const k=Math.floor((y+s)/30);g.lineTo(m+q*(b+14+seedQ(k,3)*16),y-(s%30))}g.lineTo(m+q*(b+18),H+160);g.lineTo(m+q*W,H+160);g.lineTo(m+q*W,t);g.closePath();fill('#0d0830');ink('#5a48b0',3)}
  for(const l of li)if(!l.w){const y=Y(l.z);if(y<t-20||y>H+30)continue;gl(m+l.x,y,26,'#8fd8ff',.8);star(m+l.x,y,8,3.4,4);fill('#fff')}for(const l of sp)if(!l.w){const y=Y(l.z);if(y>t-40&&y<H+40)splitter(m+l.x,y,T)}
  for(const o of ob){const y=Y(o.z);if(y<t-160||y>H+170)continue;if(o.t==='w')for(const q of[-1,1]){const u=m+o.x+q*o.l,e=m+q*(b+20);g.beginPath();g.moveTo(u,y-6);for(let i=1;i<6;i++)g.lineTo(mix(u,e,i/5),y-20-(i%2)*9);g.lineTo(e,y+18);for(let i=5;i>0;i--)g.lineTo(mix(u,e,i/5),y+16+(i%2)*10);g.closePath();fill('#3a2f8c');ink('#a8b4ff',3)}
   if(o.t==='s'){const u=m+o.x+(o.dx||0);g.save();g.translate(u,y);g.rotate(o.p+T*.6);gl(0,0,70,'#5a48ff',.3);poly(-40,-22,-6,-46,34,-28,46,10,14,42,-32,32);fill('#3a2f8c');ink('#a8b4ff',3);g.beginPath();g.moveTo(-6,-46);g.lineTo(4,0);g.lineTo(46,10);g.moveTo(4,0);g.lineTo(-32,32);ink('#6a5ad0',2.4);g.restore()}
   if(o.t==='d'){const a=T*o.w+o.p;g.save();g.translate(m+o.x,y);g.rotate(a);rr(-o.l,-11,o.l*2,22,8);fill('#4a2a8a');ink(PINK,3);dot(0,0,15,'#ffd76b');dot(0,0,9,'#3a1a80');g.restore()}
   if(o.t==='h'){const u=o.u||0;if(u<.5)al(.4+.4*Math.sin(T*28),()=>{g.fillStyle='#ff5a7a';g.fillRect(o.h<0?m-b:m,y-22,b,44)});if(u>0)nhand(m+mix(o.h*(b+90),-o.h*b*.04,ea(u)),y,o.h<0?-Math.PI/2:Math.PI/2,1.05)}}},
 vorn(){if(p.weg||inv>0&&(T*14|0)%2&&!calm)return;const X=W/2+x;g.save();g.translate(X,PY);g.rotate(cl(vx/1500,-.25,.25));if(auf||Z.co){/* Kasa offen */g.save();g.translate(0,-34);g.beginPath();g.moveTo(0,-38);g.lineTo(6,24);ink('#22112c',6);ink('#a8744a',3.6);g.beginPath();g.moveTo(-58,-6);g.quadraticCurveTo(0,-88,58,-6);for(let i=0;i<4;i++)g.quadraticCurveTo(43-i*29,-20,29-i*29,-6);g.closePath();fill('#a8475a');ink('#22112c',3);for(const u of[-29,0,29]){g.beginPath();g.moveTo(0,-50);g.quadraticCurveTo(u*.9,-34,u,-7);ink('#7a2a4a',2)}dot(6,-30,9,'#22112c');dot(6,-30,7.4,'#fff3e2');dot(8,-28,3.4,'#22112c');g.restore()}else{g.save();g.translate(-13,-6);g.rotate(.5);g.beginPath();g.moveTo(-7,16);g.quadraticCurveTo(-11,-20,0,-34);g.quadraticCurveTo(11,-20,7,16);g.closePath();fill('#a8475a');ink('#22112c',2.6);dot(1,-6,5,'#fff3e2');dot(2,-5,2.4,'#22112c');g.restore()}figure(dress({x:0,y:26,h:52,ground:false,vy:auf?-60:200,run:T*4,pose:null,combo:0}));g.restore();flamme(X+34,PY-20+Math.sin(T*5)*4,.72,T,1);
  if(kr<1){rr(X-26,PY+38,52,8,4);fill('#1a0c2ecc');rr(X-25,PY+39,Math.max(4,50*kr),6,3);fill(kr<.2?'#ff5a6a':'#ff9ab0')}if(Z.sag)blase(Z.sag.t,X+(Z.sag.w==='kasa'?-20:40),PY-86,Z.sag.w==='kasa'?'#ffd0dc':'#ffe9b0')},
 hud(){if(!ende)messer(s/LANG,'Der fallende Himmel','#a8b4ff')}}}};
/* ---------- Szene 24: Yoru ---------- */
SZ[23]={n:'Yoru',sp:0,mk(){
 const F=430,WD=960,so=[{x:-400,y:F,w:1760,h:600,k:'boden'}],pl=[{x:96,y:322,w:140},{x:724,y:322,w:140}],GL=[[210,62],[390,67],[570,69],[750,74]].map(([x,t],i)=>({x,y:282,t,i,c:TF[[0,1,2,3][i]],h:0}));
 let ph=0,ha=[],we=[],tl=0,mu=0,n=0,war={},at=0,az=2,tr=[],st=[],lied=[],pos=0,zeig=0,runde=0,fehl=0,gut=0,ta=0,ny=165,vh0=0,wdir=0,dk=0,weint=0,auge=1;const NOT=[4,8];
 const start=k=>{ph=k;ha=[];we=[];tr=[];st=[];n=0;mu=0;tl=1.4;at=0;az=1.6;wdir=0;hp=4;zeig=0;war.k=1;if(k===2){war.k=1;runde=0;co(function*(){yield*vorspiel(0)})}};
 const ton=(q,v=1)=>{q.h=1;if(A){const t=A.currentTime,f=mid(q.t);tone(t,f,1.7,.22*v,'sine');tone(t,f*2.01,1,.08*v,'sine');tone(t,f*2.76,.7,.05*v,'sine')}};
 const vorspiel=function*(k,noch){runde=k;if(!noch){lied=[];while(lied.length<[4,5,7][k]){const q=Math.floor(R(0,4));if(lied.length<2||q!==lied[lied.length-1]||q!==lied[lied.length-2])lied.push(q)}}pos=0;zeig=1;tr=[];yield .6;for(const q of lied){ton(GL[q]);funken(GL[q].x,GL[q].y,6,GL[q].c,120);yield fehl>1?.8:.56}zeig=0;tl=1.2;Z.co=null};
 return{get test(){return{ph,ha,we,tr,st,n,at,az,wdir,lied,pos,zeig,runde,GL,war,gut}},w:WD,so,pl,mus:'c',herz:4,v:310,nd:1,camY:()=>0,/* am Handy müssen alle vier Sterne im Bild sein */get cam(){return ph===2&&W<960?[480,null]:null},
 auf(){p=mkP(120,F);karaGut=1;co(function*(){auge=0;yield geh(330);yield .6;for(let i=0;i<30;i++){auge=(i+1)/30;yield .03}sfx('boss3');shk=.5;yield rede([['nie','Du. Das Kind mit der kleinen Flamme.'],['nie','Ihr habt so viele Lichter da unten. So viele. Und keines davon war für mich.'],{q:['Wir wollen mit dir reden!','Hab keine Angst!'],r:[[['nie','Reden. Tausend Jahre lang wollte niemand reden.']],[['nie','ICH? Angst? Ich BIN das, wovor ihr Angst habt!']]]},['nie','Ich habe Hunger. Ich habe immer Hunger. Und es hört nicht auf!'],['hibi','Sie hört uns nicht. Es ist zu laut in ihr. Wir müssen sie erst zur Ruhe bringen!']]);Z.mus='y';start(0);tipp('Spring über die Hände. Wenn eine liegen bleibt: drauf auf den Knoten!',8)})},
 neu(){start(ph)},
 step(d){vh0=vh0;ny=165+Math.sin(T*.9)*8;for(const q of GL)q.h=Math.max(0,q.h-d*1.6);if(gut<1&&war.gut)gut=Math.min(1,gut+d*.4);dk+=((ph===2&&!war.gut?1:0)-dk)*d*2;if(!war.k||Z.co||p.weg||war.aus){vh0=p.vy;return}[p1,p2,p3][ph](d);
  for(const w of we){w.x+=w.d*(330+ph*20)*d;if(p.y>F-18&&Math.abs(w.x-p.x)<22)aua(w.d);if(w.x<-40||w.x>WD+40)w.w=1}we=we.filter(w=>!w.w);vh0=p.vy},
 fern(){leere(1);if(gut>0)al(gut,()=>himmel(1,.12,200));const y=vt();nacht(W/2+(480-cx-W/2)*.5,Math.max(ny,vt()+130)-cy*.3,.92+.05*Math.sin(T),{a:auge*(1-gut*.25),m:mu,gut,weint:weint||ph===2,bx:cl((p.x-480)/300,-1,1)})},
 hinten(){g.fillStyle=mc('#20124e','#1d2a5a',gut);g.fillRect(-500,F,2000,600);g.fillStyle=mc('#8f7ae0','#a8c0ff',gut);g.fillRect(-500,F,2000,8);for(let x=-490;x<1460;x+=70){rr(x,F+18,60,20,4);fill(mc('#2c1a66','#26386e',gut))}
  if(ph===2||war.gl)for(const q of GL){const s=q.h>0?Math.sin(q.h*26)*.24*q.h:0;if(q.h>0)gl(q.x,q.y-14,130*q.h+30,q.c,q.h);g.save();g.translate(q.x,q.y-60);g.rotate(s);g.beginPath();g.moveTo(0,-1400);g.lineTo(0,12);ink('#5a48a0',3);star(0,40,30,14,5,0);fill(mc(mc(q.c,'#1a1638',.42),q.c,Math.max(q.h,gut)));ink('#12102e',3.4);pfl(0,40,q.i,.62);fill('#12102e');g.restore()}},
 mitte(){for(const h of ha){if(h.t==='s'){if(h.st==='an')al(.4+.4*Math.sin(T*26),()=>{g.beginPath();g.ellipse(h.x,F+4,52,10,0,0,TAU);ink('#ff5a7a',5)});nhand(h.x,h.y,0,1.15)}else{if(h.st==='an')al(.35+.35*Math.sin(T*26),()=>{g.fillStyle='#ff5a7a';g.fillRect(0,F-40,WD,38)});nhand(h.x,F-24,h.d>0?-Math.PI/2:Math.PI/2,1.05,{knoten:h.st==='lieg'?1:0,zu:h.st==='zieh'?1:0})}}
  for(const w of we)al(cl(Math.min(w.x,WD-w.x)/60,0,1),()=>{g.save();g.translate(w.x,F);g.scale(w.d,1);g.beginPath();g.moveTo(-26,0);g.quadraticCurveTo(-2,-10,8,-34);g.quadraticCurveTo(12,-14,24,0);g.closePath();fill(NA);ink(PINK,3);g.restore()});
  for(const q of st){gl(q.x,q.y,44,'#ffd76b',.8*Math.min(1,q.l));al(q.l<1.2&&(T*9|0)%2?.3:1,()=>{star(q.x,q.y+Math.sin(T*4+q.x)*3,14,6,5);fill('#fff3b0');ink('#c98a2a',2.6)})}
  for(const q of tr){if(q.k==='t'){gl(q.x,q.y,30,'#8fb8ff',.7);g.beginPath();g.moveTo(q.x,q.y-20);g.quadraticCurveTo(q.x+14,q.y+2,q.x,q.y+11);g.quadraticCurveTo(q.x-14,q.y+2,q.x,q.y-20);fill('#bfd8ff');ink('#4a6ad0',2.4)}else{g.save();g.translate(q.x,q.y);g.rotate(q.r);if(q.a){rr(-16,-11,32,22,4);fill('#7a4a8a')}else{poly(-16,10,-10,-12,12,-12,18,10);fill('#4a5a9a')}ink('#0a0420',3);g.restore()}}},
 vorn(){if(wdir)al(.35,()=>{for(let i=0;i<22;i++){const s=i%2?1:-1,q=((T*(1.1+i%4*.2)+i*.37)%1),x=480+s*(1-q)*560,y=160+(i*47%280);g.beginPath();g.moveTo(x,y);g.lineTo(x+s*(40+20*(1-q)),y+4);ink('#d0b8ff',2.4)}})},
 schatten(){if(dk<.02)return;const l=[[p.x,p.y-26,170,.9],[hb.x,hb.y,170,1],[480,ny+40,190,.8]];for(const q of GL)l.push([q.x,q.y-20,70+130*q.h,.75+.25*q.h]);for(const q of tr)l.push([q.x,q.y,60,.9]);dunkel(.62*dk*(1-gut),l)},
 hud(){const y=ob()+20;if(!war.k||war.gut)return;txt(war.name?'Yoru':'???',W/2,y,20,'#ffb0e0','center');for(let i=0;i<3;i++){star(W/2-28+i*28,y+20,11,5,5);fill(i<3-ph?'#ffd76b':'#2a2450');ink('#12102e',2.4)}if(ph<2)txt(ph?n+' von '+NOT[1]+' Lichtern':n+' von '+NOT[0]+' Händen',W-18,ob()+26,17,'#ffe9b0','right');else if(!Z.co)for(let i=0;i<lied.length;i++){const x=W/2+(i-(lied.length-1)/2)*30,v=y+52;dot(x,v,10,'#12102e');dot(x,v,7,i<pos?GL[lied[i]].c:'#3a3560')}}};
 /* 1: die Hände */
 function p1(d){tl-=d;if(tl<=0){const k=at++%6,z=n>1;if(k===2||k===5){const e=p.x<480?-1:1;ha.push({t:'w',st:'an',z:z?.62:.75,d:-e,x:e>0?WD+30:-30});tl=z?3.2:3.6}else{ha.push({t:'s',st:'an',z:z?.6:.72,x:cl(p.x+p.vx*.25,50,WD-50),y:60});tl=z?.85:1.15}}
  for(const h of ha){h.z-=d;if(h.t==='s'){if(h.st==='an'){h.y=60-Math.max(0,h.z)*60;if(h.z<=0)h.st='ab'}else if(h.st==='ab'){h.y+=1500*d;if(Math.abs(h.x-p.x)<46&&Math.abs(h.y-(p.y-26))<58)aua(Math.sign(p.x-h.x)||1);if(h.y>=F-26){h.y=F-26;h.st='lieg';h.z=.55;shk=.3;sfx('drum');staub(h.x,F,12,'#8f7ae0');we.push({x:h.x+30,d:1},{x:h.x-30,d:-1})}}else if(h.st==='lieg'){if(h.z<=0)h.st='hoch'}else{h.y-=900*d;if(h.y<-260)h.w=1}}
   else{if(h.st==='an'){if(h.z<=0){h.st='zieh';sfx('dash')}}else if(h.st==='zieh'){h.x+=h.d*620*d;if(Math.abs(h.x-p.x)<42&&p.y>F-44)aua(h.d);if(h.d>0?h.x>WD-300:h.x<300){h.st='lieg';h.z=1.9;shk=.15}}else if(h.st==='lieg'){if(p.vy>0&&Math.abs(h.x-p.x)<60&&p.y>F-74&&p.y<F-6&&inv<=0||p.vy>0&&Math.abs(h.x-p.x)<60&&p.y>F-74&&p.y<F-30){p.vy=-680;p.j=1;p.fly=1;h.st='weg';n++;sfx('win');sfx('drum');shk=.3;funken(h.x,F-30,26,PINK,280);puff(h.x,F,14);wort(h.x,F-90,n+' von '+NOT[0],'#ffe9b0');if(n>=NOT[0])return weiter1()}else if(h.z<=0)h.st='weg'}else{h.x-=h.d*760*d;if(h.x<-260||h.x>WD+260)h.w=1}}}ha=ha.filter(h=>!h.w)}
 /* 2: sie atmet ein */
 function p2(d){az-=d;if(!wdir&&az<=0){wdir=1;az=3.6;war.tz=0;sfx('raun');for(const q of st)q.l=Math.min(q.l,1)}else if(wdir&&az<=0){wdir=0;az=3.1;const k=3;for(let i=0;i<k;i++)st.push({x:cl(R(60,WD-60),60,WD-60),y:R(150,250),v:0,l:4.4,b:Math.random()<.35?300:F-22});sfx('bell')}mu+=((wdir?1:0)-mu)*d*6;
  if(wdir){const k=Math.sign(480-p.x);p.x=cl(p.x+k*(p.gr?172:205)*d,14,WD-14);if(Math.abs(p.x-480)<40)aua(p.d*-1||1),p.x+=(p.x<480?-1:1)*60;war.tz-=d;if(war.tz<=0){war.tz=.62-.012*n;const s=Math.random()<.5?1:-1,u=Math.random();tr.push({x:s>0?-30:WD+30,y:u<.72?F-20:F-92,vx:s*(360+n*8),r:0,a:u<.4?1:0})}}
  else if((tl-=d)<=0&&az>1){tl=1.5;ha.push({t:'s',st:'an',z:.7,x:cl(p.x+p.vx*.25,50,WD-50),y:60})}
  for(const q of tr){q.x+=q.vx*d;q.r+=q.vx*d*.02;if(Math.abs(q.x-480)<150)q.y-=260*d;if(q.y<ny+40)q.w=1;if(Math.abs(q.x-p.x)<27&&Math.abs(q.y-(p.y-p.h/2))<36){q.w=1;aua(Math.sign(q.vx));if(n>0){n--;wort(p.x,p.y-80,'Ein Licht verloren','#ff9a9a',17)}}}tr=tr.filter(q=>!q.w);
  for(const q of st){q.v+=300*d;q.y=Math.min(q.b,q.y+q.v*d);q.l-=d;if(Math.hypot(q.x-p.x,q.y-(p.y-26))<40){q.l=0;n++;sfx('spark',n);funken(q.x,q.y,14);wort(q.x,q.y-40,n+' von '+NOT[1],'#ffe9b0');if(n>=NOT[1])return weiter2()}}st=st.filter(q=>q.l>0);
  for(const h of ha){h.z-=d;if(h.st==='an'){h.y=60-Math.max(0,h.z)*60;if(h.z<=0)h.st='ab'}else if(h.st==='ab'){h.y+=1500*d;if(Math.abs(h.x-p.x)<46&&Math.abs(h.y-(p.y-26))<58)aua(Math.sign(p.x-h.x)||1);if(h.y>=F-26){h.y=F-26;h.st='lieg';h.z=.4;shk=.25;sfx('drum');we.push({x:h.x+30,d:1},{x:h.x-30,d:-1})}}else if(h.st==='lieg'){if(h.z<=0)h.st='hoch'}else{h.y-=900*d;if(h.y<-260)h.w=1}}ha=ha.filter(h=>!h.w)}
 /* 3: das Lied des alten Tores, im Dunkeln, während sie weint */
 function p3(d){if(zeig)return;tl-=d;if(tl<=0){tl=[1.15,.95,.8][runde];tr.push({k:'t',x:Math.random()<.55?cl(p.x+R(-40,40),20,WD-20):R(40,WD-40),y:ny+30,v:120})}for(const q of tr){q.v+=420*d;q.y+=Math.min(q.v,420)*d;if(q.y>F-6){q.w=1;for(let i=0;i<5;i++)teil(q.x,F-4,{vx:R(-90,90),vy:R(-160,-50),c:'#bfd8ff',z:3,l:.4,gr:600})}else if(Math.abs(q.x-p.x)<20&&Math.abs(q.y-(p.y-p.h/2))<34){q.w=1;aua(0)}}tr=tr.filter(q=>!q.w);
  for(const q of GL){if(p.vy<0&&vh0<0&&Math.abs(p.x-q.x)<38&&p.y-p.h<q.y+6&&p.y-p.h>q.y-34&&q.z!==1){p.vy=60;q.z=1;ton(q);if(q.i===lied[pos]){pos++;funken(q.x,q.y,10,q.c);if(pos===lied.length){sfx('win');tr=[];fehl=0;if(runde<2)co(function*(){yield .7;yield rede(runde?[['nie','Hör nicht auf. Bitte. Hör nicht auf!']]:[['nie','Dieses Lied … Woher … kennst du dieses Lied?']]);yield*vorspiel(runde+1)});else finale();return}}else{fehl++;pos=0;sfx('crack');shk=.15;co(function*(){yield .5;yield rede([['hibi',fehl>2?'Ich singe langsamer mit. Schau auf die Sterne!':'Fast! Hör noch einmal hin!']]);yield*vorspiel(runde,1)});return}}if(p.gr)q.z=0}}
 function weiter1(){ha=[];we=[];inv=2;co(function*(){shk=.5;sfx('boss3');yield .8;yield rede([['nie','AU! Warum tust du das? Warum tun mir immer alle weh?'],{q:['Entschuldige!','Dann hör uns zu!'],r:[[['nie','Ent… schuldige? Das Wort habe ich vergessen.']],[['nie','NEIN! Ich will nichts mehr hören! Ich will nur, dass es aufhört!']]]}]);start(1);tipp('Sie atmet ein! Lauf gegen den Wind. Danach fallen Lichter: sammle sie',7)})}
 function weiter2(){ha=[];we=[];tr=[];st=[];wdir=0;mu=0;inv=2;co(function*(){for(let i=0;i<20;i++){mu=0;yield .02}yield rede([['hibi','Yoru! Das sind DEINE Sterne! Schau doch, sie leuchten für dich!'],['nie','Es ist so dunkel hier drin. Warum ist es so dunkel?'],['hibi','Sie weint. Kind, das Lied! Das Lied vom alten Tor! Sie hat es früher gekannt!']]);Z.mus='g';war.gl=1;start(2);tipp('Spiel das Lied nach. Spring von unten gegen die Sterne',6)})}
 function finale(){let w=-1;war.gl=1;tr=[];co(function*(){yield 1;yield rede([['nie','Früher … hat jemand dazu meinen Namen gesungen.'],['nie','Ich habe ihn vergessen. Ich habe so lange gewartet, dass ich meinen eigenen Namen vergessen habe.'],['hibi','Jetzt! Ruf sie!']]);while(w!==1){yield rede([{q:['Yuro!','YORU!','Ruyo!'],r:[[['nie','Nein … nein, so hieß ich nicht …']],[],[['nie','Nein … nein, so hieß ich nicht …']]],f:i=>{w=i}}])}
  war.gut=1;war.name=1;Z.mus='0';sfx('por');sfx('bell');fl=calm?0:.8;shk=.5;for(let i=0;i<5;i++)funken(R(100,WD-100),R(100,300),26,['#ffd76b','#8fd8ff','#ff8fb0','#7ff0d2','#b9a2ff'][i],360);yield 2.4;Z.mus='z';yield rede([['yoru','Yoru. Ich heiße … Yoru.'],['yoru','Da unten. Da stehen ja alle. Sie haben die Fenster auf. Sie … winken?'],['hibi','Sie rufen dich! Hörst du? Die ganze Stadt!'],{q:['Guten Abend, Yoru.','Schön, dass du da bist.'],r:[[],[]]},['yoru','…'],['yoru','Guten Abend.']]);
  yield .6;for(let i=0;i<24;i++){funken(R(0,WD),R(0,260),3,'#fff3c8',160);yield .06}yield rede([['yoru','Eure Sterne. Eure Sonne. Wartet, ich gebe euch alles zu… AH!']]);Z.mus='c';sfx('boss3');sfx('raun');shk=.8;weint=1;for(let i=0;i<30;i++){gut=mix(gut,.3,.08);war.gut=0;yield .03}yield rede([['hibi','Yoru? Yoru! Was hast du?'],['kuro','Nein.'],['kuro','Die gehören MIR.'],['yoru','Er … Er war die ganze Zeit … in mir …']]);sfx('expl');fl=calm?0:1;shk=1;yield .5;next()})}}};
/* ---------- Szene 26: Guten Morgen ---------- */
SZ[25]={n:'Guten Morgen',sp:0,mk(){
 const F=430,LEN=4300;let ngt=1,so1=0,stern=0,war={},leu=0,titel=0,zug=0,gutn=1,auge=1,ls=0,li=[],finst=0,blick=0,dra=0,ds=0;const LX=[1000,1360,1720,2080,2440,2800,3160,3520];
 const WER=[[840,'volk','Die Sonne! Schaut doch, die SONNE!'],[1112,'gama','Quak! Der Fluss ist leer. Alle Sterne sind wieder nach Hause geschwommen.'],[1384,'mika','Du bist GEFLOGEN! Und GEFALLEN! Darf ich nächstes Mal mit?'],[1656,'fumi','Ich schreibe ihren Namen in alle Bücher zurück. Alle siebenhundert.'],[1928,'taro','Ich bin jetzt Lampenwächter. Ein ehrlicher Beruf! Ich habe sogar eine Mütze bekommen.'],[2200,'kasa','Es hat geregnet! Richtig geregnet! Mich hat jemand mitgenommen!'],[2472,'ito','Ein Mädchen hat mich gefunden. Wir schauen jeden Abend aus dem Fenster.'],[2744,'bunbu','Tee? Es ist noch genug für alle da.'],[3016,'hayato','Ich habe heute in den Spiegelsee geschaut. Da war ein Gesicht. Eigentlich ganz nett.'],[3288,'karasu','Sie lacht wieder. Weißt du, wie lange ich darauf gewartet habe?'],[3560,'kage','Ich gehe wieder vor ihr her und trage ihr das Licht. Jeden Abend. Wie früher.']];
 const mal=(w,x,d)=>{if(w==='volk'){leut(0,x-24,F,d,{jubel:1});leut(1,x+20,F,d,{hop:1})}if(w==='gama')gama(x,F,d,T);if(w==='mika')mika(x,F,d,T,{wink:1});if(w==='fumi')fumi(x,F,d,T,{buch:1});if(w==='taro'){taro(x,F,d,{steht:1});lat(x+d*26,F-40,.5,ngt>.4?1:.2)}if(w==='kasa')verg(0,x,F,d,T);if(w==='ito')verg(2,x,F,d,T,{knopf:1});if(w==='bunbu')verg(1,x,F,d,T);if(w==='karasu')karasu(x,F-40,d,1,{sitz:1,gut:1});if(w==='hayato')hayato(x,F,d,{ohne:1});if(w==='kage'){kage(x,F,d,{steht:1});lat(x+d*46,F-70,.8,1,'#ffb52e')}};
 return{get test(){return{war,ngt,stern,titel}},w:LEN,so:[{x:-500,y:F,w:LEN+1000,h:700,k:'boden'}],mus:'e',v:250,camH:2,camY:()=>-zug*420,
 auf(){karaGut=1;deckel=2;p=mkP(200,F);hb.on=true;hb.x=240;hb.y=F-90;co(function*(){yield 1.6;yield rede([['hibi','Schau mal, da oben. Sie sind alle wieder da. Bis auf einen.'],{q:['Musst du wirklich gehen?','Geh nach Hause, kleiner Stern.'],r:[[['hibi','Ich will ja auch bei dir bleiben. Aber Yoru hat so lange auf mich gewartet.']],[['hibi','Zu Hause … Das klingt schön. Und ein bisschen traurig.']]]},['hibi','Weißt du, was ich gelernt habe? Man muss gar nicht groß sein, um zu leuchten. Man muss nur jemanden haben, der hinsieht.'],{q:['Ich sehe jeden Abend hin.','Versprich, dass du blinkst!'],r:[[['hibi','Versprochen? Dann blinke ich. Zweimal. Das heißt: Ich hab dich lieb.']],[['hibi','Zweimal! Zweimal blinken heißt: Ich hab dich lieb.']]]},['hibi','Mach’s gut. Und danke, dass du mich aufgehoben hast.']]);
   hb.zu=[330,F-200];sfx('wing');yield 1.2;for(let i=0;i<60;i++){const k=io((i+1)/60);zug=k*.55;hb.zu=[mix(330,cx+W*.6,k),mix(F-200,cy+vt()+90,k)];teil(hb.x,hb.y,{vy:30,c:'#ffd76b',z:3,l:.9});yield .035}yield .5;hb.on=false;sfx('por');sfx('bell');fl=calm?0:.5;stern=1;yield 1;ls=T;yield 2.2;for(let i=0;i<50;i++){zug=.55*(1-io((i+1)/50));yield .03}yield .5;sfx('win');for(let i=0;i<100;i++){so1=io((i+1)/100);ngt=1-so1;yield .035}yield .8;tipp('Geh durch dein Viertel. Alle sind wach',6)})},
 step(d){if(war.e||Z.co)return;if(p.x>2300)ngt=cl((p.x-2300)/1100,0,1),so1=1-cl((p.x-2300)/700,0,1);if(p.x>3760&&frei()){war.e=1;co(schluss)}},
 fern(){himmel(ngt,.35+.4*ngt,60-zug*120);const t=vt();if(so1>0){const x=W*.24,y=mix(430,Math.max(t+90,150),so1);gl(x,y,260,'#ffd76b',.8*so1);gl(x,y,90,'#fff3c8',so1);al(so1,()=>dot(x,y,34,'#fff6d8'));al(.28*so1,()=>{g.fillStyle='#ffe0a8';g.fillRect(0,t,W,vh())})}
  /* Nur wer ihn schon besiegt hat, sieht ihn am Mond vorbeiziehen */if(save.dr.w>0&&war.e){ds||=T;dra=Math.min(1,(T-ds)/17);if(dra<1)al(.85*Math.min(1,Math.sin(dra*Math.PI)*2),()=>JIKU.ganz(mix(W+260,-260,dra),Math.max(t+150,130)+Math.sin(T)*8,.24,T,{dk:1,au:1}))}
  if(ngt>.5&&(stern||!war.x)){const a=cl(ngt*2-1,0,1);if(gutn&&(war.y||0)>0)al(war.y,()=>nacht(W*.5,t+vh()*.2,.8,{gut:1,a:auge}));if(stern){const x=W*.6,y=Math.max(t+80,60),b=ls&&T-ls<2.4?((T-ls)%1.2<.6?1.7:.6):1+.12*Math.sin(T*3);al(a,()=>{gl(x,y,70*b,'#ffb04a',.9);star(x,y,13*b,5*b,5);fill('#fff3b8');star(x,y,7*b,3*b,5);fill('#fff')})}}},
 hinten(){const n=ngt;g.fillStyle=mc('#7a4a6a','#1d1a44',n);g.fillRect(-500,F,LEN+1000,700);g.fillStyle=mc('#e8a88a','#4a4590',n);g.fillRect(-500,F,LEN+1000,9);const a=Math.floor(cx/60)*60-60;for(let x=a;x<cx+W+60;x+=60){rr(x+4,F+16,52,16,5);fill(mc('#94607c','#292556',n))}
  /* Häuser an der Straße */for(let i=0;i<14;i++){const x=620+i*262;if(x>cx+W+200||x<cx-260)continue;const h=150+seedQ(i,3)*70,c=[['#c88a7a','#3a2a5a'],['#b87a8a','#33275e'],['#d8a080','#40305c']][i%3];rr(x,F-h,190,h,3);fill(mc(c[0],c[1],n));ink('#22112c',3);g.beginPath();g.moveTo(x-22,F-h+4);g.quadraticCurveTo(x+20,F-h-8,x+36,F-h-40);g.lineTo(x+154,F-h-40);g.quadraticCurveTo(x+170,F-h-8,x+212,F-h+4);g.closePath();fill(mc('#a8475a','#5a2a4a',n));ink('#22112c',3);for(const[u,v]of[[24,30],[118,30]]){rr(x+u,F-h+v,48,42,3);fill(mc('#ffe9c8','#ffc46a',n));ink('#22112c',3);g.beginPath();g.moveTo(x+u+24,F-h+v);g.lineTo(x+u+24,F-h+v+42);g.moveTo(x+u,F-h+v+21);g.lineTo(x+u+48,F-h+v+21);ink('#22112c',2)}rr(x+74,F-58,42,58,3);fill('#5a3040');ink('#22112c',3)}
  for(const x of LX){g.fillStyle='#22112c';g.fillRect(x-3,F-150,6,150);g.fillRect(x-3,F-150,30,5);lat(x+24,F-124,1,p.x>x-60&&ngt>.12||war.an?1:0)}
  for(const[x,w,t]of WER)mal(w,x,p.x<x?-1:1);kiku(3860,F,-1,T);{const x=3960;g.fillStyle='#22112c';g.fillRect(x-4,F-190,8,190);g.fillRect(x-4,F-190,40,6);lat(x+32,F-152,1.7,war.an?1:0)}
  if(war.an)for(const l of li)lat(l.x+Math.sin(T+l.p)*12,l.y,l.z,1,l.c)},
 vorn(){if(!Z.co)for(const[x,w,t]of WER)if(Math.abs(p.x-x)<120){blase(t,x,F-(w==='karasu'?112:w==='kage'?168:w==='kasa'?104:w==='hayato'?100:88),'#fff3e2');break}},
 hud(){if(finst>0){al(finst,()=>{g.fillStyle='#030108';g.fillRect(0,vt(),W,vh())});if(kennt()){const z=.5*Math.max(.7,Math.min(1.1,W/960));GOD.dunkel(W/2,vt()+vh()*.36,z,finst*.9,blick,.14*blick)}}if(titel>0)al(cl(titel,0,1),()=>{const y=vt()+vh()*.52,z=W<700?34:58;txt('Ende von Season 1',W/2,y,z,'#ffe3a8','center');txt('Danke, dass du das Licht getragen hast.',W/2,y+42,W<700?17:24,'#fff3e2','center')})}};
 function*schluss(){yield geh(3800,200);p.d=1;ngt=1;so1=0;yield rede([['kiku','Da bist du ja. Pünktlich zum Anzünden.'],['kiku','Früher habe ich das getan, um die Nacht zu vertreiben. Wie dumm von mir. Heute tun wir es, um sie zu begrüßen.'],['kiku','Die letzte Laterne gehört dir. Du weißt ja jetzt, für wen sie ist.'],{q:['Für Yoru.','Für Yoru. Und für Hibi.'],r:[[],[]]}]);yield geh(3930,150);yield .5;war.an=1;sfx('por');sfx('bell');funken(3992,F-150,50,'#ffd76b',340);yield 1;li=Array.from({length:46},(_,i)=>({x:R(3300,4400),y:F+R(20,360),z:R(.35,1),p:R(0,9),v:R(40,90),c:['#ff6b4a','#ffd76b','#ff8fb0','#7ff0d2'][i%4]}));Z.cam=[3900,null];for(let i=0;i<110;i++){const k=io((i+1)/110);zug=k;war.y=k;for(const l of li)l.y-=l.v*.05;yield .04}
  yield rede([['volk','GUTEN ABEND, YORU!'],['yoru','Guten Abend, ihr alle. Schlaft gut. Ich passe auf euch auf.']]);for(let i=0;i<24;i++){auge=1-(i+1)/24;yield .03}ls=T;for(let i=0;i<60;i++){for(const l of li)l.y-=l.v*.05;yield .04}for(let i=0;i<30;i++){titel=(i+1)/30;yield .03}sfx('win');for(let i=0;i<110;i++){for(const l of li)l.y-=l.v*.04;yield .04}
  /* Nach dem Ende: Noch jemand hat zugesehen. Wer ihn schon einmal gesehen hat, erkennt sein Auge */Z.mus='c';for(let i=0;i<40;i++){titel=1-(i+1)/30;finst=(i+1)/40;yield .03}sfx('raun');yield 1;yield rede([['gott','Hm.'],['gott','Mein kleiner Sternenfresser hat also verloren. Gegen ein Kind mit einer Laterne.']]);sfx('gott');if(!calm)shk=.4;for(let i=0;i<16;i++){blick=(i+1)/16;yield .03}yield .8;yield rede([['gott','Wie … interessant.']]);for(let i=0;i<10;i++){blick=1-(i+1)/10;yield .03}sfx('drum');yield 1.4;ende()}}};
/* ========== Die Bosse aus dem Hauptspiel ==========
   Hayato bewacht die Sternwarte, Kagemaru das verkehrte Schloss, und der Unbekannte ist der Hunger, der in Yoru gewohnt hat.
   Seinen Namen und sein Aussehen verrät die Geschichte erst, wenn man ihn im Hauptspiel besiegt hat. Bis dahin ist er ein Umriss mit einem Auge */
const kennt=()=>save.bo.w[3]>0;
Object.assign(LEU,{hayato:['Hayato','#c3a5ff',.6],kage:['Kagemaru','#ff8a70',.36],gott:['???','#ffe08a',.2]});Object.defineProperty(LEU,'kuro',{get:()=>[kennt()?'Kuromu':'???','#e9b8ff',.26]});
/* Hayato. st Haltung: 0 ruhig, 1 Schwert hoch, 2 Schwert tief, 3 kniet, 4 Hieb. c Farbe der Maske, ohne: ohne Maske */
function hayato(x,y,d,o={}){const st=o.st||0,c=o.c,a=g.globalAlpha,K=[[12,-27,.95],[4,-66,-2.35],[17,-13,.12],[20,-20,1.35],[24,-31,-.12]][st];g.save();g.translate(x,y);g.scale(d*1.34,1.34);gl(0,-30,62,c||'#8d5cff',.55);
 g.save();g.translate(K[0],K[1]);g.rotate(K[2]);g.lineJoin='round';g.beginPath();g.moveTo(3,-2.6);g.quadraticCurveTo(34,-5.5,62,3);g.quadraticCurveTo(34,1,3,2.6);g.closePath();fill('#eef6ff');ink('#14060c',1.8);if(st===1||st===2){g.globalAlpha=a*(.5+.4*Math.sin(T*22));g.beginPath();g.moveTo(3,-2.6);g.quadraticCurveTo(34,-5.5,62,3);ink(c||'#fff',3);g.globalAlpha=a}rr(-11,-2.6,13,5.2,2);fill('#5a1f3a');ink('#14060c',1.4);dot(2.5,0,4.6,'#14060c');dot(2.5,0,3.2,'#ffd76b');g.restore();
 stick({x:0,y:0,h:52,ground:true,vy:0,run:o.run||.01,combo:0,bell:0,...BOS[1].look,hat:o.ohne?0:17,o:{...BOS[1].look.o,i:1,...(o.ohne?{m:0}:{})},pose:o.run?null:st===3?1:0},a);
 if(c&&!o.ohne){const[u,v]=st===3?[2,-37]:[2,-53];gl(u+2,v,30,c,1);g.globalAlpha=a*.82;g.beginPath();g.ellipse(u+2,v+2,10.5,11.5,0,0,TAU);fill(c);ink('#fff',1.6);g.globalAlpha=a;for(const k of[-2,6]){g.beginPath();g.ellipse(u+k,v-1,2.6,1.7,k<0?.4:-.4,0,TAU);fill('#fff');ink(c,1.4)}}g.restore()}
/* Kagemaru. steht, sitzt, nass: sein Feuer ist aus */
function kage(x,y,d,o={}){g.save();g.translate(x,y);g.scale(d,1);if(o.rot)g.rotate(o.rot);if(!o.air&&!o.frei){g.beginPath();g.rect(-260,-500,520,503);g.clip()}bossFig({l:2,x:0,y:0,run:o.run||.9,air:o.air,up:o.up,low:o.low,nass:o.nass,pose:o.steht?0:o.sitzt?1:null},g.globalAlpha);g.restore()}
/* Der Unbekannte. h Zucken, out 0 bis 1 schrumpft er weg */
function kuro(x,y,z,o={}){const a=g.globalAlpha,h=calm?0:o.h||0,k=1-(o.out||0)*.96;x+=Math.sin(T*70)*8*h;y+=Math.cos(T*61)*6*h;if(!kennt())return shade(x,y,2.15*z*k,a);g.save();g.translate(x,y);g.scale(z*k,z*k);bossGal({l:3,x:0,y:0,out:0,hurt:0,st:o.st||1},a);g.restore()}
Object.assign(KO,{hayato:()=>{g.translate(76,292);g.scale(3.1,3.1);hayato(0,0,1,{ohne:hayOhne})},kage:()=>{g.translate(78,286);g.scale(2.05,2.05);kage(0,0,1,{steht:1,nass:kagNass})},kuro:()=>{g.translate(90,236);kuro(0,0,1.25)},gott:()=>{gl(90,90,100,'#7a3a12',.7);if(kennt()){gl(90,88,60,'#ffb52e',.9);g.beginPath();g.moveTo(34,88);g.quadraticCurveTo(90,40,146,88);g.quadraticCurveTo(90,136,34,88);fill('#ffcf3f');ink('#5a2a08',4);g.beginPath();g.ellipse(90,88,8,24,0,0,TAU);fill('#1a0508')}}});let hayOhne=0,kagNass=0;
/* Sechs Treffer, zwei je Runde */
const sechs=(n,ph,tr,c)=>{const y=ob()+20;txt(n,W/2,y,20,c,'center');for(let i=0;i<6;i++){star(W/2-60+i*24,y+20,10,4.5,5);fill(i<6-ph*2-tr?'#ffd76b':'#2a2450');ink('#12102e',2.4)}};
/* ---------- Szene 12: Hayato. Rote Maske ducken, blaue Maske springen. Zuletzt lügt die Maske, und nur sein Spiegelbild zeigt, was kommt ---------- */
SZ[11]={n:'Der Maskenkrieger',mk(){
 const F=372,Q=.52,WB=cl(W,600,960),L=480-WB/2,WD=480+WB/2,ROT='#ff5a5a',BLAU='#5ab8ff',LILA2='#c3a5ff',so=[{x:-400,y:F,w:1760,h:600,k:'boden'}],AL=[L+44,WD-44],pl=[{x:L+92,y:262,w:116,k:'brett'},{x:WD-208,y:262,w:116,k:'brett'}],drueb=()=>p.x>480?L+R(70,130):WD-R(70,130);
 let ph=0,tr=0,we=[],bl=[],war={},h={x:WD-150,d:-1,st:'ruhe',z:0,al:1,art:'h',zeigt:'h'},folge=[],si=0,nr=0;for(let i=0;i<26;i++)bl.push([R(-60,WD+60),R(-200,F),R(20,46),R(0,9)]);
 const start=k=>{ph=k;we=[];nr=0;hp=Math.max(hp,3);Object.assign(h,{x:p.x<480?WD-120:L+120,al:1,st:'warten',z:1});h.d=p.x<h.x?-1:1;war.k=1},andre=q=>q==='h'?'t':'h';
 const haltung=()=>{h.st='haltung';h.art=folge[si];const l=[.64,.74,.84][ph]-(nr>2?.06:0);h.z=l;h.zeigt=h.art;h.finte=0;if(ph===1&&Math.random()<.4){h.zeigt=andre(h.art);h.finte=.4}if(ph===2&&Math.random()<.7)h.zeigt=andre(h.art);sfx('tick')};
 const weg=x=>{h.st='weg';h.z=.42;h.zx=x;sfx('wing');for(let i=0;i<14;i++)teil(h.x+R(-20,20),F-R(0,80),{vx:R(-120,120),vy:R(-120,20),c:i%3?'#ffb0cc':LILA2,z:R(3,6),l:R(.5,.9)})};
 const fig=o=>{const s=h.st,z=o==='spiegel'?h.art:h.zeigt,c=s==='haltung'?z==='h'?ROT:BLAU:s==='hieb'?h.art==='h'?ROT:BLAU:null;al(h.al,()=>hayato(h.x,F,h.d,{st:s==='haltung'?z==='h'?1:2:s==='hieb'?4:s==='offen'||s==='aus'?3:0,c,ohne:0}))};
 const welle=w=>{const a=cl(Math.min(w.x-L+40,WD+40-w.x)/50,0,1),c=w.t==='h'?ROT:BLAU;al(a,()=>{g.save();g.translate(w.x,0);g.scale(w.d,1);const o=w.t==='h'?F-206:F-42,u=w.t==='h'?F-40:F-1,m=(o+u)/2,b=w.t==='h'?34:26;gl(-6,m,(u-o)*.62,c,.6);g.beginPath();g.moveTo(-22,o);g.quadraticCurveTo(b*1.5,m,-22,u);g.quadraticCurveTo(b*.5,m,-22,o);g.closePath();fill('#fff');ink(c,4.5);g.restore()})};
 return{get test(){return{ph,tr,we,h,folge,si,war,F}},w:WD,x0:L,so,pl,mus:'m',herz:3,v:320,camY:()=>0,st:[{x:L+150,y:132},{x:480,y:84},{x:WD-150,y:132}],
 auf(){p=mkP(L+50,F);cp=[L+50,F];co(function*(){yield geh(L+WB*.3);yield rede([['hayato','Halt.'],['hayato','Die Sternwarte ist geschlossen. Und bitte leise. Die Bücher schlafen.'],['hibi','Das steht schon auf dem Schild.'],['hayato','Ich habe das Schild geschrieben.'],{q:['Wer bist du?','Lass uns durch!'],r:[[['hayato','Hayato. Ich trage neun Masken und weiß nicht mehr, welche davon ich bin. Etwas im Dunkeln hat mein Gesicht gefressen.']],[['hayato','Das sagen alle. Dann frage ich mein Schwert. Und mein Schwert sagt: nein.']]]},['hayato','Jemand mit schwarzen Federn sucht mein Gesicht. Dafür lasse ich niemanden zu den Sternkarten. So ist es abgemacht.'],['hayato','Zeig mir, ob du sehen kannst. Rote Maske: Der Hieb kommt hoch. Blaue Maske: Er kommt tief.']]);Z.mus='b1';sfx('boss');start(0);tipp('Rot: ducken. Blau: springen. Kniet er, lauf zu ihm hin!',8)})},
 neu(){start(ph)},
 step(d){for(const b of bl){b[1]+=b[2]*d;b[0]+=Math.sin(T+b[3])*16*d;if(b[1]>F){b[1]=-160;b[0]=R(-60,WD+60)}}if(!war.k||p.weg||fn||Z.co)return;h.z-=d;const di=p.x-h.x;
  if(h.st==='warten'){h.d=di<0?-1:1;if(h.z<=0){nr++;folge=[];for(let i=0;i<[3,4,5][ph];i++)folge.push(Math.random()<.5?'h':'t');if(folge.every(q=>q===folge[0]))folge[1]=andre(folge[0]);si=0;haltung()}}
  else if(h.st==='haltung'){h.d=di<0?-1:1;if(h.finte&&h.z<h.finte){h.finte=0;h.zeigt=h.art;sfx('tick')}if(h.z<=0){h.st='hieb';h.z=.17;h.zeigt=h.art;sfx('dash');we.push({x:h.x+h.d*46,d:h.d,t:h.art,v:[540,590,620][ph]})}}
  else if(h.st==='hieb'){if(h.z<=0){si++;if(si>=folge.length){h.st='offen';h.z=[2.7,2.4,2.2][ph];sfx('drum');staub(h.x+h.d*30,F,8)}else if(ph&&si===2)weg(h.x>480?L+R(70,130):WD-R(70,130));else haltung()}}
  else if(h.st==='weg'){h.al=cl(h.z>.21?(h.z-.21)/.21:1-h.z/.21,0,1);if(h.z<.21&&h.zx!=null){h.x=h.zx;h.zx=null}if(h.z<=0){h.al=1;if(si&&si<folge.length)haltung();else{h.st='warten';h.z=.7}}}
  else if(h.st==='offen'){if(Math.abs(di)<52&&p.y>F-90)return hit();if(h.z<=0){si=0;folge=[];weg(drueb())}}
  if((h.st==='haltung'||h.st==='warten'||h.st==='hieb')&&Math.abs(di)<32&&p.y>F-76&&aua(Math.sign(di)||1)){si=0;folge=[];weg(drueb())}
  for(const w of we){w.x+=w.d*w.v*d;if(Math.abs(w.x-p.x)<24&&(w.t==='h'?p.y-p.h<F-42&&p.y>F-204:p.y>F-34))aua(w.d);if(w.x<L-60||w.x>WD+60)w.w=1}we=we.filter(w=>!w.w)},
 fern(){himmel(1,.03,-40,80)},
 hinten(){g.save();g.translate(480,F+2);g.scale(2.7,2.7);al(.9,()=>warte(0,0));g.restore();for(const x of AL){g.fillStyle='#22112c';g.fillRect(x-4,F-128,8,128);lat(x,F-142,1.1,1,'#b98cff')}},
 mitte(){fig();for(const w of we)welle(w);if(h.st==='offen'){const y=F-104+Math.sin(T*8)*6;poly(h.x-14,y-14,h.x+14,y-14,h.x,y+7);fill('#7ff0d2');ink('#0d2a2a',2.6)}for(const b of bl)al(.7,()=>{g.save();g.translate(b[0],b[1]);g.rotate(T+b[3]);g.beginPath();g.ellipse(0,0,5,2.6,0,0,TAU);fill('#ffb0cc');g.restore()})},
 /* Der Hof ist blank poliert, darin steht alles auf dem Kopf */
 vorn(){const a=cx-10,b=W+20;g.fillStyle=lin(0,F,0,H+60,['#2a2468','#0e0a34']);g.fillRect(a,F,b,H-F+200);g.save();g.beginPath();g.rect(a,F+1,b,H-F+200);g.clip();g.translate(0,F*(1+Q));g.scale(1,-Q);al(.9,()=>{for(const x of AL){g.fillStyle='#22112c';g.fillRect(x-4,F-128,8,128);lat(x,F-142,1.1,1,'#b98cff')}fig('spiegel');for(const w of we)welle(w);du();if(hb.on){gl(hb.x,hb.y,60,'#fff3c8',.9);star(hb.x,hb.y,15,6,5);fill('#fff');ink('#ffd76b',2.4)}});g.restore();
  al(.4,()=>{for(let i=0;i<5;i++){const y=F+12+i*i*8;g.fillStyle='#8f86e0';g.fillRect(a,y,b,1.6)}for(let x=Math.floor(a/120)*120;x<a+b;x+=120){g.beginPath();g.moveTo(x,F);g.lineTo(x+(x-480)*.5,H+60);ink('#8f86e0',1.4)}});g.fillStyle='#cfc8ff';g.fillRect(a,F-1,b,3);if(ph===2&&war.k&&!war.aus&&h.st==='haltung')gl(h.x,F+34,64,h.art==='h'?ROT:BLAU,.75)},
 hud(){if(war.k&&!war.aus)sechs('Hayato',ph,tr,LILA2)}};
 function hit(){sfx('win');sfx('drum');shk=.35;fl=calm?0:.25;we=[];inv=1.5;funken(h.x,F-50,30,'#ffd76b',300);if(++tr<2){wort(h.x,F-110,'Noch einmal!','#ffe9b0');si=0;folge=[];return weg(drueb())}tr=0;const k=ph;
  if(k<2)co(function*(){h.st='offen';h.z=9;yield .6;yield rede(k?[['hayato','So weit ist noch niemand gekommen. Dann zeige ich dir jetzt gar nichts Wahres mehr.'],['hibi','Seine Maske lügt! Aber schau, der Boden! Er ist so glatt wie der See!']]:[['hayato','Du siehst gut. Aber eine Maske kann man auch wechseln.'],['hibi','He! Nicht mogeln!']]);start(k+1);tipp(k?'Seine Maske lügt. Sein Spiegelbild im Boden nicht':'Manchmal wechselt er die Maske im letzten Moment',6)});
  else{tr=2;co(function*(){war.aus=1;h.st='aus';Z.mus='m';yield .9;yield rede([['hayato','Du hast nicht auf meine Maske geschaut. Du hast mich angesehen.'],['hayato','Das hat lange niemand mehr getan.'],{q:['Wir finden dein Gesicht!','Vielleicht brauchst du keine Maske.'],r:[[['hayato','Ihr sucht es? Für mich? … Dann stehe ich in eurer Schuld.']],[['hayato','Ein gefährlicher Gedanke. Ich werde darüber nachdenken. Leise.']]]},['hayato','Geht hinein. Und wenn ihr einmal ein Schwert braucht: Ruft laut. Ausnahmsweise.'],['hibi','Er ist nett. Gruselig, aber nett.']]);yield geh(480);next()})}}}};
/* ---------- Szene 19: Kagemaru. Sein Feuer geht nur mit Wasser aus: unter einen Krug locken und von unten dagegen springen ---------- */
SZ[18]={n:'Der Nachtfürst',mk(){
 const F=430,D=92,WB=cl(W,600,960),L=480-WB/2,WD=480+WB/2,BW=WB<760?96:128,so=[{x:-400,y:F,w:1760,h:600,k:'boden'}],pl=[{x:L+(WB-960)/40+24,y:318,w:BW,k:'balken'},{x:WD-(WB-960)/40-24-BW,y:318,w:BW,k:'balken'}],KR=[480-WB*.24,480,480+WB*.24].map(x=>({x,y:246,st:0,z:0,v:0}));
 let ph=0,tr=0,k={x:WD-150,y:F,d:-1,st:'ruhe',z:0,vy:0,vx:0,run:0},ku=[],fe=[],we=[],war={},nr=0,kz=0,ki=0,kipp=0;
 const PL=[['sprung','kugel','sprung'],['sprung','lauf','sprung','kugel'],['sprung','kugel','sprung','lauf']];
 const start=n=>{ph=n;ku=[];fe=[];we=[];nr=0;hp=Math.max(hp,3);Object.assign(k,{x:p.x<480?WD-160:L+160,y:F,st:'warten',z:1,vy:0});for(const q of KR)Object.assign(q,{st:0,y:246,z:0});ki=0;kz=4.5;war.k=1};
 const platsch=(x,n=26)=>{sfx('glass');sfx('dash');for(let i=0;i<n;i++)teil(x+R(-20,20),F-R(0,60),{vx:R(-240,240),vy:R(-380,-60),c:i%3?'#9fd8ff':'#e8faff',z:R(2.5,6),l:R(.5,1),gr:900});for(const f of fe)if(Math.abs(f.x-x)<150)f.l=Math.min(f.l,.1)};
 const flamm=(x,y,h,i)=>{const w=11+Math.sin(T*9+i)*2;g.beginPath();g.moveTo(x+Math.sin(T*11+i)*4,y-h);g.quadraticCurveTo(x+w*1.5,y-h*.4,x+w,y);g.lineTo(x-w,y);g.quadraticCurveTo(x-w*1.5,y-h*.4,x+Math.sin(T*11+i)*4,y-h);g.closePath()};
 return{get test(){return{ph,tr,k,ku,fe,we,KR,war,kipp,F}},w:WD,x0:L,so,pl,mus:'u',herz:3,v:325,camY:()=>0,get kipp(){return kipp},km:(F+D)/2,st:[{x:pl[0].x+BW/2,y:186},{x:480-WB*.12,y:200},{x:pl[1].x+BW/2,y:186}],
 auf(){hb.on=false;kagNass=0;p=mkP(L+50,F);cp=[L+50,F];co(function*(){yield geh(L+WB*.28);yield rede([['kage','Auf die Knie! Vor dir steht Kagemaru, der Fürst der Nacht!'],['kage','Dieses Schloss gehört mir. Die Dunkelheit gehört mir. Und die kleine Flamme da oben gehört jetzt auch mir.'],{q:['Die Nacht heißt Yoru.','Du bist gar kein Fürst!'],r:[[['kage','Woher … Wer hat dir diesen Namen gesagt?! Sprich ihn nie wieder aus!']],[['kage','Und wer von uns beiden trägt hier die Krone?']]]},['ich','Siehst du sein Feuer? Dagegen kommst du nie an.'],['kage','BRENNE!']]);Z.mus='b2';sfx('boss');sfx('boss3');start(0);tipp('Lock ihn unter einen Wasserkrug und spring von unten dagegen!',8)})},
 neu(){start(ph)},
 step(d){const zk=ki&&war.k&&!war.aus?1:0;kipp+=cl(zk-kipp,-d*2.6,d*2.6);for(const q of KR){if(q.st===1){q.v+=2300*d;q.y+=q.v*d;if(!war.aus&&!Z.co&&Math.abs(q.x-k.x)<66&&q.y>F-120&&k.y>F-60&&k.st!=='nass'){q.st=2;q.z=4.6;platsch(q.x);return hit()}if(q.y>F-20){q.st=2;q.z=4.6;platsch(q.x)}}else if(q.st===2&&(q.z-=d)<=0){q.st=0;q.y=246;q.neu=0}q.neu=Math.min(1,(q.neu??1)+d*2)}
  if(!war.k||p.weg||fn||Z.co)return;k.z-=d;const di=p.x-k.x;
  for(const q of KR)if(!q.st&&p.vy<0&&Math.abs(p.x-q.x)<40&&p.y-p.h<q.y+30&&p.y-p.h>q.y-24){q.st=1;q.v=0;p.vy=70;sfx('drum');sfx('tick')}
  if(ph===2){kz-=d;if(kz<1&&!war.kw){war.kw=1;tipp('Das Schloss dreht sich!',1.3);sfx('gott')}if(kz<=0){ki=1-ki;kz=ki?5.2:5.6;war.kw=0;sfx('crack');shk=.4}}
  if(k.st==='warten'){k.d=di<0?-1:1;if(k.z<=0){const a=PL[ph][nr++%PL[ph].length];k.st=a+'0';k.z={sprung:[.66,.58,.54][ph],kugel:.5,lauf:.72}[a];k.n=[3,4,5][ph];if(a==='lauf')k.d=k.x<480?1:-1;sfx(a==='lauf'?'raun':'tick')}}
  else if(k.st==='sprung0'){k.d=di<0?-1:1;if(k.z<=0){k.st='sprung';const zx=cl(p.x+p.vx*.12,L+70,WD-70),t=.74;k.vy=-1000;k.vx=(zx-k.x)/t;k.gr=2000/t;k.zx=zx;sfx('jump');sfx('wing')}}
  else if(k.st==='sprung'){k.vy+=k.gr*d;k.y+=k.vy*d;k.x=cl(k.x+k.vx*d,L+50,WD-50);if(k.vy>0&&Math.abs(di)<46&&p.y>k.y-120&&p.y-p.h<k.y)aua(Math.sign(di)||1);if(k.y>=F){k.y=F;k.st='steckt';k.z=[1.75,1.5,1.4][ph];shk=.4;sfx('expl');sfx('drum');staub(k.x,F,18,'#ff9a5a');for(const s of[-1,1])we.push({x:k.x+s*30,d:s,l:1.5})}}
  else if(k.st==='steckt'){if(k.z<=0){k.st='warten';k.z=[.6,.45,.35][ph]}}
  else if(k.st==='kugel0'){k.d=di<0?-1:1;if(k.z<=0){if(k.n-->0){const x=k.x+k.d*20,y=F-150,l=Math.hypot(p.x-x,p.y-28-y)||1,v=[400,440,470][ph];ku.push({x,y,vx:(p.x-x)/l*v,vy:(p.y-28-y)/l*v});sfx('dash');k.z=[.5,.44,.4][ph]}else{k.st='warten';k.z=.7}}}
  else if(k.st==='lauf0'){if(Math.random()<.4)staub(k.x-k.d*30,F,1,'#ff9a5a');if(k.z<=0){k.st='lauf';k.fx=k.x;sfx('dash');sfx('boss3')}}
  else if(k.st==='lauf'){k.x+=k.d*(620+ph*30)*d;k.run+=d*24;if(Math.abs(k.x-k.fx)>58){k.fx=k.x;fe.push({x:k.x-k.d*30,l:1.5})}if(Math.abs(di)<44&&p.y>F-104)aua(k.d);if(k.x<L+56||k.x>WD-56){k.x=cl(k.x,L+56,WD-56);k.d*=-1;k.st='steckt';k.z=1.1;shk=.25;sfx('drum')}}
  else if(k.st==='nass'){if(k.z<=0){k.st='warten';k.z=.3;sfx('raun')}}
  for(const q of ku){q.x+=q.vx*d;q.y+=q.vy*d;if(Math.random()<.5)teil(q.x,q.y,{vy:-30,c:'#ff8a4a',z:4,l:.35});if(Math.hypot(q.x-p.x,q.y-(p.y-p.h/2))<27){q.w=1;aua(Math.sign(q.vx)||1)}if(q.y>F-8){q.w=1;funken(q.x,F-8,10,'#ff8a4a',180)}if(q.x<L-40||q.x>WD+40)q.w=1}ku=ku.filter(q=>!q.w);
  for(const f of fe){f.l-=d;if(f.l<1.4&&f.l>.15&&Math.abs(f.x-p.x)<24&&p.y>F-24)aua(p.x<480?1:-1)}fe=fe.filter(f=>f.l>0);
  for(const w of we){w.x+=w.d*420*d;w.l-=d;if(Math.abs(w.x-p.x)<20&&p.y>F-28)aua(w.d)}we=we.filter(w=>w.l>0)},
 fern(){leere(1)},
 hinten(){const t=cy+vt();g.fillStyle='#20124e';g.fillRect(-900,F,2800,900);g.fillStyle='#ff9a6a';g.fillRect(-900,F,2800,6);g.fillStyle='#20124e';g.fillRect(-900,Math.min(t,D-900)-400,2800,D-Math.min(t,D-900)+400);g.fillStyle='#8f7ae0';g.fillRect(-900,D-6,2800,6);for(let x=-880;x<1860;x+=90){rr(x,F+18,74,24,4);fill('#2c1a66');rr(x,D-46,74,24,4);fill('#2c1a66')}
  for(const x of[L-10,L+WB*.13,WD-WB*.13-26,WD-16]){al(.55,()=>{g.fillStyle='#160a3c';g.fillRect(x,D,26,F-D);g.fillStyle='#4a2f8a';g.fillRect(x+4,D,4,F-D)})}
  /* Der Thron, davor hängt sein Banner */al(.85,()=>{poly(410,F,424,D+92,480,D+52,536,D+92,550,F);fill('#2a0f2e');ink('#8a2a3a',4);rr(436,F-86,88,86,6);fill('#4a1326');ink('#8a2a3a',3);for(const s of[-1,1]){g.beginPath();g.moveTo(480+s*44,D+92);g.quadraticCurveTo(480+s*78,D+80,480+s*64,D+38);g.quadraticCurveTo(480+s*52,D+66,480+s*30,D+78);fill('#c98a2a');ink('#3a1026',2.4)}});
  for(const q of pl){rr(q.x,q.y,q.w,14,4);fill('#4a2a7a');ink('#0a0620',3);g.fillStyle='#ffb46a';g.fillRect(q.x+4,q.y+2,q.w-8,3)}
  for(const q of KR){g.beginPath();g.moveTo(q.x,D);g.lineTo(q.x,q.st?D+60:q.y-30);ink('#0a0620',5);ink('#8f7ae0',2);if(q.st===2)continue;al(q.neu??1,()=>{const w=q.st?0:Math.sin(T*1.6+q.x)*.06;g.save();g.translate(q.x,q.y);g.rotate(w+(q.st?q.v*.0004:0));gl(0,0,56,'#5ab8ff',.55);g.beginPath();g.moveTo(-13,-28);g.quadraticCurveTo(-40,-6,-24,26);g.lineTo(24,26);g.quadraticCurveTo(40,-6,13,-28);g.closePath();fill('#3f78b8');ink('#0a1030',3.4);g.beginPath();g.ellipse(0,-28,14,5,0,0,TAU);fill('#bfe8ff');ink('#0a1030',2.6);g.beginPath();g.moveTo(0,-12);g.quadraticCurveTo(12,6,0,14);g.quadraticCurveTo(-12,6,0,-12);fill('#dff4ff');g.restore()})}
  for(const f of fe){const a=cl(Math.min(f.l*3,(1.5-f.l)*8),0,1);al(a,()=>{gl(f.x,F-18,44,'#ff7a2a',.8);flamm(f.x,F,52,f.x);fill('#ff5a2a');flamm(f.x,F,34,f.x+1);fill('#ffb52e');flamm(f.x,F,18,f.x+2);fill('#fff2b0')})}
  for(const w of we)al(cl(w.l*2,0,1),()=>{gl(w.x,F-14,46,'#ff6a3a',.8);g.beginPath();g.moveTo(w.x-w.d*26,F);g.quadraticCurveTo(w.x,F-6,w.x+w.d*6,F-38);g.quadraticCurveTo(w.x+w.d*22,F-12,w.x+w.d*24,F);g.closePath();fill('#ff7a2a');ink('#ffe08a',2.4)})},
 mitte(){if(k.st==='sprung'||k.st==='sprung0')al(.4+.3*Math.sin(T*24),()=>{g.beginPath();g.ellipse(k.st==='sprung'?k.zx:p.x,F+4,62,10,0,0,TAU);ink('#ff5a4a',5)});const wa=k.st.endsWith('0'),n=k.st==='nass'||k.st==='aus';if(n)gl(k.x,F-50,110,'#9fd8ff',.4);kage(k.x+(wa&&!calm?Math.sin(T*50)*2:0),k.y,k.d,{steht:k.st==='ruhe'||k.st==='warten'||k.st==='kugel0',sitzt:n,nass:n,run:k.run,air:k.st==='sprung',up:k.vy,low:k.st==='steckt'||k.st==='lauf0'||k.st==='sprung0'});if(wa)txt('!',k.x,k.y-176,38,'#ff5a5a','center');if(n&&Math.random()<.5&&!panel)teil(k.x+R(-40,40),F-R(30,90),{vy:R(-90,-40),c:'#c8d8e8',z:R(5,10),l:.8,k:'r'});
  for(const q of ku){gl(q.x,q.y,34,'#ff7a2a',.9);dot(q.x,q.y,11,'#ff5a2a');dot(q.x,q.y,7,'#ffd76b');dot(q.x,q.y,3.4,'#fff')}},
 hud(){if(war.k&&!war.aus)sechs('Kagemaru',ph,tr,'#ff8a70')}};
 function hit(){sfx('win');shk=.5;fl=calm?0:.25;ku=[];fe=[];we=[];inv=1.8;k.y=F;k.vy=0;k.st='nass';k.z=1.7;funken(k.x,F-70,30,'#9fd8ff',320);if(++tr<2){wort(k.x,F-170,'Zisch!','#bfe8ff',26);return}tr=0;const n=ph;ki=0;
  if(n<2)co(function*(){yield 1;yield rede(n?[['kage','GENUG! Das ist MEIN Schloss. Hier ist oben, wo ICH es sage!']]:[['kage','Wasser?! In MEINEM Thronsaal?!'],['ich','… Glück gehabt. Mehr war das nicht.']]);start(n+1);tipp(n?'Er dreht das ganze Schloss. Deine Tasten bleiben gleich':'Rennt er los, brennt der Boden. Rauf auf die Bretter!',6)});
  else{tr=2;co(function*(){war.aus=1;k.st='aus';kagNass=1;Z.mus='0';yield 1.6;Z.mus='g';yield geh(cl(k.x+(k.x>480?-150:150),L+60,WD-60));p.d=k.x>p.x?1:-1;yield rede([['kage','Mein Feuer … Weißt du, wofür es einmal da war?'],['kage','Ich war nie ein Fürst. Ich war ihr Fackelträger. Jeden Abend bin ich vor ihr hergegangen und habe ihr den Weg geleuchtet.'],['kage','Dann haben alle ihren Namen vergessen. Auch ich. Und wer keine Herrin mehr hat, setzt sich eben selbst eine Krone auf.'],{q:['Sie braucht dich wieder.','Sie heißt Yoru. Vergiss es nie wieder.'],r:[[['kage','Nach allem, was ich getan habe? … Dann zünde ich meine Fackel noch einmal an.']],[['kage','Yoru. Yoru. Yoru … Diesmal vergesse ich ihn nicht.']]]},['kage','Geh hinauf. Aber sei auf der Hut: In ihr sitzt etwas, das frisst. Ich habe es nachts gehört. Es hat eine eigene Stimme.']]);yield .4;yield rede([['ich','Du bist also wirklich bis hierher gekommen.'],['ich','Dann reden wir jetzt. Nur du und ich.']]);kagNass=0;next()})}}}};
/* ---------- Szene 25: Der Hunger. Das Bild läuft von selbst, er frisst den Weg von links. Verlorene Sterne sammeln, dann schlagen die anderen zu ---------- */
SZ[24]={n:'Der Hunger',sp:0,mk(){
 const NOT=[9,11,13],V=[180,200,218],AN=[2.6,2.1,1.7];let ph=0,n=0,sx=0,war={},pl=[],st=[],an=null,at=2.4,nr=0,br=[],bx=0,kh=0,out=0,au=0,he=null,ex=[],ka2=0,gx=0,gy=0,frei0=0,wach=0,hand=0,licht=0,kl=0,kug=[];const rand=()=>W<700?64:112,F0=396;
 const leg=(x,y,w,o={})=>{pl.push({x,y,w,k:'balken',...o})},zu=()=>{while(gx<sx+W+700){const l=pl[pl.length-1],w=R(150,215)-ph*12,lu=R(78,118+ph*8),y=cl(gy+R(-78,78),272,412);leg(gx+lu,y,w);const m=Math.random();if(m<.72)st.push({x:gx+lu+w*R(.3,.7),y:y-R(58,132)});if(m>.86)st.push({x:gx+lu-lu/2,y:Math.min(y,gy)-R(100,150)});gx+=lu+w;gy=y}};
 const start=k=>{ph=k;at=2.6;an=null;br=[];hp=Math.max(hp,3);kh=0;war.k=1;Z.mus=['g3','h3','r3'][k]},setz=()=>{pl.length=0;st=[];br=[];sx=Math.max(0,sx);gx=sx-60;gy=F0;leg(gx,F0,W*.62+260);gx+=W*.62+260;zu();p.x=sx+W*.5;p.y=F0};
 const fang=()=>{const q=pl.filter(q=>q.x+q.w>sx+W*.42).sort((a,b)=>a.x-b.x)[0]||pl[pl.length-1];Object.assign(p,{x:cl(sx+W*.5,q.x+24,q.x+q.w-24),y:q.y-150,vy:0,vx:0,j:1});ka2=.9;sfx('wing');inv=Math.max(inv,1.3)};
 const bogen=(q,k,h)=>[mix(q.a[0],q.b[0],k),mix(q.a[1],q.b[1],k)-Math.sin(k*Math.PI)*h];
 return{get test(){return{ph,n,NOT,sx,pl,st,an,br,war,rand,F0}},x0:-1e6,w:1e9,so:[],get pl(){return pl},set pl(v){},mus:'0',herz:4,v:350,tief:1e9,camH:14,camY:()=>0,get cam(){return[sx+W/2,null]},st:[],
 auf(){hp=4;p=mkP(0,F0);setz();p.x=W*.62;hb.x=p.x-30;hb.y=F0-60;kl=1;bx=-260;karaGut=1;co(function*(){yield .8;sfx('boss3');shk=.6;for(let i=0;i<40;i++){bx=mix(-260,0,ea((i+1)/40));yield .025}p.d=-1;yield rede([['kuro','Dachtet ihr wirklich, eine traurige Nacht hätte ganz allein so viel Hunger?'],['kuro','Tausend Jahre habe ich in ihrer Einsamkeit gewohnt. So schön dunkel. So viele Sterne.'],['hibi','DU warst das! Du hast sie alle gefressen!'],['kuro','Und du, kleiner Funke, bist der letzte.'],{q:['Bleib dicht bei mir, Hibi!','Dann fang uns doch!'],r:[[['hibi','Ganz dicht!']],[['kuro','Oh, das werde ich.']]]}]);p.d=1;sfx('boss');start(0);tipp('Lauf! Sammle die Sterne, die er verliert, und bleib weg von seinem Maul!',7)})},
 neu(){n=Math.floor(n/2);hp=4;setz();cp=[p.x,p.y];start(ph)},
 step(d){kh=Math.max(0,kh-d);ka2=Math.max(0,ka2-d);kl=mix(kl,war.k&&!war.aus?1:kl,d);for(const e of ex)e.t+=d;ex=ex.filter(e=>e.t<.7);if(he)he.t+=d;
  if(!p.weg&&p.y>620&&!fn){if(!Z.co&&war.k&&treffer()&&hp<=0){sturz('aus');return}fang();wort(p.x,p.y-70,'Karasu fängt dich!','#d9c8ff',17)}
  if(!war.k||p.weg||fn||Z.co)return;
  sx+=V[ph]*(W<700?.78:1)*d;zu();const r=rand();cp=[p.x,p.y];p.x=Math.min(p.x,sx+W-24);
  const maul=sx+r+bx;for(const q of pl)if(q.x+q.w<sx+r-30&&!q.weg){q.weg=1;for(let i=0;i<8;i++)teil(q.x+R(0,q.w),q.y,{vx:R(-200,-60),vy:R(-80,40),c:i%2?'#e9b8ff':'#7a4ad0',z:R(3,6),l:.6})}while(pl.length&&pl[0].weg&&pl[0].x+pl[0].w<sx-300)pl.shift();
  if(p.x<sx+r+bx*.96){if(aua(1)&&hp>0){p.vx=620;p.vy=-420}p.x=Math.max(p.x,sx+r+bx*.96)}
  for(const q of st){if(!q.w&&Math.hypot(q.x-p.x,q.y-(p.y-26))<40){q.w=1;n++;sfx('spark',n);funken(q.x,q.y,12);wort(q.x,q.y-30,n+' von '+NOT[ph],'#ffe9b0')}if(q.x<sx+r)q.w=1}st=st.filter(q=>!q.w);if(n>=NOT[ph])return schlag();
  /* Angriffe: b beißt weit nach vorn, s ein dunkler Strahl auf deiner Höhe, r Brocken von oben */
  if(!an){bx+=(0-bx)*Math.min(1,d*5);if((at-=d)<=0){const A=[['s','b'],['s','r','b','s'],['s','s','r','b']][ph],a=A[nr++%A.length];an={a,z:a==='b'?1:a==='s'?.85:.3,y:p.y-26,p:0,m:a==='s'?ph===2?2:1:0};sfx(a==='b'?'raun':'tick')}}
  else{an.z-=d;const q=an;if(q.a==='s'){if(!q.p){if(q.z<=0){q.p=1;q.z=.34;sfx('dash');shk=.2}else if(q.z>.42)q.y+=(p.y-26-q.y)*Math.min(1,d*7)}else{if(p.y>q.y-17&&p.y-p.h<q.y+17)aua(1);if(q.z<=0){if(--q.m>0){q.p=0;q.z=.72;q.y=p.y-26;sfx('tick')}else fertig()}}}
   if(q.a==='b'){const l=W*.42;if(!q.p){if(q.z<=0){q.p=1;q.z=.5;sfx('boss3');sfx('crack');shk=.35}}else{bx+=((q.z>.2?l-rand():0)-bx)*Math.min(1,d*(q.z>.2?16:6));if(q.z<=-.15)fertig()}}
   if(q.a==='r'){if(q.z<=0){if(q.p++<[0,4,6][ph]){q.z=.34;br.push({x:sx+W*R(.34,.96)+V[ph],y:vt()-40,z:.55,v:0,r:R(0,6)})}else fertig()}}}
  for(const q of br){if((q.z-=d)>0)continue;q.v+=900*d;q.y+=(q.v+260)*d;q.r+=d*4;if(Math.hypot(q.x-p.x,q.y-(p.y-26))<36){q.w=1;aua(Math.sign(p.x-q.x)||1);puff(q.x,q.y,8)}if(q.y>640)q.w=1}br=br.filter(q=>!q.w)},
 fern(){leere(1);if(licht>0)al(licht,()=>himmel(1,.1,200));al(.55+.45*wach,()=>nacht(W*(W<700?.6:.68),Math.max(150,vt()+150),W<700?.5:.62,{gut:1,a:wach}));if(out>0)for(let i=0;i<40;i++){const a=i*2.4,v=(T*.35+i*.13)%1,x=W*.3+Math.cos(a)*v*W*.8,y=250+Math.sin(a)*v*420;al(Math.min(1,out*3)*(1-v),()=>{star(x,y,9*v+3,4*v+1,4);fill('#fff3c8')})}},
 hinten(){for(const q of pl){if(q.weg||q.x>cx+W+40)continue;const a=cl((q.x+q.w-sx-rand()+30)/80,.15,1);al(a,()=>{gl(q.x+q.w/2,q.y+8,q.w*.55,'#5a7aff',.3);rr(q.x,q.y,q.w,16,8);fill('#4a56c0');ink('#0a0826',3);g.fillStyle='#cfe0ff';g.fillRect(q.x+8,q.y+3,q.w-16,4);for(let x=q.x+20;x<q.x+q.w-10;x+=34){star(x,q.y+24+Math.sin(T*2+x)*3,5,2,4);fill('#8fa8ff')}})}
  for(const q of st){gl(q.x,q.y,38,'#ffd76b',.8);star(q.x,q.y+Math.sin(T*4+q.x)*3,13,5.6,5);fill('#fff3b0');ink('#c98a2a',2.4)}
  if(an?.a==='s'){if(an.p)al(cl(an.z*6,0,1),()=>{g.fillStyle='#0a0420';g.fillRect(cx,an.y-19,W+20,38);g.fillStyle='#ff6fb8';g.fillRect(cx,an.y-19,W+20,4);g.fillRect(cx,an.y+15,W+20,4)});else al(.35+.3*Math.sin(T*26),()=>{g.fillStyle='#ff5a7a';g.fillRect(cx,an.y-17,W+20,34)})}
  if(an?.a==='b'&&!an.p)al(.22+.16*Math.sin(T*22),()=>{g.fillStyle='#ff5a7a';g.fillRect(cx,cy+vt(),W*.42,vh())});
  for(const q of br){if(q.z>0){al(.5+.4*Math.sin(T*24),()=>{const y=cy+Math.max(vt(),-40)+76;poly(q.x-13,y,q.x+13,y,q.x,y+18);fill('#ff5a7a')});continue}gl(q.x,q.y,46,'#a03fff',.6);g.save();g.translate(q.x,q.y);g.rotate(q.r);poly(-20,-8,-4,-22,18,-12,21,10,2,22,-17,14);fill('#241052');ink(PINK,3);g.restore()}},
 vorn(){if(ka2>0)al(cl(ka2*3,0,1),()=>karasu(p.x,p.y+30+(.9-ka2)*60,1,.9,{gut:1,f:T*12}));
  /* Er selbst mit seinem Schlund am linken Rand */const x=cx+bx,r=rand(),t=cy+vt(),k=1-out;if(k>0){al(k*cl((bx+260)/200,0,1),()=>{const e=g.createLinearGradient(x-W*.5,0,x+r+34,0);e.addColorStop(0,'#04010c');e.addColorStop(.86,'#08021aee');e.addColorStop(1,'#1a0a3a00');g.fillStyle=e;g.fillRect(x-W*.6,t,W*.6+r+34,vh()+40);const m=Math.sin(T*(an?.a==='b'?14:5))*6;for(let i=0;i<12;i++){const y=t+(i+.5)*vh()/12;poly(x+r-16,y-vh()/26,x+r+12+m*(i%2?1:-1),y,x+r-16,y+vh()/26);fill('#e9d8ff');ink('#1a0a3a',2.6)}});
   kuro(x+r*.42+out*W*.3,396-out*120+Math.sin(T*1.7)*8,1.5,{h:kh,out,st:ph+1})}
  if(hand>0)nhand(cx+bx+r*.42+out*W*.3,200-(1-hand)*420,0,1.3,{zu:hand>=1?1:0});
  if(he){const k=cl(he.t/.7,0,1),X=cx+mix(W+120,W*(W<700?.72:.66),ea(k)),Y=mix(90,250,ea(k))+Math.sin(T*3)*5;gl(X,Y-30,130,he.w==='kage'?'#ff5a2a':he.w==='hayato'?'#8d5cff':'#7ff0d2',.7);if(he.w==='taro')taro(X,Y,-1,{steht:he.s?2:1});if(he.w==='hayato')hayato(X,Y,-1,{st:he.s?4:0});if(he.w==='kage')kage(X,Y+16,-1,{steht:1,frei:1})}
  for(const f of kug){const[u,v]=bogen(f,cl(f.t,0,1),f.h);if(f.w==='taro'){dot(u,v,14,'#12102e');dot(u,v,11,'#3a3560');gl(u+9,v-14,22,'#ffb04a',1)}if(f.w==='hayato'){g.save();g.translate(u,v);g.scale(-1,1);gl(0,0,90,'#b98cff',.8);g.beginPath();g.moveTo(-26,-80);g.quadraticCurveTo(60,0,-26,80);g.quadraticCurveTo(22,0,-26,-80);fill('#fff');ink('#b98cff',6);g.restore()}if(f.w==='kage'){gl(u,v,80,'#ff5a2a',1);dot(u,v,26,'#ff5a2a');dot(u,v,17,'#ffb52e');dot(u,v,9,'#fff')}if(f.w==='hibi'){gl(u,v,120,'#ffd76b',1);star(u,v,30,12,5);fill('#fff')}}
  for(const e of ex)al(1-e.t/.7,()=>{gl(e.x,e.y,60+240*e.t,e.c,1);g.beginPath();g.arc(e.x,e.y,30+260*e.t,0,TAU);ink('#fff',8*(1-e.t/.7)+1)})},
 hud(){if(!war.k||war.aus)return;const y=ob()+20;txt(kennt()?'Kuromu':'???',W/2,y,20,'#e9b8ff','center');for(let i=0;i<3;i++){star(W/2-28+i*28,y+20,11,5,5);fill(i<3-ph?'#ffd76b':'#2a2450');ink('#12102e',2.4)}txt(n+' von '+NOT[ph]+' Sternen',W-18,ob()+26,17,'#ffe9b0','right')}};
 function fertig(){an=null;at=AN[ph]}
 /* Ein Freund schlägt zu. m Geschosse nacheinander */
 function*wurf(w,m,h,c){if(he)he.s=1;for(let i=0;i<m;i++){const f={w,a:[he?cx+W*.62:p.x,he?220:p.y-60],b:[cx+rand()*.6+R(-16,30),250+R(-60,60)],t:0,h};kug.push(f);sfx(w==='hayato'?'dash':'wing');for(let k=0;k<17;k++){f.t=(k+1)/17;yield .02}kug.splice(kug.indexOf(f),1);ex.push({x:f.b[0],y:f.b[1],t:0,c});kh=.8;shk=.45;sfx('expl');funken(f.b[0],f.b[1],26,c,380);bx=Math.max(-50,bx-16)}}
 function schlag(){const k=ph;an=null;br=[];n=0;inv=3;co(function*(){yield()=>p.gr;p.d=-1;for(let i=0;i<12;i++){bx*=.8;yield .02}he={w:['taro','hayato','kage'][k],t:0,s:0};sfx('win');yield .8;
  yield rede([[['taro','He! Sternenfresser! Erinnerst du dich an mich?'],['kuro','Der kleine Dieb. Dich wollte ich zuletzt essen.'],['taro','Dann nimm als Vorspeise das hier!']],[['hibi','HAYATO! HILFE! LAUT GENUG?'],['hayato','Laut genug.'],['hayato','Du hast mein Gesicht gefressen. Ich hole es mir zurück.']],[['kage','Ich dachte, die Stimme in der Dunkelheit wäre sie. Aber das warst immer nur du.'],['kage','Weg von meiner Herrin!'],['kuro','Ihr seid nichts! Ihr seid nur Futter!']]][k]);
  yield*wurf(['taro','hayato','kage'][k],[5,3,4][k],[130,0,70][k],['#ffb04a','#b98cff','#ff5a2a'][k]);yield .5;
  if(k<2){yield rede(k?[['kuro','MEINE STERNE! Sie fallen alle heraus!']]:[['kuro','Das kitzelt. Lauft! Lauft, solange ihr noch Boden habt!']]);he=null;p.d=1;hp=Math.min(4,hp+1);start(k+1);tipp(k?'Er ist wütend. Der Strahl kommt jetzt zweimal!':'Achtung, von oben fallen Brocken!',5);return}
  he=null;yield*ende1()})}
 function*ende1(){war.aus=1;Z.mus='0';yield rede([['hibi','Und jetzt ICH!']]);yield*wurf('hibi',1,60,'#ffd76b');fl=calm?0:.8;yield .8;for(let i=0;i<30;i++){wach=(i+1)/30;bx=mix(bx,W<700?10:50,.12);yield .03}Z.mus='y';yield rede([['yoru','Du hast immer gesagt, du wärst mein einziger Freund.'],['kuro','Das bin ich auch! Ohne mich bist du ALLEIN!'],{q:['Sie ist nicht allein.','Dann schau doch mal nach unten!'],r:[[],[]]},['volk','YORU! YORU! YORU!'],['yoru','Hörst du das? Ich habe keinen Hunger mehr. Ich habe Besuch.']]);
  sfx('gott');for(let i=0;i<40;i++){hand=io((i+1)/40);yield .02}hand=1;shk=.5;sfx('drum');kh=1.4;yield .6;yield rede([['kuro','Lauf nur, kleiner Läufer. Irgendwo da draußen, wo die Dächer nie aufhören …'],['kuro','… da warte ich auf dich.']]);sfx('implo');for(let i=0;i<60;i++){out=io((i+1)/60);hand=1;kh=.5;yield .025}out=1;hand=0;sfx('expl');sfx('por');fl=calm?0:1;shk=.8;Z.mus='z';for(let i=0;i<7;i++)funken(cx+R(60,W-60),R(80,320),24,['#ffd76b','#8fd8ff','#ff8fb0','#7ff0d2','#b9a2ff'][i%5],380);for(let i=0;i<50;i++){licht=(i+1)/50;yield .03}p.d=1;
  yield rede([['yoru','Es ist so still in mir. So still war es seit tausend Jahren nicht.'],['yoru','Eure Sterne. Eure Sonne. Ich gebe euch alles zurück. Ich wollte nur nicht allein sein.'],['hibi','Yoru? Einer fehlt noch da oben. Ein ganz kleiner. Genau neben dem Mond.'],['yoru','Ja. Da ist seit tausend Jahren ein Loch. Ich habe es jeden Abend angeschaut.'],['hibi','Ich glaube … das ist mein Platz.']]);next()}}};
/* ---------- Musik ----------
   a Abend, d Jagd, s Schleichen, g altes Tor, f Flug, t Turm, c etwas Dunkles, z das Licht kehrt zurück, r Fluss, m Spiegelsee, h Hinter der Nacht, k Karasu, v Markt, u Verkehrtes Schloss, w Dein Schatten, y Yoru, e Guten Morgen. Benutzt die Instrumente von oben (rzMk).
   Jedes Stück wird einmal ausgerechnet und läuft dann im Kreis. mt sind die Klänge je Sechzehntel */
const MB={a:84,d:172,s:104,g:52,f:104,t:144,c:60,z:74,r:96,m:66,h:92,k:162,v:112,u:168,w:138,y:126,e:80},ML={a:16,d:16,s:8,g:8,f:16,t:8,c:4,z:8,r:8,m:8,h:8,k:16,v:8,u:8,w:8,y:16,e:16},MT={},mel=(I,m,b,t,e,f)=>{for(let s=0;s<16;s++){const q=m[b*16+s];if(q)f(t+s*e,q[0],q[1]*e)}};
const MS={
 a(I,e,bar){const c=[[38,3],[34,4],[41,4],[36,4],[38,3],[31,3],[34,4],[33,3],[41,4],[36,4],[38,3],[34,4],[41,4],[36,4],[31,3],[33,4]],m=rzAt([69,6,72,2,74,8, 77,4,74,4,72,2,70,6, 69,4,72,4,77,8, 76,6,74,2,72,8, 74,4,77,4,81,8, 79,6,77,2,74,8, 77,4,74,4,70,4,74,4, 72,4,76,4,69,8,
   81,6,84,2,81,8, 79,6,76,2,72,8, 77,4,76,4,74,8, 70,4,74,4,77,8, 81,4,84,4,89,8, 88,4,84,4,79,8, 82,6,81,2,79,4,74,4, 73,8,76,8]);
  for(let b=0;b<16;b++){const t=b*bar,h=b>7,r=c[b][0],Q=rzTri(c[b]),V=[...Q,Q[0]+12,Q[1]+12,Q[2]+12],u=r>36?12:24;I.low(t,r,bar*.9,.13);for(const n of Q)I.str(t,n+u,bar*.96,.014,1300,.4);for(let s=0;s<16;s+=2)I.koto(t+s*e,V[[0,2,3,4,5,4,3,2][s/2]]+u-12,s%8?.07:.1,1.3);if(b%2)I.holz(t+12*e,.03);if(h&&b%2===0)I.taiko(t,.16,80);mel(I,m,b,t,e,(x,n,l)=>h?(I.shaku(x,n,l,.085),I.koto(x,n-12,.05)):I.shaku(x,n,l,.1))}},
 d(I,e,bar){const c=[[38,3],[38,3],[34,4],[36,4],[38,3],[41,4],[31,3],[33,4],[34,4],[36,4],[38,3],[38,3],[31,3],[34,4],[33,4],[33,4]],m=rzAt([74,2,77,2,81,4,79,2,77,2,74,4, 74,2,77,2,81,4,84,2,81,2,86,4, 82,4,81,2,77,2,74,8, 76,2,79,2,84,4,82,2,79,2,76,4, 77,2,81,2,86,4,84,2,81,2,77,4, 81,4,84,2,81,2,77,8, 79,2,82,2,86,4,82,2,79,2,74,4, 76,4,79,4,81,4,73,4,
   86,6,82,2,77,8, 84,6,79,2,76,8, 81,3,77,3,74,2,81,3,86,3,81,2, 89,8,86,8, 82,3,79,3,74,2,79,4,82,4, 86,3,82,3,77,2,82,4,86,4, 85,4,81,4,76,4,81,4, 88,8,85,8]);
  for(let b=0;b<16;b++){const t=b*bar,h=b>7,r=c[b][0],Q=rzTri(c[b]),V=[...Q,Q[0]+12],u=r>36?12:24;if(b%8===0)I.cym(t,.16);for(let s=0;s<16;s++){const x=t+s*e;if('x...x.x...x.x...'[s]==='x')I.taiko(x,s?.28:.42,s%8?108:84);if(s%8===4)I.sn(x,.13);if(s%2)I.shime(x,.05);if(s%2===0)I.bass(x,r+(s%4?12:0),e*1.7,.13);I.sham(x,V[[0,2,3,2,1,2,3,2][s%8]]+u-12,s%4?.05:.08)}if(h)for(const n of Q)I.str(t,n+u,bar*.95,.018,2200,.05);mel(I,m,b,t,e,(x,n,l)=>{I.shaku(x,n,l,.1);if(h)I.horn(x,n-12,l,.05)})}},
 s(I,e,bar){const m=rzAt([0,4,74,2,0,2,73,2,0,2,74,4, 0,2,77,2,0,2,76,2,75,2,0,2,74,4, 0,4,70,2,0,2,69,2,0,2,70,4, 0,2,73,2,0,2,76,2,79,4,78,4, 0,4,74,2,0,2,81,2,0,2,80,4, 0,2,79,2,0,2,77,2,76,2,0,2,75,4, 74,2,0,2,70,2,0,2,67,2,0,2,70,4, 69,4,73,4,76,8]);
  for(let b=0;b<8;b++){const t=b*bar,r=[38,38,34,33,38,38,31,33][b];for(const[s,n]of[[0,0],[3,0],[6,7],[8,6],[11,5],[14,3]])I.bass(t+s*e,r+n,e*1.1,.15);for(const s of[4,12])I.holz(t+s*e,.05);if(b%2)I.holz(t+14*e,.035);for(const s of[2,6,10,14])I.shime(t+s*e,.018);if(b%4===0)I.low(t,r-12,bar*1.6,.12);if(b%4===3)I.str(t,r+25,bar*.9,.018,900,.5);mel(I,m,b,t,e,(x,n)=>I.koto(x,n-12,.1,.5))}},
 g(I,e,bar){for(let b=0;b<8;b++){const t=b*bar;if(b%4===0)I.gong(t,.1);if(b%2===0){const r=[38,34,31,33][b/2];I.low(t,r,bar*1.9,.1);for(const n of[r+12,r+19])I.choir(t,n,bar*1.95,.018,'o')}for(const[s,n]of[[[4,81]],[[10,86]],[[2,82],[12,77]],[],[[6,79]],[[8,74]],[[2,81]],[[10,76]]][b])I.bell(t+s*e,n,.012,3)}},
 f(I,e,bar){const c=[[38,4],[33,4],[35,3],[31,4],[38,4],[33,4],[31,4],[33,4],[35,3],[31,4],[38,4],[33,4],[31,4],[33,4],[35,3],[38,4]],m=rzAt([78,4,81,4,86,8, 85,6,83,2,81,8, 83,4,86,4,90,8, 88,4,86,4,83,8, 86,4,90,4,93,8, 88,4,90,4,85,8, 86,6,83,2,79,8, 81,4,85,4,88,8, 90,6,88,2,86,8, 83,4,86,4,91,8, 90,4,86,4,81,8, 88,4,85,4,81,8, 83,4,86,4,91,4,90,4, 88,4,85,4,88,8, 86,4,83,4,86,4,90,4, 86,16]);
  for(let b=0;b<16;b++){const t=b*bar,h=b>7,r=c[b][0],Q=rzTri(c[b]),V=[...Q,Q[0]+12,Q[1]+12,Q[2]+12];I.low(t,r-(r>35?12:0),bar*.9,.15);for(const n of Q){I.str(t,n+(r>36?12:24),bar*.97,h?.03:.022,2400,.2);if(h)I.choir(t,n+(r>36?12:24),bar*.97,.028)}for(let s=0;s<16;s++){const x=t+s*e;if(s%2===0)I.koto(x,V[[0,2,3,4,5,4,3,2][s/2]]+(r>36?12:24),.07);if('x.....x...x.....'[s]==='x')I.taiko(x,s?.18:.3,s?104:82);if(s%4===2)I.hat(x,.025)}if(b%8===0)I.cym(t,.14,3);mel(I,m,b,t,e,(x,n,l)=>{I.shaku(x,n-12,l,.09);I.str(x,n,l,h?.04:.022,3600,.06);if(h)I.horn(x,n-12,l,.06)})}},
 t(I,e,bar){const c=[[38,3],[38,3],[39,4],[39,4],[41,4],[41,4],[43,4],[33,4]],m=rzAt([74,4,77,4,76,4,74,4, 81,12,77,4, 75,4,79,4,82,4,79,4, 87,12,84,4, 77,4,81,4,84,4,81,4, 89,12,86,4, 83,4,86,4,91,4,86,4, 85,4,88,4,93,8]);
  for(let b=0;b<8;b++){const t=b*bar,r=c[b][0],Q=rzTri(c[b]);if(b%2===0)I.gong(t,.07);for(let s=0;s<16;s++){const x=t+s*e;if(s%2===0)I.bass(x,r+(s%8===6?12:s%8===4?7:0),e*1.6,.15);I.str(x,Q[s%3]+12+(r<36?12:0),e*.9,.022,2000,.01);if('x..x..x.x..x..xx'[s]==='x')I.taiko(x,s%8?.24:.4,s%8?110:80);if(s%2)I.shime(x,.04)}mel(I,m,b,t,e,(x,n,l)=>{I.shaku(x,n,l,.08);I.horn(x,n-12,l,.05)});if(b===7)I.swell(t,bar)}},
 c(I,e,bar){for(let b=0;b<4;b++){const t=b*bar;if(!b)I.gong(t,.14);I.low(t,b%2?27:26,bar*.95,.2);for(const n of b%2?[51,57,58]:[50,56,57])I.choir(t,n,bar*.98,.026,'o');I.taiko(t,.26,66);I.taiko(t+2*e,.15,66);if(b%2)I.glass(t+9*e,[93,92][b>>1],.02,1.4)}},
 z(I,e,bar){const c=[[38,4],[35,3],[31,4],[33,4],[38,4],[42,3],[31,4],[33,4]],m=rzAt([69,6,71,2,74,8, 78,4,74,4,73,2,71,6, 71,4,74,4,79,8, 76,6,74,2,73,8, 74,4,78,4,81,8, 81,6,78,2,73,8, 79,4,78,4,74,4,71,4, 76,4,73,4,69,8]);
  for(let b=0;b<8;b++){const t=b*bar,r=c[b][0],Q=rzTri(c[b]),V=[...Q,Q[0]+12,Q[1]+12,Q[2]+12],u=r>36?12:24;I.low(t,r-(r>35?12:0),bar*.9,.15);for(const n of Q){I.choir(t,n+u,bar*.98,.03);I.str(t,n+u,bar*.98,.022,2000,.4)}for(let s=0;s<16;s+=2)I.koto(t+s*e,V[[0,2,3,4,5,4,3,2][s/2]]+u,.07,1.5);if(b%4===0)I.bell(t,86,.03,3);mel(I,m,b,t,e,(x,n,l)=>{I.shaku(x,n,l,.1);I.str(x,n+12,l,.02,3000,.1)})}},
 r(I,e,bar){const c=[[38,4],[35,3],[31,4],[33,4],[38,4],[30,3],[31,4],[33,4]],m=rzAt([78,3,81,3,78,2,76,4,74,4, 71,3,74,3,78,2,76,8, 74,3,79,3,83,2,81,4,79,4, 76,3,78,3,81,2,76,8, 78,3,81,3,86,2,85,4,81,4, 78,3,81,3,78,2,73,8, 74,3,76,3,78,2,83,4,79,4, 81,6,76,2,73,8]);
  for(let b=0;b<8;b++){const t=b*bar,r=c[b][0],Q=rzTri(c[b]),u=r>36?12:24,V=[...Q,Q[0]+12,Q[1]+12];I.low(t,r-(r>35?12:0),bar*.9,.13);for(let s=0;s<16;s++)if('x.xx.x.xx.xx.x.x'[s]==='x')I.koto(t+s*e,V[[0,2,3,4,3,2,1,2][s%8]]+u,s%8?.05:.08,1.2);for(const n of Q)I.str(t,n+u,bar*.97,.016,1500,.4);for(const s of[0,6,10])I.taiko(t+s*e,s?.1:.18,82);if(b%2)I.holz(t+14*e,.03);mel(I,m,b,t,e,(x,n,l)=>I.shaku(x,n,l,.09))}},
 m(I,e,bar){/* Erst die Melodie, dann ihr Spiegelbild */const o=[74,0,77,0,81,0,79,0,76,0,72,0,0,0,0,0],q=[74,0,71,0,67,0,69,0,72,0,76,0,0,0,0,0];for(let b=0;b<8;b++){const t=b*bar,r=[38,33,34,36,38,31,34,33][b],Q=rzTri([r,[3,4,4,4,3,3,4,4][b]]);I.low(t,r,bar*.95,.12);for(const n of Q)I.str(t,n+24,bar*.98,.015,1100,.6);const a=b%2?q:o,k=[0,0,3,3,5,5,0,0][b];for(let s=0;s<16;s++)if(a[s]){I.bell(t+s*e,a[s]+k,.02,2.2);I.koto(t+(s+1)*e,a[s]+k-12,.045,1.4)}if(b%4===0)I.gong(t,.05);if(b%2===0)I.choir(t,r+36,bar*1.9,.016,'o')}},
 h(I,e,bar){const m=rzAt([62,6,65,2,64,8, 0,4,69,4,68,4,65,4, 62,6,60,2,57,8, 0,4,61,4,64,8, 62,6,65,2,70,8, 69,4,65,4,64,4,60,4, 58,6,62,2,65,4,67,4, 64,6,61,2,57,8]);
  for(let b=0;b<8;b++){const t=b*bar,r=[38,38,34,33,38,36,31,33][b];for(const[s,n]of[[0,0],[4,7],[7,12],[8,0],[12,7],[15,10]])I.bass(t+s*e,r+n,e*1.5,.11);I.low(t,r-12,bar*.95,.12);if(b%2===0)I.choir(t,r+24,bar*1.95,.02,'o');for(const s of[4,12])I.holz(t+s*e,.03);I.taiko(t,.16,70);if(b%4===3)I.glass(t+10*e,[89,88][b>>2],.014,1.2);mel(I,m,b,t,e,(x,n,l)=>I.shaku(x,n+12,l,.075))}},
 k(I,e,bar){const c=[[38,3],[39,4],[38,3],[36,3],[38,3],[39,4],[34,4],[33,4],[31,3],[34,4],[38,3],[39,4],[31,3],[29,4],[33,4],[33,4]],m=rzAt([74,2,75,2,74,4,81,8, 79,2,82,2,79,4,75,8, 74,2,75,2,77,4,81,4,86,4, 84,4,79,4,75,8, 74,2,75,2,74,4,81,8, 82,2,87,2,82,4,79,8, 86,4,82,4,77,4,74,4, 73,4,76,4,81,8,
   86,4,87,4,86,4,82,4, 82,6,77,2,74,8, 81,3,86,3,89,2,86,4,81,4, 87,8,82,8, 86,4,82,4,79,4,82,4, 84,4,81,4,77,8, 81,2,82,2,81,2,79,2,76,4,73,4, 85,8,88,8]);
  for(let b=0;b<16;b++){const t=b*bar,h=b>7,r=c[b][0],Q=rzTri(c[b]),V=[...Q,Q[0]+12],u=r>36?12:24;if(b%8===0)I.cym(t,.18);for(let s=0;s<16;s++){const x=t+s*e;if('x..x..x.x..x.xx.'[s]==='x')I.taiko(x,s?.26:.42,s%8?104:78);if(s===4||s===12)I.sn(x,.13);if(s%2)I.shime(x,.045);if(s%2===0)I.bass(x,r+(s%8===6?1:0),e*1.7,.14);if('x.x.xx.x'[s%8]==='x')I.sham(x,V[[0,3,2,0,1,2,3,1][s%8]]+u-12,s%4?.05:.085)}if(h)for(const n of Q)I.choir(t,n+u,bar*.96,.026);mel(I,m,b,t,e,(x,n,l)=>{I.shaku(x,n,l,.09);I.horn(x,n-12,l,h?.06:.035)})}},
 v(I,e,bar){const c=[[38,4],[35,3],[40,3],[33,4],[38,4],[31,4],[40,3],[33,4]],m=rzAt([78,2,0,1,81,1,78,2,74,2,76,2,78,2,74,4, 71,2,0,1,74,1,78,2,74,2,71,8, 76,2,0,1,79,1,83,2,79,2,78,2,76,2,79,4, 81,2,79,2,76,2,73,2,69,8, 78,2,0,1,81,1,86,2,81,2,78,2,81,2,78,4, 79,2,0,1,83,1,79,2,74,2,76,8, 79,2,78,2,76,2,74,2,73,2,76,2,79,4, 78,2,76,2,73,2,76,2,74,8]);
  for(let b=0;b<8;b++){const t=b*bar,r=c[b][0],Q=rzTri(c[b]),u=r>36?12:24;for(let s=0;s<16;s+=4){I.bass(t+s*e,r+(s%8?7:0),e*1.6,.13);for(const n of Q)I.koto(t+(s+2)*e,n+u,.045,.4)}for(const s of[0,6,8,14])I.holz(t+s*e,.03);for(const s of[4,12])I.shime(t+s*e,.05);if(b%4===3)I.bell(t+12*e,90,.014,1);mel(I,m,b,t,e,(x,n,l)=>{I.koto(x,n,.11,.7);I.shaku(x,n,l*.7,.04)})}},
 u(I,e,bar){const c=[[38,3],[38,3],[34,4],[36,4],[31,3],[34,4],[39,4],[33,4]],m=rzAt([86,6,81,6,77,4, 79,6,77,6,74,4, 82,6,77,6,74,4, 84,4,79,4,76,8, 82,6,79,6,74,4, 86,6,82,6,77,4, 87,4,82,4,79,4,75,4, 85,4,81,4,76,8]);
  for(let b=0;b<8;b++){const t=b*bar,r=c[b][0],Q=rzTri(c[b]),V=[...Q,Q[0]+12,Q[1]+12,Q[2]+12],u=r>36?12:24;for(let s=0;s<16;s++){const x=t+s*e,i=[0,1,2,3,4,5,4,3][s%8];/* rauf und runter, wie man selbst */I.str(x,V[b%2?5-i:i]+u,e*.85,.026,2600,.01);if(s%4===0)I.taiko(x,s?.24:.38,s?96:76);if(s%4===2)I.bass(x,r+12,e*1.4,.13);if(s%2)I.hat(x,.022)}if(b%4===0)I.cym(t,.12);mel(I,m,b,t,e,(x,n,l)=>{I.shaku(x,n,l,.075);I.koto(x,n-12,.06)})}},
 w(I,e,bar){/* Jede Melodie kommt drei Viertel später noch einmal, tiefer: der Schatten */const m=rzAt([74,4,77,4,81,4,0,4, 80,4,77,4,74,4,0,4, 70,4,74,4,79,4,0,4, 81,4,76,4,73,4,0,4, 74,4,81,4,86,4,0,4, 84,4,81,4,77,4,0,4, 82,4,79,4,75,4,0,4, 81,4,80,4,81,4,0,4]);
  for(let b=0;b<8;b++){const t=b*bar,r=[38,38,31,33,38,29,39,33][b];for(let s=0;s<16;s++){const x=t+s*e;if('x.....x.x..x....'[s]==='x')I.taiko(x,s%8?.22:.36,s%8?100:74);if(s%2===0)I.bass(x,r+[0,0,12,0,7,0,12,10][s/2],e*1.5,.13);if(s%4===2)I.shime(x,.045)}I.low(t,r-12,bar*.95,.12);if(b%2===0)I.choir(t,r+24,bar*1.95,.026,'o');mel(I,m,b,t,e,(x,n,l)=>{I.shaku(x,n,l,.085);I.str(x+3*e,n-12,l,.05,900,.03);I.bell(x+3*e,n-12,.012,.8)})}},
 y(I,e,bar){const c=[[38,3],[34,4],[31,3],[33,4],[38,3],[41,4],[36,4],[33,4],[34,4],[36,4],[38,3],[41,4],[31,3],[34,4],[33,4],[33,4]],m=rzAt([74,8,81,8, 82,6,81,2,77,8, 79,8,82,8, 81,6,79,2,76,8, 74,8,81,8, 84,6,81,2,77,8, 79,4,76,4,84,8, 85,8,81,8,
   86,8,82,8, 88,6,84,2,79,8, 89,8,86,8, 84,6,81,2,77,8, 86,6,82,2,79,8, 86,4,89,4,94,8, 93,8,88,8, 85,4,88,4,93,8]);
  for(let b=0;b<16;b++){const t=b*bar,h=b>7,r=c[b][0],Q=rzTri(c[b]),u=r>36?12:24;if(b%4===0)I.gong(t,.12);if(b%8===0)I.cym(t,.2,3);I.low(t,r-(r>35?12:0),bar*.95,.2);for(const n of Q)I.choir(t,n+u,bar*.98,h?.045:.032,h?'a':'o');for(let s=0;s<16;s++){const x=t+s*e;if('x..x..x...x.x...'[s]==='x')I.taiko(x,s?.28:.46,s%8?96:68);if(s%2===0)I.str(x,Q[(s/2)%3]+u,e*1.6,.024,1800,.01);if(h&&s%2)I.shime(x,.04)}mel(I,m,b,t,e,(x,n,l)=>{I.horn(x,n-12,l,.075);I.str(x,n,l,h?.034:.02,3200,.08);if(h)I.shaku(x,n,l,.07)});if(b===7||b===15)I.swell(t,bar)}},
 e(I,e,bar){const c=[[38,4],[35,3],[31,4],[33,4],[38,4],[42,3],[31,4],[33,4],[35,3],[31,4],[38,4],[33,4],[31,4],[33,4],[38,4],[38,4]],m=rzAt([69,6,74,2,78,8, 78,4,76,4,74,4,71,4, 71,4,74,4,79,8, 78,6,76,2,73,8, 74,4,78,4,81,8, 81,6,78,2,73,8, 79,4,78,4,76,4,74,4, 76,12,0,4,
   83,6,81,2,78,8, 79,4,83,4,86,8, 86,6,85,2,81,8, 85,4,81,4,76,8, 79,4,83,4,88,4,86,4, 85,6,81,2,76,8, 78,4,76,4,74,8, 74,16]);
  for(let b=0;b<16;b++){const t=b*bar,h=b>7,r=c[b][0],Q=rzTri(c[b]),V=[...Q,Q[0]+12,Q[1]+12,Q[2]+12],u=r>36?12:24;I.low(t,r-(r>35?12:0),bar*.9,.14);for(const n of Q){I.str(t,n+u,bar*.98,h?.026:.016,2200,.4);if(h)I.choir(t,n+u,bar*.98,.026)}for(let s=0;s<16;s+=2)I.koto(t+s*e,V[[0,2,3,4,5,4,3,2][s/2]]+u,.07,1.5);if(h){I.taiko(t,.18,80);if(b%2)I.taiko(t+10*e,.1,96)}if(b%4===0)I.bell(t,86,.026,3);mel(I,m,b,t,e,(x,n,l)=>{I.shaku(x,n,l,.09);if(h)I.str(x,n+12,l,.018,3400,.1)})}}};
festMus();
/* Ein Sechzehntel, gibt seine Länge zurück */
function ton(t,k,n){if(!MS[k])return.1;const e=60/MB[k]/4;if(RZ?.A!==A)RZ={...rzMk(),A};if(!MT[k]){const l=MT[k]=[];MS[k](new Proxy({},{get:(_,f)=>(...a)=>{const i=Math.floor(a[0]/e+1e-6);(l[i]||=[]).push([f,a[0]-i*e,a.slice(1)])}}),e,16*e)}RZ.ma.gain.setTargetAtTime(RZV,t,.01);/* Beim Fest gibt die Szene den Takt vor, auch nach einer Pause */if(k>'0'&&k<'4'){if(!n)FP.n0=Math.max(0,Math.round(festT()));n+=FP.n0;FP={...FP,k,n,t};if(n>=ML[k]*16)return e}for(const[f,u,a]of MT[k][n%(ML[k]*16)]||[])RZ[f](t+u,...a);return e}
const mus=()=>!Z?'Ta':panel?panel==='pause'?'T0':'Tz':Z.mus==='b'?'b0':Z.mus[1]?Z.mus:'T'+Z.mus;
/* ---------- Fenster: Szenenauswahl, Pause, geschafft ---------- */
/* Die Kapitel: a erste, e letzte Szene, g Funken beim ersten Mal */
const KAP=[{n:'Die gestohlenen Laternen',a:0,e:7,g:1500,t:'Jeden Abend werden in der Stadt die Laternen angezündet. Bis heute einer kommt und das Licht stiehlt.',f:'Die Laternen brennen wieder. Doch da oben am Himmel hat etwas Hunger bekommen …'},
 {n:'Der Fluss der Sterne',a:8,e:13,g:2000,t:'Die Sonne geht nicht mehr auf, und am Himmel fehlen die Sterne. Ein Frosch mit Hut weiß, wohin sie gefallen sind.',f:'Hibi ist fort. Und der Himmel ist so leer wie noch nie.'},
 {n:'Hinter der Nacht',a:14,e:19,g:2500,t:'Dort, wo alles Vergessene liegt, gibt es kein Licht. Und Hibi ist irgendwo da drin.',f:'Hibi ist wieder da, und du kennst den Namen. Jetzt fehlt nur noch jemand, der ihn hört.'},
 {n:'Der Name der Nacht',a:20,e:25,g:4000,t:'Der letzte Stern ist aus. Die ganze Stadt steht auf dem Platz und hat denselben Plan: ein Fest.',f:'Die Nacht hat ihren Namen wieder, und die Stadt ihren Himmel.'}];
const SPL=SZ.map(s=>s.sp??3),ALLK=KAP.map(k=>SPL.slice(k.a,k.e+1).reduce((a,b)=>a+b,0)),bits=v=>(v&1)+(v>>1&1)+(v>>2&1),habe=k=>save.st.s.reduce((a,v,i)=>a+(i>=KAP[k].a&&i<=KAP[k].e?Math.min(SPL[i],bits(v)):0),0),GSPL=500;let lohn=null,ka=0;
const sterb=(n,a)=>`<i aria-label="${n} von ${a} Sternsplittern">${'★'.repeat(n)}${'☆'.repeat(a-n)}</i>`;
function pan(){const v=$('span');v.hidden=!panel;bed();if(!panel)return;const q=save.st;let h='';
 if(panel==='menu'){const k=KAP[ka],n=habe(ka),A=ALLK[ka],z=q.z>=k.a&&q.z<=k.e&&!q.d[ka]?q.z:k.a;
  h=`<nav aria-label="Kapitel">${KAP.map((c,i)=>{const zu=c.a>q.z;return`<button data-c="${i}"${zu?' disabled':''} aria-pressed="${i===ka}"><b>${i+1}</b><span>${zu?'Noch verborgen':c.n}</span></button>`}).join('')}</nav><small>Kapitel ${ka+1}</small><h2>${k.n}</h2><p>${k.t}</p><div class="row"><button class="main" data-s="${z}">${z>k.a?'Weiterspielen: Szene '+(z-k.a+1):q.d[ka]?'Noch einmal von vorn':ka?'Kapitel beginnen':'Geschichte beginnen'}</button></div><ol>${SZ.slice(k.a,k.e+1).map((s,j)=>{const i=j+k.a;return`<li><button data-s="${i}"${i>q.z?' disabled':''}><b>${j+1}</b><span>${i>q.z?'Noch verborgen':s.n}</span>${SPL[i]&&i<=q.z?sterb(bits(q.s[i]),3):''}</button></li>`}).join('')}</ol><p class="small">Sternsplitter: ${n} von ${A}. ${q.a[ka]?'Du hast alle gefunden!':'Findest du alle in diesem Kapitel, gibt es '+GSPL+' Funken extra.'}</p><div class="row"><button data-m="raus">Zur Startseite</button></div>`}
 if(panel==='pause'){const k=KAP[kapi(zi)];h=`<small>Kapitel ${kapi(zi)+1}, Szene ${zi-k.a+1} von ${k.e-k.a+1}</small><h2>Pause</h2><div class="col"><button class="main" data-m="weiter">Weiterspielen</button><button data-s="${zi}">Szene neu starten</button><button data-m="liste">Alle Szenen</button><button data-m="raus">Zur Startseite</button></div>`}
 if(panel==='ende'){const k=KAP[ka],l=ka===KAP.length-1,n=habe(ka),A=ALLK[ka];h=`<small>Kapitel ${ka+1}</small><h2>${l?'Ende von Season 1':'Geschafft!'}</h2><p>${k.f}</p>${l?'<p><b>Danke fürs Spielen!</b></p>':''}${lohn?.g?`<p class="lohn">Du bekommst ${lohn.g} Funken${lohn.a?' (davon '+GSPL+' für alle Sternsplitter)':''}!</p>`:''}<p class="small">Sternsplitter: ${n} von ${A}${n<A?'. Ein paar sind noch versteckt.':'. Du hast alle gefunden!'}</p><div class="col">${l?'':`<button class="main" data-s="${k.e+1}">Weiter mit Kapitel ${ka+2}</button>`}<button${l?' class="main"':''} data-m="raus">Zur Startseite</button><button data-m="liste">Alle Szenen</button></div>`}
 v.innerHTML='<div>'+h+'</div>';v.scrollTop=0;v.querySelector('.main').focus({preventScroll:true})}
/* Welche Knöpfe gerade zu sehen sind */
function bed(){$('stou').hidden=!Z||!!panel||!!dl;$('stou').className=Z&&SZ[zi].hr?'hr':'';$('stbar').hidden=!Z||!!panel;K={}}
$('span').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.c!=null){ka=+b.dataset.c;return pan()}if(b.dataset.s!=null){const i=+b.dataset.s;if(i>save.st.z)return;document.activeElement?.blur();audio();return los(i)}const m=b.dataset.m;if(m==='weiter')pause(false);if(m==='raus')menu();if(m==='liste'){if(Z)ka=kapi(zi);Z=null;dl=null;$('sdlg').hidden=true;panel='menu';cy=0;cx=0;pan()}};
function pause(on){if(!Z||panel&&panel!=='pause')return;panel=on?'pause':'';if(on)pan();else{document.activeElement?.blur();pan();if(dl?.ch)$('sch').firstChild?.focus({preventScroll:true})}$('sdlg').hidden=!!panel||!dl;last=performance.now()}
function ende(){const q=save.st;ka=kapi(zi);const k=KAP[ka];lohn={g:0,a:0};if(!q.d[ka])lohn.g+=k.g;if(!q.a[ka]&&habe(ka)>=ALLK[ka]){q.a[ka]=1;lohn.a=1;lohn.g+=GSPL}q.d[ka]++;q.z=Math.max(q.z,Math.min(SZ.length-1,k.e+1));save.coins+=lohn.g;store();dl=null;$('sdlg').hidden=true;panel='ende';fa=0;pan();sfx('win')}
function bildMenu(){cx=calm?300:T*16;cy=0;p=null;himmel(.62,1);g.fillStyle='#04020c';al(.35,()=>g.fillRect(0,vt(),W,vh()))}
/* ---------- Auf und zu ---------- */
function auf(){mode='story';paused=false;Z=null;panel='menu';ka=save.st.d[KAP.length-1]?ka:kapi(save.st.z);K={};fa=0;fn=null;$('menu').hidden=$('over').hidden=true;$('vsto').hidden=false;$('sound').hidden=false;$('sound').className='sto';$('touch').className='';document.activeElement?.blur();audio();pan()}
function zu(){Z=null;dl=null;panel='';$('vsto').hidden=true;$('sdlg').hidden=true}
function lauf0(d){if(mode!=='story'){if(!$('vsto').hidden)zu();return false}time+=d;tick(d);music();if(mode==='story')bild();return true}
/* ---------- Eingabe ---------- */
const druck=(k,on)=>{if(on){if(k==='up'&&!K.up&&p)p.buf=.12;if(!K[k]&&Z&&p&&!fn&&frei())Z.taste?.(k);K[k]=1}else K[k]=0};
addEventListener('keydown',e=>{if(mode!=='story'||e.target.matches?.('input')||e.ctrlKey&&!e.code.startsWith('Control')||e.metaKey)return;const a=KM[0][e.code];
 if(e.key==='Escape'||a==='pause'&&!dl?.ch){e.preventDefault();if(e.repeat)return;if(panel==='pause')pause(false);else if(Z&&!panel)pause(true);else if(e.key==='Escape')menu();return}
 if(panel)return;if(dl){const go=e.code==='Space'||e.code==='Enter'||e.code==='KeyE';if(dl.ch){const l=[...$('sch').children],i=l.indexOf(document.activeElement);if(a==='up'&&!go||a==='left'){e.preventDefault();l[(i-1+l.length)%l.length].focus()}else if(a==='down'||a==='right'){e.preventDefault();l[(i+1)%l.length].focus()}else if(go){e.preventDefault();if(!e.repeat)(l[i]||l[0]).click()}}else if(go||a==='right'||a==='down'){if(document.activeElement===$('ssk'))return;e.preventDefault();if(!e.repeat)weiter()}return}
 if(a){e.preventDefault();if(!e.repeat)druck(a,true)}});
addEventListener('keyup',e=>{if(mode==='story'&&KM[0][e.code])druck(KM[0][e.code],false)});
addEventListener('blur',()=>{if(mode==='story'&&Z&&!panel)pause(true)});
$('stou').querySelectorAll('button').forEach(b=>{const k=b.dataset.k;b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture?.(e.pointerId);druck(k,true)};b.onpointerup=b.onpointercancel=()=>druck(k,false);b.oncontextmenu=e=>e.preventDefault()});
$('sps').onclick=()=>pause(true);$('snx').onclick=e=>{e.stopPropagation();document.activeElement?.blur();weiter()};$('sdlg').onclick=e=>{if(!e.target.closest('button'))weiter()};$('ssk').onclick=e=>{e.stopPropagation();document.activeElement?.blur();if(!dl)return;const i=dl.l.findIndex((q,j)=>j>=dl.i&&q.q);if(i<0){dl.i=dl.l.length;dl.t='';dl.n=0;dl.ch=null}else{if(dl.ch)return;dl.i=i-1;dl.t='';dl.n=0}weiter()};
const tipp0=()=>{if(dl&&!panel)weiter()};
/* ---------- Karte auf der Startseite ---------- */
let kk='';function karte(){const an=!!(STF||owner),b=$('stgo');b.hidden=!an;if(!an)return;const q=save.st,k=JSON.stringify([q,STF]);if(k===kk)return;kk=k;$('stt').hidden=!!STF;{const j=kapi(q.z),n=KAP.reduce((a,_,i)=>a+habe(i),0),A=ALLK.reduce((a,b)=>a+b,0);$('sts').textContent=q.d[KAP.length-1]?'Season 1 geschafft. Sternsplitter: '+n+' von '+A:q.z?'Kapitel '+(j+1)+', Szene '+(q.z-KAP[j].a+1)+': '+SZ[q.z].n:'Kapitel 1: Die gestohlenen Laternen'}
 const c=b.querySelector('canvas'),x=c.getContext('2d'),W0=W,T0=T;g=x;T=1.3;try{x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,560,170);x.save();x.translate(180,-168);x.scale(.86,.86);const o=town();for(const L of o){x.drawImage(L.s[1],-120,60);x.globalAlpha=.8;x.drawImage(L.li,-120,60);x.globalAlpha=1}x.restore();lat(270,46,.8,1);lat(430,34,.62,1,'#ffd76b');lat(520,62,.9,1,'#ff8fb0');x.save();x.translate(350,150);x.scale(1.55,1.55);figure(dress({x:0,y:0,h:52,ground:true,run:.01,pose:0,combo:0}));x.restore();flamme(400,72,1.5,T,1);x.save();x.translate(490,152);x.scale(-1.35,1.35);taro(0,0,1,{glas:1});x.restore()}finally{g=G;T=T0}}
$('stgo').onclick=auf;
return{auf,zu,loop:lauf0,mus,ton,karte,tipp:tipp0,
 /* Nur für die Tests */
 los,get z(){return Z},get i(){return zi},get p(){return p},get dl(){return dl},get panel(){return panel},get K(){return K},set K(v){K=v},druck,weiter,get hp(){return hp},set hp(v){hp=v},tick,bild,SZ,habe,get falls(){return falls},get cx(){return cx},get T(){return T},get cp(){return cp},MS,ML,KAP,SPL}})();
/* ===== STORY MODE ENDE ===== */
let last=performance.now(),acc=0,tick=0;const S=1/120;
function sim(d){
 if(EK&&boAsk)return;if(count>0){const c=Math.ceil(count);count-=d;if(Math.ceil(count)!==c)sfx(count>0?'tick':'go');return}
 time+=d;const lead=Math.max(...P.map(p=>p.alive?p.x:-1e9));if(lead>-1e8)grow(lead+W*1.6+900);if(RUNEV)evMark();if(BOSS&&mode==='play')bossStep(d);
 /* Gerade hat ein neuer Abschnitt begonnen: Der Läufer steht woanders, also mit dem nächsten Schritt weiter */
 if(EK&&!EK.t)return;
 for(const p of P){if(p.bot)bot(p);step(p,d);if(P.length>1&&p.alive&&p.x<camX-30)die(p,'Abgehängt')}
 crumble(d);for(const r of L.drums)if(r.hit>0)r.hit-=d;
 if(lead>-1e8){const t=lead-W*(P.length>1?.5:mode==='menu'?.68:.16);camX+=(t-camX)*Math.min(1,d*(P.length>1?4:9))}
 if(P.every(p=>!p.alive)){endT+=d;if(endT>.9)mode==='menu'?scene():mode==='play'&&(brHerz()||finish())}}
function prune(){const c=camX-900,k=a=>a.filter(o=>o.x+(o.w||0)>c);L.roofs=k(L.roofs);L.obs=k(L.obs);L.sparks=k(L.sparks);L.plats=k(L.plats);L.drums=k(L.drums)}
/* Ein Fehler in einem Bild darf nie das ganze Spiel anhalten */
let bad=0;
function frame(n){requestAnimationFrame(frame);
 try{if(innerWidth!==fitW||innerHeight!==fitH)fit();loop(n);drawPvFig(n);drawBossIntro(n);bad=0}
 catch(e){if(!bad)console.error(e);g=G;for(let i=0;i<12;i++)G.restore();G.globalAlpha=1;acc=0;cBack=false;
  if(++bad===60){bad=0;try{menu();toast('Da ging etwas schief. Dein Spielstand ist sicher, starte einfach neu.')}catch(x){}}}}
/* Figur im Profilfenster, liegt über allen Räumen */
function drawPvFig(n){
 if(pvId&&!$('vpv').hidden){const q=pvPf;drawCard($('pvf'),$('pvb'),+$('pvc').dataset.p,{c:SKINS[q?.c||0][0],f:q?.f||0,hat:q?.h||0,t:0,o:Object.fromEntries(PARTS.map((k,i)=>[k,q?.o[i]||0]))},n)}}
function loop(n){const d=Math.max(0,Math.min(.05,(n-last)/1000));last=n;
 if(STO.loop(d))return;
 if(mode==='chill'){time+=d;cStep(d,n);music();cDraw();return}
 if(!paused&&mode!=='over'&&!(calm&&mode==='menu'&&time>.5)){acc+=d*ekWarp();while(acc>=S){acc-=S;sim(S);if(mode==='over')break}}
 for(const f of fx){f.l-=d;f.x+=f.vx*d;f.y+=f.vy*d;if(!f.t&&!f.k)f.vy+=700*d}fx=fx.filter(f=>f.l>0);
 if(++tick%120===0)prune();
 if(!paused&&count<=0)for(const p of P)if(p.t&&p.alive){const k=TC[p.t],q=TK[p.t],h=Math.random();
  if(q==='feuer'){if(tick%2===0)fx.push({k:q,s:h,x:p.x-20,y:p.y-8-h*34,c:k[0],l:.6,m:.6,vx:-50,vy:-15-h*25})}
  else if(q==='licht'){if(tick%3===0)fx.push({k:q,s:h,x:p.x-14,y:p.y+4,c:k[tick/3%k.length],l:.8,m:.8,vx:0,vy:-6})}
  else if(q==='stern'){if(tick%3===0)fx.push({k:q,x:p.x-18,y:p.y-6-h*44,c:k[tick/3%k.length],l:.8,m:.8,vx:-70,vy:-40+h*110})}
  else if(q==='knall'){if(tick%9===0)fx.push({k:q,s:h,x:p.x-26-h*14,y:p.y-4-Math.random()*56,c:k[tick/9%k.length],l:.6,m:.6,vx:0,vy:0})}
  else if(q){if(tick%8===0)fx.push({k:q,s:h,x:p.x-14,y:p.y-8-h*34,c:k[tick/8%k.length],l:1,m:1,vx:-30,vy:q==='blase'?-55:35})}
  else if(tick%4===0)fx.push({x:p.x-14,y:p.y-8-h*30,c:k[tick/4%k.length],l:.5,vx:-40,vy:-60})}
 if(mode==='menu'&&view==='inv'&&$('stage')){g=$('stage').getContext('2d');g.setTransform(1,0,0,1,0,0);packPic(save.g,g,560,calm?3:n/1000);g.setTransform(5.2,0,0,5.2,265,455);figure(dress({x:0,y:0,h:52,ground:true,run:calm?.9:n/110,combo:0}));g=G}
 if(mode==='menu'&&view==='lotto')loDome(n);
 if(mode==='menu'&&view==='start')drawCard($('face'),$('pbg'),save.p,dress({}),n);
 if(kind==='net'&&R&&mode==='play'&&n-netT>50){netT=n;send(P[0].alive)}
 music();draw()}
/* Instagram und Discord: "Neu" steht da, bis man einmal draufgetippt hat */
{let q=true;try{q=!localStorage.getItem('hashi-soc')}catch(e){}$('son').hidden=!q;$('soc').addEventListener('click',e=>{if(e.target.closest('a')){$('son').hidden=true;try{localStorage.setItem('hashi-soc','1')}catch(x){}}})}
if(WEB?.lang){$('lang').hidden=false;for(const b of $('lang').children){b.setAttribute('aria-pressed',b.dataset.lang===WEB.lang);b.onclick=()=>WEB.setLang(b.dataset.lang)}}
/* Zustand über eine neue Version hinweg: nur das Menü, Läufe beginnen neu */
/* ---------- Sammlung ----------
   Alle Gegenstände, die man bekommen kann, von gewöhnlich bis ultra. Gezählt wird nur, was man gerade besitzt.
   TEAMI gehört nicht zur Sammlung und steht gesperrt ganz unten. */
/* COLA alles, coll() was man kennen darf: Dass es die Sachen des Drachen gibt, sieht man erst, wenn man sie hat */
const TEAMI='p5',COLA=ALLID().filter(i=>i!==TEAMI&&i[0]!=='z').sort((a,b)=>RAR[a[0]][a.slice(1)]-RAR[b[0]][b.slice(1)]),coll=()=>drGot()?COLA:COLB,COLB=COLA.filter(i=>!DRI.includes(i)),COLG=[['01','Gewöhnlich','Gibt es im Shop.'],['2','Premium','Gibt es im Auktionshaus, jede volle Stunde zwei Stück.'],['3','Rare','Gibt es nicht im Shop, nur in der Lotterie, durch Tauschen, Gutscheine und Belohnungen.'],['4','Event','Gibt es nur bei Events, danach nur noch durch Tauschen.'],['5','Ultra','Das Seltenste, was es gibt. Die Sachen der Leere bekommt nur, wer den unbekannten Boss besiegt. Und sechs ganz besondere Sachen bekommt nur, wer den Boss Rush schafft, ohne ein Herz zu verlieren. Beides kann man nicht tauschen.']];
const rarOf=i=>RAR[i[0]][i.slice(1)],colN=()=>{const o=new Set(save.own);return coll().filter(i=>o.has(i)).length};let colF=0,colKey='';
const gehZ=(i,n)=>'z'+i===GSET&&!n&&!save.br.w&&!godGot();function drawCol(){if(view!=='coll')return;const el=$('vcol'),key=JSON.stringify([save.own,colF,save.skin,save.br.w>0]);if(key===colKey&&el.firstChild)return;colKey=key;const top=el.scrollTop,o=new Set(save.own),n=colN(),bar=(a,b)=>`<i class="chp" role="img" aria-label="${a} von ${b}"><i style="width:${a/b*100}%"></i></i>`,
  card=i=>{const on=o.has(i),geh=!on&&!save.br.w&&GODI.includes(i),e=geh?['???']:item(i),k=KINDS.find(q=>q[0]===i[0])[1],m=many(i);return`<li class="cc ${on?'on':'off'}" data-r="${rarOf(i)}"${geh?' data-geh':''}><canvas data-k="${i[0]}" data-i="${i.slice(1)}"></canvas><b>${e[0]}</b><small>${on?k:k+', fehlt'}</small>${on&&m>1?`<span class="cnt">${m}x</span>`:''}</li>`};
 patch(el,`<div class="bar"><h2>Sammlung</h2><button class="x" data-v="start" data-k2="x" aria-label="Schließen">X</button></div><div class="colh"><b>${n} von ${coll().length} gesammelt</b><span>${n===coll().length?'Alles komplett, Wahnsinn!':'Dir fehlen noch '+(coll().length-n)+'.'}</span>${bar(n,coll().length)}</div>
 <div class="row" id="colf" role="group" aria-label="Anzeigen">${['Alle','Habe ich','Fehlen mir'].map((t,i)=>`<button data-cf="${i}" data-k2="f${i}" aria-pressed="${colF===i}">${t}</button>`).join('')}</div>
 ${COLG.map(([q,t,h])=>{const a=coll().filter(i=>q.includes(rarOf(i))),c=a.filter(i=>o.has(i)).length,l=a.filter(i=>!colF||(colF===1)===o.has(i));return`<section class="cols" data-r="${q[q.length-1]}"><div class="colt"><h3>${t}</h3><b>${c===a.length?'Komplett!':c+' von '+a.length}</b></div>${bar(c,a.length)}<p class="small">${h}</p>${l.length?`<ul class="ccs">${l.map(card).join('')}</ul>`:`<p>${colF===1?'Hier hast du noch nichts.':'Hier fehlt dir nichts mehr.'}</p>`}</section>`}).join('')}
 <section class="cols"><div class="colt"><h3>Sets</h3></div><p class="small">Ein Set ist ein Bündel aus mehreren Sachen. Es zählt nicht zur Sammlung, sein Inhalt schon, sobald du es im Inventar auspackst.</p><ul class="ccs">${SETS.map((z,i)=>{const n=many('z'+i);return'z'+i===DSET&&!drGot()?'':`<li class="cc wide ${n?'on':'off'}" data-r="${rarOf('z'+i)}"${gehZ(i,n)?' data-geh':''}><canvas data-k="z" data-i="${i}"></canvas><b>${gehZ(i,n)?'???':z[0]}</b><small>${gehZ(i,n)?'Niemand weiß, was hier drin ist.':z[2].map(q=>item(q)[0]).join(', ')}</small>${n>1?`<span class="cnt">${n}x</span>`:''}</li>`}).join('')}</ul></section>
 <section class="cols team"><div class="colt"><h3>Nur für das Team</h3></div><p class="small">Zählt nicht zur Sammlung. Diesen Skin bekommen nur Leute aus dem Team.</p><ul class="ccs"><li class="cc ${o.has(TEAMI)?'on':'off lk'}" data-r="5"><canvas data-k="p" data-i="5"></canvas>${o.has(TEAMI)?'':LOCK}<b>${item(TEAMI)[0]}</b><small>${o.has(TEAMI)?'Profil':'Gesperrt'}</small></li></ul></section>`);paint(el);el.scrollTop=top}
$('vcol').addEventListener('click',e=>{const b=e.target.closest('button');if(b?.dataset.cf){colF=+b.dataset.cf;drawCol()}});
/* ---------- Steuerung ändern ---------- */
let kT=0,kCap=null,kSwap=-1,LAY=null;navigator.keyboard?.getLayoutMap?.().then(m=>{LAY=m;kHint();if(view==='keys')drawKeys()}).catch(()=>{});
const KN={ArrowUp:'Pfeil hoch',ArrowDown:'Pfeil runter',ArrowLeft:'Pfeil links',ArrowRight:'Pfeil rechts',Space:'Leertaste',Enter:'Enter',NumpadEnter:'Num Enter',Period:'Punkt',Comma:'Komma',ShiftLeft:'Shift links',ShiftRight:'Shift rechts',ControlLeft:'Strg links',ControlRight:'Strg rechts',Backspace:'Rücktaste',Delete:'Entf',Insert:'Einfg',Home:'Pos1',End:'Ende',PageUp:'Bild auf',PageDown:'Bild ab'};
const kName=c=>{if(KN[c])return KN[c];const q=LAY?.get?.(c)||save.klab[c];if(/^Numpad\d$/.test(c))return'Num '+c.slice(6);if(typeof q==='string'&&q.trim()&&q.length<3)return q.toUpperCase();return c.replace(/^(Key|Digit)/,'')};
const orT=(t,a)=>{const l=KEYS[t][a].map(kName);return l.length?l.length>1?l.slice(0,-1).join(', ')+' oder '+l[l.length-1]:l[0]:'keine Taste'};
function kHint(){$('khint').textContent=kActs(0).map(([a,n])=>n+': '+orT(0,a)).join('. ')+'. Zweimal springen macht einen Doppelsprung.'}
function kTouch(){const d=['down','dash','bell','up','wing'];let t=Array.isArray(save.tb)?save.tb:d;if(t.length===4&&!t.includes('wing'))t=[...t,'wing'];if(t.length!==5||!d.every(a=>t.includes(a)))t=d;[...$('touch').children].forEach((b,i)=>{b.dataset.k=t[i];b.textContent=TACT[t[i]]});return t}
function drawKeys(){if(view!=='keys'){kCap=null;kSwap=-1;return}for(const b of $('ktabs').children)b.setAttribute('aria-pressed',+b.dataset.kt===kT);
 $('kinfo').textContent=kT?'Diese Tasten gelten, wenn ihr zu zweit oder zu dritt an einer Tastatur spielt.':'Diese Tasten gelten, wenn du allein, online oder im Duell spielst. Tippe ein Feld an und drück dann die Taste, die du haben willst.';
 patch($('klist'),kActs(kT).map(([a,n])=>`<div class="kr"><b>${n}${KEYS[kT][a].length?'':'<small>Keine Taste belegt</small>'}</b>${[0,1,2].map(i=>{const c=KEYS[kT][a][i],on=kCap&&kCap.a===a&&kCap.i===i;return`<button data-ka="${a}" data-ki="${i}" data-k2="${a+i}" class="${c?'':'no'}" aria-pressed="${!!on}" aria-label="${n}, Taste ${i+1}: ${c?esc(kName(c)):'leer'}">${on?'Drück…':c?esc(kName(c)):'+'}</button>`}).join('')}</div>`).join(''));$('kclear').hidden=!(kCap&&KEYS[kT][kCap.a][kCap.i]);
 patch($('ktouch'),kTouch().map((a,i)=>`<button data-ts="${i}" data-k2="t${i}" aria-pressed="${kSwap===i}">${TACT[a]}</button>`).join(''))}
const kSay=t=>$('kmsg').textContent=t,kSave=()=>{save.keys=KEYS;kMap();kHint();store();drawKeys()};
$('vkey').addEventListener('click',e=>{const b=e.target.closest('button'),d=b?.dataset;if(!d||d.v)return;
 if(d.kt){kT=+d.kt;kCap=null;kSay('')}
 else if(d.ka){kCap={a:d.ka,i:+d.ki};kSay('Drück jetzt die Taste für „'+KACT.find(q=>q[0]===d.ka)[1]+'“. Esc bricht ab.')}
 else if(d.ts){const i=+d.ts;if(kSwap<0)kSwap=i;else{const t=[...kTouch()];[t[i],t[kSwap]]=[t[kSwap],t[i]];kSwap=-1;save.tb=t;store()}}
 else if(b.id==='kclear'&&kCap){KEYS[kT][kCap.a].splice(kCap.i,1);kCap=null;kSay('Taste entfernt.');return kSave()}
 else if(b.id==='kdef'){KEYS[kT]=KDEF()[kT];kCap=null;kSay('Die Standardtasten sind wieder da.');return kSave()}
 drawKeys()});
/* Wartet das Fenster auf eine Taste, bekommt sie sonst niemand. Liegt sie schon woanders, wandert sie hierher */
addEventListener('keydown',e=>{if(!kCap||view!=='keys'||mode!=='menu')return;e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return;const c=e.code;
 if(c==='Escape'){kCap=null;kSay('');return drawKeys()}if(!kOk(c)||/^(F\d+|Tab|Meta.*|Alt.*|ContextMenu|CapsLock|PrintScreen|Unidentified)$/.test(c))return kSay('Diese Taste geht nicht. Nimm eine andere.');
 const{a,i}=kCap,nm=KACT.find(q=>q[0]===a)[1];let from='';if(e.key?.length===1&&e.key.trim())save.klab[c]=e.key;
 for(const t of kT?[1,2,3]:[0])for(const q in KEYS[t]){const j=KEYS[t][q].indexOf(c);if(j<0||t===kT&&q===a)continue;KEYS[t][q].splice(j,1);from=' Bei „'+KACT.find(z=>z[0]===q)[1]+'“'+(t!==kT?' von Spieler '+t:'')+' ist sie jetzt weg.'}
 const l=KEYS[kT][a],o=l.indexOf(c);if(o>=0&&o!==i)l.splice(o,1);l[Math.min(i,l.length)]=c;kCap=null;kSay('„'+kName(c)+'“ ist jetzt '+nm+'.'+from);kSave()},true);
kHint();kTouch();
/* ---------- Duell um Funken ----------
   Einladung: Feld dm in der Lobby {i Duell, t an wen, b Einsatz, l Schwierigkeit}, abgelehnt wird mit dn. Danach zählt nur noch
   der Stand auf dem Server (WEB.duel), der auch bleibt, wenn jemand die Seite schließt. Jeder schreibt nur seinen eigenen Teil:
   in dabei, c zurückgetreten, g bereit für Runde, p angefangene Runde, r Meter je Runde, gu aufgegeben, cl „der andere ist weg“,
   f 'w' = deshalb gewonnen, z abgerechnet. m in save.duel: zählt Meter (Duelle von vor der Umstellung zählen noch Punkte zu Ende). Der Einsatz liegt ab dem Beitritt in save.duel und wird genau einmal ausgezahlt.
   Damit beide immer zum selben Ergebnis kommen: erst den eigenen Teil schreiben, dann frisch vom Server lesen, dann entscheiden.
   cl und die letzten Meter können sich so nicht übersehen, und wer cl beim anderen sieht, wartet dessen Entscheidung ab.
   Der Gastgeber (h) tritt erst bei, wenn der andere dabei ist. Hat der andere c gesetzt, gilt das Duell nie. */
const DMIN=10,DMAX=500,DAWAY=30000;let DU=null,duOut=null,duTo=null,duL=0,duNo=[],duKey='',duIK='',dlKey='',duHeard='';
if(save.duel&&!(typeof save.duel.i==='string'&&typeof save.duel.o==='string'&&save.duel.b>=DMIN&&save.duel.b<=DMAX))save.duel=null;save.duw=+save.duw||0;save.dul=+save.dul||0;
const duBusy=()=>!!(save.duel||duOut&&!duOut.no||DU&&!DU.end),duCl=q=>{q=q&&typeof q==='object'?q:{};return{...q,g:num(q.g,0,3)|0,p:num(q.p,0,3)|0,r:(Array.isArray(q.r)?q.r:[]).slice(0,3).map(v=>num(v,0,2e5)|0)}};
const duN=(a,b)=>Math.min(a.r.length,b.r.length),duWins=(a,b)=>{const w=[0,0];for(let k=0;k<duN(a,b);k++)if(a.r[k]!==b.r[k])w[a.r[k]>b.r[k]?0:1]++;return w};
/* 1 gewonnen, -1 verloren, 0 unentschieden, null läuft noch. Bei gleich vielen Runden zählen alle Meter zusammen */
function duRes(a,b){const[x,y]=duWins(a,b),sum=q=>q.r.reduce((n,v)=>n+v,0);if(x>1)return 1;if(y>1)return-1;return duN(a,b)<3?null:Math.sign(x-y||sum(a)-sum(b))}
/* Warte ich (a) gerade auf den anderen (b)? */
const duWait=(a,b)=>{const k=duN(a,b);return a.r.length>k||b.r.length===k&&a.g>k&&b.g<=k};
const duLive=()=>DU&&peersNow.find(p=>p.by===DU.d.o)?.presence||null;
const duShow=v=>{if(v==='f')delete $('dug').parentNode.dataset.e;const o=$('vdu').hidden;$('vdu').hidden=!v;$('duf').hidden=v!=='f';$('dug').hidden=v!=='g';if(o!==!v)ovSync()};
const duClose=()=>{duShow('');if(mode==='over')menu();else if(mode==='menu')document.querySelector(view==='start'?'#dustart':'#v'+view+' .x')?.focus({preventScroll:true})};
/* Einladen */
function duForm(id){if(!WEB||mode==='play'||duBusy())return;if(!whereIs(id))return toast('Der Spieler ist gerade nicht online.');duTo=id;duL=save.lvl||0;$('duh').textContent='Duell gegen '+nameOn(id);$('dub').value=Math.max(DMIN,Math.min(DMAX,save.dub||50,save.coins|0));duF();duShow('f');$('dub').focus()}
function duF(){const v=+$('dub').value;for(const b of $('duf').querySelectorAll('[data-db]')){b.setAttribute('aria-pressed',+b.dataset.db===v);b.disabled=+b.dataset.db>save.coins}for(const b of $('duf').querySelectorAll('[data-dl]'))b.setAttribute('aria-pressed',+b.dataset.dl===duL);const bad=!Number.isInteger(v)||v<DMIN||v>DMAX;
 $('dum').textContent=save.coins<DMIN?'Du brauchst mindestens 10 Funken.':bad?'Der Einsatz geht von 10 bis 500 Funken.':v>save.coins?'So viele Funken hast du nicht. Du hast '+tsd(save.coins)+'.':'Der Gewinner bekommt '+tsd(v*2)+' Funken. Du hast '+tsd(save.coins)+'.';const go=$('duf').querySelector('[data-du=send]');go.disabled=bad||v>save.coins;return!go.disabled&&v}
$('dub').oninput=duF;$('dub').onkeydown=e=>{if(e.key==='Enter')$('duf').querySelector('[data-du=send]').click()};
const invOf=()=>{for(const p of lOn()){const q=p.presence?.dm;if(q&&typeof q==='object'&&q.t===uid0&&!isBlk(p.by)&&typeof q.i==='string'&&/^[a-z0-9]{8,24}$/.test(q.i)&&Number.isInteger(q.b)&&q.b>=DMIN&&q.b<=DMAX&&[0,1,2].includes(q.l)&&!duNo.includes(q.i))return{i:q.i,o:p.by,n:nameOn(p.by),b:q.b,l:q.l,m:1}}return null};
function duSend(o,b,l){if(duBusy()||save.coins<b||mode==='play')return;const v=invOf();if(v&&v.o===o&&v.b===b&&v.l===l)return duJoin(v);
 const i=Array.from(crypto.getRandomValues(new Uint8Array(16)),x=>'abcdefghijklmnopqrstuvwxyz234567'[x&31]).join(''),rec=WEB.duel(i);if(DU?.end)DU=null;save.dub=b;store();
 duOut={i,t:o,n:nameOn(o),b,l,rec,till:Date.now()+45000,no:''};rec.on(q=>{const a=q[o];if(duOut?.i!==i||duOut.no||!a?.in||a.c)return;if(save.coins<b||save.duel)return duBack('Du hast nicht mehr genug Funken.');rec.close();const d={i,o,n:duOut.n,b,l,h:1,m:1};duOut=null;duPay(d)});duKey='';lobbySync();duDraw();duShow('g');$('dug').querySelector('button')?.focus()}
function duBack(t){if(!duOut)return;duOut.rec.close();duOut.no=t||'x';lobbySync();if(t)duDraw();else{duOut=null;duClose()}}
/* Einsatz hinlegen und beitreten */
function duPay(d){save.coins-=d.b;save.duel=d;store();if(mode==='menu')drawMenu();audio();sfx('go');duOpen(d)}
function duJoin(v){if(save.duel||DU&&!DU.end||mode==='play'||save.coins<v.b)return;if(duOut){duOut.rec.close();duOut=null}ovClose();askLv(null);duPay({...v,h:0});duInv();lobbySync()}
function duInv(){const v=WEB&&mode!=='play'&&!save.duel&&!(DU&&!DU.end)&&!banned?invOf():null,k=JSON.stringify([v,v&&save.coins>=v.b]);if(k===duIK)return;duIK=k;$('dui').hidden=!v;if(!v)return;if(duHeard!==v.i){duHeard=v.i;if(A)sfx('bell')}
 patch($('dui'),`<p><b>${esc(v.n)}</b> fordert dich zum Duell heraus: <b>${v.b} Funken</b> Einsatz, ${LV[v.l]}, bis zu 3 Runden.</p>${save.coins<v.b?'<p>Dafür hast du nicht genug Funken.</p>':''}<div class="row"><button class="main" data-du="yes" data-k2="y" ${save.coins<v.b?'disabled':''}>Annehmen</button><button data-du="no" data-k2="n">Ablehnen</button></div>`)}
$('dui').onclick=e=>{const a=e.target.closest('button')?.dataset.du,v=invOf();if(!a)return;if(!v)return duInv();if(a==='yes')return duJoin(v);duNo=[v.i,...duNo].slice(0,5);lobbySync();duInv()};
/* Verbinden, auch wieder nach dem Neuladen */
function duOpen(d){const rec=WEB.duel(d.i),D=DU={d,rec,me:duCl(),ot:duCl(),ok:false,t0:Date.now(),run:null,sc:null,auto:0,rdy:false,at:0,sig:'',tick:Date.now(),busy:false,more:false,end:null,sure:false,out:false};if(R){const r=R;R=null;peersNow=[];$('lobby').hidden=true;net('Raum verlassen.');r.leave().catch(()=>{})}
 rec.on(q=>{if(DU!==D&&!D.end)return;duTake(D,q);if(D.end){if(D.out&&(D.ot.z||!D.ot.in)){rec.close();rec.drop()}return}duStep()});
 const live=async()=>{try{room=room||await cap('room');const m=await room.join('duell-'+d.i);if(DU!==D||D.end)return m.leave();R=m;m.onPeers(c=>{if(R===m){peersNow=c.peers;if(mode!=='play')duDraw()}},()=>{})}catch(e){if(DU===D&&!D.end)setTimeout(live,3000)}};live();duKey='';duDraw();duShow('g')}
const duTake=(D,q)=>{D.me=duCl(q[uid0]);D.ot=duCl(q[D.d.o]);D.ok=true},duPut=async(D,o)=>{await D.rec.put(o);Object.assign(D.me,o)},duRead=async D=>duTake(D,await D.rec.read());
async function duStep(){const D=DU;if(!D||D.end||!D.ok)return duDraw();if(D.busy){D.more=true;return}D.busy=true;
 try{do{D.more=false;await duGo(D)}while(D.more&&!D.end)}catch(e){}D.busy=false;duDraw()}
async function duGo(D){const d=D.d,now=Date.now();if(D.end)return;
 if(D.me.c||D.ot.c)return duEnd(D,0,'void');
 if(d.h){if(!D.ot.in)return duEnd(D,0,'void');if(!D.me.in)await duPut(D,{in:1})}
 else{if(!D.me.in)await duPut(D,{in:1});if(!D.ot.in){if(now-D.t0<15000)return;await duPut(D,{c:1});return duEnd(D,0,'void')}}
 if(D.ot.f==='w')return duEnd(D,-1,'weg');if(D.me.f==='w')return duEnd(D,1,'weg');if(D.me.gu)return duEnd(D,-1,'auf');if(D.ot.gu)return duEnd(D,1,'auf');
 if(D.me.cl){await duRead(D);if(D.ot.f==='w'||D.ot.gu){D.more=true;return}D.at=0;if(!duWait(D.me,D.ot))return duPut(D,{cl:0});await duPut(D,{f:'w'});return duEnd(D,1,'weg')}
 if(D.ot.cl)return;
 /* Eine angefangene Runde, die es auf dieser Seite nicht mehr gibt, zählt 0 Meter. Sonst könnte man sie einfach wiederholen */
 if(D.run==null&&D.sc==null&&D.me.p>D.me.r.length)D.sc=0;
 if(D.sc!=null){await duPut(D,{r:[...D.me.r,D.sc]});D.sc=null;D.run=null}
 let v=duRes(D.me,D.ot);if(v!=null){await duRead(D);if(D.ot.cl||D.ot.f){D.more=!!D.ot.f;return}v=duRes(D.me,D.ot);if(v!=null)return duEnd(D,v,'');return}
 const k=duN(D.me,D.ot);
 if(D.me.r.length===k&&D.run==null){if(D.me.g<=k){D.auto||=now+(k?8000:5000);if(now<D.auto&&!D.rdy)return;await duPut(D,{g:k+1});D.auto=0;D.rdy=false;D.more=true;return}
  if(D.ot.g>k){D.run=k;try{await duPut(D,{p:k+1})}catch(e){D.run=null;throw e}if(D.end)return;D.at=0;D.sure=false;duShow('');round=k+1;begin('net',hash(d.i+':'+k),d.l);send(true);return}}
 /* Rührt sich der andere zu lange nicht, gewinne ich. Eigene Aussetzer zählen nicht mit */
 if(!duWait(D.me,D.ot)){D.at=0;D.sig='';return}const l=duLive(),sig=JSON.stringify([D.ot.g,D.ot.p,D.ot.r,l&&l.x,l&&l.r]);if(sig!==D.sig||!D.at||!WEB.online()){D.sig=sig;D.at=now}else if(now-D.at>DAWAY){await duPut(D,{cl:1});D.more=true}}
function duEnd(D,v,why){if(D.end)return;D.end={v,why};const d=D.d;if(save.duel?.i===d.i){save.duel=null;save.coins+=v>0?d.b*2:v<0?0:d.b;if(why!=='void'){if(v>0)save.duw++;if(v<0)save.dul++}store()}
 if(mode==='play'){mode='over';$('touch').className='';$('sound').className=''}if(R){const r=R;R=null;peersNow=[];r.leave().catch(()=>{})}
 D.rec.put({z:1}).catch(()=>{}).then(()=>{D.out=true;if(D.ot.z||!D.ot.in){D.rec.close();D.rec.drop()}else setTimeout(()=>D.rec.close(),60000)});
 if(mode==='menu')drawMenu();audio();if(v>0){sfx('bell');sfx('go')}else if(v<0)sfx('out');D.end.c=save.coins;duKey='';duDraw();duShow('g');/* nicht auf einen Knopf, sonst löst der letzte Sprung mit der Leertaste ihn aus */$('dug').querySelector('.duw')?.focus()}
/* Ein Lauf im Duell ist vorbei */
function duFin(v){$('over').hidden=true;const D=DU;if(D.end)return;D.sc=v;D.sure=false;duKey='';duDraw();duShow('g');duStep()}
setInterval(()=>{const D=DU,now=Date.now();if(D&&!D.end){if(now-D.tick>5000)D.at=0;D.tick=now;if(mode!=='play'||duN(D.me,D.ot)<D.me.r.length)duStep()}
 if(duOut&&!duOut.no){const p=lOn().find(p=>p.by===duOut.t);if(lOn().some(p=>p.by===duOut.t&&Array.isArray(p.presence?.dn)&&p.presence.dn.includes(duOut.i)))duBack(duOut.n+' hat abgelehnt.');else if(!p)duBack(duOut.n+' ist nicht mehr online.');else if(now>duOut.till)duBack(duOut.n+' hat nicht geantwortet.');else duDraw()}},500);
function duDraw(){if(mode==='play'&&!(DU&&DU.end))return;if(duOut||!DU?.end)delete $('dug').parentNode.dataset.e;let h='',x=null;const bt=(a,t,c='')=>`<button class="${c}" data-du="${a}" data-k2="${a}">${t}</button>`;
 if(duOut)h=duOut.no?`<h2>Kein Duell</h2><p role="status">${esc(duOut.no)}</p><div class="row">${bt('ok','Schließen','main')}</div>`:`<h2>Warte auf ${esc(duOut.n)}</h2><p>${duOut.b} Funken Einsatz, ${LV[duOut.l]}. Noch ${Math.max(0,Math.ceil((duOut.till-Date.now())/1000))} Sekunden.</p><div class="row">${bt('off','Zurückziehen')}</div>`;
 else if(DU){const D=DU,d=D.d,me=D.me,ot=D.ot,[a,b]=duWins(me,ot),k=duN(me,ot),n=esc(d.n),l=duLive(),mine=D.sc!=null&&me.r.length===k?[...me.r,D.sc]:me.r,E=D.end,u=d.m?' m':'';let t='';
  if(E)t=E.why==='void'?n+(d.h?' ist abgesprungen.':' ist nicht beigetreten.')+' Du hast deinen Einsatz zurück.':E.v>0?(E.why==='weg'?n+' ist nicht zurückgekommen. ':E.why==='auf'?n+' hat aufgegeben. ':'')+'Der ganze Einsatz gehört dir: '+tsd(d.b)+' von dir und '+tsd(d.b)+' von '+n+'.':E.v<0?(E.why==='weg'?'Du warst zu lange weg. ':E.why==='auf'?'Du hast aufgegeben. ':'')+'Dein Einsatz geht an '+n+'.':'Genau gleich weit! Jeder bekommt seinen Einsatz zurück.';
  else if(!D.ok)t='Verbinde…';else if(!ot.in)t='Warte, bis '+n+' beitritt…';else if(ot.cl)t='Prüfe die Verbindung…';
  else if(duRes(me,ot)!=null)t='Ergebnis wird geprüft…';
  else if(mine.length>k||me.g>k){const s=D.at&&Date.now()-D.at>8000?Math.max(0,Math.ceil((DAWAY-(Date.now()-D.at))/1000)):-1;t=s>=0?n+' meldet sich nicht. Noch '+s+' Sekunden, dann gewinnst du.':mine.length>k?n+' läuft noch…':'Warte auf '+n+'…'}
  else t='Runde '+(k+1)+' startet in '+Math.max(0,Math.ceil(((D.auto||Date.now()+5000)-Date.now())/1000))+' Sekunden.';
  const can=!E&&D.ok&&ot.in&&!ot.cl&&!me.cl&&mine.length===k&&D.run==null&&duRes(me,ot)==null;
  const tab=`<div class="duv"><b>Du</b><strong>${a} : ${b}</strong><b>${n}</b></div>
  <ol class="dur">${[0,1,2].map(i=>{const p=mine[i],q=ot.r[i],f=p!=null&&q!=null;return`<li><span class="${f&&p>q?'w':''}">${p!=null?tsd(p)+u:'–'}</span><small>Runde ${i+1}</small><span class="${f&&q>p?'w':''}">${q!=null&&(p!=null||E)?tsd(q)+u:q!=null?'fertig':!E&&i===k&&p!=null&&l?.r===i+1?tsd(mOf({x:num(l.x,0,2e6)}))+u+' …':'–'}</span></li>`}).join('')}</ol>`,row=E?(E.why!=='void'&&save.coins>=d.b&&whereIs(d.o)?bt('re','Revanche','main'):'')+bt('ok','Schließen',E.why==='void'||save.coins<d.b?'main':''):can?(me.g<=k?bt('rdy','Bereit','main'):'')+bt('gu',D.sure?'Wirklich aufgeben und den Einsatz verlieren?':'Aufgeben'):'';
  /* Das Ergebnis wird einmal gezeichnet, danach ändern sich nur noch die Knöpfe. Sonst liefe der Funkenregen immer wieder von vorn */
  if(E){$('dug').parentNode.dataset.e=E.v;const u=E.v>0?'+'+tsd(d.b*2):E.v<0?'−'+tsd(d.b):'+'+tsd(d.b);h=`<div class="duw" role="alert" tabindex="-1"><h2>${E.why==='void'?'Kein Duell':E.v>0?'Du hast gewonnen!':E.v<0?'Du hast verloren':'Unentschieden'}</h2><canvas data-k="$" data-i="0" aria-hidden="true"></canvas><b class="dup">${u} Funken</b><p>${t}</p><span class="duk">Du hast jetzt ${tsd(E.c)} Funken</span></div>${E.why==='void'?'':tab}<div class="row" id="durow"></div>${E.v>0?`<div class="dux" aria-hidden="true">${Array.from({length:22},(_,i)=>`<i style="left:${i*7-55}%;animation-delay:${(i*37%22)/14}s;scale:${.7+i%4*.25}"></i>`).join('')}</div>`:''}`;
   if(h!==duKey){duKey=h;D.row='';patch($('dug'),h);paint($('dug'))}if(D.row!==row){D.row=row;patch($('durow'),row)}return}
  h=`<h2>Duell um ${tsd(d.b*2)} Funken</h2>${tab}<p role="status">${t}</p><div class="row">${row}</div>`}
 else return;if(h!==duKey){duKey=h;patch($('dug'),h)}}
$('vdu').onclick=async e=>{const b=e.target.closest('button'),a=b?.dataset;if(!a)return;const D=DU;
 if(a.db){$('dub').value=a.db;return duF()}if(a.dl){duL=+a.dl;return duF()}
 if(a.du==='x')return duClose();if(a.du==='send'){const v=duF();if(v){save.lvl=duL;if(!whereIs(duTo)){$('dum').textContent='Der Spieler ist nicht mehr online.';return}duSend(duTo,v,duL)}return}
 if(a.du==='off')return duBack('');if(a.du==='ok'){duOut=null;if(D?.end)DU=null;return duClose()}
 if(a.du==='re'&&D?.end)return duSend(D.d.o,D.d.b,D.d.l);
 if(!D||D.end)return;if(a.du==='rdy'){D.rdy=true;return duStep()}
 if(a.du==='gu'){if(!D.sure){D.sure=true;return duDraw()}if(D.busy||D.run!=null||D.me.r.length>duN(D.me,D.ot))return;D.busy=true;try{await duPut(D,{gu:1});duEnd(D,-1,'auf')}catch(x){}D.busy=false}};
addEventListener('keydown',e=>{if($('vdu').hidden)return;if(e.key==='Escape'){e.preventDefault();if(!$('duf').hidden)duClose()}e.stopImmediatePropagation()},true);
/* Wer gerade online ist */
function drawDl(){if(view!=='duel'||mode!=='menu')return;const l=[...new Set(lOn().map(p=>p.by))].filter(i=>!isBlk(i)).map(i=>({i,n:nameOn(i),w:whereIs(i),b:banOf(i)})).filter(q=>q.n!=='Gast').sort((a,b)=>a.n.localeCompare(b.n)).slice(0,60),key=JSON.stringify([l,save.duw,save.dul,duBusy(),save.coins>=DMIN]);if(key===dlKey&&$('dul').firstChild)return;dlKey=key;$('dust').textContent='Bisher: '+save.duw+' gewonnen, '+save.dul+' verloren';
 patch($('dul'),`<div class="box"><h3>Gerade online</h3>${save.coins<DMIN?'<p>Du brauchst mindestens 10 Funken für ein Duell.</p>':''}${l.length?l.map(q=>`<div class="fr"><i class="on"></i><span><button class="bnr" data-b="${q.b}" data-pv="${esc(q.i)}" data-k2="p${esc(q.i)}"><span class="bn">${esc(q.n)}</span></button><small>${PLACE[q.w]}</small></span><button class="go" data-dg="${esc(q.i)}" data-k2="g${esc(q.i)}" ${q.w==='duell'||duBusy()||save.coins<DMIN?'disabled':''}>Herausfordern</button></div>`).join(''):'<p>Gerade ist sonst niemand online. Schick deinen Freunden den Link!</p>'}</div>`)}
$('dul').onclick=e=>{const i=e.target.closest('button')?.dataset.dg;if(i)duForm(i)};
$('navdu').hidden=$('dustart').hidden=!WEB;
/* Ein Duell, das beim Schließen noch lief, geht weiter, sobald die Anmeldung da ist */
if(WEB&&save.duel){const t=setInterval(()=>{if(!uid0||!room)return;clearInterval(t);if(save.duel&&!DU)duOpen(save.duel)},200)}

menu();requestAnimationFrame(frame);
if(location.protocol==='file:')self.__t={STO,set own(v){owner=v;STO.karte()},setEv(e){evs=e?[e]:[];evCalc()},set cnt(v){count=v},ERK,ERG,ERS,erAll,erT,erV,erN,erCheck,erRun,erRead,get ERM(){return ERM},BMUS,battle,lurk,press,ekPlay,EMU,ekMuf,boTit,by,deep,baseV,KITX,bossGal,GAL,box,WORT,WIM,WEX,WEND,rvP,rvOk,get ekRv(){return ekRv},get EK(){return EK},set ekFrom(v){ekFrom=v},ekRound,ekDark,ekWarp,ekEnv,AB,EKW,EKG,BOSSI,setGot,GOD,GSET,GODI,godGot,spX,kugX,KITZ,icon,tradeIds,REICH,NAC,BRS,brStart,brRound,brHit,JIK,JIKU,drPose,DRS,DRI,KITD,drStart,drRound,drHit,drStep,drGot,drWon,spY,drPlay,brOn,brZeit,brWon,FWO,FIM,FEX,FEND,WGO,WDK,WEYE,HIM,ZOR,drawBr,menu0:menu,brHerz,EMUS,fest,norm0,evMu,musNow,get musAt(){return musAt},set snd([a,o,n]){A=a;out=o;noise=n},get snd(){return[A,out,noise]},simB:sim,prune,get camX(){return camX},BOS,bossShow,bossRoll,bossAt,runSolo,bossFig,get BOSS(){return BOSS},set boAt(v){if(boAsk)boAsk.at=v},set boNext(v){boNext=v},loTick,loDraw,loCfg,loId,loPer,loEnd,loSt,loAlt,get LO(){return LO},get LR(){return LR},loRead,SETS,POTS,item,packPic,get AK(){return AK},akNow,akItems,akRun,akBid,akTalk,AKT,AKL,openChill,GARTEN,HALLE,get DU(){return DU},wkAt,cPos:(x,y)=>[(x-cCam)*cS,y*cS+cTop],get KM(){return KM},duStep,get duOut(){return duOut},get EV(){return EV},get RUNEV(){return RUNEV},evMark,EVT,get accs(){return accs},get mp(){return mp},seats,others,cOther,rude,me,bub,get cg(){return cg},pull,SLOT,PAIR,RAR,RN,SHOP,icon,figure,tsd,dress,set flat(v){flat=v},set g(v){g=v||G},step,draw,grow,crumble,newLevel,box,get L(){return L},set time(v){time=v},get time(){return time},begin,save,sim,get P(){return P},get mode(){return mode},newP,botRun(seed){newLevel(seed);P=[Object.assign(newP('#fff','',0),{bot:true})];mode='play';count=0;time=0;endT=0;camX=0;let i=0;while(P[0].alive&&i<120*120){sim(S);if(i++%120===0)prune()}return[Math.round(P[0].x),P[0].why]}};
}