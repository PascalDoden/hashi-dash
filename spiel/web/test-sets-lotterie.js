// Sets und Lotterie in der Testversion: node test-sets-lotterie.js <index.html> <ausgabe-präfix>
const{chromium}=require('playwright');const F=require('path').resolve(process.argv[2]),O=process.argv[3]||'/tmp/lo-';let ok=0,bad=0;const T=(n,c,x='')=>{c?ok++:bad++;console.log((c?'ok   ':'FEHL ')+n,c?'':x)};
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1100,height:800}});const err=[];p.setDefaultTimeout(5000);p.on('pageerror',e=>err.push(e.message));p.on('console',m=>m.type()==='error'&&!/ERR_/.test(m.text())&&err.push(m.text()));
await p.addInitScript(()=>{const R=Date.now.bind(Date);self.__off=+sessionStorage.off||(sessionStorage.off=Date.UTC(2027,1,9,12)-R());Date.now=()=>R()+self.__off;if(!localStorage.getItem('laternenlauf'))localStorage.setItem('laternenlauf',JSON.stringify({v2:1,pw:1,hv:2,hs:[0,0,0],top:[],xp:9,coins:20000,own:['z0','z0','z2','h17','h22','h22','t10','p5','m4'],f:0,t:0,p:0,w:0,b:0,l:0,runs:0,dist:0,mc:0,trades:0,h:22,nick:'Anna',acc:{n:'Anna',ok:1}}))});
await p.goto('file://'+F);await p.waitForTimeout(500);const ev=(f,a)=>p.evaluate(f,a),own=()=>ev(()=>__t.save.own.slice()),w=t=>p.waitForTimeout(t),cl=s=>p.click(s,{timeout:4000}),txt=s=>p.textContent(s,{timeout:4000});
/* Listen */
const l=await ev(()=>{const o={};for(const k in __t.RAR)o[k]=__t.RAR[k].length;const bad=__t.SETS.flatMap(s=>s[2]).filter(i=>!__t.item(i));return{o,bad,z:__t.RAR.z,akz:__t.AKL.some(i=>i[0]==='z')}});T('Inhalt der Sets gibt es wirklich',!l.bad.length,l.bad);T('Sets nie im Shop und nie in der Auktion',!/[012]/.test(l.z)&&!l.akz);
await cl('nav [data-v=shop]');T('Shop kennt keine Sets',await ev(()=>!document.querySelector('#vshop [data-buy=z],#vshop [data-flt=z]')));T('Shop zeigt neue Items',(await txt('#vshop')).includes('Bambuswald')&&(await txt('#vshop')).includes('Froschmütze'));await p.screenshot({path:O+'shop.png'});await cl('#vshop .x');
/* Auspacken */
await cl('nav [data-v=inv]');T('Sets stehen im Inventar',await p.locator('#sets [data-set]').count()===2);T('Menge am Stapel',(await txt('#sets [data-set=z0]')).includes('2x'));await p.screenshot({path:O+'inv.png'});
await cl('#sets [data-set=z0]');T('Es wird gefragt',(await txt('#vset')).includes('nicht rückgängig')&&(await txt('#zeh'))==='Samurai-Set auspacken?');T('Noch nichts ausgepackt',(await own()).filter(i=>i==='z0').length===2);await w(300);await p.screenshot({path:O+'frage.png'});
await cl('#zen');T('Nein behält das Set',(await own()).filter(i=>i==='z0').length===2&&await p.isHidden('#vset'));
await cl('#sets [data-set=z0]');await p.keyboard.press('Escape');T('Escape schließt nur die Frage',await p.isHidden('#vset')&&await p.isVisible('#vinv'));
await cl('#sets [data-set=z0]');await cl('#zey');let o=await own();T('Ja: ein Set weg, Inhalt da',o.filter(i=>i==='z0').length===1&&o.filter(i=>i==='h17').length===2&&o.includes('m9')&&o.includes('i13'),o);await cl('#zew');T('Alles anziehen',await ev(()=>__t.save.h===17&&__t.save.m===9&&__t.save.i===13));await w(200);await p.screenshot({path:O+'an.png'});
await cl('#drawer [data-all]');T('Alle Sachen ohne Fehler',await p.isVisible('#drawer h3'));await cl('#vinv .x');
await cl('nav [data-v=coll]');T('Sammlung: Sets mit Inhalt',(await txt('#vcol')).includes('Raumhelm, Düsenrucksack, Mondstiefel'));await cl('#vcol .x');
/* Lose */
await cl('nav [data-v=lotto]');await w(1300);T('Vier Trommeln',await p.locator('.pot').count()===4);T('Ohne Lose geht nichts rein',await p.isDisabled('[data-lp="0"][data-ln="1"]'));await p.screenshot({path:O+'los1.png',fullPage:false});
await cl('[data-lb="5"]');T('5 Lose für 5.000',await ev(()=>__t.save.los===5&&__t.save.coins===15000));
await cl('[data-ls]');const li=await p.$$eval('[data-li]',l=>l.map(x=>x.dataset.li));T('Tauschbar sind nur Gold, Event, Rare',li.join()==='h17,h22,m9,i13,t10',li);
await cl('[data-li=h22]');await cl('[data-li=t10]');T('Wert stimmt',(await txt('[data-lx]')).startsWith('13 Lose'),await txt('[data-lx]'));await p.screenshot({path:O+'tausch.png'});await cl('[data-lx]');T('Fragt noch einmal',(await txt('[data-lx]')).includes('Wirklich')&&await ev(()=>__t.save.los===5));await cl('[data-lx]');o=await own();T('Getauscht',await ev(()=>__t.save.los===18)&&o.filter(i=>i==='h22').length===1&&!o.includes('t10'),o);
await cl('[data-lp="0"][data-ln="1"]');await w(200);await cl('[data-lp="0"][data-ln="5"]');await w(300);let q=await p.textContent('.pot >> nth=0');T('6 von 10, Chance 12 %',q.includes('6 von 10')&&q.includes('12 %'),q);T('44 Nieten',q.includes('44 weiße'),q);
await cl('[data-lp="0"]:not([data-ln="1"])');await w(300);q=await p.textContent('.pot >> nth=0');T('Höchstens 10',q.includes('10 von 10')&&q.includes('Mehr als 10')&&await ev(()=>__t.save.los===8),q);
await cl('[data-lp="2"][data-ln="5"]');await w(300);T('Monatstrommel 5 %',(await p.textContent('.pot >> nth=2')).includes('5 %'));await p.screenshot({path:O+'los2.png'});
/* Ziehung rechnen */
const d=await ev(()=>{const q={aaaa:{n:3},bbbb:{n:99},cccc:{n:-4},dddd:{n:'5'}},a=__t.loDraw('x',q,50),c={};let win=0,A=0;for(let i=0;i<20000;i++){const r=__t.loDraw('los-0-'+i,{aaaa:{n:5},bbbb:{n:10}},50);if(r.w)win++;if(r.w==='aaaa')A++}return{a,win:win/20000,A:A/20000,late:__t.loDraw('x',{...q,aaaa:{n:3,w:1}},50).w}});
T('Nur gültige Lose zählen',d.a.sum===13&&d.a.T===50,JSON.stringify(d.a));T('Chancen stimmen: 30 % und 10 %',Math.abs(d.win-.3)<.015&&Math.abs(d.A-.1)<.01,JSON.stringify(d));T('Wer schon bestätigt hat, bleibt Gewinner',d.late==='aaaa');
/* Preise wechseln */
const au=await ev(()=>{const a=[];for(let k=3000;k<3052;k++)a.push(__t.loAuto(0,k).items[0]);const m=[];for(let k=24312;k<24324;k++)m.push(JSON.stringify(__t.loAuto(3,k)));return{a,m,r:a.every(i=>__t.RAR[i[0]][i.slice(1)]==='3')}});T('Fuchs: immer Rare, wechselt',au.r&&new Set(au.a).size>8);
/* Woche vorbei: Zustand so wählen, dass der Ausgang bekannt ist */
const out=await ev(()=>{const k=__t.loPer(0),id=__t.loId(0,k),r=__t.loDraw(id,{ich:{n:10}},50);return{k,r,x:__t.loPrize(0,k).items[0],end:__t.loEnd(0,k),had:__t.save.own.length}});
const jump=async t=>{await ev(t=>{self.__off+=t-Date.now();sessionStorage.off=self.__off},t)};
await jump(out.end-30000);await w(1300);T('Kurz vor der Ziehung zu',(await p.textContent('.pot >> nth=0')).includes('läuft gleich'));
await jump(out.end+20000);await w(1500);T('Vor der Wartezeit kein Ergebnis',await p.isHidden('#vlow'));
await jump(out.end+62000);await w(4000);T('Ergebnis kommt',await p.isVisible('#vlow'));const won=out.r.w==='ich';T('Ergebnis passt zur Rechnung ('+(won?'Gewinn':'Niete')+')',(await txt('#loh')).includes(won?'gewonnen':'Niete')&&await ev(()=>__t.save.own.length)===out.had+(won?1:0),await txt('#vlow'));await p.screenshot({path:O+'erg.png'});await cl('#loy');T('Geschlossen, Eintrag weg',await p.isHidden('#vlow')&&await ev(()=>Object.keys(__t.save.lo).filter(i=>i.startsWith('los-0')).length)===0);
/* Sicherer Gewinn: Mindestzahl 1 */
await ev(()=>{const k=__t.loPer(1);__t.loRead({pr:500,h:[[],[{k,on:1,x:{coins:777,items:['z1','c7']},m:1}],[],[]]})});await w(300);T('Vorgabe vom Mod sichtbar',(await p.textContent('.pot >> nth=1')).includes('777 Funken')&&(await txt('.lob')).includes('1 Los für 500'));
await cl('[data-lp="1"][data-ln="1"]');await w(300);T('100 % ohne Nieten',(await p.textContent('.pot >> nth=1')).includes('keine Nieten')&&(await p.textContent('.pot >> nth=1 >> .poc'))==='100 %');
const c0=await ev(()=>__t.save.coins),e1=await ev(()=>__t.loEnd(1,__t.loPer(1)));
/* Mod ändert nach dem Ende: Die alte Ziehung behält ihren Preis */
await jump(e1+5000);await ev(()=>{const k=__t.loPer(1),h=__t.LO.h;h[1].push({k,on:1,x:{coins:5},m:9999});__t.loRead({pr:500,h})});await jump(e1+62000);await w(4000);
T('Gewonnen mit altem Preis',(await txt('#loh'))==='Du hast gewonnen!'&&await ev(()=>__t.save.coins)===c0+777&&(await own()).includes('z1')&&(await own()).includes('c7'),await txt('#vlow'));T('Zähler im Profil',await ev(()=>__t.save.lowin)>=1);await p.screenshot({path:O+'sieg.png'});await cl('#loy');
/* Ausgeschaltete Trommel gibt Lose zurück */
const l0=await ev(()=>__t.save.los);const e2=await ev(()=>{const k=__t.loPer(2),h=__t.LO.h;h[2]=[{k:0,on:0,x:{},m:100}];__t.loRead({pr:500,h});return Object.values(__t.save.lo).map(e=>[e.p,e.k,e.n])});await w(300);T('Pause wird angezeigt',!e2.length||(await txt('#vlot')).includes('macht Pause'));
if(e2.length){await jump(await ev(([p,k])=>__t.loEnd(p,k),e2[0])+62000);await w(4000);T('Lose zurück',await ev(()=>__t.save.los)===l0+5,await ev(()=>[__t.save.los,JSON.stringify(__t.save.lo)]))}
while(await p.isVisible('#vlow'))await cl('#loy');
await p.setViewportSize({width:390,height:780});await w(1500);await p.screenshot({path:O+'handy.png'});T('Handy läuft nicht über',await ev(()=>document.getElementById('vlot').scrollWidth<=innerWidth));
T('Keine Fehler',!err.length,err.join(' | '));console.log(ok+' ok, '+bad+' Fehler');await b.close();process.exit(bad?1:0)})()
