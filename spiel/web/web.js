/* Hashi Dash im Web: Anmeldung, Spielstand im Account, Datenbank und Online-Räume (Firebase Auth + Realtime Database).
   Das Spiel selbst (game.js) wird erst geladen, wenn der Spielstand da ist. Es kennt nur self.HD:
   start (Spielstand), save(json), use('db'|'room'|'user'), claim(code), rename(name), account(). */
import{initializeApp}from'firebase/app';
import{initializeAuth,browserLocalPersistence,onAuthStateChanged,createUserWithEmailAndPassword,signInWithEmailAndPassword,signOut,deleteUser,updatePassword,reauthenticateWithCredential,EmailAuthProvider,connectAuthEmulator}from'firebase/auth';
import{getDatabase,ref,get,set,update,remove,onValue,onDisconnect,serverTimestamp,increment,connectDatabaseEmulator}from'firebase/database';
/* global CONFIG, OWNER, GAME, VERSION, EMU, HOME, LANG, STATIC */
/* Sprache: start.js lädt web.de oder web.en. Die festen Texte der Seite stehen deutsch im HTML, STATIC bringt sie ins Englische */
if(STATIC){const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),tr=t=>{const k=t.trim();return Object.hasOwn(STATIC,k)?t.replace(k,()=>STATIC[k]):t};while(w.nextNode()){const v=tr(w.currentNode.data);if(v!==w.currentNode.data)w.currentNode.data=v}
 for(const a of['aria-label','placeholder','title','alt'])for(const e of document.querySelectorAll('['+a+']'))e.setAttribute(a,tr(e.getAttribute(a)))}
const setLang=l=>{if(l===LANG||l!=='de'&&l!=='en')return;try{localStorage.setItem('hashi-lang',l)}catch(e){}flush();setTimeout(()=>location.reload(),150)};
for(const b of document.getElementById('glang').children){b.setAttribute('aria-pressed',b.dataset.lang===LANG);b.onclick=()=>{if(!busy)setLang(b.dataset.lang)}}
/* Die erste Adresse bei GitHub leitet auf die richtige weiter */
const MOVED=location.hostname.endsWith('.github.io');if(MOVED)location.replace(HOME);
const app=initializeApp(CONFIG),auth=initializeAuth(app,{persistence:browserLocalPersistence}),dbase=getDatabase(app);
if(EMU){connectAuthEmulator(auth,'http://127.0.0.1:9099',{disableWarnings:true});connectDatabaseEmulator(dbase,'127.0.0.1',9000)}
const $=i=>document.getElementById(i),R=p=>ref(dbase,p),low=n=>n.toLowerCase(),wait=t=>new Promise(r=>setTimeout(r,t));
const limit=(p,ms=12000)=>Promise.race([p,wait(ms).then(()=>{throw Error('zeit')})]);
/* Der Spielername ist der Anmeldename. Firebase braucht eine Adresse, also wird eine daraus gebaut, die es nicht gibt */
const mailOf=n=>low(n).replace(/[^a-z0-9_-]/g,c=>'+'+c.charCodeAt(0).toString(16))+'@hashidash.example.com';
const NAME=/^[A-Za-zÄÖÜäöüß0-9_-]{3,12}$/,BAD=/^(gast|namenlos|du|mod|admin|spieler)$/i;
const rnd=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),b=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[b&31]).join('');
let uid='',login='',name='',sid='',busy=false,running=false,dead=false,signing=false;

/* ---------- Rettungscode ----------
   Ohne E-Mail gibt es kein Zurücksetzen per Post. Dafür liegt das Passwort verschlüsselt in rec/<Name>. Der Schlüssel ist
   der Rettungscode (80 Bit Zufall), den nur der Spieler kennt. Mit jedem neuen Passwort gibt es einen neuen Code. */
