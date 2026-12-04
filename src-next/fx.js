/* ═══════════ VISUALS: art fallbacks, ambient motion, video ═══════════ */
// New scene art falls back to the nearest existing painting until it is uploaded
const ART_FALLBACK = { C01:'A1',C01b:'A1',C02:'A1',C03:'A1',C04:'A8',C05:'A1',C06:'A5',C08:'A5',C09:'A5',C10:'A4',C11:'A4',C12:'A4',C13:'A4',C14:'A8',C15:'A8',C16:'A6',C17:'A7',C18:'A9',C19:'A9',C20:'A9',C21:'A4',C22:'A4',C23:'A7',C24:'A4',C25:'A3',C26:'A3',C27:'A4',C28:'A8',C29:'A8',C30:'A8',C31:'A7', D01:'A8',D03:'A10',D04:'A10',D05:'A10',D06:'A5',D07:'A5',D08:'C17',D09:'C23',D10:'C22',D11:'C08',D12:'A9',D13:'C23',D14:'A4',D15:'A4',D16:'C25',D17:'A7',D18:'A7',D19:'A11',D20:'A7',D21:'A7',D22:'A11',D23:'A11',D24:'C31',D25:'A11',D26:'A15', E01:'A14',E02:'A16',E03:'A14',E04:'A14',E05:'A14',E06:'A14',E07:'A14',E08:'A14',E09:'A14',E10:'A5',E11:'A5',E12:'A5',E13:'A6',E14:'A16',E15:'A15',E16:'A15',E17:'A17',E18:'A13',E19:'A13',E20:'A13',E21:'A16',E22:'A13',E23:'A13',E24:'A15',E25:'A15',E26:'A15',E27:'A15',E28:'A15',E29:'A14',E30:'A13',E31:'A15',E32:'A15' ,C32:'A5',C33:'C12',C34:'C12',C35:'C16',C36:'C16',C37:'C16',C38:'C18',C39:'C19',C40:'C19',C41:'A4',C42:'A4',D27:'D03',D28:'D03',D29:'D08',D30:'D09',D31:'D12',D32:'A3',D33:'A3',D34:'A11',D35:'A11',E33:'E07',E34:'E18',B1:'C02',B2:'C17',B3:'E16',B4:'C05',C43:'C03',C44:'C19',C45:'C19',C46:'A4',C47:'C14',C48:'C28',C49:'C12',C50:'C28',C51:'A3',C52:'C15',D36:'D01',D37:'D13',D38:'D07',D39:'D10',D40:'D20',D41:'D22',D42:'D22',D43:'C52',D44:'D10',D45:'C16',D46:'C51',D47:'D22' };
// Codes that have a looping video clip (art/<code>.mp4)
const ART_VIDEO = new Set(['C01','C01b','C12','C15','C31','D04']);
// Ambient motion per painting
const AMBIENT = {
  A1:'steam embers', A2:'', A3:'embers glow', A4:'snow', A5:'embers', A6:'snow', A7:'snow', A8:'snow', A9:'mist', A10:'snow embers', A11:'snow',
  A12:'', A13:'dust', A14:'dust', A15:'dust glow', A16:'dust', A17:'mist',
  C01:'', C01b:'', C02:'steam snow', C03:'snow', C04:'snow', C05:'steam', C06:'snow embers', C08:'embers glow', C09:'snow', C10:'snow',
  C11:'snow', C12:'', C13:'snow', C14:'snow', C15:'', C16:'embers glow', C17:'ash', C18:'snow', C19:'steam', C20:'mist', C21:'snow',
  C22:'embers', C23:'snow', C24:'steam', C25:'', C26:'ash', C27:'snow', C28:'snow', C29:'glow', C30:'', C31:'',
  D01:'snow', D03:'mist', D04:'', D05:'snow', D06:'embers', D07:'dust', D08:'ash', D09:'snow', D10:'embers', D11:'embers glow', D12:'mist', D13:'snow', D14:'snow', D15:'steam', D16:'mist', D17:'ash', D18:'snow', D19:'dust', D20:'snow', D21:'snow', D22:'snow', D23:'steam glow', D24:'snow', D25:'fire', D26:'dust glow',
  E01:'', E02:'glow dust', E03:'mist', E04:'', E05:'', E06:'fire', E07:'dust', E08:'dust', E09:'dust', E10:'dust', E11:'dust', E12:'dust', E13:'dust', E14:'glow dust', E15:'ash embers', E16:'dust glow', E17:'steam', E18:'', E19:'glow', E20:'fire', E21:'dust', E22:'mist', E23:'snow', E24:'dust glow', E25:'dust glow', E26:'dust', E27:'embers glow', E28:'dust glow', E29:'', E30:'ash embers', E31:'glow', E32:'dust',
  C32:'glow', C33:'embers', C34:'snow', C35:'glow embers', C36:'embers glow', C37:'mist', C38:'snow', C39:'snow', C40:'fire steam', C41:'snow', C42:'steam', D27:'mist', D28:'embers', D29:'snow', D30:'snow', D31:'snow', D32:'embers', D33:'snow', D34:'dust', D35:'snow', E33:'dust', E34:'',
  C43:'steam snow', C44:'steam snow', C45:'mist', C46:'snow', C47:'snow', C48:'glow snow', C49:'embers snow', C50:'glow snow', C51:'embers steam', C52:'steam', D36:'snow', D37:'snow mist', D38:'dust snow', D39:'steam', D40:'snow', D41:'snow', D42:'snow glow', D43:'snow steam', D44:'embers', D45:'embers glow', D46:'steam', D47:'snow'
};
function artImg(code, cls){
  const fb = ART_FALLBACK[code];
  const onerr = fb ? `this.onerror=null;this.src='${ART.bg(fb)}'` : 'this.remove()';
  if(ART_VIDEO.has(code)) return `<video class="${cls}" src="art/${code}.mp4?v=${ART_V}" poster="${ART.bg(code)}" autoplay muted loop playsinline></video>`;
  return `<img class="${cls}" src="${ART.bg(code)}" alt="" onerror="${onerr}">`;
}

