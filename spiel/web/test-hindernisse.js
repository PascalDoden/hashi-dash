// Mochi-Hammer, Papierdrachen, Dampfrohr: zu jeder Zeit schaffbar, aber nicht geschenkt. Läuft direkt mit index.html.
const{chromium}=require('playwright'),path=require('path');(async()=>{const G=process.argv[2]||path.join(__dirname,'../index.html'),b=await chromium.launch(),p=await b.newPage();let ok=0,bad=0;const T=(n,v,x='')=>{v?ok++:(bad++,console.log('FALSCH',n,x))};p.on('pageerror',e=>T('Fehler',0,e.message));await p.goto('file://'+G);
const R=await p.evaluate(()=>{const S=1/120,out={};
 const go=(t,l,q,ph,act,pw)=>{__t.newLevel(5,l);const L=__t.L;for(const k of['obs','plats','drums','sparks'])L[k].length=0;L.roofs.length=0;L.roofs.push({x:-900,w:9000,y:410,n:9,br:false,t:0});const o={t,x:600,y:410,w:0,h:0,q,ph};L.obs.push(o);__t.time=0;const m=__t.newP('#fff','',0);m.x=0;m.y=410;m.vx=[400,480,620][l];const[a,s]=act;let j=0;
  while(m.alive&&m.x<760){m.k={up:true,down:a==='slide'&&m.x>s&&m.x<700};if((a==='jump'||a==='zwei')&&!j&&m.x>s){m.buf=.05;j=1}if(a==='zwei'&&j===1&&m.vy>-250&&!m.ground){m.buf=.05;j=2}if(pw)m[pw]=.5;__t.time+=S;__t.step(m,S)}return[m.alive,m.why,!!o.gone,m.bonus]};
 const A=[['run',0],['slide',430]];for(let s=300;s<580;s+=20)A.push(['jump',s],['zwei',s]);
 for(const t of['hammer','drachen','dampf'])for(const l of[0,1,2])for(const q of[1,1.5]){let safe=0,run=0,why='';const N=48;for(let i=0;i<N;i++){const ph=i/N*Math.PI*2;if(A.some(a=>go(t,l,q,ph,a)[0]))safe++;const r=go(t,l,q,ph,A[0]);if(r[0])run++;else why=r[1]}
  out[t+' '+l+' x'+q]={safe,run,N,why}}
 out.glocke=['hammer','drachen','dampf'].map(t=>{let n=0,g=0;for(let i=0;i<24;i++){const r=go(t,1,1,i/4,A[0],'bell');n+=r[0];g+=r[2]}return[n,g]});
 // kommt alles auf den Strecken vor, und ist dieselbe Strecke immer gleich?
 const mk=s=>{__t.newLevel(s,1);__t.grow(60000);return JSON.stringify(__t.L.obs)};const a=mk(77);out.same=a===mk(77);out.da=['hammer','drachen','dampf'].map(t=>JSON.parse(a).filter(o=>o.t===t).length);
 return out});
for(const k in R)if(R[k].N){const q=R[k];T(k+' immer schaffbar',q.safe===q.N,JSON.stringify(q));T(k+' nicht geschenkt, nicht dauernd zu',q.run>4&&q.run<q.N-6,JSON.stringify(q));T(k+' Text',!!q.why&&q.why!=='undefined',q.why)}
T('Glasglocke schützt',R.glocke.every(g=>g[0]===24&&g[1]>3),JSON.stringify(R.glocke));T('gleiche Strecke',R.same);T('kommen vor',R.da.every(n=>n>2),R.da);
console.log('Hindernisse',ok+' ok',bad+' falsch');await b.close()})().catch(e=>{console.log('ABBRUCH',e.message.slice(0,500));process.exit(1)})