const B=u=>btoa(String.fromCharCode(...new Uint8Array(u))),U=t=>Uint8Array.from(atob(t),c=>c.charCodeAt(0)),TE=new TextEncoder;
const clean=c=>c.toUpperCase().replace(/[^A-Z0-9]/g,'');
const keyFrom=async(code,salt)=>crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:150000,hash:'SHA-256'},await crypto.subtle.importKey('raw',TE.encode(clean(code)),'PBKDF2',false,['deriveKey']),{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
async function putRec(pw){const code=rnd(16).replace(/(.{4})(?=.)/g,'$1-'),s=crypto.getRandomValues(new Uint8Array(16)),v=crypto.getRandomValues(new Uint8Array(12));
 const c=await crypto.subtle.encrypt({name:'AES-GCM',iv:v},await keyFrom(code,s),TE.encode(pw));await limit(set(R('rec/'+low(login)),{s:B(s),v:B(v),c:B(c)}));return code}
async function openRec(n,code){const q=(await limit(get(R('rec/'+low(n))))).val();if(!q)throw Error('rec');return new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:U(q.v)},await keyFrom(code,U(q.s)),U(q.c)))}

/* ---------- Anmeldefenster ---------- */
let page='in';
const TXT={in:['Anmelden','Anmelden'],up:['Neuer Account','Account erstellen'],rec:['Passwort vergessen','Neues Passwort speichern']};
function show(p){page=p;$('hgate').hidden=false;$('gform').hidden=false;$('gcode').hidden=$('gload').hidden=true;$('gerr').hidden=true;for(const b of $('gtabs').children)b.setAttribute('aria-selected',b.dataset.g===p);$('gtabs').hidden=p==='rec';$('gh').hidden=p!=='rec';$('ggo').textContent=TXT[p][1];
 $('gpl').textContent=p==='in'?'Passwort':p==='up'?'Passwort (mindestens 8 Zeichen)':'Neues Passwort (mindestens 8 Zeichen)';$('gp').autocomplete=p==='in'?'current-password':'new-password';$('g2w').hidden=p==='in';$('grw').hidden=p!=='rec';$('gforgot').hidden=p==='up';$('gforgot').textContent=p==='rec'?'Zurück zum Anmelden':'Passwort vergessen?';$('gnh').hidden=p!=='up';$('gp').value=$('g2').value=$('gr').value='';if(matchMedia('(pointer:fine)').matches)$('gn').focus()}