/* One shared particle loop for every [data-fx] element on screen */
let ambientRAF = 0;
function startAmbient(){
  cancelAnimationFrame(ambientRAF);
  if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const hosts = [...document.querySelectorAll('[data-fx]')].filter(h => h.dataset.fx);
  if(!hosts.length) return;
  const layers = hosts.map(h => {
    let cv = h.querySelector(':scope > canvas.amb');
    if(!cv){ cv = document.createElement('canvas'); cv.className = 'amb'; h.appendChild(cv); }
    const r = h.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1);
    cv.width = r.width * d; cv.height = r.height * d;
    const x = cv.getContext('2d'); x.setTransform(d, 0, 0, d, 0, 0);
    const kinds = h.dataset.fx.split(' '), W = r.width, H = r.height, P = [];
    const spawn = (k, init) => {
      const p = { k, x: Math.random() * W, y: init ? Math.random() * H : 0, t: Math.random() * 6 };
      if(k === 'snow'){ p.y = init ? p.y : -5; p.r = Math.random() * 1.8 + .6; p.vy = Math.random() * .5 + .25; p.vx = Math.random() * .3 - .15; p.a = Math.random() * .5 + .4; }
      if(k === 'ash'){ p.y = init ? p.y : -5; p.r = Math.random() * 1.6 + .8; p.vy = Math.random() * .3 + .12; p.vx = Math.random() * .4 - .2; p.a = Math.random() * .4 + .25; }
      if(k === 'embers' || k === 'fire'){ p.y = init ? p.y : H + 5; p.r = Math.random() * 1.6 + .5; p.vy = -(Math.random() * .7 + .3) * (k === 'fire' ? 1.8 : 1); p.vx = Math.random() * .4 - .2; p.a = Math.random() * .6 + .4; if(k === 'fire') p.x = W * (.3 + Math.random() * .4); }
      if(k === 'steam' || k === 'mist'){ p.y = init ? p.y : H + 20; p.r = Math.random() * 30 + 20; p.vy = -(Math.random() * .25 + .08) * (k === 'mist' ? .3 : 1); p.vx = Math.random() * .2 - .1; p.a = Math.random() * .06 + .03; if(k === 'mist') p.y = init ? H * (.5 + Math.random() * .5) : H + 20; }
      if(k === 'smoke'){ p.y = init ? p.y : H + 20; p.r = Math.random() * 26 + 14; p.vy = -(Math.random() * .3 + .1); p.vx = Math.random() * .3 - .15; p.a = Math.random() * .1 + .06; }
      if(k === 'glint'){ p.r = Math.random() * 1.4 + .5; p.vy = -(Math.random() * .15 + .02); p.vx = Math.random() * .1 - .05; p.a = Math.random() * .6 + .4; p.tw = Math.random() * 3 + 2; }
      if(k === 'dust'){ p.r = Math.random() * 1.2 + .4; p.vy = Math.random() * .1 - .05; p.vx = Math.random() * .16 + .04; p.a = Math.random() * .3 + .15; }
      return p;
    };
    const count = { snow:60, ash:40, embers:28, fire:60, steam:10, mist:8, dust:30, smoke:12, glint:34 };
    kinds.forEach(k => { if(k.startsWith('glow')) return; for(let i = 0; i < (count[k] || 0); i++) P.push(spawn(k, true)); });
    const gk = kinds.find(k => k.startsWith('glow')); return { x, W, H, P, spawn, glow: !!gk || kinds.includes('fire'), gcol: { glowv:'150,90,230', glowy:'255,205,90', glowb:'190,225,255' }[gk] || '255,150,60', fire: kinds.includes('fire'), host: h };
  });
  let t0 = performance.now();
  const tick = (now) => {
    const live = layers.filter(L => document.body.contains(L.host));
    if(!live.length) return;
    const tt = (now - t0) / 1000;
    live.forEach(L => {
      const { x, W, H, P } = L;
      x.clearRect(0, 0, W, H);
      if(L.glow){
        const fl = L.fire ? .55 + Math.sin(tt * 9) * .08 + Math.sin(tt * 23) * .05 : .25 + Math.sin(tt * 1.6) * .08;
        const g = x.createRadialGradient(W / 2, H * (L.fire ? .7 : .75), 0, W / 2, H * .7, W * (L.fire ? .55 : .6));
        g.addColorStop(0, `rgba(${L.gcol},${fl * .5})`); g.addColorStop(1, `rgba(${L.gcol},0)`);
        x.fillStyle = g; x.fillRect(0, 0, W, H);
      }
      P.forEach((p, i) => {
        p.t += .02; p.x += p.vx + Math.sin(p.t) * (p.k === 'snow' || p.k === 'ash' ? .25 : .15); p.y += p.vy;
        if(p.k === 'steam' || p.k === 'mist' || p.k === 'smoke'){
          const c = p.k === 'smoke' ? '70,40,110' : '230,240,248';
          const g = x.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r); g.addColorStop(0, `rgba(${c},${p.a})`); g.addColorStop(1, `rgba(${c},0)`);
          x.fillStyle = g; x.beginPath(); x.arc(p.x, p.y, p.r, 0, 7); x.fill();
        } else {
          const col = p.k === 'snow' ? '240,248,255' : p.k === 'ash' ? '170,165,160' : p.k === 'dust' ? '255,220,150' : p.k === 'glint' ? '255,228,140' : `255,${120 + (p.r * 40 | 0)},60`;
          const fade = (p.k === 'embers' || p.k === 'fire') ? Math.max(0, Math.min(1, p.y / (H * .7))) : p.k === 'glint' ? Math.max(0, Math.sin(p.t * p.tw)) : 1;
          x.fillStyle = `rgba(${col},${p.a * fade})`; x.beginPath(); x.arc(p.x, p.y, p.r, 0, 7); x.fill();
        }
        if(p.y < -40 || p.y > H + 40 || p.x < -40 || p.x > W + 40) P[i] = L.spawn(p.k, false);
      });
    });
    ambientRAF = requestAnimationFrame(tick);
  };
  ambientRAF = requestAnimationFrame(tick);
}

