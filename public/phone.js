/* Simulasi iPhone untuk website Abhinaya Roleplay. Pasang: <script src="phone.js"></script> sebelum </body> */
(() => {
const DATAURL = typeof DATA !== 'undefined' ? DATA : 'updates.json';
const INV = typeof INVITE !== 'undefined' ? INVITE : '#';
const SIP = typeof IP !== 'undefined' ? IP : '';
const mk = (t, c, h) => { const n = document.createElement(t); if (c) n.className = c; if (h != null) n.innerHTML = h; return n; };
const tx = (t, c, s) => { const n = mk(t, c); n.textContent = s; return n; };
const svg = (g, s = 24) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}">${g}</svg>`;

/* ---------- CSS ---------- */
const css = `
.pg{position:relative;background:linear-gradient(135deg,#ffffff3a,#ffffff12 60%,#ffffff24);-webkit-backdrop-filter:blur(24px) saturate(190%);backdrop-filter:blur(24px) saturate(190%);border:1px solid #ffffff40;box-shadow:inset 0 1px 0 #ffffff80,inset 0 -1px 0 #ffffff1a,0 8px 28px #0000004d}
#phfab{position:fixed;right:16px;bottom:calc(16px + env(safe-area-inset-bottom,0px));width:58px;height:58px;border-radius:50%;z-index:40;display:grid;place-items:center;color:#fff;cursor:pointer;padding:0}
#phfab:active{transform:scale(.93)}
#ph{position:fixed;inset:0;z-index:100;display:none;place-items:center;background:#000000b8;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}
#ph.on{display:grid}
#ph .dev{position:relative;width:390px;height:min(844px,calc(100dvh - 24px));border-radius:56px;overflow:hidden;background:#000;box-shadow:0 0 0 10px #1b1b1d,0 0 0 12px #3a3a3e,0 40px 100px #000;font-family:-apple-system,BlinkMacSystemFont,'SF Pro Display',Figtree,system-ui,sans-serif;color:#fff;user-select:none;-webkit-user-select:none}
#ph .dev *{box-sizing:border-box;margin:0}
@media(max-width:500px){#ph .dev{width:100vw;height:100dvh;border-radius:0;box-shadow:none}}
#ph .xx{position:fixed;top:16px;right:16px;width:40px;height:40px;border-radius:50%;color:#fff;font-size:18px;cursor:pointer;z-index:2;padding:0}
@media(max-width:500px){#ph .xx{top:54px;right:14px;width:32px;height:32px;font-size:14px;opacity:.85}}
.wp{position:absolute;inset:0;background:radial-gradient(80% 50% at 20% 8%,#ff3c78,transparent),radial-gradient(70% 50% at 95% 42%,#8a1aa0,transparent),radial-gradient(90% 60% at 25% 100%,#b80c40,transparent),#2a0614}
.dim{position:absolute;inset:0;background:#000;opacity:0;pointer-events:none;z-index:60}
.sb{position:absolute;top:0;left:0;right:0;height:54px;padding:18px 30px 0 34px;display:flex;justify-content:space-between;font-weight:600;font-size:16px;z-index:50;pointer-events:none}
.sb .r{display:flex;gap:6px;align-items:center}
.isl{position:absolute;top:11px;left:50%;width:120px;height:34px;margin-left:-60px;background:#000;border-radius:20px;z-index:55}
.nocell .sg,.nowifi .wf{opacity:0}
.lk{position:absolute;inset:0;z-index:20;transition:transform .4s cubic-bezier(.2,.8,.2,1);touch-action:none}
.lk.off{transform:translateY(-105%);pointer-events:none}
.ld{position:absolute;top:84px;width:100%;text-align:center;font-size:20px;font-weight:600;opacity:.9}
.lt{position:absolute;top:104px;width:100%;text-align:center;font-size:92px;font-weight:600;letter-spacing:-3px;line-height:1.1;background:linear-gradient(#fff,#ffffffb0);-webkit-background-clip:text;background-clip:text;color:transparent}
.nf{position:absolute;left:14px;right:14px;bottom:150px}
.nf .pg{border-radius:22px;padding:12px 14px;margin-top:8px}
.nf small{display:block;font-size:12px;opacity:.7;letter-spacing:.3px}
.nf p{font-size:14.5px;margin-top:2px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.lb{position:absolute;bottom:50px;width:52px;height:52px;border-radius:50%;display:grid;place-items:center;color:#fff}
.lb.on{background:#fff;color:#111}
.hint{position:absolute;bottom:26px;width:100%;text-align:center;font-size:13px;opacity:.7}
.hb{position:absolute;bottom:8px;left:50%;width:140px;height:5px;margin-left:-70px;background:#fff;border-radius:3px;z-index:56;pointer-events:none}
.hzb{position:absolute;bottom:0;left:0;right:0;height:36px;z-index:57;touch-action:none}
.hzt{position:absolute;top:0;left:50%;right:0;height:46px;z-index:57;touch-action:none}
.hm{position:absolute;inset:0;z-index:5}
.pgs{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;height:100%;touch-action:pan-x;scrollbar-width:none}
.pgs::-webkit-scrollbar{display:none}
.page{flex:0 0 100%;scroll-snap-align:start;padding:96px 18px 0}
.wd{border-radius:28px;padding:16px 18px;min-height:140px}
.wl{display:flex;align-items:center;gap:8px;font-size:12px;letter-spacing:1.2px;font-weight:700;opacity:.85}.wl img{height:18px}
.wb{font-size:24px;font-weight:700;margin-top:16px;display:flex;align-items:center;gap:10px}
.wi{font-family:ui-monospace,Menlo,monospace;font-size:15px;opacity:.8;margin-top:6px}
.stp{display:flex;gap:12px;align-items:center;margin-top:12px;font-size:15px}.stp b{width:28px;height:28px;border-radius:50%;background:#ffffff30;display:grid;place-items:center;flex:none}
.ig{display:grid;grid-template-columns:repeat(4,1fr);gap:22px 8px;margin-top:24px}
.ic{text-align:center;cursor:pointer}.ic:active .ico{filter:brightness(.7)}
.ico{width:62px;height:62px;border-radius:22.5%;margin:auto;display:grid;place-items:center;box-shadow:inset 0 1px 0 #ffffff70,0 4px 10px #0000004d}
.ico svg{width:62%;height:62%}
.ic span{display:block;font-size:11.5px;margin-top:5px;text-shadow:0 1px 3px #0008}
.dots{position:absolute;bottom:124px;width:100%;display:flex;justify-content:center;gap:8px}
.dots i{width:7px;height:7px;border-radius:50%;background:#fff;opacity:.4}.dots i.on{opacity:1}
.dk{position:absolute;left:14px;right:14px;bottom:30px;height:94px;border-radius:36px;display:flex;justify-content:space-around;align-items:center;padding:0 8px}
.ap{position:absolute;inset:0;z-index:30;background:#000;opacity:0;transform:scale(.15);border-radius:44px;pointer-events:none;transition:transform .42s cubic-bezier(.2,.9,.2,1),opacity .25s,border-radius .42s;overflow:hidden}
.ap.on{opacity:1;transform:none;border-radius:0;pointer-events:auto}
.ab{position:absolute;inset:0;overflow-y:auto;touch-action:pan-y;padding:68px 16px 70px}
.ab h2{font-size:34px;font-weight:700;margin:8px 4px 16px}
.row{background:#1c1c1e;border-radius:16px;padding:14px;margin-bottom:10px;overflow-wrap:anywhere}
.row small{color:#98989f;font-size:12.5px}.row p{white-space:pre-wrap;margin-top:6px;font-size:15px}
.bd{display:inline-block;background:#0a84ff33;color:#64b0ff;border-radius:99px;padding:1px 9px;font-size:11.5px;margin-right:6px}
.grp{background:#1c1c1e;border-radius:16px;overflow:hidden;margin-bottom:18px}
.li{display:flex;align-items:center;justify-content:space-between;padding:13px 16px;font-size:16.5px;border-bottom:1px solid #38383a;gap:12px}.li:last-child{border:0}.li em{color:#98989f;font-style:normal;font-size:15px;overflow-wrap:anywhere;text-align:right}
.sw{width:51px;height:31px;border-radius:16px;background:#39393d;position:relative;flex:none;transition:.25s;cursor:pointer}
.sw::after{content:"";position:absolute;top:2px;left:2px;width:27px;height:27px;border-radius:50%;background:#fff;transition:.25s;box-shadow:0 2px 4px #0006}
.sw.on{background:#30d158}.sw.on::after{transform:translateX(20px)}
.bt{display:block;width:100%;background:#0a84ff;color:#fff;border:0;border-radius:14px;padding:15px;font:600 17px inherit;font-family:inherit;text-align:center;text-decoration:none;margin-top:12px;cursor:pointer}
.bt.g{background:#1c1c1e;color:#0a84ff}.bt.r{background:#1c1c1e;color:#ff453a}
.big{font-family:ui-monospace,Menlo,monospace;font-size:26px;font-weight:700;text-align:center;margin:10px 0 6px;overflow-wrap:anywhere}
.cc{position:absolute;inset:0;z-index:45;background:#000000a0;-webkit-backdrop-filter:blur(36px) saturate(180%);backdrop-filter:blur(36px) saturate(180%);transform:translateY(-100%);transition:transform .38s cubic-bezier(.2,.8,.2,1);padding:96px 20px 20px;touch-action:none}
.cc.on{transform:none}
.cg{display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:78px;gap:12px}
.cm{border-radius:26px;background:#ffffff26;display:grid;place-items:center;color:#fff;position:relative;overflow:hidden;box-shadow:inset 0 1px 0 #ffffff50}
.cm.w2{grid-column:span 2}.cm.h2{grid-row:span 2}
.cn{grid-column:1/3;grid-row:1/3;padding:12px;display:grid;grid-template-columns:1fr 1fr;gap:10px;place-items:center}
.cb{width:56px;height:56px;border-radius:50%;background:#ffffff30;display:grid;place-items:center;color:#fff;cursor:pointer}
.cb.on[data-s=air]{background:#ff9f0a}.cb.on[data-s=cell]{background:#30d158}.cb.on[data-s=wifi],.cb.on[data-s=bt]{background:#0a84ff}
.cm.on[data-s=dnd]{background:#5e5ce6}.cm.on[data-s=torch],.cm.on[data-s=rot]{background:#fff;color:#111}.cm.on[data-s=rot]{background:#ff453a;color:#fff}
.sl{border-radius:26px;background:#ffffff26;position:relative;overflow:hidden;touch-action:none;box-shadow:inset 0 1px 0 #ffffff50}
.sl .sf{position:absolute;bottom:0;width:100%;background:#fff}.sl svg{position:absolute;bottom:16px;left:50%;margin-left:-12px;color:#777}
.ccx{margin-top:16px}
.peq{display:inline-flex;gap:2px;align-items:flex-end;height:15px}
.peq i{width:3px;height:100%;background:#30d158;border-radius:2px;transform-origin:bottom;animation:peq 1s ease-in-out infinite}
.peq i:nth-child(2){animation-duration:.7s;animation-delay:-.3s}.peq i:nth-child(3){animation-duration:1.2s;animation-delay:-.6s}
@keyframes peq{0%,100%{transform:scaleY(.25)}50%{transform:scaleY(1)}}
.ts{position:absolute;top:64px;left:50%;transform:translateX(-50%);z-index:70;padding:10px 20px;border-radius:99px;font-size:14px;white-space:nowrap;pointer-events:none}
.tmr{font-size:64px;font-weight:300;text-align:center;margin-top:60px;font-variant-numeric:tabular-nums}
`;
document.head.append(Object.assign(mk('style'), { textContent: css }));

/* ---------- ikon ---------- */
const bell = '<path d="M12 22a2.2 2.2 0 0 0 2.2-2.2H9.8A2.2 2.2 0 0 0 12 22zm6-6v-5a6 6 0 0 0-5-5.9V4a1 1 0 0 0-2 0v1.1A6 6 0 0 0 6 11v5l-2 2v1h16v-1z" fill="#fff"/>';
const gear = '<circle cx="12" cy="12" r="7" fill="none" stroke="#fff" stroke-width="3.5" stroke-dasharray="2.6 2.2"/><circle cx="12" cy="12" r="5.5" fill="#fff"/><circle cx="12" cy="12" r="2.4" fill="#7a7a84"/>';
const APPS = {
  discord: { n: 'Discord', bg: 'linear-gradient(#7983f5,#4752c4)', g: '<path d="M5 6h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-7l-4 3.5V17H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" fill="#fff"/><circle cx="9" cy="11.5" r="1.4" fill="#4752c4"/><circle cx="15" cy="11.5" r="1.4" fill="#4752c4"/>' },
  info: { n: 'Pengumuman', bg: 'linear-gradient(#ff6b6b,#e0143c)', g: bell },
  upd: { n: 'Update', bg: 'linear-gradient(#4db5ff,#0a64f0)', g: '<circle cx="12" cy="12" r="8" fill="none" stroke="#fff" stroke-width="2"/><path d="M12 16V8m-3.5 3.5L12 8l3.5 3.5" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' },
  srv: { n: 'Server', bg: 'linear-gradient(#5ee27f,#14a83c)', g: '<path d="M3.5 9.5a12 12 0 0 1 17 0M6.5 12.8a8 8 0 0 1 11 0M9.5 16a4 4 0 0 1 5 0" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="19" r="1.5" fill="#fff"/>' },
  set: { n: 'Pengaturan', bg: 'linear-gradient(#b4b4bc,#6e6e78)', g: gear },
  clk: { n: 'Jam', bg: '#000', g: '<circle cx="12" cy="12" r="9" fill="#fff"/><path d="M12 6.5V12l3.5 2" stroke="#000" stroke-width="1.8" stroke-linecap="round" fill="none"/>' },
  cam: { n: 'Kamera', bg: 'linear-gradient(#d0d0d6,#8e8e96)', g: '<rect x="3" y="7" width="18" height="12" rx="3" fill="#222"/><circle cx="12" cy="13" r="3.6" fill="#9ac"/><rect x="8" y="4.5" width="5" height="3" rx="1" fill="#222"/>' },
  pho: { n: 'Foto', bg: '#fff', g: '<g opacity=".85"><circle cx="12" cy="7.5" r="3.6" fill="#ff9f0a"/><circle cx="16.5" cy="12" r="3.6" fill="#ff375f"/><circle cx="12" cy="16.5" r="3.6" fill="#0a84ff"/><circle cx="7.5" cy="12" r="3.6" fill="#30d158"/></g>' }
};
const CI = {
  air: '<path d="M2 14l8-3V5a2 2 0 0 1 4 0v6l8 3v2l-8-1.5V19l2 1.5V22l-4-1-4 1v-1.5L10 19v-4.5L2 16z" fill="currentColor"/>',
  cell: '<rect x="3" y="14" width="3.5" height="6" rx="1" fill="currentColor"/><rect x="8.5" y="10" width="3.5" height="10" rx="1" fill="currentColor"/><rect x="14" y="6" width="3.5" height="14" rx="1" fill="currentColor"/><rect x="19.5" y="2" width="2.5" height="18" rx="1" fill="currentColor"/>',
  wifi: '<path d="M2.5 9a14 14 0 0 1 19 0M5.7 12.4a9.500 9.500 0 0 1 12.600 0M8.900 15.700a5 5 0 0 1 6.200 0" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/><circle cx="12" cy="19" r="1.700" fill="currentColor"/>',
  bt: '<path d="M7 7.500l10 9-5 4.500V3l5 4.500-10 9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  dnd: '<path d="M20 14.500A8.500 8.500 0 1 1 9.500 4a7 7 0 0 0 10.500 10.500z" fill="currentColor"/>',
  torch: '<path d="M8 2h8l-1.500 6h-5zM9.500 9.500h5V12l1.500 2v7a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1v-7l1.500-2z" fill="currentColor"/>',
  rot: '<path d="M7 7a7 7 0 0 1 11 2M17 17a7 7 0 0 1-11-2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M18 4v5h-5M6 20v-5h5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  cam: '<rect x="3" y="7" width="18" height="12" rx="3" fill="currentColor"/><circle cx="12" cy="13" r="3" fill="#0008"/>',
  calc: '<rect x="5" y="3" width="14" height="18" rx="3" fill="currentColor"/><rect x="8" y="6" width="8" height="3" rx="1" fill="#0008"/><circle cx="9" cy="13" r="1.200" fill="#0008"/><circle cx="15" cy="13" r="1.200" fill="#0008"/><circle cx="9" cy="17" r="1.200" fill="#0008"/><circle cx="15" cy="17" r="1.200" fill="#0008"/>',
  clk: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7v5l3 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  sun: '<circle cx="12" cy="12" r="4.500" fill="currentColor"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  vol: '<path d="M4 9v6h4l5 4V5L8 9zM16 8.500a5 5 0 0 1 0 7" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'
};

/* ---------- state & data ---------- */
const S = { air: false, cell: true, wifi: true, bt: true, dnd: false, torch: false, rot: false };
let D = { updates: [], announcements: [] }, loaded = false, locked = true, cur = null;
const dev = mk('div', 'dev'), ph = mk('div'); ph.id = 'ph';
const lk = mk('div', 'lk'), hm = mk('div', 'hm'), ap = mk('div', 'ap'), cc = mk('div', 'cc');

function sync() {
  ph.querySelectorAll('[data-s]').forEach(n => n.classList.toggle('on', !!S[n.dataset.s]));
  dev.classList.toggle('nocell', !S.cell); dev.classList.toggle('nowifi', !S.wifi);
}
function tog(k) {
  S[k] = !S[k];
  if (k === 'air') { S.cell = S.wifi = S.bt = !S.air; }
  else if (S[k] && S.air) S.air = false;
  sync();
}
function toast(m) {
  dev.querySelector('.ts')?.remove();
  const t = tx('div', 'ts pg', m); dev.append(t); setTimeout(() => t.remove(), 1900);
}
function tick() {
  const n = new Date();
  const t = n.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', hour12: false }).replace('.', ':');
  ph.querySelectorAll('.tm').forEach(x => x.textContent = t);
  ph.querySelectorAll('.dt').forEach(x => x.textContent = n.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long' }));
  ph.querySelectorAll('.tsx').forEach(x => x.textContent = n.toLocaleTimeString('id-ID', { hour12: false }).replace(/\./g, ':'));
}
async function load() {
  if (loaded) return; loaded = true;
  try { D = await (await fetch(DATAURL + '?t=' + Date.now())).json(); } catch { loaded = false; }
  D.updates = D.updates || []; D.announcements = D.announcements || [];
  nf.replaceChildren();
  [['PENGUMUMAN', D.announcements[0]], ['UPDATE', D.updates[0]]].forEach(([l, m]) => {
    if (!m) return;
    const c = mk('div', 'pg'); c.append(tx('small', '', l + ' · ' + m.category), tx('p', '', m.text)); nf.append(c);
  });
}

/* ---------- gestur ---------- */
function drag(n, mv, end) {
  let d = null;
  n.addEventListener('pointerdown', e => { d = { x: e.clientX, y: e.clientY, id: e.pointerId, cap: false }; });
  n.addEventListener('pointermove', e => {
    if (!d) return;
    const dx = e.clientX - d.x, dy = e.clientY - d.y;
    if (!d.cap && Math.hypot(dx, dy) > 6) { d.cap = true; try { n.setPointerCapture(d.id); } catch {} }
    if (d.cap) mv(dx, dy);
  });
  const up = e => { if (!d) return; const dx = e.clientX - d.x, dy = e.clientY - d.y, c = d.cap; d = null; end(dx, dy, !c, e); };
  n.addEventListener('pointerup', up); n.addEventListener('pointercancel', up);
}
function unlock() { locked = false; lk.style.transform = ''; lk.classList.add('off'); }
function lockIt() { locked = true; lk.classList.remove('off'); lk.style.transform = ''; }
function closeApp() { ap.classList.remove('on'); cur = null; }
function ccOpen(o) { cc.style.transition = ''; cc.style.transform = ''; cc.classList.toggle('on', o); }

/* ---------- status bar ---------- */
const sb = mk('div', 'sb', `<span class="tm"></span><span class="r">
<span class="sg">${svg(CI.cell, 18)}</span><span class="wf">${svg(CI.wifi, 18)}</span>
<svg width="28" height="14" viewBox="0 0 28 14"><rect x=".5" y=".5" width="23" height="13" rx="4" fill="none" stroke="#fff" opacity=".5"/><rect x="2" y="2" width="20" height="10" rx="2.5" fill="#fff"/><rect x="25" y="4.5" width="2" height="5" rx="1" fill="#fff" opacity=".5"/></svg></span>`);

/* ---------- lock screen ---------- */
const nf = mk('div', 'nf');
lk.append(mk('div', 'wp'), mk('div', 'ld dt'), mk('div', 'lt tm'), nf);
const tb = mk('div', 'lb pg', svg(CI.torch)); tb.dataset.s = 'torch'; tb.style.left = '40px'; tb.onclick = e => { e.stopPropagation(); tog('torch'); };
const cb2 = mk('div', 'lb pg', svg(CI.cam)); cb2.style.right = '40px'; cb2.onclick = e => { e.stopPropagation(); toast('Kamera tidak tersedia di simulasi'); };
lk.append(tb, cb2, tx('div', 'hint', 'Geser ke atas untuk membuka'));
drag(lk, (dx, dy) => { if (dy < 0) { lk.style.transition = 'none'; lk.style.transform = `translateY(${dy}px)`; } },
  (dx, dy, tap, e) => {
    lk.style.transition = '';
    const r = dev.getBoundingClientRect();
    if (dy < -120 || (tap && e.clientY > r.bottom - 140 && !e.target.closest('.lb'))) unlock(); else lk.style.transform = '';
  });

/* ---------- home screen ---------- */
function icon(k) {
  const a = APPS[k], c = mk('div', 'ic');
  c.append(mk('div', 'ico', svg(a.g)), tx('span', '', a.n)); c.firstChild.style.background = a.bg;
  c.onclick = () => openApp(k, c.firstChild);
  return c;
}
const wd1 = mk('div', 'wd pg', `<div class="wl"><img src="logo.png" alt=""><span>ABHINAYA RP</span></div><div class="wb"><span class="peq"><i></i><i></i><i></i><i></i></span>Server online</div><div class="wi">${SIP}</div>`);
const wd2 = mk('div', 'wd pg', '<div class="wl"><span>CARA GABUNG</span></div>' +
  ['Masuk Discord & baca peraturan', 'Buat karakter lewat prosedur', 'Sambung ke IP server lewat SA-MP'].map((s, i) => `<div class="stp"><b>${i + 1}</b>${s}</div>`).join(''));
const p1 = mk('div', 'page'), p2 = mk('div', 'page'), g1 = mk('div', 'ig');
['set', 'clk', 'cam', 'pho'].forEach(k => g1.append(icon(k)));
p1.append(wd1, g1); p2.append(wd2);
const pgs = mk('div', 'pgs'); pgs.append(p1, p2);
const dots = mk('div', 'dots', '<i class="on"></i><i></i>');
pgs.onscroll = () => { const i = Math.round(pgs.scrollLeft / pgs.clientWidth); [...dots.children].forEach((d, j) => d.classList.toggle('on', i === j)); };
let md = null;  /* geser pakai mouse di desktop */
pgs.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') md = { x: e.clientX, s: pgs.scrollLeft }; });
pgs.addEventListener('pointermove', e => { if (md) { pgs.style.scrollSnapType = 'none'; pgs.scrollLeft = md.s - (e.clientX - md.x); } });
addEventListener('pointerup', () => { if (md) { md = null; const i = Math.round(pgs.scrollLeft / pgs.clientWidth); pgs.style.scrollSnapType = ''; pgs.scrollTo({ left: i * pgs.clientWidth, behavior: 'smooth' }); } });
const dk = mk('div', 'dk pg'); ['discord', 'info', 'upd', 'srv'].forEach(k => dk.append(icon(k)));
dk.querySelectorAll('.ic span').forEach(s => s.remove());
hm.append(pgs, dots, dk);

/* ---------- aplikasi ---------- */
function feedView(title, items) {
  const w = mk('div'); w.append(tx('h2', '', title));
  if (!items.length) w.append(tx('p', 'row', 'Belum ada isi.'));
  items.slice(0, 20).forEach(m => {
    const r = mk('div', 'row'), s = mk('small');
    s.append(tx('span', 'bd', m.category), m.author + ' · ' + new Date(m.time).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' }));
    r.append(s, tx('p', '', m.text)); w.append(r);
  });
  return w;
}
const li = (a, b) => { const r = mk('div', 'li'); r.append(tx('span', '', a)); r.append(typeof b === 'string' ? tx('em', '', b) : b); return r; };
const swi = k => { const s = mk('div', 'sw'); s.dataset.s = k; s.onclick = () => tog(k); return s; };
const VIEW = {
  info: () => feedView('Pengumuman', D.announcements),
  upd: () => feedView('Log update', D.updates),
  srv: () => {
    const w = mk('div'); w.append(tx('h2', '', 'Server'));
    const c = mk('div', 'row'); c.innerHTML = '<span class="peq"><i></i><i></i><i></i><i></i></span> <b style="color:#30d158">Server online</b>';
    c.append(tx('div', 'big', SIP));
    const b = tx('button', 'bt', 'Salin IP'); b.onclick = async () => { try { await navigator.clipboard.writeText(SIP); b.textContent = 'IP tersalin ✓'; } catch { b.textContent = SIP; } };
    const j = tx('a', 'bt g', 'Gabung Discord'); j.href = INV; j.target = '_blank'; j.rel = 'noopener';
    c.append(b, j); w.append(c); return w;
  },
  discord: () => {
    const w = mk('div'); w.append(tx('h2', '', 'Discord'), tx('p', 'row', 'Gabung komunitas Abhinaya Roleplay untuk pengumuman, panduan, dan pembuatan karakter.'));
    const j = tx('a', 'bt', 'Buka Discord'); j.href = INV; j.target = '_blank'; j.rel = 'noopener'; w.append(j); return w;
  },
  set: () => {
    const w = mk('div'); w.append(tx('h2', '', 'Pengaturan'));
    const g1 = mk('div', 'grp'); g1.append(li('Mode Pesawat', swi('air')), li('Wi-Fi', swi('wifi')), li('Bluetooth', swi('bt')), li('Seluler', swi('cell')));
    const g2 = mk('div', 'grp'); g2.append(li('Nama', 'Abhinaya Roleplay'), li('IP Server', SIP), li('Status', 'Online'));
    const x = tx('button', 'bt r', 'Keluar dari simulasi'); x.onclick = closePhone;
    w.append(g1, g2, x); sync(); return w;
  },
  clk: () => { const w = mk('div'); w.append(tx('h2', '', 'Jam'), mk('div', 'tmr tsx'), mk('p', 'row dt')); w.lastChild.style.textAlign = 'center'; return w; }
};
function openApp(k, ico) {
  if (k === 'cam' || k === 'pho') return toast(APPS[k].n + ' tidak tersedia di simulasi');
  const r = ico.getBoundingClientRect(), d = dev.getBoundingClientRect();
  ap.style.transformOrigin = `${r.left + r.width / 2 - d.left}px ${r.top + r.height / 2 - d.top}px`;
  const ab = mk('div', 'ab'); ab.append(VIEW[k]()); ap.replaceChildren(ab);
  requestAnimationFrame(() => ap.classList.add('on')); cur = k; tick(); sync();
}

/* ---------- control center ---------- */
const cbtn = (k, c) => { const b = mk('div', c, svg(CI[k], 26)); b.dataset.s = k; b.onclick = () => tog(k); return b; };
const cn = mk('div', 'cm cn'); ['air', 'cell', 'wifi', 'bt'].forEach(k => cn.append(cbtn(k, 'cb')));
const mFocus = cbtn('dnd', 'cm w2'); mFocus.innerHTML += '<span style="margin-left:8px;font-weight:600">Fokus</span>'; mFocus.style.display = 'flex'; mFocus.style.gap = '6px';
const mTorch = cbtn('torch', 'cm'), mRot = cbtn('rot', 'cm');
function slider(v, ic, cb) {
  const s = mk('div', 'sl'), f = mk('div', 'sf'); f.style.height = v * 100 + '%'; s.append(f, mk('span', '', svg(CI[ic])));
  s.firstChild.style.height = v * 100 + '%';
  const set = y => { const r = s.getBoundingClientRect(); v = Math.min(1, Math.max(0, 1 - (y - r.top) / r.height)); f.style.height = v * 100 + '%'; cb(v); };
  s.addEventListener('pointerdown', e => { e.stopPropagation(); s.setPointerCapture(e.pointerId); set(e.clientY); });
  s.addEventListener('pointermove', e => { if (s.hasPointerCapture(e.pointerId)) set(e.clientY); });
  s.className += ' cm h2'; return s;
}
const dim = mk('div', 'dim');
const sBr = slider(1, 'sun', v => dim.style.opacity = (1 - v) * .6), sVo = slider(.6, 'vol', () => {});
const mNow = mk('div', 'cm w2', '<div style="padding:0 14px;width:100%"><div style="font-size:12px;opacity:.7">ABHINAYA RP</div><div style="font-weight:700;margin-top:2px"><span class="peq"><i></i><i></i><i></i><i></i></span> Online</div><div style="font-size:12px;opacity:.7;margin-top:2px">' + SIP + '</div></div>');
const mCalc = mk('div', 'cm', svg(CI.calc, 26)); mCalc.onclick = () => toast('Kalkulator tidak tersedia');
const mClk = mk('div', 'cm', svg(CI.clk, 26)); mClk.onclick = () => { ccOpen(false); if (!locked) setTimeout(() => openApp('clk', mClk), 120); };
const cg = mk('div', 'cg'); cg.append(cn, mFocus, mRot, mTorch, sBr, sVo, mNow, mCalc, mClk);
const out = tx('button', 'bt r ccx', 'Keluar dari simulasi'); out.onclick = closePhone;
cc.append(cg, out);
drag(cc, (dx, dy) => { if (dy < 0) { cc.style.transition = 'none'; cc.style.transform = `translateY(${dy}px)`; } },
  (dx, dy, tap, e) => { if (dy < -80 || (tap && e.target === cc)) ccOpen(false); else ccOpen(true); });

/* ---------- hot zone ---------- */
const hzt = mk('div', 'hzt'), hzb = mk('div', 'hzb');
drag(hzt, (dx, dy) => { if (dy > 0) { cc.style.transition = 'none'; cc.style.transform = `translateY(${-100 + Math.min(100, dy / dev.clientHeight * 220)}%)`; } },
  (dx, dy, tap) => ccOpen(tap || dy > 70));
drag(hzb, () => {}, (dx, dy, tap) => {
  if (locked) { if (tap || dy < -50) unlock(); } else if (cur) { if (tap || dy < -40) closeApp(); }
});

/* ---------- rangkai & buka/tutup ---------- */
const xx = tx('button', 'xx pg', '✕'); xx.setAttribute('aria-label', 'Tutup'); xx.onclick = closePhone;
dev.append(mk('div', 'wp'), hm, ap, lk, cc, sb, mk('div', 'isl'), mk('div', 'hb'), hzt, hzb, dim);
ph.append(dev, xx); ph.onclick = e => { if (e.target === ph) closePhone(); };
document.body.append(ph);
const fab = mk('button', 'pg', svg('<rect x="6.5" y="2.5" width="11" height="19" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10.5 5.5h3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>', 28));
fab.id = 'phfab'; fab.setAttribute('aria-label', 'Buka simulasi iPhone'); fab.onclick = openPhone;
document.body.append(fab);
let timer;
function openPhone() { ph.classList.add('on'); closeApp(); ccOpen(false); lockIt(); pgs.scrollLeft = 0; sync(); tick(); load(); timer = setInterval(tick, 1000); }
function closePhone() { ph.classList.remove('on'); clearInterval(timer); closeApp(); }
addEventListener('keydown', e => { if (e.key === 'Escape' && ph.classList.contains('on')) closePhone(); });
sync();
})();
