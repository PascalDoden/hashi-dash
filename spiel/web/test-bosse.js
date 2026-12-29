// Bosse: Auswahl, Kampfansage, Rennen, Belohnung, Zähler
const{chromium}=require('playwright');(async()=>{const G=process.argv[2],O=process.argv[3]||'';const b=await chromium.launch();let ok=0,bad=0;const T=(n,v,x='')=>{v?ok++:(bad++,console.log('FALSCH',n,x))};
const SV={v2:1,hv:2,pw:1,coins:100,sparks:100,own:[],f:0,h:0,t:0,w:0,b:0,l:0,p:0,top:[],runs:30,dist:0,mc:0,xp:500,hs:[0,0,0],nick:'Pascal',mute:true};
const open=async(o={},sv={})=>{const c=await b.newContext({locale:'de-DE',viewport:{width:1280,height:720},...o}),p=await c.newPage();p.on('pageerror',e=>T('Fehler',0,e.stack));p.on('console',m=>m.type()==='error'&&T('Konsole',0,m.text()));await p.goto('file://'+G);await p.evaluate(v=>localStorage.setItem('laternenlauf',JSON.stringify(v)),{...SV,...sv});await p.waitForTimeout(700);await p.waitForTimeout(700);await p.reload();await p.waitForTimeout(300);return p};
let p=await open();const A=process.argv[4]||'abc';
if(A.includes('a')){
// 1. Zufall
const st=await p.evaluate(()=>{const q=[0,0,0];let gap=0,mx=0,mn=99,n=0;self.__bo=1;__t.save.bo.n=0;for(let i=0;i<40000;i++){gap++;const l=__t.bossRoll();if(l>=0){q[l]++;n++;mx=Math.max(mx,gap);mn=Math.min(mn,gap);gap=0;__t.save.bo.n=0}}self.__bo=0;return{q,mx,mn,avg:40000/n}});console.log(JSON.stringify(st));
const N=st.q[0]+st.q[1]+st.q[2];T('selten genug',st.avg>6&&st.avg<10,st.avg);T('Höchstabstand',st.mx<=14,st.mx);T('Mindestabstand',st.mn>=3,st.mn);T('schwer am seltensten',st.q[2]<st.q[1]&&st.q[1]<st.q[0]);T('schwer 28 %, etwa alle 30 Läufe',Math.abs(st.q[2]/N-.28)<.02&&40000/st.q[2]>26&&40000/st.q[2]<34,40000/st.q[2]);
T('Tabelle',await p.evaluate(()=>__t.BOS.map(b=>b.r).join()==='150,500,1000,10000'&&__t.BOS[2].d[0]>=10000));
// 2. Kampfansage + Ablauf je Stufe
for(const l of[0,1,2]){await p.evaluate(l=>{__t.boNext=l},l);await p.click('#solo');await p.click('#vlvl [data-l="0"]');T('Ansage '+l,await p.isVisible('#vboss'));await p.waitForTimeout(150);await p.keyboard.press('Space');T('Sofort tippen zählt nicht '+l,await p.isVisible('#vboss'));await p.waitForTimeout(2300);await p.screenshot({path:O+'ansage'+l+'.png'});
 const tx=await p.innerText('#vboss');T('Text '+l,tx.includes(['150','500','1.000'][l]+' Funken')&&tx.includes(['Leichter','Normaler','Schwerer'][l]),tx);
T('Weite bleibt geheim '+l,!/\d\s*m\b/.test(tx),tx); await p.keyboard.press('Space');await p.waitForTimeout(80);T('Kampf läuft '+l,await p.evaluate(l=>__t.mode==='play'&&__t.BOSS?.l===l&&__t.L.l===l&&document.getElementById('vboss').hidden,l));
 const d=await p.evaluate(()=>__t.BOSS.d);T('Weite '+l,[[900,1600],[2800,4200],[10000,11500]][l][0]<=d&&d<=[[900,1600],[2800,4200],[10000,11500]][l][1],d);
 await p.waitForTimeout(4300);await p.screenshot({path:O+'lauf'+l+'.png'});
 if(l===0){await p.waitForFunction(()=>__t.mode==='over',null,{timeout:60000});T('verloren',(await p.innerText('#ot'))==='Der Boss war weiter!');T('Niederlage gezählt',await p.evaluate(()=>__t.save.bo.f[0]===1&&__t.save.bo.w[0]===0));await p.screenshot({path:O+'verloren.png'});T('kein Extra',await p.evaluate(()=>__t.save.coins<150))}
 await p.waitForTimeout(700);await p.reload();await p.waitForTimeout(300)}
}
if(A.includes('b')){
// 3. Ganze Rennen schnell gerechnet: Boss kommt genau auf d, unter einem unsterblichen Läufer
const sim=await p.evaluate(()=>{const out=[];for(const l of[0,1,2])for(let k=0;k<3;k++){__t.bossShow(l,0);__t.boAt=-1e5;document.getElementById('bogo').click();const c0=__t.save.coins,p=__t.P[0],b=__t.BOSS;let i=0,nah=0,off=0,weit=0,jump=0,oy=null;p.sp=0;
  while(!b.won&&i<120*900){p.alive=true;p.bell=9;const S=1/120;p.y=300;p.vy=0;__t.simB(S);i++;if(!b.out){off++;const s=b.x-__t.camX;if(s>0&&s<innerWidth*540/innerHeight)nah++;if(oy!=null)jump=Math.max(jump,Math.abs(b.y-oy));oy=b.y}else oy=null;if(i%120===0)__t.prune()}
  out.push({l,d:b.d,mOut:Math.floor(b.x/12),won:b.won,sec:Math.round(i/120),sicht:+(nah/off).toFixed(3),jump:+jump.toFixed(1),plus:__t.save.coins-c0,m:Math.floor(p.x/12)});}return out});
for(const r of sim){console.log(JSON.stringify(r));T('besiegt '+r.l,r.won);T('Belohnung '+r.l,r.plus===[150,500,1000][r.l],r.plus);T('sichtbar '+r.l,r.sicht>.97,r.sicht);T('kein Sprung im Bild '+r.l,r.jump<14,r.jump);T('knapp nach d '+r.l,r.m-r.d<=2,r.m+' '+r.d)}
T('gezählt',await p.evaluate(()=>__t.save.bo.w.join()==='3,3,3,0'));
await p.evaluate(()=>{__t.P[0].y=900;__t.P[0].alive=false;__t.P[0].why='Test'});await p.waitForFunction(()=>__t.mode==='over',null,{timeout:9000});T('Titel gewonnen',(await p.innerText('#ot'))==='Boss besiegt!');T('Zeile',(await p.innerText('#obo')).includes('1.000 Funken extra'));await p.waitForTimeout(200);await p.screenshot({path:O+'gewonnen.png'});
// Nochmal: eigene Stufe, kein Boss
await p.waitForTimeout(400);await p.keyboard.press('Space');await p.waitForTimeout(60);T('Nochmal auf eigener Stufe',await p.evaluate(()=>__t.mode==='play'&&!__t.BOSS&&__t.L.l===0));
// 4. Weglaufen
await p.waitForTimeout(700);await p.reload();await p.waitForTimeout(300);await p.evaluate(()=>{__t.boNext=2});await p.click('#solo');await p.click('#vlvl [data-l="1"]');await p.waitForTimeout(1500);await p.click('#bono');T('Weglaufen',await p.evaluate(()=>__t.mode==='play'&&!__t.BOSS&&__t.L.l===1));T('danach Pause',await p.evaluate(()=>__t.save.bo.n===0));
// 5. Profil
await p.waitForTimeout(700);await p.reload();await p.waitForTimeout(400);await p.waitForTimeout(300);const pt=await p.innerText('#bob');T('Profil Zähler',pt.includes('3x')&&pt.includes('Bosskämpfer')&&pt.includes('Bossjäger'),pt);await p.locator('#bob').screenshot({path:O+'profil.png'});
// 6. Zu zweit nie
await p.waitForTimeout(700);await p.reload();await p.waitForTimeout(300);await p.evaluate(()=>{__t.boNext=2});await p.click('#two');await p.click('#vlvl [data-l="0"]');T('zu zweit kein Boss',await p.evaluate(()=>__t.mode==='play'&&!__t.BOSS));await p.context().close();
}
if(A.includes('c'))// 7. Handy hoch und quer
for(const[n,w,h]of[['hoch',390,844],['quer',844,390]]){p=await open({viewport:{width:w,height:h},hasTouch:true,isMobile:true,deviceScaleFactor:2},{bo:{n:0,w:[4,1,0],f:[0,0,0]}});await p.evaluate(()=>{__t.boNext=2});await p.click('#solo');await p.click('#vlvl [data-l="0"]');await p.waitForTimeout(2400);await p.screenshot({path:O+n+'-ansage.png'});const r=await p.evaluate(()=>{const q=document.getElementById('bono').getBoundingClientRect(),v=document.getElementById('vboss');return[q.bottom<=innerHeight,v.scrollWidth<=innerWidth]});T('passt '+n,r[0]&&r[1],r);await p.click('#bogo');await p.waitForTimeout(4400);await p.screenshot({path:O+n+'-lauf.png'});
 if(n==='hoch'){await p.waitForTimeout(700);await p.reload();await p.waitForTimeout(300);await p.waitForTimeout(300);await p.locator('#bob').screenshot({path:O+'hoch-profil.png'});T('Profil 0x',(await p.innerText('#bob')).includes('0x'));T('kein Querscrollen',await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))}await p.context().close()}
await b.close();console.log(ok+' ok, '+bad+' falsch');process.exit(bad?1:0)})()