const err=t=>{$('gerr').textContent=t;$('gerr').hidden=false};
const say=e=>({'auth/invalid-credential':'Name oder Passwort stimmt nicht.','auth/wrong-password':'Name oder Passwort stimmt nicht.','auth/user-not-found':'Name oder Passwort stimmt nicht.','auth/invalid-login-credentials':'Name oder Passwort stimmt nicht.','auth/email-already-in-use':'Diesen Namen gibt es schon. Such dir einen anderen oder melde dich an.','auth/too-many-requests':'Zu viele Versuche. Warte ein paar Minuten.','auth/network-request-failed':'Keine Verbindung. Prüf dein Internet.','auth/user-disabled':'Dieser Account ist gesperrt.','auth/weak-password':'Das Passwort ist zu einfach.'}[e?.code]||(e?.message==='zeit'?'Keine Verbindung. Prüf dein Internet.':'Das hat nicht geklappt. Versuch es noch einmal.'));
function load(t){$('hgate').hidden=false;$('gform').hidden=$('gcode').hidden=$('gtabs').hidden=$('gh').hidden=true;$('gload').hidden=false;$('gloadt').textContent=t;$('gretry').hidden=true}
/* Zeigt den Rettungscode, bis der Spieler ihn hat */
const showCode=code=>new Promise(done=>{$('hgate').hidden=false;$('gform').hidden=$('gtabs').hidden=$('gh').hidden=$('gload').hidden=true;$('gcode').hidden=false;$('gcv').textContent=code;$('gcopy').textContent='Kopieren';$('gcopy').onclick=async()=>{try{await navigator.clipboard.writeText('Hashi Dash, '+login+': '+code);$('gcopy').textContent='Kopiert!'}catch(e){getSelection().selectAllChildren($('gcv'));$('gcopy').textContent='Bitte von Hand kopieren'}};$('gok').onclick=()=>{$('gcode').hidden=true;done()};$('gok').focus()});
$('gtabs').onclick=e=>{const g=e.target.closest('button')?.dataset.g;if(g&&!busy)show(g)};$('gforgot').onclick=()=>!busy&&show(page==='rec'?'in':'rec');
$('geye').onclick=()=>{const t=$('gp').type==='password';$('gp').type=$('g2').type=t?'text':'password';$('geye').textContent=t?'Verbergen':'Zeigen'};
$('gretry').onclick=()=>location.reload();
$('gform').onsubmit=async e=>{e.preventDefault();if(busy)return;const n=$('gn').value.trim(),p=$('gp').value;$('gerr').hidden=true;
 if(!NAME.test(n))return err('Der Name hat 3 bis 12 Zeichen: Buchstaben, Zahlen, - und _.');if(!p)return err('Gib dein Passwort ein.');
 if(page!=='in'){if(p.length<8)return err('Das Passwort braucht mindestens 8 Zeichen.');if(p!==$('g2').value)return err('Die beiden Passwörter sind nicht gleich.')}
 if(page==='up'&&(BAD.test(n)||self.HDrude?.(n)))return err('Dieser Name geht nicht. Such dir einen anderen.');
 if(page==='rec'&&clean($('gr').value).length!==16)return err('Der Rettungscode hat 16 Zeichen.');
 busy=signing=true;$('ggo').disabled=true;$('ggo').textContent='Moment…';let code='';
 try{if(page==='in')await limit(signInWithEmailAndPassword(auth,mailOf(n),p));
  else if(page==='up'){const c=await limit(createUserWithEmailAndPassword(auth,mailOf(n),p));uid=c.user.uid;login=n;
   try{await rename(n)}catch(x){await deleteUser(c.user).catch(()=>{});throw{code:'auth/email-already-in-use'}}
   code=await putRec(p).catch(()=>'')}
  else{let old;try{old=await openRec(n,$('gr').value)}catch(x){throw x?.message==='zeit'?x:{t:'Name oder Rettungscode stimmt nicht.'}}
   const c=await limit(signInWithEmailAndPassword(auth,mailOf(n),old));uid=c.user.uid;login=n;await limit(updatePassword(c.user,p));code=await putRec(p).catch(()=>'')}
  try{localStorage.setItem('hd-login',n)}catch(x){}login=n;if(code)await showCode(code);signing=false;busy=false;$('ggo').disabled=false;boot(auth.currentUser)}
 catch(x){console.warn('Anmeldung',x?.code||x);signing=busy=false;$('ggo').disabled=false;$('ggo').textContent=TXT[page][1];err(x?.t||say(x))}};

/* ---------- Spielstand ----------
   saves/<uid> {v Zähler, s Sitzung, t Zeit, j Spielstand}. sess/<uid> ist die Sitzung, die gerade spielen darf: Öffnet man
   das Spiel woanders, darf die alte Seite nicht mehr speichern. Zur Sicherheit liegt der Stand auch im Browser (dirty =
   noch nicht oben angekommen) und wird beim nächsten Start nachgereicht, wenn inzwischen niemand sonst gespeichert hat. */
let cur='',sent='',rev=0,ack=0,timer=0,fail=0;
const loc=()=>'hd-stand-'+uid,keep=()=>{try{localStorage.setItem(loc(),JSON.stringify({b:ack,d:cur!==sent||rev!==ack,j:cur}))}catch(e){}};
function flush(){clearTimeout(timer);timer=0;if(dead||!uid||cur===sent)return Promise.resolve();const j=cur,v=++rev;sent=j;
 return set(R('saves/'+uid),{v,s:sid,t:serverTimestamp(),j}).then(()=>{ack=Math.max(ack,v);fail=0;keep()}).catch(e=>{if(dead)return;console.warn('Speichern',e?.code||e);if(sent===j)sent='';keep();if(fail++<20&&!timer)timer=setTimeout(flush,4000)})}
function save(j){if(dead||j===cur)return;cur=j;keep();if(!timer)timer=setTimeout(flush,600)}
addEventListener('pagehide',()=>flush());document.addEventListener('visibilitychange',()=>{if(document.hidden)flush()});
function stop(t,b){if(dead)return;dead=true;clearTimeout(timer);$('gstopt').textContent=t;$('gstopb').textContent=b;$('gstop').hidden=false;$('gstopb').focus()}
$('gstopb').onclick=()=>location.reload();

