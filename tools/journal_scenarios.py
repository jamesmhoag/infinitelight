# Simulated holidays: plausible map logs (jlog) and discoveries (runState.jd) for different ways of playing, to read the Journal as a story
import json,random,sys
EVS_SURF=['pigment','dim','point','bright','neutron','magnetic','pulsing','dark','rift','duck','dimrelic','brightrelic','spindle','string','weave','pat_prism','pat_gate','fx_throw','fx_fling','fx_orbit','fx_whirl','fx_catch','fx_snare','fx_eclipse','fx_crystalize','fx_enlarge','fx_tint','fx_pulse']
SHOPS=['corner','clock','xact','bright','dim','neutron','magnetic','pulsing','line','hull','duck','gift']
PRICE={'water':49,'battery':200,'seed':2500,'trashcan':800,'alarm':5000,'spindle':199,'souvenir':99999}
ITEMS={'corner':['water','battery'],'bright':['seed','trashcan'],'clock':['alarm'],'xact':['spindle'],'gift':['souvenir']}
def scenario(name,seed,days,style):
    R=random.Random(seed);L=[];jd={};t=[1_790_000_000_000];disc=set()
    def E(day,c,k,**o):
        t[0]+=R.randint(20_000,90_000);L.append(dict(day=day,c=c,k=k,at=t[0],**o));return t[0]
    def found(day,i):
        if i in disc: return
        disc.add(i);jd.setdefault(str(day),[]).append({'id':i,'at':t[0]+1});t[0]+=2
    purse={'bright':0,'dim':0,'neutron':0,'magnetic':0,'pulsing':0};ring=0;q,r=0,0;water=3;wxs={};seen_sheet=False;shops_open=2;ducks=0;bottles=0;ice=0
    for d in range(1,days+1):
        if d==1: E(d,3,'sleep',until=9)
        else:
            E(d,3,'day',pct=R.choice([-12,-4,0,3,8,18,25]));E(d,3,'batt',left=max(0,6-d),off=0,per=1) if style.get('batt') else None
        E(d,3,'tod',ring=1,fog=0);E(d,6,'tod',ring=2,fog=0);E(d,9,'wake');water=3
        if d==style.get('cabin',1): E(d,9,'cabin');found(d,'ev:cabin')
        far=1
        for c in (9,12,15,18,21):
            # weather
            if d>1 and R.random()<style.get('wx',0.15):
                kind=R.choice(['wind','rain','hot','cold','fog'] if not style.get('storm') else ['wind','rain','hot','storm','storm'])
                if kind=='storm': w={'wind':2,'rain':1,'hot':1};E(d,c,'wx',n='Stormy',w=w,st=1);wxs=w
                else: w={kind:R.choice([1,1,2,3])};E(d,c,'wx',n=kind,w=w);wxs=w
                if kind=='storm' and R.random()<0.7: E(d,c,'tornado',ring=R.randint(2,5))
                if kind=='storm' and R.random()<0.4: E(d,c,'struck',n=R.choice([0,1,2]))
                if kind=='cold' and R.random()<0.8: E(d,c,'ice',sn=0,sev=1)
            # looks
            for _ in range(R.randint(0,style.get('looks',2))):
                what=R.choice(['tile','tile','light','bottle','duck','shop','clean','ice','tear'])
                o=dict(what=what,ring=R.randint(0,6),v=round(R.uniform(0.2,2.5),2),d=R.randint(1,6),w=water)
                if what=='shop':o['id']=R.choice(SHOPS[:4])
                if what=='duck':o['n']=R.choice(['','Classic','Glitter Duck'])
                E(d,c,'look',**o)
            # dive here
            if R.random()<style.get('dive',0.5):
                E(d,c,'dive',ring=ring,v=1.2)
                ev={'pigment':R.randint(80,900),'dim':R.randint(20,300),'point':R.randint(2,40)}
                ev['bright']=max(0,ev['point']-R.randint(0,3))
                for k in EVS_SURF[4:]:
                    if R.random()<style.get('rare',0.12): ev[k]=R.choice([1,1,2,3,7])
                dark='dark' in ev and R.random()<0.5
                tl={'bright':ev['bright']*R.randint(8,25),'dim':ev['dim']*R.randint(2,6)}
                for k in ('neutron','magnetic','pulsing'):
                    if ev.get(k):tl[k]=ev[k]
                miss=[]
                for k in ['surface','pigment','dim','point','bright']+[k for k in ev if k not in('pigment','dim','point','bright')]:
                    if k not in('surface','pigment','dim','point','bright') and 'ev:'+k not in disc and R.random()<style.get('miss',0.45):
                        miss.append(dict(id=k,why=R.choice(['cover','cover','gone','hold']),a=R.choice(style.get('acts',['dab','wipe','dbl','mop','net'])),h=R.choice([0,0,1]),n=R.randint(20,600),b=0));continue
                    if k=='surface' or ev.get(k): found(d,'ev:'+k)
                if not seen_sheet: found(d,'g_dab');found(d,'g_goal');seen_sheet=True
                nb=R.randint(5,40);TL={}
                acts=style.get('acts',['dab','wipe','dbl','mop','net'])
                for b in range(nb):
                    o={};ph=b/nb
                    a1=acts[0] if ph<0.3 else R.choice(acts)
                    o[a1]=R.randint(2,30)
                    if ph>0.7:o['net']=R.randint(3,20)
                    TL[b]=o
                for k,n in ev.items():
                    for _ in range(min(n,60)):
                        b=min(nb-1,int(abs(R.gauss(0.5,0.25))*nb)) if k not in('dark','rift','duck') else int(nb*R.uniform(0.6,0.95))
                        TL[b]['ev:'+k]=TL[b].get('ev:'+k,0)+max(1,n//60)
                if not dark:
                    for kk in purse: purse[kk]+=tl.get(kk,0)
                E(d,c,'clear',kind='dark' if dark else 'bright',v=1.2,ring=ring,ev=ev,t={} if dark else tl,tl=dict({str(k):v for k,v in TL.items()},**({'m':miss} if miss else {})))
                found(d,'ev:cleared' if not dark else 'ev:dark');found(d,'ev:map_clear')
                if not dark:E(d,c,'water',s='fill',why='clear',max=3);water=3
                if R.random()<0.1:E(d,c,'rift',ring=ring,ev={'point':R.randint(1,4)});found(d,'ev:rift')
            # shopping
            if ring<=1 and R.random()<style.get('shop',0.3):
                s=R.choice(SHOPS[:5]);W={'bright':[('seed',2500),('trashcan',1000)],'corner':[('refill',99)],'clock':[('alarm',5000)],'dim':[]}.get(s,[]);E(d,c,'shop',id=s,want=[dict(id=i,p=pp,cur='bright',have=purse['bright']) for i,pp in W if pp>purse['bright']]);found(d,'ev:shop_'+s)
                if R.random()<0.7:
                    it=R.choice(ITEMS.get(s,['water']));pr=PRICE.get(it,49)
                    if purse['bright']>=pr: purse['bright']-=pr;E(d,c,'buy',id=it,p=pr,cur='bright')
            if style.get('garden') and R.random()<0.3:
                E(d,c,'trash',m=R.choice(['paper','glass','plastic']));E(d,c,'trash',m=R.choice(['metal','fabric']))
                if R.random()<0.4:E(d,c,'seed')
                if R.random()<0.5:E(d,c,'feed',m='paper')
            if R.random()<style.get('bottle',0.12):
                if R.random()<0.6:E(d,c,'letter',f=R.choice(['A friend','M.','The cartographer']),t=R.choice(['I left the lamp burning in case anyone','Do not trust the tide past the third','If you are reading this, the light is']))
                else:E(d,c,'bduck',n=R.choice(['Classic','Mallard','Rubber Ducky','Glitter Duck','Captain Quack']),nw=1);found(d,'ev:map_bottle')
            # move
            if c<24 and water>0:
                fq,fr=q,r;out=style.get('out',0.5)
                nr=max(0,ring+(1 if R.random()<out else -1 if ring>0 and R.random()<0.5 else 0))
                dk=1;wd=0
                if 'wind' in wxs and R.random()<0.6: wd=R.choice([1,-1]);dk=0 if wd>0 else 2
                if 'hot' in wxs: dk+=1
                water=max(0,water-dk)
                q,r=(nr,0) if nr!=ring else (q,r+1 if r<nr else r-1)
                E(d,c+3 if c<24 else c,'move',q=q,r=r,fq=fq,fr2=fr,ring=nr,fr=ring,v=round(R.uniform(0.1,2.6),2),dk=dk,wd=wd,w=water)
                ring=nr;found(d,'g_hubmove');found(d,'ev:map')
                if water==0:E(d,c+3,'water',s='dry')
                if water==1 and R.random()<0.5:pass
            E(d,min(24,c+3),'tod',ring=min(9,2+(c+3)//3),fog=3 if wxs.get('fog') else 0)
            obs=dict(duck=ducks,bottle=bottles,box=0,ice=ice,shops=shops_open,pop=0)
            if R.random()<0.3:ducks+=1
            if R.random()<0.15:bottles=1-bottles
            shops_open=max(0,min(6,shops_open+R.choice([-1,0,1,1])))
            obs.update(duck=ducks,bottle=bottles,shops=shops_open)
            E(d,min(24,c+3),'see',**obs)
            if water==0: E(d,c+3,'tide',held=0);E(d,c+3,'sleep',until=33);break
        else:
            E(d,21,'sleep',until=33)
        if R.random()<0.3:E(d,24,'wreck',n=R.choice([1,2,4]))
        E(d,24,'end',how='midnight',purse={k:v for k,v in purse.items() if v})
        if R.random()<0.5:E(d,24,'sing',n=R.choice(['The Long Exposure','Bright Ledger','Two Hands']))
    return dict(name=name,jlog=L,jd=jd)
S=[scenario('homebody',11,6,dict(out=0.25,shop=0.7,dive=0.6,looks=1,acts=['dab','dab','mop','net'],bottle=0.3,cabin=2)),
   scenario('voyager',22,3,dict(out=0.9,shop=0.1,dive=0.35,looks=3,wx=0.25,acts=['wipe','dbl','net'])),
   scenario('storm',33,3,dict(storm=1,wx=0.5,dive=0.5,rare=0.25,batt=1)),
   scenario('gardener',44,3,dict(garden=1,shop=0.5,dive=0.5,rare=0.2))]
json.dump(S,open(sys.argv[1],'w'))
print([ (s['name'],len(s['jlog'])) for s in S])
