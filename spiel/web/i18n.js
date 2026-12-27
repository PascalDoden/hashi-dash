// Übersetzung beim Bauen: sucht alle Texte im Programm und tauscht sie gegen die aus en.json.
// node i18n.js list <datei.js|html>            zeigt alle Texte
// node i18n.js run <datei> <en.json> <aus>     übersetzt, bricht bei fehlenden Texten ab
const fs=require('fs'),nm=process.env.NM||__dirname+'/../node_modules';
const noise=/[\[\]{}#;>\\]|=(?! )|^\.[a-zA-Z]|^,?\s*sans|px\b|\burl\(|translate|cubic|Grandstander|prefers-/;
/* Kleine Wörter für sich sind meist Kennungen ('auf', 'an'). Als Text zählen sie nur mit Leerzeichen (' von ') oder zwischen zwei Tags (h) */
const isText=(t,h)=>{const k=t.trim();return!noise.test(k)&&(/[A-Za-zÄÖÜäöüß]{2}/.test(k)&&!/^[\w$:.#/-]*$/.test(k)||/^([A-ZÄÖÜ][a-zäöüß]+(-[A-Z][a-zäöüß]+)*[.:!]?|[A-Z]{8,})$/.test(k)||/[äöüßÄÖÜ]/.test(k)||/^[a-zäöüß]{2,}[.:!?]?$/.test(k)&&(h||t!==k))}
/* Zerlegt HTML-Stücke in Tags und Texte. st.tag merkt sich, ob wir mitten in einem Tag sind */
function cut(raw,st,f){let o='',i=0;while(i<raw.length){if(st.tag){const q=/(aria-label|placeholder|title|alt)="([^"]*)"|>/g;q.lastIndex=i;const m=q.exec(raw);if(!m){const h=/(aria-label|placeholder|title|alt)="([^"]*)$/.exec(raw.slice(i));if(h){st.attr=true;const p=i+h.index+h[1].length+2;o+=raw.slice(i,p)+f(raw.slice(p));return o}
   if(st.attr){const e=raw.indexOf('"',i);if(e<0)return o+f(raw.slice(i));o+=f(raw.slice(i,e));i=e;st.attr=false;continue}return o+raw.slice(i)}
   if(st.attr){const e=raw.indexOf('"',i);o+=f(raw.slice(i,e));i=e;st.attr=false;continue}
   if(m[0]==='>'){o+=raw.slice(i,q.lastIndex);i=q.lastIndex;st.tag=false}else{o+=raw.slice(i,m.index)+m[1]+'="'+f(m[2])+'"';i=q.lastIndex}}
  else{const e=raw.slice(i).search(/<[\/a-z!]/i),n=e<0?raw.length:i+e;if(n>i)o+=f(raw.slice(i,n),i>0||n<raw.length);i=n;if(e>=0){st.tag=true;o+='<';i++}}}return o}
function each(src,file,f){if(/\.html$/.test(file))return cut(src,{tag:false},f);const A=require(nm+'/acorn'),W=require(nm+'/acorn-walk'),ed=[];
 const ast=A.parse(src,{ecmaVersion:'latest',sourceType:/web/.test(file)?'module':'script'});
 const str=(s,e,raw,st)=>{const n=cut(raw,st,f);if(n!==raw)ed.push([s,e,n])};
 W.simple(ast,{Literal(n){if(typeof n.value==='string'){const raw=src.slice(n.start+1,n.end-1),st={tag:/^[^<>]*"[^<>]*>/.test(raw)};str(n.start+1,n.end-1,raw,st)}},TemplateLiteral(n){const st={tag:false};for(const q of n.quasis)str(q.start,q.end,src.slice(q.start,q.end),st)}});
 for(const[s,e,n]of ed.sort((a,b)=>b[0]-a[0]))src=src.slice(0,s)+n+src.slice(e);return src}
module.exports={each,isText};
if(require.main===module){const[,,mode,file,dic,out]=process.argv,src=fs.readFileSync(file,'utf8');
 if(mode==='list'){const m=new Map;each(src,file,(t,h)=>{const k=t.trim();if(isText(t,h))m.set(k,(m.get(k)||0)+1);return t});for(const[k,n]of m)console.log(n+'\t'+k.replace(/\n/g,'\\n'));}
 else{const D=JSON.parse(fs.readFileSync(dic,'utf8')),miss=new Set,en=new Set(Object.values(D.t)),own=D.code.map(c=>c[1]).join('\n');const r=each(src,file,(t,h)=>{const k=t.trim(),w=isText(t,h);if(k in D.t&&(w||D.always.includes(t)))return t.replace(k,()=>D.t[k]);if(w&&!D.keep.includes(k)&&!own.includes(k)&&!en.has(k))miss.add(k);return t});
  if(miss.size){console.error('Noch ohne Übersetzung in en.json:\n'+[...miss].join('\n'));process.exit(1)}fs.writeFileSync(out,r)}}