async function boot(u){if(running||!u||MOVED)return;running=true;uid=u.uid;load('Dein Spielstand wird geladen…');
 try{sid=rnd(16);await limit(set(R('sess/'+uid),sid));const[sv,ac]=await limit(Promise.all([get(R('saves/'+uid)),get(R('docs/accounts/'+uid))]));
  name=ac.val()?.name||'';login=login||localStorage.getItem('hd-login')||name;const c=sv.val();let j=c?.j||'',L=null;rev=ack=+c?.v||0;sent=j;try{L=JSON.parse(localStorage.getItem(loc())||'null')}catch(e){}
  if(L?.d&&typeof L.j==='string'&&L.b===rev)j=L.j;let st={};try{st=JSON.parse(j||'{}')||{}}catch(e){}
  cur=j;if(name){st.acc={n:name,ok:1};st.nick=name}HD.start=st;
  onValue(R('sess/'+uid),q=>{if(q.val()!==sid&&!leaving)stop(q.val()?'Du spielst gerade auf einem anderen Gerät oder in einem anderen Fenster. Dein Spielstand ist sicher.':'Dieser Account wurde abgemeldet.',q.val()?'Hier weiterspielen':'Neu laden')});
  await new Promise((ok,no)=>{const s=document.createElement('script');s.src=GAME;s.onload=ok;s.onerror=no;document.body.append(s)});document.body.classList.remove('locked');$('hgate').hidden=true;if(cur!==sent)flush()}
 catch(e){console.warn('Start',e?.code||e);running=false;load(say(e));$('gretry').hidden=false}}
let leaving=false,first=true;
onAuthStateChanged(auth,u=>{if(signing)return;if(u)boot(u);else if(running&&!leaving)location.reload();else if(first){try{$('gn').value=localStorage.getItem('hd-login')||''}catch(e){}show($('gn').value?'in':'up')}first=false});
onValue(R('.info/connected'),q=>{const on=q.val()===true;clearTimeout(offT);if(on)$('goff').hidden=true;else offT=setTimeout(()=>{$('goff').hidden=!running},4000)});var offT;
/* Uhr des Servers, damit die Woche der Rangliste bei allen gleichzeitig wechselt */
let tOff=0;onValue(R('.info/serverTimeOffset'),q=>{tOff=+q.val()||0});

/* ---------- Datenbank fürs Spiel ----------
   Gleiche Form wie bisher: doc(pfad).get/set/update/delete/onSnapshot und collection(name).onSnapshot. Inhalte liegen als
   JSON in j. Was die Regeln prüfen müssen, steht zusätzlich als eigenes Feld daneben. */
const META={bans:['until'],codes:['per','max','until','off','made']};
const enc=(c,v)=>{if(c==='accounts')return{name:v.name,made:v.made||0};const o={j:JSON.stringify({...v,who:undefined})};for(const k of META[c]||[])o[k]=v[k]??0;if(c==='codes')o.n=0;return o};
const dec=(c,q)=>{if(c==='accounts')return{name:q.name,made:q.made};let o={};try{o=JSON.parse(q.j)||{}}catch(e){}if(c==='codes')o.who=q.who||{};return o};
const snap=(c,q)=>({id:q.key,exists:q.exists(),data:()=>q.exists()?dec(c,q.val()):undefined,metadata:{fromCache:false}});
const db={doc(p){const c=p.split('/')[0],r=R('docs/'+p);return{get:async()=>snap(c,await get(r)),set:v=>set(r,enc(c,v)),delete:()=>remove(r),
  update:async v=>{const o=enc(c,{...dec(c,(await get(r)).val()||{}),...v});delete o.n;return update(r,o)},onSnapshot:(f,no)=>onValue(r,q=>f(snap(c,q)),no)}},
 collection:c=>({onSnapshot:(f,no)=>onValue(R('docs/'+c),q=>{const docs=[];q.forEach(x=>{docs.push(snap(c,x))});f({docs,metadata:{fromCache:false}})},no)})};
const rename=n=>limit(update(R('/'),{['names/'+low(n)]:uid,['docs/accounts/'+uid]:{name:n,made:Date.now()}})).then(()=>{name=n});
/* Einlösen zählt der Server: genau eins mehr für den Code und eins mehr für diesen Spieler, sonst lehnen die Regeln ab */
const claim=h=>update(R('docs/codes/'+h),{n:increment(1),['who/'+uid]:increment(1)});

