import random, sys, json
from playwright.sync_api import sync_playwright
U='http://localhost:8090/next/index.html'
seed=int(sys.argv[1]) if len(sys.argv)>1 else 1
shots='--shots' in sys.argv
rnd=random.Random(seed)
errors=[]; log=[]
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':390,'height':844})
    pg.on('pageerror',lambda e: errors.append(str(e.stack)[:600]))
    pg.on('console',lambda m: m.type=='error' and 'Failed to load' not in m.text and 'fonts' not in m.text and errors.append('console '+m.text))
    pg.goto(U); pg.wait_for_timeout(500)
    pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(300)
    def shot(n):
        if shots: pg.screenshot(path=f'/var/tmp/eh-next/shots/{n}.png', full_page=True)
    shot('00_title')
    if '--start2' in sys.argv:
        pg.evaluate("()=>{S=freshState();S.name='Testwing';S.stage=2;S.hp=S.maxHp=95;S.flags.goblins='allied';S.flags.knowsVexar=true;S.flags.aurelia=(Math.random()<.5?'free':'held');S.places.kettle='saved';S.hope=40;startChapter2();}")
    elif '--start3' in sys.argv:
        pg.evaluate("()=>{S=freshState();S.name='Testwing';S.stage=2;S.hp=S.maxHp=110;S.flags.goblins='allied';S.flags.vexar=(Math.random()<.5?'fled':'freed');S.flags.chainsLore=true;S.hope=45;startChapter3();}")
    else:
        pg.click('[data-a=new]'); pg.wait_for_timeout(200)
    steps=0; seen=set(); battles=0; skipsc=set()
    while steps<1200:
        steps+=1
        st=pg.evaluate("({screen:S.screen, scene:S.scene, season:S.season, flights:S.flights, hp:S.hp})")
        scr=st['screen']
        if scr=='scene':
            if st['scene'] not in seen:
                seen.add(st['scene']); 
                if shots: shot('sc_'+st['scene'])
            if pg.locator('[data-a=page]').count():
                pg.click('[data-a=page]'); pg.wait_for_timeout(40); continue
            ch=pg.locator('.choice:not([disabled])'); k=ch.count()
            # prefer non-refund options
            idx=rnd.randrange(k)
            txt=ch.nth(idx).inner_text()
            if 'Not now' in txt or 'not enough' in txt or 'Leave them' in txt: idx=0
            if 'Not now' in ch.nth(idx).inner_text(): skipsc.add(st['scene'])
            ch.nth(idx).click(); pg.wait_for_timeout(60)
        elif scr=='out':
            pg.click('[data-a=outnext]'); pg.wait_for_timeout(40)
        elif scr=='create':
            if shots: shot('01_create')
            for key in ['color','horns','hide','tail','element','temper']:
                opts=pg.locator(f'[data-a=look][data-k={key}]'); opts.nth(rnd.randrange(opts.count())).click(); pg.wait_for_timeout(30)
                pg.click('[data-a=cnext]'); pg.wait_for_timeout(30)
            pg.fill('#name-in','Testwing'); pg.click('[data-a=hatch]'); pg.wait_for_timeout(80)
        elif scr=='card':
            if shots and ('card_'+str(st['season'])) not in seen: seen.add('card_'+str(st['season'])); shot('card_%d_%d'%(pg.evaluate("S.chapter||1"),st['season']))
            pg.click('[data-a=card]'); pg.wait_for_timeout(60)
        elif scr=='battle':
            battles+=1
            k=pg.evaluate("S.battle.enc+':'+S.battle.saga+':'+S.battle.turn")
            if k.endswith(':1') and ('B'+k) not in seen: seen.add('B'+k); log.append('fight '+k)
            if pg.evaluate("!!(S.battle && S.battle.beat)"):
                bid=pg.evaluate("S.battle.beat"); log.append('beat '+bid)
                if shots: shot('beat_'+bid)
                bb=pg.locator('[data-a=beat]'); bb.nth(rnd.randrange(bb.count())).click(); pg.wait_for_timeout(200)
                for _ in range(40):
                    if not pg.evaluate("S.battle && S.battle.busy"): break
                    pg.wait_for_timeout(150)
                continue
            if pg.locator('[data-a=auto]:not([disabled])').count() and rnd.random()<.3:
                log.append('auto'); pg.click('[data-a=auto]')
                for _ in range(200):
                    if pg.evaluate("!S.battle"): break
                    pg.wait_for_timeout(100)
                continue
            if shots and battles in (1,8,40): shot(f'battle_{battles}')
            busy=pg.evaluate("S.battle && S.battle.busy")
            if busy: pg.wait_for_timeout(200); continue
            heat=pg.evaluate("S.battle.me.heat")
            acts=pg.locator('[data-a=act]:not([disabled])')
            names=[acts.nth(i).get_attribute('data-v') for i in range(acts.count())]
            pick=None
            for pref in ['devour','struggle']:
                if pref in names: pick=pref; break
            if not pick:
                if 'breath' in names: pick='breath'
                elif 'tail' in names and rnd.random()<.7: pick='tail'
                elif 'guard' in names and rnd.random()<.4: pick='guard'
                else: pick='claw' if 'claw' in names else names[0]
            pg.click(f'[data-a=act][data-v={pick}]'); pg.wait_for_timeout(150)
            for _ in range(40):
                if not pg.evaluate("S.battle && S.battle.busy"): break
                pg.wait_for_timeout(150)
        elif scr=='map':
            if shots and ('map%d'%st['season']) not in seen: seen.add('map%d'%st['season']); shot('map_%d'%st['season'])
            evs=pg.evaluate("Object.keys(PL()).filter(id=>eventAt(id))")
            evs=[e for e in evs if pg.evaluate(f"eventAt('{e}').scene") not in skipsc]
            # sometimes visit lair to buy
            if rnd.random()<.45:
                lid=pg.evaluate("Object.keys(PL()).find(k=>PL()[k].kind==='lair')"); pg.click(f'[data-a=sel][data-v={lid}]'); pg.click('[data-a=lair]'); pg.wait_for_timeout(50)
                if shots and 'lair' not in seen: seen.add('lair'); shot('lair')
                tk=pg.locator('[data-a=talk]')
                if tk.count():
                    tk.nth(0).click(); pg.wait_for_timeout(50); log.append('talk'); continue
                for u in ['vents','pool','forge']:
                    bb=pg.locator(f'[data-a=buy][data-v={u}]:not([disabled])')
                    if bb.count(): bb.click(); pg.wait_for_timeout(30)
                pg.click('[data-a=map]'); pg.wait_for_timeout(50); continue
            if evs and st['flights']>0:
                t=rnd.choice(evs); pg.click(f'[data-a=sel][data-v={t}]'); pg.click('[data-a=fly]'); pg.wait_for_timeout(60)
            else:
                pg.click('[data-a=endseason]'); pg.click('[data-a=endseason]'); pg.wait_for_timeout(60)
        elif scr=='lair':
            tk=pg.locator('[data-a=talk]')
            if tk.count() and rnd.random()<.8:
                tk.nth(0).click(); pg.wait_for_timeout(50); log.append('talk'); continue
            pg.click('[data-a=map]')
        elif scr=='report':
            if shots: shot('report_%d'%st['season'])
            pg.click('[data-a=nextseason]'); pg.wait_for_timeout(60)
        elif scr=='end':
            ch=pg.evaluate("S.chapter||1")
            shot('zz_end%d'%ch)
            if ch==1 and '--ch2' in sys.argv: pg.click('[data-a=ch2]'); pg.wait_for_timeout(100); continue
            break
        else:
            log.append('unknown '+scr); break
    final=pg.evaluate("({c3:S.c3, last:S.flags.last, chapter:S.chapter, vexar:S.flags.vexar, ysolde:S.flags.ysolde, screen:S.screen, hope:S.hope, dread:S.dread, wild:S.wild, gold:S.gold, places:S.places, stage:S.stage, hp:S.hp, max:S.maxHp, flags:S.flags, done:Object.keys(S.done)})")
    b.close()
print(json.dumps({'seed':seed,'steps':steps,'battles':battles,'final':final,'errors':errors[:5],'log':log}))
