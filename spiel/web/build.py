#!/usr/bin/env python3
"""Baut die Webseite: python3 web/build.py <ausgabe> [--test]. Liest index.html (das Spiel) und web/. Mit --test gegen die Firebase-Emulatoren."""
import sys,re,os,json,hashlib,subprocess,shutil
B=os.path.dirname(os.path.abspath(__file__));SRC=os.path.dirname(B);out=os.path.abspath(sys.argv[1]);test='--test' in sys.argv
cfg=json.load(open(B+'/config.json'))if not test else{'owner':'Pascal','firebase':{'apiKey':'test','authDomain':'127.0.0.1','projectId':'demo-hashi','databaseURL':'http://127.0.0.1:9000?ns=demo-hashi-default-rtdb'}}
owner=cfg['owner'];mail=re.sub(r'[^a-z0-9_-]',lambda m:'+%x'%ord(m[0]),owner.lower())+'@hashidash.example.com'
rules=open(B+'/rules.json').read().replace('OWNER',"(auth != null && auth.token.email === '%s')"%mail).replace('NOTBANNED',"(!root.child('docs/bans/' + auth.uid).exists() || (root.child('docs/bans/' + auth.uid + '/until').val() > 0 && root.child('docs/bans/' + auth.uid + '/until').val() < now))")
json.loads(rules);s=open(SRC+'/index.html').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a);s=s.replace(a,b)
NET='Prüf deine Internetverbindung und versuch es noch einmal.'
r('Du kannst den Namen später nicht mehr ändern. Ein Passwort brauchst du nicht, dein Account hängt an deiner Anmeldung bei Claude.','Du kannst den Namen später nicht mehr ändern. Zum Anmelden benutzt du weiter deinen alten Namen.')
r('Dafür musst du bei Claude angemeldet sein.',NET,2)
r("'Freunde gehen nur, wenn du bei Claude angemeldet bist.'","'"+NET+"'");r('Die Online-Rangliste geht nur, wenn du bei Claude angemeldet bist.','Die Rangliste ist gerade nicht erreichbar. '+NET)
r('Nachrichten gehen nur, wenn du bei Claude angemeldet bist.','Nachrichten gehen gerade nicht. '+NET)
r('Online geht nur, wenn die Seite für deine Freunde freigegeben ist und jeder bei Claude angemeldet ist.',NET)
s=s.replace('Dafür muss die Seite für deine Freunde freigegeben sein und jeder bei Claude angemeldet sein.',NET)
r('Neue Accounts werden bestätigt, solange du das Spiel offen hast. ','');r('Codes mit Gesamtlimit werden bestätigt, solange du das Spiel offen hast. Alle anderen gehen sofort.','Alle Codes gehen sofort, auch wenn du offline bist.')
s=re.sub(r"Freunde gehen nur, wenn du bei Claude an[^<']*",'Freunde sind gerade nicht erreichbar. '+NET,s)
if test:r("if(location.protocol==='file:')","if(1)")
style=re.search(r'<style>(.*?)</style>',s,re.S)[1]+open(B+'/gate.css').read();js=re.search(r'<script>(.*)</script>',s,re.S)[1];body=re.search(r'<body>(.*)<script>',s,re.S)[1]
assert 'claude' not in(style+js+body).replace('self.claude?.use?await claude.use','').lower(),re.findall(r'.{0,60}claude.{0,40}',style+js+body,re.I)
rude=js[js.index("const LOOK="):js.index("const plainT=")]
shutil.rmtree(out,ignore_errors=True);os.makedirs(out);h=lambda t:hashlib.sha256(t.encode()).hexdigest()[:10]
gate=open(B+'/gate.html').read();web=open(B+'/web.js').read();nm=os.environ.get('NM',SRC+'/node_modules')
# Englische Fassung: alle Texte aus en.json. Fehlt einer, bricht der Bau ab und nennt ihn
def tr(t,name):
    p=f'{out}/_{name}';open(p,'w').write(t)
    q=subprocess.run(['node',B+'/i18n.js','run',p,B+'/en.json',p+'.en'],env={**os.environ,'NM':nm},capture_output=True,text=True)
    if q.returncode:sys.exit(q.stderr)
    t=open(p+'.en').read();os.remove(p);os.remove(p+'.en');return t