/* ---------- Räume ----------
   rooms/<Raum>/<uid>/<Fenster> hält den Stand eines Spielers, jedes Feld einzeln, damit nur Änderungen übertragen werden.
   by kommt aus dem Pfad, den nur dieser Spieler schreiben darf. Bricht die Verbindung ab, räumt der Server auf. */
let online=false;const again=new Set;onValue(R('.info/connected'),q=>{online=q.val()===true;if(online)for(const f of again)f()});
function mkRoom(room){const conn=rnd(8).toLowerCase(),mine=R(`rooms/${room}/${uid}/${conn}`),me={},cbs=new Set,seen=new Map;let out={},peers=[],t=0,at=0,cbT=0,gone=false,ready;const start=new Promise(r=>ready=r);
 const push=()=>{t=0;if(gone||dead)return;const d={};for(const k in me){const v=JSON.stringify(me[k]);if(v!==undefined&&v!==out[k]){d[k]=v;out[k]=v}}if(!Object.keys(d).length)return;at=Date.now();update(mine,d).catch(()=>{for(const k in d)if(out[k]===d[k])delete out[k]})};
 const rejoin=()=>{if(gone)return;out={};onDisconnect(mine).remove().catch(()=>{});me._=1;push()};again.add(rejoin);if(online)rejoin();
 const off=onValue(R('rooms/'+room),q=>{peers=[];q.forEach(u=>{u.forEach(c=>{const o={};c.forEach(f=>{const v=f.val();if(typeof v!=='string')return;let e=seen.get(u.key+c.key+f.key);if(!e||e[0]!==v){let p;try{p=JSON.parse(v)}catch(x){p=null}e=[v,p];seen.set(u.key+c.key+f.key,e)}o[f.key]=e[1]});
   peers.push({peer:u.key.slice(0,20)+c.key,by:u.key,sameTab:u.key===uid&&c.key===conn,isMe:u.key===uid,kind:'viewer',presence:o})})});if(seen.size>5000)seen.clear();ready();if(!cbT)cbT=setTimeout(()=>{cbT=0;if(!gone)for(const c of cbs)try{c.f({peers})}catch(e){console.error(e)}},15)},e=>{for(const c of cbs)c.no?.(e)});
 return{start,presence:async v=>{Object.assign(me,JSON.parse(JSON.stringify(v)));if(!t)t=setTimeout(push,Math.max(0,at+95-Date.now()))},peers:()=>peers,onPeers(f,no){cbs.add({f,no});f({peers})},
  leave:async()=>{if(gone)return;gone=true;again.delete(rejoin);clearTimeout(t);off();onDisconnect(mine).cancel().catch(()=>{});await limit(remove(mine),3000).catch(()=>{})}}}
/* ---------- Duell um Funken ----------
   rooms/w-<Duell>/<uid>/s bleibt liegen, auch wenn jemand die Seite schließt. Jeder schreibt nur seinen eigenen Teil.
   read() fragt wirklich den Server: Solange jemand zuhört, würde get() nur den gemerkten Stand liefern. */
function duel(id){const all=R('rooms/w-'+id),mine=R(`rooms/w-${id}/${uid}/s`),val=q=>{const o={};q.forEach(u=>{const p={};u.child('s').forEach(f=>{try{p[f.key]=JSON.parse(f.val())}catch(e){}});o[u.key]=p});return o};let f=null,off=null;const listen=()=>{if(f&&!off)off=onValue(all,q=>f?.(val(q)),()=>{})},mute=()=>{off?.();off=null};
 return{put:o=>dead?Promise.reject(Error('zu')):update(mine,Object.fromEntries(Object.entries(o).map(([k,v])=>[k,JSON.stringify(v)]))),read:async()=>{mute();try{return val(await limit(get(all)))}finally{listen()}},on:g=>{f=g;listen()},close:()=>{f=null;mute()},drop:()=>remove(mine).catch(()=>{})}}
