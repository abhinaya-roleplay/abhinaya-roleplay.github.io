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
#ph.on{display:grid;grid-template-rows:100%;grid-template-columns:100%}
#ph .dev{position:relative;width:390px;height:844px;border-radius:56px;overflow:hidden;background:#000;box-shadow:0 0 0 10px #1b1b1d,0 0 0 12px #3a3a3e,0 40px 100px #000;font-family:-apple-system,BlinkMacSystemFont,'SF Pro Display','SF Pro Text',Inter,Figtree,system-ui,sans-serif;color:#fff;user-select:none;-webkit-user-select:none}
#ph .dev *{box-sizing:border-box}:where(#ph .dev *){margin:0}
@media(max-width:500px){#ph .dev{width:100vw;height:100dvh;border-radius:0;box-shadow:none}}
#ph .xx{position:fixed;top:16px;right:16px;width:40px;height:40px;border-radius:50%;color:#fff;font-size:18px;cursor:pointer;z-index:2;padding:0}
@media(max-width:500px){#ph .xx{top:54px;right:14px;width:32px;height:32px;font-size:14px;opacity:.85}}
.wp{position:absolute;inset:0;background:var(--wp)}
.dim{position:absolute;inset:0;background:#000;opacity:0;pointer-events:none;z-index:60}
.sb{position:absolute;top:0;left:0;right:0;height:54px;padding:18px 30px 0 34px;display:flex;justify-content:space-between;font-weight:600;font-size:16px;z-index:50;pointer-events:none}
.sb .r{display:flex;gap:6px;align-items:center}
.isl{position:absolute;top:11px;left:50%;width:120px;height:34px;transform:translateX(-50%);background:#000;border-radius:20px;z-index:55}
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
.hb{position:absolute;bottom:8px;left:50%;width:140px;height:5px;transform:translateX(-50%);background:#fff;border-radius:3px;z-index:56;pointer-events:none}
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
.bt{display:block;width:100%;background:#0a84ff;color:#fff;border:0;border-radius:14px;padding:15px;font-weight:600;font-size:17px;font-family:inherit;text-align:center;text-decoration:none;margin-top:12px;cursor:pointer}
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
.ico{--c1:#fff8;--c2:#fff3;position:relative;overflow:hidden;color:#fff;background:linear-gradient(150deg,var(--c1),var(--c2));-webkit-backdrop-filter:blur(14px) saturate(200%);backdrop-filter:blur(14px) saturate(200%);border:1px solid #ffffff5c;box-shadow:inset 0 1.5px 0 #ffffffb8,inset 0 -3px 8px #00000030,inset 0 0 14px #ffffff26,0 6px 14px #0000004d}
.ico::before{content:"";position:absolute;left:7%;right:7%;top:3%;height:48%;border-radius:50% 50% 55% 55%/75% 75% 35% 35%;background:linear-gradient(#ffffffa0,#ffffff08);opacity:.6;pointer-events:none}
.ico svg{position:relative;filter:drop-shadow(0 1px 2px #0006)}
#ph .chips{display:flex;gap:8px;justify-content:center;margin:12px 0;overflow:visible;padding:0}
#ph .chip{font-weight:600;font-size:14px;font-family:inherit;color:#fff;background:#1c1c1e;border:0;border-radius:99px;padding:8px 18px;-webkit-backdrop-filter:none;backdrop-filter:none;box-shadow:none}
#ph .chip.on{background:#0a84ff}
.ta,.inp{user-select:text;-webkit-user-select:text;width:100%;background:#1c1c1e;color:#fff;border:0;border-radius:14px;padding:14px;font-size:16px;font-family:inherit;outline:0}
.ta{height:260px;resize:none}
.calc{min-height:100%;display:flex;flex-direction:column;justify-content:flex-end}
.cd{text-align:right;font-weight:300;line-height:1.1;padding:0 8px 14px;overflow:hidden;white-space:nowrap}
.ck{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
.ck button{aspect-ratio:1;border:0;border-radius:50%;font-size:30px;font-weight:400;font-family:inherit;color:#fff;background:linear-gradient(#4a4a4d,#2e2e30);box-shadow:inset 0 1px 0 #ffffff40}
.ck button:active{filter:brightness(1.4)}
.ck .f{background:linear-gradient(#bdbdc2,#9a9aa0);color:#000}.ck .o{background:linear-gradient(#ffb340,#ff9500)}
.ck .z{grid-column:span 2;aspect-ratio:auto;border-radius:99px;text-align:left;padding-left:30px}
.td{display:flex;gap:12px;align-items:center}.td .x{margin-left:auto;color:#ff453a}
.ck2{width:24px;height:24px;border-radius:50%;border:2px solid #636366;display:grid;place-items:center;font-size:14px;flex:none}
.td.dn span:nth-child(2){opacity:.5;text-decoration:line-through}.td.dn .ck2{background:#30d158;border-color:#30d158}
.ch{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;font-size:19px}
.cn2{background:none;border:0;color:#ff453a;font-size:30px;padding:0 12px}
.cgd{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;text-align:center}
.wk{font-style:normal;color:#98989f;font-size:12.5px}.dy{font-style:normal;height:40px;display:grid;place-items:center;border-radius:50%;font-size:17px}.dy.td2{background:#ff453a}
.ttt{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:14px 0}
.tc{aspect-ratio:1;background:#1c1c1e;border:0;border-radius:16px;font-size:52px;font-weight:700;font-family:inherit;color:#fff}.tc.x{color:#0a84ff}.tc.o{color:#ff453a}
.camv{position:absolute;inset:0;background:#000}.camv video{width:100%;height:100%;object-fit:cover;transform:scaleX(-1)}
.cmsg{position:absolute;top:140px;left:24px;right:24px;text-align:center;color:#ddd}
.shut{position:absolute;bottom:62px;left:50%;width:74px;height:74px;margin-left:-37px;border-radius:50%;background:#fff;border:5px solid #000;box-shadow:0 0 0 3px #fff;padding:0}
.gal{display:grid;grid-template-columns:repeat(3,1fr);gap:3px}.gal img{width:100%;aspect-ratio:1;object-fit:cover}
.big2{position:absolute;inset:0;background:#000;z-index:5;display:grid;place-items:center}.big2 img{max-width:100%;max-height:100%}
.wps{width:46px;height:46px;border-radius:50%;border:3px solid transparent;padding:0}.wps.on{border-color:#fff}
.sub2{color:#98989f;font-size:13px;margin:0 6px 4px;text-transform:uppercase}

.dc{position:absolute;inset:0;background:#1e1f22;display:flex;padding-top:50px;color:#dbdee1;font-size:16px}
.drl{width:72px;padding-top:8px;display:flex;flex-direction:column;align-items:center;gap:8px;flex:none}
.dhm,.dsv{width:48px;height:48px;display:grid;place-items:center;border-radius:50%;position:relative;flex:none}
.dhm{background:#5865f2}.dsv{border-radius:16px;background:#2b2d31}.dsv img{width:34px}
.dpl{position:absolute;left:-12px;top:10px;width:4px;height:28px;border-radius:0 4px 4px 0;background:#fff}
.dsp{width:32px;height:2px;background:#35363c;border-radius:1px}
.dpn{flex:1;min-width:0;background:#2b2d31;border-radius:22px 0 0 0;display:flex;flex-direction:column;overflow:hidden;margin-bottom:84px}
.dpt{height:48px;padding:0 16px;display:flex;align-items:center;justify-content:space-between;font-weight:700;border-bottom:1px solid #1f2023;flex:none}
.dls{flex:1;overflow-y:auto;padding:12px 8px;touch-action:pan-y}
.dcat{display:flex;align-items:center;gap:4px;font-size:12px;font-weight:700;color:#949ba4;letter-spacing:.3px;padding:8px 8px 4px}
.dcr{display:flex;align-items:center;gap:8px;padding:9px 10px;border-radius:8px;color:#f2f3f5;font-weight:600;cursor:pointer}
.dcr:active{background:#35373c}.dcr svg{color:#949ba4;flex:none}
.dcta{margin:8px 12px 12px;background:#5865f2;color:#fff;text-align:center;font-weight:600;padding:12px;border-radius:8px;text-decoration:none;flex:none}
.dtb{position:absolute;left:0;right:0;bottom:0;height:84px;background:#1e1f22;border-top:1px solid #2b2d31;display:flex;justify-content:space-around;padding-top:8px}
.dtab{display:flex;flex-direction:column;align-items:center;gap:3px;font-size:11px;color:#949ba4;width:80px;height:44px}.dtab.on{color:#fff}
.dch{position:absolute;inset:0;background:#313338;display:flex;flex-direction:column;padding-top:50px;transform:translateX(100%);transition:transform .3s cubic-bezier(.2,.8,.2,1);z-index:2}
.dch.on{transform:none}
.dhd{height:48px;display:flex;align-items:center;gap:6px;padding:0 12px;font-weight:700;border-bottom:1px solid #26272b;flex:none}
.dbk{background:none;border:0;color:#dbdee1;font-size:32px;line-height:1;padding:0 8px 4px 0}.dhs{color:#949ba4;display:flex}
.dms{flex:1;overflow-y:auto;touch-action:pan-y;padding:8px 0 12px}
.dds{display:flex;align-items:center;gap:8px;color:#949ba4;font-size:12px;font-weight:600;margin:14px 16px 8px}
.dds::before,.dds::after{content:"";flex:1;height:1px;background:#3f4147}
.dm{display:flex;gap:12px;padding:3px 16px;margin-top:14px}.dm.g{padding-left:68px;margin-top:0}
.dav{width:40px;height:40px;border-radius:50%;flex:none;display:grid;place-items:center;font-weight:700;color:#fff}
.dmc{min-width:0;flex:1}.dmh{display:flex;align-items:baseline;gap:8px}.dmh b{font-size:16px}.dmh small{color:#949ba4;font-size:12px}
.dtx{font-size:16px;line-height:1.35;color:#dbdee1;overflow-wrap:anywhere}.dtx div{min-height:1.35em}
.dg1{font-size:24px;font-weight:700;margin:6px 0 2px;color:#fff}.dg2{font-size:20px;font-weight:700;margin:6px 0 2px;color:#fff}.dg3{font-size:17px;font-weight:700;margin:4px 0;color:#fff}
.dtx code{background:#1e1f22;border-radius:4px;padding:1px 5px;font-size:14.5px;font-family:ui-monospace,Menlo,monospace}
.dmn{background:#5865f24d;color:#c9cdfb;border-radius:4px;padding:0 3px}
.dim2{max-width:100%;max-height:260px;border-radius:8px;margin-top:6px;display:block}
.dinp{margin:0 12px 34px;background:#383a40;border-radius:10px;padding:12px 14px;color:#6d6f78;font-size:15px;flex:none}

`;
document.head.append(Object.assign(mk('style'), { textContent: css }));
document.head.append(Object.assign(mk('link'), { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap' }));

/* ---------- ikon ---------- */
const bell = '<path d="M12 22a2.2 2.2 0 0 0 2.2-2.2H9.8A2.2 2.2 0 0 0 12 22zm6-6v-5a6 6 0 0 0-5-5.9V4a1 1 0 0 0-2 0v1.1A6 6 0 0 0 6 11v5l-2 2v1h16v-1z" fill="#fff"/>';
const gear = '<circle cx="12" cy="12" r="7" fill="none" stroke="#fff" stroke-width="3.5" stroke-dasharray="2.6 2.2"/><circle cx="12" cy="12" r="5.5" fill="#fff"/><circle cx="12" cy="12" r="2.4" fill="#7a7a84"/>';
const TODAY = new Date().getDate();
const APPS = {
  discord: { n: 'Discord', c: '#6b75f5', g: '<path d="M5 6h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-7l-4 3.5V17H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" fill="#fff"/><circle cx="9" cy="11.5" r="1.4" fill="#4752c4"/><circle cx="15" cy="11.5" r="1.4" fill="#4752c4"/>' },
  info: { n: 'Pengumuman', c: '#ff3b5c', g: bell },
  upd: { n: 'Update', c: '#2f9bff', g: '<circle cx="12" cy="12" r="8" fill="none" stroke="#fff" stroke-width="2"/><path d="M12 16V8m-3.5 3.5L12 8l3.5 3.5" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' },
  srv: { n: 'Server', c: '#2fd05c', g: '<path d="M3.5 9.5a12 12 0 0 1 17 0M6.5 12.8a8 8 0 0 1 11 0M9.5 16a4 4 0 0 1 5 0" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="19" r="1.5" fill="#fff"/>' },
  set: { n: 'Pengaturan', c: '#9a9aa6', g: gear },
  clk: { n: 'Jam', c: '#5a5a66', g: '<circle cx="12" cy="12" r="9" fill="none" stroke="#fff" stroke-width="2"/><path d="M12 7v5l3 2" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>' },
  cam: { n: 'Kamera', c: '#8e8e98', g: '<rect x="3" y="7" width="18" height="12" rx="3" fill="#fff"/><circle cx="12" cy="13" r="3.4" fill="#0007"/><rect x="8" y="4.5" width="5" height="3" rx="1" fill="#fff"/>' },
  pho: { n: 'Foto', c: '#ffffff', g: '<g opacity=".9"><circle cx="12" cy="7.5" r="3.6" fill="#ff9f0a"/><circle cx="16.5" cy="12" r="3.6" fill="#ff375f"/><circle cx="12" cy="16.5" r="3.6" fill="#0a84ff"/><circle cx="7.5" cy="12" r="3.6" fill="#30d158"/></g>' },
  calc: { n: 'Kalkulator', c: '#ff9f0a', g: '<rect x="5" y="3" width="14" height="18" rx="3" fill="#fff"/><rect x="8" y="6" width="8" height="3" rx="1.2" fill="#0007"/><g fill="#0007"><circle cx="9" cy="13" r="1.3"/><circle cx="15" cy="13" r="1.3"/><circle cx="9" cy="17" r="1.3"/><circle cx="15" cy="17" r="1.3"/></g>' },
  notes: { n: 'Catatan', c: '#ffcc00', g: '<rect x="5" y="3" width="14" height="18" rx="3" fill="#fff"/><path d="M8 8h8M8 12h8M8 16h5" stroke="#0007" stroke-width="1.8" stroke-linecap="round"/>' },
  cal: { n: 'Kalender', c: '#ff3b30', g: '<rect x="4" y="5" width="16" height="16" rx="3" fill="#fff"/><path d="M8 3v4M16 3v4" stroke="#fff" stroke-width="2" stroke-linecap="round"/><text x="12" y="17.5" text-anchor="middle" font-size="8" font-weight="700" fill="#e0201c" font-family="sans-serif">' + TODAY + '</text>' },
  todo: { n: 'Pengingat', c: '#ff9500', g: '<g fill="#fff"><circle cx="6.5" cy="7" r="2"/><circle cx="6.5" cy="12" r="2"/><circle cx="6.5" cy="17" r="2"/></g><path d="M11 7h8M11 12h8M11 17h8" stroke="#fff" stroke-width="2" stroke-linecap="round"/>' },
  game: { n: 'Game', c: '#bf5af2', g: '<path d="M9 4v16M15 4v16M4 9h16M4 15h16" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>' },
  guide: { n: 'Istilah RP', c: '#5e5ce6', g: '<path d="M5 4h10a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z" fill="#fff"/><path d="M8 8h6M8 12h6" stroke="#0007" stroke-width="1.8" stroke-linecap="round"/>' }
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
const store = { g: (k, d) => { try { return JSON.parse(localStorage.getItem('ph_' + k)) ?? d; } catch { return d; } }, s: (k, v) => { try { localStorage.setItem('ph_' + k, JSON.stringify(v)); } catch {} } };
const WPG = (a, b, c, d) => `radial-gradient(80% 50% at 20% 8%,${a},transparent),radial-gradient(70% 50% at 95% 42%,${b},transparent),radial-gradient(90% 60% at 25% 100%,${c},transparent),${d}`;
const WP = [['Merah', WPG('#ff3c78', '#8a1aa0', '#b80c40', '#2a0614')], ['Biru', WPG('#4aa8ff', '#5b3cff', '#0a3d91', '#06122a')], ['Ungu', WPG('#c77dff', '#5a189a', '#9d4edd', '#10002b')], ['Hijau', WPG('#5ee27f', '#0b8f6a', '#14a83c', '#03160c')], ['Gelap', 'radial-gradient(80% 50% at 50% 0%,#444,transparent),#050505']];
dev.style.setProperty('--wp', WP[store.g('wp', 0)]?.[1] || WP[0][1]);
const ICO = {}; let cl = [], sc = 1;
function fit() { if (innerWidth <= 500) { sc = 1; dev.style.transform = ''; return; } sc = Math.min(1, (innerHeight - 24) / 844); dev.style.transform = sc < 1 ? `scale(${sc})` : ''; }
const PICS = [];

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
function closeApp() { ap.classList.remove('on'); cur = null; cl.forEach(f => f()); cl = []; }
function ccOpen(o) { cc.style.transition = ''; cc.style.transform = ''; cc.classList.toggle('on', o); }

/* ---------- status bar ---------- */
const sb = mk('div', 'sb', `<span class="tm"></span><span class="r">
<span class="sg">${svg(CI.cell, 18)}</span><span class="wf">${svg(CI.wifi, 18)}</span>
<svg width="28" height="14" viewBox="0 0 28 14"><rect x=".5" y=".5" width="23" height="13" rx="4" fill="none" stroke="#fff" opacity=".5"/><rect x="2" y="2" width="20" height="10" rx="2.5" fill="#fff"/><rect x="25" y="4.5" width="2" height="5" rx="1" fill="#fff" opacity=".5"/></svg></span>`);

/* ---------- lock screen ---------- */
const nf = mk('div', 'nf');
lk.append(mk('div', 'wp'), mk('div', 'ld dt'), mk('div', 'lt tm'), nf);
const tb = mk('div', 'lb pg', svg(CI.torch)); tb.dataset.s = 'torch'; tb.style.left = '40px'; tb.onclick = e => { e.stopPropagation(); tog('torch'); };
const cb2 = mk('div', 'lb pg', svg(CI.cam)); cb2.style.right = '40px'; cb2.onclick = e => { e.stopPropagation(); unlock(); setTimeout(() => openApp('cam', ICO.cam), 150); };
lk.append(tb, cb2, tx('div', 'hint', 'Geser ke atas untuk membuka'));
drag(lk, (dx, dy) => { if (dy < 0) { lk.style.transition = 'none'; lk.style.transform = `translateY(${dy}px)`; } },
  (dx, dy, tap, e) => {
    lk.style.transition = '';
    const r = dev.getBoundingClientRect();
    if (dy < -120 || (tap && e.clientY > r.bottom - 140 * sc && !e.target.closest('.lb'))) unlock(); else lk.style.transform = '';
  });

/* ---------- home screen ---------- */
function icon(k) {
  const a = APPS[k], c = mk('div', 'ic'), o = mk('div', 'ico', svg(a.g));
  o.style.setProperty('--c1', a.c + 'c8'); o.style.setProperty('--c2', a.c + '60'); ICO[k] = ICO[k] || o;
  c.append(o, tx('span', '', a.n)); c.onclick = () => openApp(k, o);
  return c;
}
const wd1 = mk('div', 'wd pg', `<div class="wl"><img src="logo.png" alt=""><span>ABHINAYA RP</span></div><div class="wb"><span class="peq"><i></i><i></i><i></i><i></i></span>Server online</div><div class="wi">${SIP}</div>`);
const wd2 = mk('div', 'wd pg', '<div class="wl"><span>CARA GABUNG</span></div>' +
  ['Masuk Discord & baca peraturan', 'Buat karakter lewat prosedur', 'Sambung ke IP server lewat SA-MP'].map((s, i) => `<div class="stp"><b>${i + 1}</b>${s}</div>`).join(''));
const p1 = mk('div', 'page'), p2 = mk('div', 'page'), g1 = mk('div', 'ig');
['calc', 'cam', 'pho', 'clk', 'cal', 'notes', 'todo', 'set'].forEach(k => g1.append(icon(k)));
const g2 = mk('div', 'ig'); ['game', 'guide'].forEach(k => g2.append(icon(k)));
p1.append(wd1, g1); p2.append(wd2, g2);
const pgs = mk('div', 'pgs'); pgs.append(p1, p2);
const dots = mk('div', 'dots', '<i class="on"></i><i></i>');
pgs.onscroll = () => { const i = Math.round(pgs.scrollLeft / pgs.clientWidth); [...dots.children].forEach((d, j) => d.classList.toggle('on', i === j)); };
let md = null;  /* geser pakai mouse di desktop */
pgs.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') md = { x: e.clientX, s: pgs.scrollLeft }; });
pgs.addEventListener('pointermove', e => { if (md) { pgs.style.scrollSnapType = 'none'; pgs.scrollLeft = md.s - (e.clientX - md.x) / sc; } });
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
    const wr = mk('div', 'chips');
    WP.forEach(([n, c], i) => { const b = mk('button', 'wps'); b.style.background = c; b.setAttribute('aria-label', n); if (i === store.g('wp', 0)) b.classList.add('on');
      b.onclick = () => { dev.style.setProperty('--wp', c); store.s('wp', i); wr.querySelectorAll('.wps').forEach((e, j) => e.classList.toggle('on', j === i)); }; wr.append(b); });
    w.append(g1, tx('p', 'sub2', 'Wallpaper'), wr, g2, x); sync(); return w;
  },
  clk: () => { const w = mk('div'); w.append(tx('h2', '', 'Jam'), mk('div', 'tmr tsx'), mk('p', 'row dt')); w.lastChild.style.textAlign = 'center'; return w; }
};

/* ---------- aplikasi tambahan ---------- */
const pad2 = n => String(n).padStart(2, '0');
VIEW.calc = () => {
  const w = mk('div', 'calc'), scr = mk('div', 'cd'); let cur = '0', acc = 0, op = null, fresh = true;
  const show = () => { scr.textContent = cur.replace('.', ','); scr.style.fontSize = cur.length > 9 ? '48px' : cur.length > 6 ? '64px' : '84px'; };
  const num = () => parseFloat(cur);
  const run = (a, b, o) => o === '+' ? a + b : o === '−' ? a - b : o === '×' ? a * b : b === 0 ? NaN : a / b;
  const fmt = r => isFinite(r) ? String(+r.toPrecision(9)) : 'Error';
  function press(k) {
    if (/^\d$/.test(k)) { cur = fresh || cur === '0' ? k : cur + k; fresh = false; }
    else if (k === ',') { if (fresh) { cur = '0.'; fresh = false; } else if (!cur.includes('.')) cur += '.'; }
    else if (k === 'AC') { cur = '0'; acc = 0; op = null; fresh = true; }
    else if (k === '±') cur = fmt(-num());
    else if (k === '%') cur = fmt(num() / 100);
    else { if (op && !fresh) cur = fmt(run(acc, num(), op)); acc = num(); fresh = true; op = k === '=' ? null : k; }
    show();
  }
  const g = mk('div', 'ck');
  [['AC', 'f'], ['±', 'f'], ['%', 'f'], ['÷', 'o'], ['7'], ['8'], ['9'], ['×', 'o'], ['4'], ['5'], ['6'], ['−', 'o'], ['1'], ['2'], ['3'], ['+', 'o'], ['0', 'z'], [','], ['=', 'o']]
    .forEach(([k, c]) => { const b = tx('button', c || '', k); b.onclick = () => press(k); g.append(b); });
  w.append(scr, g); show(); return w;
};
VIEW.notes = () => {
  const w = mk('div'); let L = store.g('notes', []);
  function list() {
    w.replaceChildren(tx('h2', '', 'Catatan'));
    const add = tx('button', 'bt', 'Catatan baru'); add.onclick = () => edit({ id: Date.now(), t: '' }, true); w.append(add);
    if (!L.length) w.append(tx('p', 'row', 'Belum ada catatan.'));
    L.forEach(n => { const r = mk('div', 'row'); r.append(tx('b', '', n.t.split('\n')[0]), tx('p', '', n.t.split('\n').slice(1).join(' ').slice(0, 80))); r.onclick = () => edit(n); w.append(r); });
  }
  function edit(n, isNew) {
    w.replaceChildren(); const ta = mk('textarea', 'ta'); ta.value = n.t; ta.placeholder = 'Tulis catatan…';
    const sv = tx('button', 'bt', 'Simpan'); sv.onclick = () => { n.t = ta.value.trim(); if (isNew && n.t) L.unshift(n); if (!n.t) L = L.filter(x => x !== n); store.s('notes', L); list(); };
    const dl = tx('button', 'bt r', 'Hapus'); dl.onclick = () => { L = L.filter(x => x.id !== n.id); store.s('notes', L); list(); };
    w.append(ta, sv, dl);
  }
  list(); return w;
};
VIEW.todo = () => {
  const w = mk('div'), box = mk('div'), inp = mk('input', 'inp'); let L = store.g('todo', []);
  inp.placeholder = 'Tambah pengingat…';
  const add = tx('button', 'bt', 'Tambah');
  function draw() {
    box.replaceChildren(...L.map((t, i) => {
      const r = mk('div', 'row td' + (t.d ? ' dn' : '')); r.append(tx('span', 'ck2', t.d ? '✓' : ''), tx('span', '', t.t));
      const x = tx('b', 'x', '✕'); x.onclick = e => { e.stopPropagation(); L.splice(i, 1); store.s('todo', L); draw(); }; r.append(x);
      r.onclick = () => { t.d = !t.d; store.s('todo', L); draw(); }; return r;
    }));
    if (!L.length) box.append(tx('p', 'row', 'Belum ada pengingat.'));
  }
  add.onclick = () => { const v = inp.value.trim(); if (!v) return; L.unshift({ t: v, d: false }); inp.value = ''; store.s('todo', L); draw(); };
  w.append(tx('h2', '', 'Pengingat'), inp, add, box); draw(); return w;
};
VIEW.cal = () => {
  const w = mk('div'), d = new Date(); d.setDate(1);
  function draw() {
    const h = mk('div', 'ch'), p = tx('button', 'cn2', '‹'), n = tx('button', 'cn2', '›');
    p.onclick = () => { d.setMonth(d.getMonth() - 1); draw(); }; n.onclick = () => { d.setMonth(d.getMonth() + 1); draw(); };
    h.append(p, tx('b', '', d.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })), n);
    const g = mk('div', 'cgd'); ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'].forEach(x => g.append(tx('i', 'wk', x)));
    for (let i = 0; i < d.getDay(); i++) g.append(mk('i'));
    const t = new Date(), dim = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
    for (let i = 1; i <= dim; i++) g.append(tx('i', i === t.getDate() && d.getMonth() === t.getMonth() && d.getFullYear() === t.getFullYear() ? 'dy td2' : 'dy', i));
    w.replaceChildren(tx('h2', '', 'Kalender'), h, g);
  }
  draw(); return w;
};
VIEW.clk = () => {
  const w = mk('div'), body = mk('div'), tabs = mk('div', 'chips'), T = {};
  T.Jam = () => { const b = mk('div'); b.append(mk('div', 'tmr tsx'), mk('p', 'row dt')); b.lastChild.style.textAlign = 'center'; return b; };
  T.Stopwatch = () => {
    const b = mk('div'), o = tx('div', 'tmr', '00:00.0'); let t0 = 0, acc = 0, iv = null;
    const go = tx('button', 'bt', 'Mulai'), rs = tx('button', 'bt g', 'Reset');
    const upd = () => { const ms = acc + (iv ? performance.now() - t0 : 0); o.textContent = pad2(Math.floor(ms / 60000)) + ':' + pad2(Math.floor(ms / 1000) % 60) + '.' + Math.floor(ms / 100) % 10; };
    go.onclick = () => { if (iv) { acc += performance.now() - t0; clearInterval(iv); iv = null; go.textContent = 'Lanjut'; } else { t0 = performance.now(); iv = setInterval(upd, 50); go.textContent = 'Berhenti'; } upd(); };
    rs.onclick = () => { clearInterval(iv); iv = null; acc = 0; go.textContent = 'Mulai'; upd(); };
    cl.push(() => clearInterval(iv)); b.append(o, go, rs); return b;
  };
  T.Timer = () => {
    const b = mk('div'), o = mk('div', 'tmr'), row = mk('div', 'chips'); let s = 300, iv = null;
    const sh = () => { o.textContent = pad2(Math.floor(s / 60)) + ':' + pad2(s % 60); }; sh();
    [['− 1 mnt', -60], ['+ 1 mnt', 60]].forEach(([l, v]) => { const x = tx('button', 'chip', l); x.onclick = () => { if (!iv) { s = Math.max(60, s + v); sh(); } }; row.append(x); });
    const go = tx('button', 'bt', 'Mulai');
    go.onclick = () => {
      if (iv) { clearInterval(iv); iv = null; go.textContent = 'Mulai'; return; }
      go.textContent = 'Berhenti';
      iv = setInterval(() => { s--; sh(); if (s <= 0) { clearInterval(iv); iv = null; go.textContent = 'Mulai'; s = 300; sh(); toast('Timer selesai'); try { navigator.vibrate?.(300); } catch {} } }, 1000);
    };
    cl.push(() => clearInterval(iv)); b.append(o, row, go); return b;
  };
  const show = n => { cl.forEach(f => f()); cl = []; body.replaceChildren(T[n]()); [...tabs.children].forEach(c => c.classList.toggle('on', c.textContent === n)); tick(); };
  Object.keys(T).forEach(n => { const c = tx('button', 'chip', n); c.onclick = () => show(n); tabs.append(c); });
  w.append(tx('h2', '', 'Jam'), tabs, body); show('Jam'); return w;
};
VIEW.game = () => {
  const w = mk('div'), st = tx('p', 'row', 'Giliranmu (X)'), bd = mk('div', 'ttt'); let b = Array(9).fill(''), over = false;
  const LN = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
  const win = p => LN.find(l => l.every(i => b[i] === p));
  const find = p => { for (const l of LN) { const e = l.filter(i => !b[i]), m = l.filter(i => b[i] === p); if (m.length === 2 && e.length === 1) return e[0]; } };
  function fin() { const x = win('X'), o = win('O'); if (x || o) { over = true; st.textContent = x ? 'Kamu menang! 🎉' : 'Komputer menang'; return true; } if (b.every(Boolean)) { over = true; st.textContent = 'Seri'; return true; } }
  function draw() {
    bd.replaceChildren(...b.map((v, i) => { const c = tx('button', 'tc' + (v === 'X' ? ' x' : v === 'O' ? ' o' : ''), v);
      c.onclick = () => { if (over || b[i]) return; b[i] = 'X'; if (!fin()) { const m = find('O') ?? find('X') ?? (!b[4] ? 4 : [0, 2, 6, 8, 1, 3, 5, 7].find(j => !b[j])); b[m] = 'O'; fin(); } draw(); }; return c; }));
  }
  const re = tx('button', 'bt g', 'Main lagi'); re.onclick = () => { b = Array(9).fill(''); over = false; st.textContent = 'Giliranmu (X)'; draw(); };
  w.append(tx('h2', '', 'Tic Tac Toe'), st, bd, re); draw(); return w;
};
VIEW.guide = () => {
  const w = mk('div'); w.append(tx('h2', '', 'Istilah RP'));
  [['IC (In Character)', 'Segala yang terjadi sebagai karakter di dalam game.'], ['OOC (Out of Character)', 'Urusan di luar karakter, yaitu kamu sebagai pemain.'], ['Metagaming (MG)', 'Memakai info OOC (Discord, live, dll) untuk keputusan IC.'], ['Powergaming (PG)', 'Memaksakan aksi tanpa memberi lawan main kesempatan merespons.'], ['RDM', 'Random Deathmatch: membunuh tanpa alasan roleplay.'], ['NLR (New Life Rule)', 'Setelah karakter mati, ia lupa kejadian sebelum mati.'], ['FRP (Fail RP)', 'Bertindak tidak masuk akal atau melanggar logika roleplay.']]
    .forEach(([a, b]) => { const r = mk('div', 'row'); r.append(tx('b', '', a), tx('p', '', b)); w.append(r); });
  w.append(tx('p', 'row', 'Aturan resmi server ada di channel peraturan Discord Abhinaya.')); return w;
};
VIEW.cam = () => {
  const w = mk('div', 'camv'), v = mk('video'), sh = mk('button', 'shut'); v.autoplay = true; v.playsInline = true; v.muted = true; sh.setAttribute('aria-label', 'Ambil foto');
  (navigator.mediaDevices?.getUserMedia({ video: { facingMode: 'user' } }) || Promise.reject()).then(m => { v.srcObject = m; cl.push(() => m.getTracks().forEach(t => t.stop())); })
    .catch(() => w.append(tx('p', 'cmsg', 'Kamera tidak bisa diakses. Izinkan akses kamera di browser.')));
  sh.onclick = () => { if (!v.videoWidth) return toast('Kamera belum siap'); const c = document.createElement('canvas'); c.width = v.videoWidth / 2; c.height = v.videoHeight / 2; c.getContext('2d').drawImage(v, 0, 0, c.width, c.height); PICS.unshift(c.toDataURL('image/jpeg', .8)); PICS.length = Math.min(PICS.length, 12); toast('Foto tersimpan di Foto'); };
  w.append(v, sh); return w;
};
VIEW.pho = () => {
  const w = mk('div'), g = mk('div', 'gal'); w.append(tx('h2', '', 'Foto'));
  if (!PICS.length) w.append(tx('p', 'row', 'Belum ada foto. Ambil lewat Kamera.'));
  PICS.forEach(u => { const i = mk('img'); i.src = u; i.onclick = () => { const o = mk('div', 'big2'), x = mk('img'); x.src = u; o.append(x); o.onclick = () => o.remove(); ap.append(o); }; g.append(i); });
  w.append(g); return w;
};

/* ---------- aplikasi Discord ---------- */
const hue = n => { let h = 0; for (const c of n) h = (h * 31 + c.charCodeAt(0)) % 360; return h; };
function dcTime(ms) {
  const d = new Date(ms), n = new Date(), p = x => String(x).padStart(2, '0'), t = p(d.getHours()) + '.' + p(d.getMinutes());
  const day = x => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime(), df = Math.round((day(n) - day(d)) / 864e5);
  return df === 0 ? 'Hari ini pukul ' + t : df === 1 ? 'Kemarin pukul ' + t : p(d.getDate()) + '/' + p(d.getMonth() + 1) + '/' + d.getFullYear();
}
function dcText(txt) {
  const box = mk('div', 'dtx');
  txt.split('\n').forEach(line => {
    const h = line.match(/^(#{1,3})\s+(.*)/), row = mk('div', h ? 'dg' + h[1].length : '');
    const body = h ? h[2] : line.replace(/^\s*[-*]\s+/, '• ');
    body.split(/(\*\*[^*]+\*\*|`[^`]+`|@\S+|#\S+)/).forEach(p => {
      if (!p) return;
      if (p.startsWith('**') && p.length > 4) row.append(tx('b', '', p.slice(2, -2)));
      else if (p.startsWith('`') && p.length > 2) row.append(tx('code', '', p.slice(1, -1)));
      else if (/^[@#]\S/.test(p)) row.append(tx('span', 'dmn', p));
      else row.append(document.createTextNode(p));
    });
    box.append(row);
  });
  return box;
}
VIEW.discord = () => {
  const w = mk('div', 'dc'), rail = mk('div', 'drl'), panel = mk('div', 'dpn'), chat = mk('div', 'dch');
  const hash = svg('<path d="M5 9h14M5 15h14M10 4L8 20M16 4l-2 16" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>', 20);
  const chev = c => svg('<path d="M6 9l6 6 6-6" stroke="' + c + '" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>', 14);
  const home = mk('div', 'dhm', svg('<path d="M5 6h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-7l-4 3.5V17H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" fill="#fff"/>', 26));
  home.onclick = () => toast('Tidak tersedia di simulasi');
  rail.append(home, mk('div', 'dsp'), mk('div', 'dsv', '<i class="dpl"></i><img src="logo.png" alt="">'));
  const list = mk('div', 'dls'); list.append(mk('div', 'dcat', chev('#949ba4') + '&nbsp;INFORMASI'));
  [['pengumuman', () => D.announcements], ['update', () => D.updates]].forEach(([n, get]) => {
    const r = mk('div', 'dcr', hash); r.append(tx('span', '', n)); r.onclick = () => openCh(n, get()); list.append(r);
  });
  const hd = mk('div', 'dpt'); hd.append(tx('span', '', 'Abhinaya Roleplay'), mk('span', '', chev('#b5bac1')));
  const cta = tx('a', 'dcta', 'Gabung server'); cta.href = INV; cta.target = '_blank'; cta.rel = 'noopener';
  panel.append(hd, list, cta);
  const tabs = mk('div', 'dtb');
  [['<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" fill="currentColor"/>', 'Beranda', 1], ['<path d="M12 22a2.2 2.2 0 0 0 2.2-2.2H9.8A2.2 2.2 0 0 0 12 22zm6-6v-5a6 6 0 0 0-12 0v5l-2 2v1h16v-1z" fill="currentColor"/>', 'Notifikasi'], ['<circle cx="12" cy="8" r="4" fill="currentColor"/><path d="M4 21a8 8 0 0 1 16 0z" fill="currentColor"/>', 'Kamu']]
    .forEach(([g, l, on]) => { const t = mk('div', 'dtab' + (on ? ' on' : ''), svg(g, 26)); t.append(tx('span', '', l)); if (!on) t.onclick = () => toast('Tidak tersedia di simulasi'); tabs.append(t); });
  function openCh(n, items) {
    const hd = mk('div', 'dhd'), back = tx('button', 'dbk', '‹'); back.onclick = () => chat.classList.remove('on');
    hd.append(back, mk('span', 'dhs', hash), tx('b', '', n));
    const ms = mk('div', 'dms'); let last = null, lastDay = '';
    [...items].reverse().forEach(m => {
      const d = new Date(m.time);
      if (d.toDateString() !== lastDay) { lastDay = d.toDateString(); ms.append(tx('div', 'dds', d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }))); last = null; }
      const grp = last && last.a === m.author && m.time - last.t < 420000, r = mk('div', 'dm' + (grp ? ' g' : '')), c = mk('div', 'dmc');
      if (!grp) {
        const av = tx('div', 'dav', (m.author[0] || '?').toUpperCase()); av.style.background = `hsl(${hue(m.author)} 55% 45%)`; r.append(av);
        const h = mk('div', 'dmh'), nm = tx('b', '', m.author); nm.style.color = `hsl(${hue(m.author)} 80% 72%)`; h.append(nm, tx('small', '', dcTime(m.time))); c.append(h);
      }
      if (m.text) c.append(dcText(m.text));
      (m.images || []).forEach(u => { const i = mk('img', 'dim2'); i.src = u; i.alt = 'Lampiran'; c.append(i); });
      r.append(c); ms.append(r); last = { a: m.author, t: m.time };
    });
    if (!items.length) ms.append(tx('div', 'dds', 'Belum ada pesan'));
    chat.replaceChildren(hd, ms, tx('div', 'dinp', 'Kamu tidak memiliki izin untuk mengirim pesan di channel ini.'));
    chat.classList.add('on'); ms.scrollTop = ms.scrollHeight;
  }
  w.append(rail, panel, tabs, chat); return w;
};
function openApp(k, ico) {
  cl.forEach(f => f()); cl = [];
  const r = ico.getBoundingClientRect(), d = dev.getBoundingClientRect();
  ap.style.transformOrigin = `${(r.left + r.width / 2 - d.left) / sc}px ${(r.top + r.height / 2 - d.top) / sc}px`;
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
const mCalc = mk('div', 'cm', svg(CI.calc, 26)); mCalc.onclick = () => { ccOpen(false); setTimeout(() => openApp('calc', mCalc), 120); };
const mClk = mk('div', 'cm', svg(CI.clk, 26)); mClk.onclick = () => { ccOpen(false); setTimeout(() => openApp('clk', mClk), 120); };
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
  if (cur) { if (tap || dy < -40) closeApp(); } else if (locked) { if (tap || dy < -50) unlock(); }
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
function openPhone() { ph.classList.add('on'); fit(); closeApp(); ccOpen(false); lockIt(); pgs.scrollLeft = 0; sync(); tick(); load(); timer = setInterval(tick, 1000); }
function closePhone() { ph.classList.remove('on'); clearInterval(timer); closeApp(); }
addEventListener('resize', fit);
addEventListener('keydown', e => { if (e.key === 'Escape' && ph.classList.contains('on')) closePhone(); });
sync();
})();
