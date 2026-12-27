const{chromium}=require('playwright');(async()=>{const b=await chromium.launch(),U='http://127.0.0.1:8123/',o=__dirname+'/v';let ok=0,bad=0;const T=(n,v,x='')=>{v?ok++:(bad++,console.log('FALSCH',n,x))},w=t=>new Promise(r=>setTimeout(r,t));
await fetch('http://127.0.0.1:9099/',{method:'GET',headers:{Authorization:'Bearer owner'}});
const DB=async p=>(await fetch('http://127.0.0.1:9000/'+p+'.json?ns=demo-hashi-default-rtdb',{headers:{Authorization:'Bearer owner'}})).json();
const dev=async(n,vp={width:1100,height:760})=>{const c=await b.newContext({locale:'de-DE',viewport:vp}),p=await c.newPage();p.setDefaultTimeout(8000);p.on('pageerror',e=>T('Fehler '+n,0,e.message));p.on('console',m=>/error|warning/.test(m.type())&&!/PERMISSION|400|Anmeldung|unload|ERR_INTERNET|Account auth|favicon|GPU|WebSocket|frame-ancestors/.test(m.text())&&T('Konsole '+n,0,m.text().slice(0,300)));await p.goto(U);await p.waitForSelector('#gform:not([hidden])');return p};
const reg=async(p,n,pw)=>{await p.click('[data-g=up]');await p.fill('#gn',n);await p.fill('#gp',pw);await p.fill('#g2',pw);await p.click('#ggo')},go=async p=>{await p.waitForSelector('#gcode:not([hidden])');const c=await p.textContent('#gcv');await p.click('#gok');await p.waitForSelector('#menu:not([hidden])');await p.waitForFunction(()=>!document.body.classList.contains('locked'));return c},inn=async(p,n,pw)=>{await p.click('[data-g=in]');await p.fill('#gn',n);await p.fill('#gp',pw);await p.click('#ggo')};

const ready=p=>p.waitForFunction(()=>!document.body.classList.contains('locked'),null,{timeout:15000});
const X=await dev('Xeni',{width:390,height:800}),Y=await dev('Yuna');await reg(X,'Xeni','laterne88');await go(X);await reg(Y,'Yuna','laterne88');await go(Y);await w(1500);
// Offline gespielt: der Rest liegt im Browser und wird nachgereicht
const k=await X.evaluate(()=>Object.keys(localStorage).find(k=>k.startsWith('hd-stand')));T('Sicherung da',!!k);const L=JSON.parse(await X.evaluate(k=>localStorage[k],k));T('sauber',L.d===false,JSON.stringify([L.b,L.d]));
const put=async(b,coins)=>{await X.evaluate(([k,b,c])=>{const o=JSON.parse(localStorage[k]),s=JSON.parse(o.j);s.coins=c;addEventListener('pagehide',()=>localStorage[k]=JSON.stringify({b,d:true,j:JSON.stringify(s)}))},[k,b,coins]);await X.reload();await ready(X);await w(900)};
await put(L.b,999);T('nachgereicht',await X.evaluate(()=>__t.save.coins)===999);const id=k.slice(9);T('oben angekommen',JSON.parse((await DB('saves/'+id)).j).coins===999);
await put(0,5);T('veraltete Sicherung zählt nicht',await X.evaluate(()=>__t.save.coins)===999);
// Kaputter Speicher im Browser
await X.evaluate(k=>addEventListener('pagehide',()=>localStorage[k]='{kaputt'),k);await X.reload();await ready(X);T('kaputte Sicherung',await X.evaluate(()=>__t.save.coins)===999);
// Freunde und private Nachricht
await X.click('nav [data-v=friends]');await X.fill('#frin','yuna');await X.keyboard.press('Enter');await w(1500);await Y.click('nav [data-v=friends]');await Y.click('[data-yes]');await w(1500);T('befreundet',(await X.textContent('#frl')).includes('Im Menü'),await X.textContent('#frl'));
await X.click('#vfr .x');await X.click('#navdm');await w(300);await X.click('#dmlist button');await X.fill('#dmin','Geheime Nachricht');await X.keyboard.press('Enter');await w(3000);await Y.click('#vfr .x');await Y.click('#navdm');await w(300);T('Nachricht da',(await Y.textContent('#dmlist')).includes('Geheime Nachricht'),await Y.textContent('#dmlist'));T('in der Datenbank verschlüsselt',!JSON.stringify(await DB('')).includes('Geheime'));await Y.screenshot({path:o+'1.png'});
// Mod-Trick: Knopf einblenden und Funktionen rufen bringt nichts
await Y.reload();await ready(Y);await Y.evaluate(()=>{document.querySelector('#navmod').hidden=false});await Y.click('#navmod');await w(300);T('Mod-Fenster bleibt leer',!(await Y.textContent('#vmod')).trim(),(await Y.textContent('#vmod')).slice(0,80));
// Fenster zu: weg aus der Lobby
await X.context().close();await w(1500);T('aufgeräumt',!Object.keys((await DB('rooms/lobby'))||{}).includes(id));
console.log('Web2 ok',ok,'falsch',bad);await b.close()})().catch(e=>{console.log(e.message.slice(0,500),e.stack.split('\n').filter(l=>l.includes('web2')).join());process.exit(1)})