let lobby=null;const roomApi=()=>{lobby??=mkRoom('lobby');return{...lobby,join:async r=>{const m=mkRoom('r-'+String(r).replace(/[^\w-]/g,'').slice(0,36));try{await limit(m.start,8000)}catch(e){m.leave();throw e}return m}}};

/* ---------- Mein Account ---------- */
const amsg=t=>{$('amsg').textContent=t;$('amsg').hidden=!t};
function account(){$('acc2').hidden=false;$('menu').inert=true;$('an').textContent=name||login;$('al').textContent=name&&low(login)!==low(name)?'Zum Anmelden benutzt du den Namen '+login+'.':'';$('apw').value=$('apn').value='';$('adel').dataset.sure='';$('adel').textContent='Account löschen';amsg('');$('ax').focus()}
const closeA=()=>{$('acc2').hidden=true;$('menu').inert=false;$('accset').focus()};$('ax').onclick=closeA;addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('acc2').hidden)closeA()});
const mail=()=>auth.currentUser.email,reauth=pw=>limit(reauthenticateWithCredential(auth.currentUser,EmailAuthProvider.credential(mail(),pw)));
async function doing(b,fn){if(busy)return;busy=true;b.disabled=true;amsg('Moment…');try{await fn()}catch(e){console.warn('Account',e?.code||e);amsg(e?.t||say(e).replace('Name oder Passwort','Dein jetziges Passwort'))}busy=false;b.disabled=false}
$('achg').onclick=e=>doing(e.target,async()=>{const n=$('apn').value;if(n.length<8)throw{t:'Das neue Passwort braucht mindestens 8 Zeichen.'};await reauth($('apw').value);await limit(updatePassword(auth.currentUser,n));$('apw').value=$('apn').value='';const c=await putRec(n);amsg('Passwort geändert.');$('acc2').inert=true;await showCode(c);$('hgate').hidden=true;$('acc2').inert=false});
$('aout').onclick=e=>doing(e.target,async()=>{await limit(flush(),6000).catch(()=>{});if(cur!==sent||rev!==ack)throw{t:'Dein Spielstand ist noch nicht gespeichert, dir fehlt gerade die Verbindung. Versuch es gleich noch einmal.'};leaving=dead=true;try{localStorage.removeItem(loc())}catch(x){}await lobby?.leave();await signOut(auth);location.reload()});
$('adel').onclick=e=>{const b=e.target;if(!$('apw').value)return amsg('Gib zuerst oben dein jetziges Passwort ein.');if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Wirklich alles löschen?';return amsg('Dein Name, dein Spielstand und deine Rekorde werden für immer gelöscht.')}
 doing(b,async()=>{await reauth($('apw').value);leaving=dead=true;await lobby?.leave();const o={['saves/'+uid]:null,['sess/'+uid]:null,['docs/scores/'+uid]:null,['rec/'+mailName()]:null,['docs/accounts/'+uid]:null};if(name)o['names/'+low(name)]=null;await limit(update(R('/'),o));try{localStorage.removeItem(loc());localStorage.removeItem('laternenlauf-post-'+uid);localStorage.removeItem('hd-login')}catch(x){}await limit(deleteUser(auth.currentUser));location.reload()})};
/* Anmeldename aus der gebauten Adresse */
const mailName=()=>mail().split('@')[0].replace(/\+([0-9a-f]{2,3})/g,(_,h)=>String.fromCharCode(parseInt(h,16)));

const HD=self.HD={lang:LANG,setLang,start:{},save,claim,rename,account,duel,online:()=>online&&!dead,now:()=>Date.now()+tOff,use:async n=>n==='db'?db:n==='room'?roomApi():{id:async()=>uid,isOwner:async()=>auth.currentUser?.email===mailOf(OWNER)}};
/* Neue Version? Dann im Menü Bescheid geben, nie mitten im Lauf */
setInterval(async()=>{if(document.hidden||dead)return;try{const v=(await(await fetch('version.json?'+Date.now(),{cache:'no-store'})).text()).trim();if(v&&v!==VERSION&&!$('menu').hidden)$('gnew').hidden=false}catch(e){}},EMU?1500:180000);
$('gnewb').onclick=()=>{flush();location.reload()};$('gnewx').onclick=()=>{$('gnew').hidden=true};
