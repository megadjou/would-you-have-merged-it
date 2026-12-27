# Plays every question on a phone-sized screen and reports anything wrong. Run it after make_sets.py.
# pip install playwright && playwright install chromium
import asyncio,json,glob,os,sys
R0=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ONLY=sys.argv[1:]  # for example: play_all.py fresh
from playwright.async_api import async_playwright as P
F='file://'+R0+'/index.html'
D=[json.loads(open(f).read()[4:-3]) for f in sorted(glob.glob(R0+'/sets/*.js'))]
D=[d for d in D if not ONLY or d['id'] in ONLY]
async def m():
    async with P() as p:
        b=await p.chromium.launch();tot=0;bad=[]
        async def run(chunk):
            nonlocal tot
            sid,ks,rs=chunk
            c=await b.new_context(**{**p.devices['iPhone 13'],'reduced_motion':'reduce'});g=await c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)))
            await g.route('**fonts*',lambda r:r.abort());await g.clock.install()
            await g.add_init_script("window.claude={hot:{data:"+json.dumps(dict(set=sid,keys=ks,res=[],at=0))+"}}")
            await g.goto(F)
            for r in rs:
                t=await g.inner_text('h2')
                if t!=__import__('html').unescape(r['title']):bad.append((sid,'title',t,r['title']))
                if await g.evaluate('document.documentElement.scrollWidth-innerWidth')>0:bad.append((sid,t,'wide'))
                gi=[i for i,l in enumerate(r['code']) if len(l)>2 and l[2]=='x']
                if r['kind']=='bad':await g.click(f'.ln[data-i="{gi[0]}"]');await g.click('#no')
                else:await g.click('#yes')
                await g.clock.run_for(1200);y=await g.inner_text('.you');x=await g.inner_text('#tell')
                if not('exact line' in y or 'Good call' in y):bad.append((sid,t,y))
                if '&lt;' in x or '<code' in x or 'undefined' in x.split('Source')[-1]:bad.append((sid,t,'markup'))
                if await g.evaluate('document.documentElement.scrollWidth-innerWidth')>0:bad.append((sid,t,'wide tell'))
                tot+=1;await g.click('#next')
            if er:bad.append((sid,er))
            await c.close()
        ch=[]
        for d in D:
            R=d['rounds']
            for i in [min(i,len(R)-5) for i in range(0,len(R),5)]:ch.append((d['id'],[r['id'] for r in R[i:i+5]],R[i:i+5]))
        for i in range(0,len(ch),6):await asyncio.gather(*[run(x) for x in ch[i:i+6]])
        print(tot,'played','all good' if not bad else bad);sys.exit(bool(bad))
asyncio.run(m())