E=json.load(open(B+'/en.json'));jse,webe=js,web
for a,c,n in E['code']:assert jse.count(a)+webe.count(a)==n,(jse.count(a),webe.count(a),a);jse=jse.replace(a,c);webe=webe.replace(a,c)
jse=tr(jse,'game.js');webe=tr(webe,'web.js');tr(gate+body,'body.html')
static=dict(sorted((k,v)for k,v in E['t'].items()if k!=v and k in gate+body))
games={}
for l,t in(('de',js),('en',jse)):games[l]='game.%s.%s.js'%(l,h(t));open(f'{out}/{games[l]}','w').write(t)
css='style.%s.css'%h(style);open(f'{out}/{css}','w').write(style)
start=open(B+'/start.js').read();ver=h(js+jse+style+web+webe+start+gate+json.dumps(cfg));webs={}
for l,t in(('de',web),('en',webe)):
    tmp=out+'/_w.js';open(tmp,'w').write(t+'\n'+rude+'self.HDrude=rude;\n')
    d={'CONFIG':cfg['firebase'],'OWNER':owner,'GAME':games[l],'VERSION':ver,'EMU':test,'HOME':cfg.get('url',''),'LANG':l,'STATIC':static if l=='en'else None}
    subprocess.run([nm+'/.bin/esbuild',tmp,'--bundle','--minify','--format=iife','--target=es2022','--log-level=warning',f'--outfile={out}/web.js',*[f'--define:{k}={json.dumps(v)}'for k,v in d.items()]],check=True,env={**os.environ,'NODE_PATH':nm})
    os.remove(tmp);webs[l]=f'web.{l}.{ver}.js';os.rename(out+'/web.js',f'{out}/{webs[l]}')
start=start.replace('WEB_EN',webs['en']).replace('WEB_DE',webs['de']);first=f'web.start.{h(start)}.js';open(f'{out}/{first}','w').write(start)
for w in(600,800):shutil.copy(f'{nm}/@fontsource/grandstander/files/grandstander-latin-{w}-normal.woff2',f'{out}/gs{w}.woff2')
from PIL import Image
i=Image.open(SRC+'/hashi-dash-icon.png').convert('RGB')
for n in(512,192,180):i.resize((n,n),Image.LANCZOS).save(f'{out}/icon-{n}.png',optimize=True)
t=Image.open(SRC+'/hashi-dash-titelbild.png').convert('RGB');t.thumbnail((1200,1200));t.save(out+'/titelbild.jpg',quality=86)
json.dump({'name':'Hashi Dash','short_name':'Hashi Dash','lang':'de','start_url':'./','scope':'./','display':'standalone','orientation':'any','background_color':'#2c1338','theme_color':'#2c1338','icons':[{'src':f'icon-{n}.png','sizes':f'{n}x{n}','type':'image/png','purpose':'any'}for n in(192,512)]},open(out+'/app.webmanifest','w'))
db='http://127.0.0.1:* ws://127.0.0.1:*'if test else'https://*.firebasedatabase.app wss://*.firebasedatabase.app https://*.firebaseio.com wss://*.firebaseio.com https://*.googleapis.com'
csp=f"default-src 'self'; script-src 'self' {'http://127.0.0.1:*' if test else 'https://*.firebasedatabase.app https://*.firebaseio.com'}; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self' {db}; frame-src {'http://127.0.0.1:*' if test else 'https://*.firebasedatabase.app https://*.firebaseio.com'}; object-src 'none'; base-uri 'none'; form-action 'self'"
D='Renn über die Dächer eines Nachtmarkts, sammle Funken und Items, tausche mit Freunden und hol dir Platz 1.'
open(out+'/index.html','w').write(f'''<!DOCTYPE html>
<html lang="de"><head><meta charset="utf-8"><title>Hashi Dash</title><meta http-equiv="Content-Security-Policy" content="{csp}">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="description" content="{D}"><meta name="theme-color" content="#2c1338"><meta name="referrer" content="same-origin">
<meta property="og:title" content="Hashi Dash"><meta property="og:description" content="{D}"><meta property="og:type" content="website"><meta property="og:image" content="{cfg.get('url','')}titelbild.jpg">
<link rel="icon" href="icon-192.png"><link rel="apple-touch-icon" href="icon-180.png"><link rel="manifest" href="app.webmanifest"><meta name="apple-mobile-web-app-title" content="Hashi Dash"><link rel="stylesheet" href="{css}">
<script src="{first}"></script></head><body class="locked">
{gate}{body}
<noscript>Für Hashi Dash muss JavaScript an sein. Hashi Dash needs JavaScript.</noscript></body></html>
''')
open(out+'/version.json','w').write(ver);open(out+'/.nojekyll','w').close();open(B+'/../firebase-regeln.json','w').write(rules)if not test else open(out+'/../regeln.json','w').write(rules)
print('fertig',out,ver,sum(os.path.getsize(f'{out}/{f}')for f in os.listdir(out))//1024,'KB')
