/* Wählt die Sprache und lädt die passende Fassung. Ohne eigene Wahl zählt die Sprache des Browsers.
   Geladen wird sofort, gestartet erst, wenn die Seite ganz aufgebaut ist */
{let l;try{l=localStorage.getItem('hashi-lang')}catch(e){}if(l!=='de'&&l!=='en')l=/^(de|gsw|lb)/i.test(navigator.language||'de')?'de':'en';
const D=document,u=l==='en'?'web.en.c6055e6113.js':'web.de.c6055e6113.js',p=D.createElement('link');D.documentElement.lang=l;p.rel='preload';p.as='script';p.href=u;D.head.append(p);
const go=()=>{const s=D.createElement('script');s.src=u;D.head.append(s)};D.readyState==='loading'?D.addEventListener('DOMContentLoaded',go):go()}