/* Breath beam from the dragon's mouth to a target */
function beam(target){
  const arena = document.getElementById('arena'), me = document.getElementById('me'); if(!arena || !me) return;
  const ar = arena.getBoundingClientRect(), mr = me.getBoundingClientRect();
  const sx = mr.left - ar.left + mr.width * .93, sy = mr.top - ar.top + mr.height * .58;
  let tx = ar.width * .75, ty = ar.height * .45;
  if(target){ const el = document.getElementById('foe-' + target.i); if(el){ const r = el.getBoundingClientRect(); tx = r.left - ar.left + r.width / 2; ty = r.top - ar.top + r.height / 2; } }
  const len = Math.hypot(tx - sx, ty - sy), ang = Math.atan2(ty - sy, tx - sx) * 180 / Math.PI;
  const col = { fire:'255,140,50', shadow:'140,90,200', gold:'255,210,90', fluid:'210,240,255' }[S.look.element];
  const b = document.createElement('div'); b.className = 'beam';
  b.style.cssText = `left:${sx}px;top:${sy}px;width:${len}px;transform:rotate(${ang}deg);background:linear-gradient(90deg,rgba(${col},.95),rgba(${col},.6) 70%,rgba(${col},0))`;
  arena.appendChild(b); setTimeout(() => b.remove(), 620);
}
function flash(){ const a = document.getElementById('arena'); if(!a) return; const f = document.createElement('div'); f.className = 'flash'; a.appendChild(f); setTimeout(() => f.remove(), 400); }
