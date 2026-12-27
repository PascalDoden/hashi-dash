const{chromium}=require('playwright');(async()=>{const b=await chromium.launch(),U='http://127.0.0.1:8123/',o=__dirname+'/mp';let ok=0,bad=0;const T=(n,v,x='')=>{v?ok++:(bad++,console.log('FALSCH',n,x))},w=t=>new Promise(r=>setTimeout(r,t)),tag=process.argv[2]||'a';
const DB=async p=>(await fetch('http://127.0.0.1:9000/'+p+'.json?ns=demo-hashi-default-rtdb',{headers:{Authorization:'Bearer owner'}})).json();
const dev=async(n,vp={width:1100,height:760})=>{const c=await b.newContext({locale:'de-DE',viewport:vp}),p=await c.newPage();p.setDefaultTimeout(12000);p.on('pageerror',e=>T('Fehler '+n,0,e.message));p.on('console',m=>/error|warning/.test(m.type())&&!/PERMISSION|ERR_INTERNET|400|unload|GPU|WebSocket|frame-ancestors|Account auth/.test(m.text())&&T('Konsole '+n,0,m.text().slice(0,300)));await p.goto(U);await p.waitForSelector('#gform:not([hidden])');await p.click('[data-g=up]');await p.fill('#gn',n);await p.fill('#gp','laterne88');await p.fill('#g2','laterne88');await p.click('#ggo');await p.click('#gok');await ready(p);return p};
const ready=p=>p.waitForFunction(()=>!document.body.classList.contains('locked')&&!!self.__t,null,{timeout:15000});
const coins=(p,n)=>p.evaluate(n=>{if(n!=null)__t.save.coins=n;return __t.save.coins},n);
// Lauf nach s Metern beenden. Wer weniger weit kommt, bekommt mehr Punkte: zählen dürfen nur die Meter
const run=async(p,s)=>{await p.waitForFunction(()=>__t.mode==='play'&&!__t.P[0].tst,null,{timeout:20000});await p.evaluate(s=>{__t.L.roofs.length=0;__t.L.obs.length=0;__t.L.roofs.push({x:9e6,w:9,y:410,n:0});const q=__t.P[0];q.tst=1;q.alive=true;q.x=s*12+1;q.bonus=(1000-s)*20;q.sp=0;q.y=900;q.vy=50},s)};
// Online-Rennen und Rennen an einem Gerät: Nur die Meter zählen
try{const A=await dev('Anna'),B=await dev('Bodo',{width:390,height:800});
for(const p of[A,B]){if(!await p.isVisible('#code'))await p.click('#net').catch(()=>{});await p.fill('#code','raum7');await p.click('#join')}await w(1500);
await A.click('#start');await A.click('#vlv [data-l="0"],[data-l="0"]:visible');await A.waitForFunction(()=>__t.mode==='play');await B.waitForFunction(()=>__t.mode==='play',null,{timeout:9000});for(const p of[A,B])await p.evaluate(()=>{__t.L.obs.length=0});await w(3600);await A.screenshot({path:o+'1.png'});
await run(A,600);await run(B,250);await A.waitForSelector('#over:not([hidden])');await B.waitForSelector('#over:not([hidden])');await w(1800);
const li=p=>p.evaluate(()=>[...document.querySelectorAll('#ol li')].map(l=>[...l.children].map(c=>c.textContent).join('|')));
for(const[n,p]of[['A',A],['B',B]]){const l=await li(p);T('Rennen '+n+': Meter, weitester vorn',l.join()==='Anna|600 m,Bodo|250 m',l);T('kein Wort von Punkten '+n,!/Punkte/.test(await p.textContent('#over')),await p.textContent('#over'))}await A.screenshot({path:o+'2.png'});
await A.click('#back');for(const p of[A]){await p.evaluate(()=>{__t.begin('local2',5,1);for(let i=0;i<450;i++)__t.sim(1/120)});await w(200);await p.screenshot({path:o+'3.png'});const go=(x,y)=>p.evaluate(([x,y])=>{__t.P.forEach((q,i)=>{q.x=[x,y][i]*12+1;q.bonus=i?9000:0;q.alive=false});__t.begin;for(let i=0;i<200&&__t.mode==='play';i++)__t.sim(1/120)},[x,y]);
 await go(300,120);const l=await li(p);T('ein Gerät',l.length===2&&/300 m$/.test(l[0])&&/120 m$/.test(l[1])&&/gewinnt/.test(await p.textContent('#ot')),l);const n=l[0].split('|')[0];T('richtiger Sieger',(await p.textContent('#ot')).startsWith(n));
 await p.evaluate(()=>{__t.begin('local2',5,1);for(let i=0;i<450;i++)__t.sim(1/120)});await go(200,200);T('Gleichstand',await p.textContent('#ot')==='Gleich weit!',await p.textContent('#ot'))}
}catch(e){T('Abbruch',0,e.message.slice(0,900))}
console.log('Mehrspieler',ok+' ok',bad+' falsch');await b.close()})();
