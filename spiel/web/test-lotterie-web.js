const{chromium}=require('playwright');(async()=>{const b=await chromium.launch(),U='http://127.0.0.1:8123/',o=__dirname+'/lot';let ok=0,bad=0;const T=(n,v,x='')=>{v?ok++:(bad++,console.log('FALSCH',n,x))},w=t=>new Promise(r=>setTimeout(r,t));
const DB=async p=>(await fetch('http://127.0.0.1:9000/'+p+'.json?ns=demo-hashi-default-rtdb',{headers:{Authorization:'Bearer owner'}})).json();
const ready=p=>p.waitForFunction(()=>!document.body.classList.contains('locked')&&!!self.__t,null,{timeout:15000});
const dev=async(n,vp={width:1100,height:800})=>{const c=await b.newContext({viewport:vp}),p=await c.newPage();p.setDefaultTimeout(9000);p.on('pageerror',e=>T('Fehler '+n,0,e.message));p.on('console',m=>/error|warning/.test(m.type())&&!/PERMISSION|ERR_INTERNET|400|unload|GPU|WebSocket|frame-ancestors|Account auth/.test(m.text())&&T('Konsole '+n,0,m.text().slice(0,300)));await p.goto(U);await p.waitForSelector('#gform:not([hidden])');await p.click('[data-g=up]');await p.fill('#gn',n);await p.fill('#gp','laterne88');await p.fill('#g2','laterne88');await p.click('#ggo');await p.click('#gok');await ready(p);return p};
let off=Date.UTC(2027,1,9,12)-Date.now();const clock=async(ps,t)=>{if(t!=null)off=t-Date.now();for(const p of ps)await p.evaluate(o=>{self.HD.now=()=>Date.now()+o},off)};
const st=p=>p.evaluate(()=>({c:__t.save.coins,l:__t.save.los,own:__t.save.own.join(),lw:__t.save.lowin,lo:Object.keys(__t.save.lo).length})),set=(p,x)=>p.evaluate(x=>Object.assign(__t.save,x),x),pot=(p,i)=>p.textContent('.pot >> nth='+i);
try{const[M,A,B]=await Promise.all([dev('Pascal'),dev('Anna'),dev('Bodo',{width:390,height:800})]);await clock([M,A,B]);await set(A,{coins:12000,los:0});await set(B,{coins:0,los:10,own:['h17']});
/* Mod stellt ein */
await M.click('nav [data-v=mod]');await M.waitForSelector('#lobox');T('Mod sieht automatische Preise',/wechselt automatisch/.test(await M.textContent('#lbv')));
await M.click('[data-lt="0"]');await M.fill('#lbm','8');await M.fill('#lbp','500');await M.fill('#lbc','1234');await M.click('[data-lg=z0]');await M.click('[data-lg=m4]');await M.locator('#lobox').screenshot({path:o+'mod.png'});await M.click('[data-lt="1"]');T('Felder je Trommel',await M.inputValue('#lbc')==='0'&&await M.inputValue('#lbm')==='50');await M.click('[data-lo="0"]');await M.click('#lbgo');await M.waitForFunction(()=>/Gespeichert/.test(document.getElementById('lbmsg').textContent));T('Übersicht',/1234 Funken/.test(await M.textContent('#lbv'))&&/Kranich-Trommel: aus/.test(await M.textContent('#lbv')),await M.textContent('#lbv'));
T('Nur der Mod darf',await A.evaluate(()=>!document.getElementById('lobox')));
/* Spieler */
for(const p of[A,B]){await p.click('nav [data-v=lotto]');await p.waitForFunction(()=>__t.LO?.pr===500&&__t.LR[0]?.ok)}T('Ausgeschaltet heißt weg',await A.locator('.pot').count()===3);T('Preis kommt an',/1234 Funken/.test(await pot(A,0))&&/Samurai-Set/.test(await pot(A,0))&&/Drachenmaske/.test(await pot(A,0)),await pot(A,0));
await A.click('[data-lb="10"]');T('10 Lose für 5.000',(await st(A)).c===7000&&(await st(A)).l===10);await A.click('[data-lp="0"][data-ln="5"]');await w(500);await A.click('[data-lp="0"][data-ln="5"]');await B.click('[data-lp="0"][data-ln="5"]');
await A.waitForFunction(()=>/66,7 %/.test(document.querySelector('.poc').textContent));await B.waitForFunction(()=>/33,3 %/.test(document.querySelector('.poc').textContent));T('Beide sehen 15 Kugeln',/Trommel15/.test(await pot(A,0))&&/Trommel15/.test(await pot(B,0)),await pot(A,0));T('Keine Nieten mehr',/keine Nieten/.test(await pot(B,0)));await B.screenshot({path:o+'b.png'});await A.screenshot({path:o+'a.png'});
await B.click('[data-lp="2"][data-ln="1"]');await w(500);
/* Regeln: niemand schreibt für andere */
const id=await A.evaluate(()=>__t.loId(0,__t.loPer(0))),r=await A.evaluate(id=>0,id);const q=Object.values(await DB('rooms/w-'+id)).map(x=>JSON.parse(x.s.n)).sort((a,b)=>a-b);T('Server kennt beide',q.join()==='5,10',q);
/* Neu laden mitten in der Woche */
await w(2500);await A.reload();await ready(A);await clock([A]);T('Lose nach dem Laden noch da',(await st(A)).lo===1);
/* Anna schließt die Seite, Mod ändert den Preis erst danach */
const end=await B.evaluate(()=>__t.loEnd(0,__t.loPer(0))),win=await B.evaluate(id=>__t.loDraw(id,__t.LR[0].q,8).w,id);await A.goto('about:blank');const b0=await st(B);await clock([M,B],end+30000);await w(1500);T('Noch keine Ziehung',await B.isHidden('#vlow'));
await M.click('[data-lt="0"]');await M.click('#lbcl');await M.fill('#lbm','9000');await M.click('#lbgo');await M.waitForFunction(()=>/Gespeichert/.test(document.getElementById('lbmsg').textContent));
await clock([M,B],end+61000);await B.waitForSelector('#vlow:not([hidden])');const mb=await B.textContent('#vlow'),b1=await st(B);await w(200);await B.screenshot({path:o+'erg.png'});await B.click('#loy');
await A.goto(U);await ready(A);await clock([A],end+3*864e5);await A.waitForSelector('#vlow:not([hidden])',{timeout:12000});const ma=await A.textContent('#vlow'),a1=await st(A);await A.screenshot({path:o+'erga.png'});await A.click('#loy');
const bw=/Du hast gewonnen/.test(mb),aw=/Du hast gewonnen/.test(ma);T('Genau einer gewinnt',aw!==bw,[ma,mb]);T('Verlierer liest den Namen',(aw?mb:ma).includes(aw?'Anna':'Bodo'),[ma,mb]);T('Gewinner hat den alten Preis',(aw?a1:b1).own.includes('z0')&&(aw?a1:b1).own.includes('m4')&&(aw?a1.c===8234:b1.c===b0.c+1234)&&(aw?a1:b1).lw===1,JSON.stringify([a1,b1]));T('Verlierer bekommt nichts',!(aw?b1:a1).own.includes('z0')&&(aw?b1:a1).lw===0);
await w(2500);await A.reload();await ready(A);await clock([A]);await w(3500);T('Nicht doppelt',(await st(A)).own===a1.own&&await A.isHidden('#vlow'));
await A.click('nav [data-v=lotto]');await A.waitForFunction(()=>/Letzte Ziehung/.test(document.querySelector('.pot').textContent));T('Letzte Ziehung steht da',(await pot(A,0)).includes((aw?'Anna':'Bodo')+' hat gewonnen'),await pot(A,0));
/* Aufräumen erst nach langer Zeit */
const has=async()=>Object.keys(await DB('rooms')||{}).includes('w-'+id);T('Lose bleiben liegen',await has());await clock([A,B],end+61*864e5);await w(5500);T('Nach 61 Tagen aufgeräumt',!await has());const lb=await st(B);T("Monatslos nach langer Pause zurück",lb.lo===0,JSON.stringify(lb));
}catch(e){T('Abbruch',0,e.stack.slice(0,900))}
console.log('Lotterie: '+ok+' ok, '+bad+' falsch');await b.close();process.exit(bad?1:0)})()
