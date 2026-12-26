// Einstürzende Dächer: Auf dem sinkenden Dach bleiben immer beide Sprünge. Läuft direkt mit index.html.
const{chromium}=require('playwright'),path=require('path');(async()=>{const G=process.argv[2]||path.join(__dirname,'../index.html'),b=await chromium.launch(),p=await b.newPage();let ok=0,bad=0;const T=(n,v,x='')=>{v?ok++:(bad++,console.log('FALSCH',n,x))};p.on('pageerror',e=>T('Fehler',0,e.message));await p.goto('file://'+G);
const R=await p.evaluate(()=>{const S=1/120,out={};
 const mk=(lvl,w=3000,br=1)=>{__t.newLevel(5,lvl);const L=__t.L;for(const k of['obs','plats','drums','sparks'])L[k].length=0;L.roofs.length=0;L.roofs.push({x:-100,w,y:300,n:9,br,t:0,q:0});const q=__t.newP('#fff','',0);q.x=0;q.y=300;q.vx=350;return q};
 const st=q=>{__t.step(q,S);__t.crumble(S)},tap=q=>{q.buf=.12;q.k.up=true;st(q);const a=[q.vy,q.jumps];q.buf=0;return a};
 for(const l of[0,1,2]){let air=0,n=0,weak=0,two=0,tries=0;
  {const q=mk(l);for(let i=0;i<150;i++){st(q);n++;if(!q.ground)air++}}
  for(let i=5;i<150;i+=1){const q=mk(l);for(let j=0;j<i;j++)st(q);if(q.y>560)break;tries++;const a=tap(q);if(a[0]>-700)weak++;for(let j=0;j<8;j++)st(q);const c=tap(q);if(a[1]===1&&c[1]===2&&c[0]<-600)two++;}
  out[l]={air,n,weak,two,tries}}
 // vom sinkenden Dach heruntergelaufen
 {const q=mk(1,420);let g=0;while(q.x<340&&g++<900)st(q);for(let i=0;i<20;i++)st(q);const a=tap(q);for(let j=0;j<8;j++)st(q);const c=tap(q);for(let j=0;j<8;j++)st(q);const d=tap(q);out.off=[a,c,d]}
 // normales Dach: unverändert
 {const q=mk(1,420,0);let g=0;while(q.x<340&&g++<900)st(q);for(let i=0;i<20;i++)st(q);out.edge=tap(q)}
 {const q=mk(1,3000,0);for(let i=0;i<60;i++)st(q);const a=tap(q);for(let j=0;j<8;j++)st(q);const c=tap(q);for(let j=0;j<8;j++)st(q);out.norm=[a,c,tap(q)]}
 return out});
for(const l of[0,1,2]){const q=R[l];T('Stufe '+l+' nie in der Luft',q.air===0,q);T('Stufe '+l+' immer voller Sprung',q.weak===0&&q.tries>40,q);T('Stufe '+l+' immer zwei Sprünge',q.two===q.tries,q)}
T('heruntergelaufen: beide Sprünge',R.off[0][1]===1&&R.off[0][0]<-700&&R.off[1][1]===2&&R.off[2][0]>R.off[1][0]&&R.off[2][1]===2,JSON.stringify(R.off));T('normale Kante wie bisher',R.edge[1]===2,R.edge);T('normales Dach',R.norm[0][1]===1&&R.norm[1][1]===2&&R.norm[2][1]===2&&R.norm[2][0]>-650+10,JSON.stringify(R.norm));
console.log('Dächer',ok+' ok',bad+' falsch');await b.close()})().catch(e=>{console.log('ABBRUCH',e.message.slice(0,500));process.exit(1)})
