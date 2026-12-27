// Carrusel · Las 6 fotos que tu ficha de Google necesita (ilustrado con Carmen, Paco y Lucía).
// Uso: OUT=/ruta PREFIX=martes-carrusel node carrusel-fotos-google.js
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const { FONTS } = require('./base');
const { cast } = require('./chars');
const K = require('./escenas');
const OUT = process.env.OUT || path.join(__dirname, 'salida'); fs.mkdirSync(OUT, { recursive: true });
const PREFIX = process.env.PREFIX || 'martes-carrusel';
const N = 9;
const tick = (s = 44) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4.500 12.500l5 5L19.500 7"/></svg>`;
const cross = (s = 44) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>`;
const camI = (s = 64, c = '#b5aea3') => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linejoin="round"><path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="3.5"/></svg>`;
const CSS = `${FONTS}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1350px}
body{background:#f6f1ea;color:#17130a;font-family:'Inter Tight','Noto Color Emoji',sans-serif;position:relative;overflow:hidden;-webkit-font-smoothing:antialiased}
em{font-family:'Instrument Serif',serif;font-style:italic;font-weight:400;color:#e2481b;letter-spacing:-.01em}
.pg{position:absolute;right:72px;top:68px;font-size:30px;color:#8a8378;z-index:5}
.floor{position:absolute;left:0;right:0;top:1090px;bottom:0;background:#e4dccf}
.skirt{position:absolute;left:0;right:0;top:1076px;height:14px;background:#d3c9b8}
.kick{position:absolute;left:72px;top:150px;font-size:30px;font-weight:600;letter-spacing:.08em;color:#e2481b;text-transform:uppercase}
.num{position:absolute;left:72px;top:160px;width:120px;height:120px;border-radius:34px;background:#e2481b;color:#fff;font-size:84px;font-weight:700;display:flex;align-items:center;justify-content:center}
h2{position:absolute;left:220px;right:72px;top:162px;font-size:84px;line-height:1;font-weight:600;letter-spacing:-.045em}
h2 em{font-size:92px}
.d{position:absolute;left:72px;right:72px;top:330px;font-size:42px;line-height:1.25;color:#4d4740;letter-spacing:-.015em}
.w{position:absolute}.ch{position:absolute}
.ft{position:absolute;left:72px;right:72px;bottom:52px;display:flex;justify-content:space-between;font-size:32px;color:#6b655c;z-index:5}
.tag{position:absolute;background:#17130a;color:#fff;border-radius:40px;padding:14px 30px 14px 16px;font-size:34px;font-weight:600;display:flex;gap:14px;align-items:center;white-space:nowrap;z-index:6}
.tag i{width:44px;height:44px;border-radius:50%;background:#e2481b;display:inline-flex;align-items:center;justify-content:center}
.tag.no i{background:#8a8378}
.spark{position:absolute;color:#e2481b;font-size:60px;z-index:6}
.handle{position:absolute;left:72px;font-size:36px;font-weight:500;color:#17130a}
.pol{position:absolute;background:#fff;padding:18px 18px 0;border-radius:16px;box-shadow:0 8px 0 #d3c9b8;z-index:3}
.pol .ph{position:relative;overflow:hidden;border-radius:8px;background:#e4dccf}
.pol p{font-family:'Instrument Serif',serif;font-style:italic;color:#17130a;font-size:40px;text-align:center;padding:12px 0 16px;line-height:1}
/* fachada */
.shop{position:absolute;inset:0;background:#cfe3ee}
.shop .wall{position:absolute;left:9%;right:9%;top:20%;bottom:6%;background:#fbfaf8;border-radius:10px 10px 0 0}
.shop .sign{position:absolute;left:17%;right:17%;top:23%;height:9%;background:#17130a;color:#fff;font-weight:700;letter-spacing:.08em;display:flex;align-items:center;justify-content:center;border-radius:6px}
.shop .awn{position:absolute;left:6%;right:6%;top:35%;height:12%;background:repeating-linear-gradient(90deg,#e2481b 0 46px,#fbfaf8 46px 92px);border-radius:0 0 26px 26px;box-shadow:0 6px 0 rgba(0,0,0,.08)}
.shop .vit{position:absolute;left:17%;width:36%;top:55%;height:28%;background:#cfe3ee;border:9px solid #17130a;border-radius:6px}
.shop .vit::after{content:'';position:absolute;left:20%;top:-10%;width:14%;height:130%;background:rgba(255,255,255,.6);transform:rotate(24deg)}
.shop .door{position:absolute;left:60%;width:23%;top:53%;bottom:6%;background:#b89b6a;border-radius:10px 10px 0 0}
.shop .door::after{content:'';position:absolute;left:14%;top:48%;width:14%;aspect-ratio:1;border-radius:50%;background:#17130a}
.shop .ground{position:absolute;left:0;right:0;bottom:0;height:6%;background:#c9c3b8}
.shop .pot{position:absolute;bottom:6%;width:8%;height:12%;background:#5e7a6a;border-radius:40% 40% 8px 8px}
/* interior */
.ins{position:absolute;inset:0;background:#f1ede6}
.ins .fl{position:absolute;left:0;right:0;bottom:0;height:22%;background:#e4dccf}
.ins .mir{position:absolute;left:10%;top:12%;width:30%;height:56%;border:12px solid #fff;border-radius:200px 200px 20px 20px;background:#cfe3ee;box-shadow:0 4px 0 #d3c9b8}
.ins .mir2{left:56%}
.ins .ch1{position:absolute;bottom:16%;width:26%;height:30%;background:#17130a;border-radius:30px 30px 18px 18px}
.ins .shf{position:absolute;left:42%;width:16%;top:18%;height:6%;border-bottom:10px solid #b89b6a}
.ins .lamp{position:absolute;top:0;width:4px;height:9%;background:#17130a}
.ins .lamp::after{content:'';position:absolute;left:-26px;top:100%;width:56px;height:28px;border-radius:28px 28px 0 0;background:#e2481b}
/* grifo */
.tp{position:absolute;inset:0;background:#fbfaf8;background-image:linear-gradient(#e7e2d9 3px,transparent 3px),linear-gradient(90deg,#e7e2d9 3px,transparent 3px);background-size:70px 70px}
.tp .ct{position:absolute;left:0;right:0;bottom:0;height:30%;background:#c9b79c}
.tp .ct::before{content:'';position:absolute;left:0;right:0;top:-14px;height:18px;background:#8a8378}
.tp .sk{position:absolute;left:22%;right:22%;bottom:30%;height:9%;border-radius:0 0 24px 24px;background:#c9c3b8}
.tp .nk{position:absolute;left:46%;bottom:38%;width:7%;height:32%;background:#8a8378;border-radius:10px}
.tp .nk::after{content:'';position:absolute;left:0;top:0;width:330%;height:22%;min-height:18px;border-radius:12px;background:#8a8378}
.tp .dr{position:absolute;width:20px;height:28px;background:#5aa7d6;border-radius:50% 50% 50% 50%/62% 62% 38% 38%}
.tp .pd{position:absolute;left:30%;right:24%;bottom:31%;height:18px;border-radius:50%;background:#5aa7d6;opacity:.6}
.lbl{position:absolute;font-size:30px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;z-index:6}
/* ficha */
.gc{position:absolute;width:452px;background:#fff;border-radius:34px;overflow:hidden;box-shadow:0 8px 0 #d3c9b8;z-index:3}
.gc .hd{position:relative;height:250px;background:#e7e2d9;display:flex;align-items:center;justify-content:center}
.gc .bd{padding:24px 28px 28px}
.gc b{display:block;font-size:38px;font-weight:700;letter-spacing:-.025em;line-height:1.1}
.gc .rt{display:flex;align-items:center;gap:10px;font-size:30px;color:#4d4740;margin-top:10px}
.gc .mt{font-size:28px;color:#8a8378;margin-top:8px}
.gc .strip{position:absolute;inset:0;display:flex;gap:6px}
.gc .strip>div{position:relative;flex:1;overflow:hidden}
.tile{position:absolute;left:72px;width:620px;background:#fff;border-radius:32px;box-shadow:0 6px 0 #d3c9b8;padding:26px 30px;font-size:40px;font-weight:600;letter-spacing:-.02em;line-height:1.15;display:flex;gap:22px;align-items:center}
.tile i{width:80px;height:80px;border-radius:24px;background:#e2481b;color:#fff;font-style:normal;font-size:44px;font-weight:700;display:flex;align-items:center;justify-content:center;flex:none}
.tile span{display:block;font-size:30px;font-weight:500;color:#6b655c;margin-top:4px}
.chip{position:absolute;background:#17130a;color:#fff;border-radius:60px;padding:16px 30px 16px 16px;font-size:34px;font-weight:600;display:flex;align-items:center;gap:14px;white-space:nowrap}
.chip i{width:48px;height:48px;border-radius:50%;background:#e2481b;display:flex;align-items:center;justify-content:center}
${K.css.split('\n').filter(l => /\.stars/.test(l)).join('\n')}
`;
const frame = (i, inner, { foot = true } = {}) => `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body>
<div class="pg">${i}/${N}</div><div class="floor"></div><div class="skirt"></div>${inner}
${foot ? `<div class="ft"><span>${i === 1 ? 'Desliza →' : 'Fotos para tu ficha de Google'}</span><span>Guárdalo</span></div>` : ''}</body></html>`;
const P = (fn, l, t, w, o, id = '') => `<div class="w" style="left:${l}px;top:${t}px">${fn('p' + l + t + id, { w, ...o })}</div>`;
const pol = (l, t, w, h, rot, inner, cap) => `<div class="pol" style="left:${l}px;top:${t}px;width:${w}px;transform:rotate(${rot}deg)"><div class="ph" style="height:${h}px">${inner}</div>${cap ? `<p>${cap}</p>` : '<p>&nbsp;</p>'}</div>`;
const shop = (fs = 22) => `<div class="shop"><div class="wall"></div><div class="sign" style="font-size:${fs}px">PELUQUERÍA CARMEN</div><div class="awn"></div><div class="vit"></div><div class="door"></div><div class="ground"></div><div class="pot" style="left:6%"></div><div class="pot" style="right:6%"></div></div>`;
const inside = () => `<div class="ins"><div class="lamp" style="left:25%"></div><div class="lamp" style="left:71%"></div><div class="mir"></div><div class="mir mir2"></div><div class="shf"></div><div class="fl"></div><div class="ch1" style="left:12%"></div><div class="ch1" style="left:58%"></div></div>`;
const tap = (drops) => `<div class="tp"><div class="ct"></div><div class="sk"></div><div class="nk"></div>${drops ? '<div class="dr" style="left:60%;top:40%"></div><div class="dr" style="left:60%;top:52%"></div><div class="pd"></div>' : ''}</div>`;
const fc = (W) => `<div style="position:absolute;inset:0;background:#e9b9a3"></div>`;
const CW = (fn, l, t, w, o) => `<div style="position:absolute;left:${l}px;top:${t}px">${fn('c' + l + t + w, { w, ...o })}</div>`;
const stars = (n, s = 30) => K.stars(n, s);

const S = [
  frame(1, `
    <div class="kick" style="top:150px">Google Maps · Gratis y con el móvil</div>
    <h2 style="left:72px;top:204px;font-size:104px;right:72px">Las 6 fotos que tu ficha de Google <em style="font-size:116px">necesita.</em></h2>
    ${pol(84, 560, 470, 380, -4, shop(20), 'La fachada')}
    ${P(cast.carmen, 640, 530, 360, { mouth: 'big', brows: 'up', armL: 10, armR: -150, phone: true })}
    <div class="spark" style="left:590px;top:520px">✦</div><div class="spark" style="left:980px;top:640px;font-size:44px">✦</div>`),
  frame(2, `
    <h2 style="left:72px;top:150px;font-size:100px">¿A cuál llamarías <em style="font-size:112px">tú?</em></h2>
    <div class="gc" style="left:72px;top:330px"><div class="hd">${camI(110)}</div><div class="bd"><b>Peluquería A</b><div class="rt">4,7 ${stars(5)}</div><div class="mt">Sin fotos</div></div></div>
    <div class="gc" style="left:556px;top:330px"><div class="hd"><div class="strip"><div>${shop(12)}</div><div style="background:#e9b9a3">${CW(cast.carmen, -10, 20, 170, { mouth: 'big', brows: 'up' })}</div></div></div><div class="bd"><b>Peluquería Carmen</b><div class="rt">4,8 ${stars(5)}</div><div class="mt">24 fotos</div></div></div>
    <div class="tag no" style="left:110px;top:760px;transform:rotate(-3deg)"><i>${cross(26)}</i>¿Será de fiar?</div>
    <div class="tag" style="left:620px;top:760px;transform:rotate(3deg)"><i>${tick(26)}</i>Se ve de fiar</div>
    <div class="d" style="top:880px;right:360px;font-size:44px;color:#17130a;font-weight:600">Antes de llamar, la gente mira las fotos.</div>
    ${P(cast.lucia, 790, 830, 180, { mouth: 'o', brows: 'up', armL: 10, armR: 38, phone: true })}`),
  frame(3, `<div class="num">1</div><h2>La fachada</h2>
    <div class="d">Para que te reconozcan al llegar. ¿Vas a domicilio? Tu furgoneta o tu herramienta.</div>
    ${pol(72, 500, 600, 430, -2, shop(26), 'Así te encuentran')}
    ${P(cast.carmen, 720, 656, 300, { mouth: 'smile', brows: 'up', armL: 10, armR: -150, phone: true })}`),
  frame(4, `<div class="num">2</div><h2>Por dentro</h2>
    <div class="d">Que vean dónde se meten: limpio, con luz y ordenado.</div>
    ${pol(72, 460, 600, 460, 2, inside(), 'Sin trastos a la vista')}
    ${P(cast.carmen, 720, 656, 300, { mouth: 'big', brows: 'up', armL: 10, armR: 38, phone: true })}`),
  frame(5, `<div class="num">3</div><h2>Tú <em>(y tu equipo)</em></h2>
    <div class="d">Una foto tuya, sonriendo, da más confianza que cualquier eslogan.</div>
    ${pol(72, 460, 560, 470, -3, `<div style="position:absolute;inset:0;background:#e9b9a3"></div>${CW(cast.carmen, 60, 30, 400, { mouth: 'big', brows: 'up', armL: 10, armR: 10 })}`, 'Carmen')}
    ${P(cast.lucia, 720, 656, 300, { mouth: 'big', brows: 'up', armL: 10, armR: 38, phone: true })}`),
  frame(6, `<div class="num">4</div><h2>Trabajando</h2>
    <div class="d">Tus manos en faena: cortando, arreglando, preparando.</div>
    ${pol(72, 460, 600, 460, 2, `${tap(false)}${CW(cast.paco, 20, 40, 330, { mouth: 'smile', brows: 'up', armL: 10, armR: -110, wrench: true })}`, 'Manos a la obra')}
    ${P(cast.lucia, 720, 656, 300, { mouth: 'smile', brows: 'up', armL: 10, armR: 38, phone: true })}`),
  frame(7, `<div class="num">5</div><h2>El antes <em>y el después</em></h2>
    <div class="d">Lo que más convence. Pide permiso al cliente antes de subirla.</div>
    ${pol(72, 470, 370, 300, -3, tap(true), 'Antes')}
    ${pol(462, 470, 370, 300, 3, tap(false) + `<div style="position:absolute;right:24px;top:24px;width:72px;height:72px;border-radius:50%;background:#e2481b;display:flex;align-items:center;justify-content:center">${tick(44)}</div>`, 'Después')}
    ${P(cast.paco, 830, 740, 240, { mouth: 'big', brows: 'up', armL: 10, armR: 20, wrench: true })}
    <div class="spark" style="left:860px;top:450px">✦</div>`),
  frame(8, `<div class="num">6</div><h2>Tu servicio <em>estrella</em></h2>
    <div class="d">Lo que más te piden, bien hecho y con buena luz.</div>
    ${pol(72, 460, 560, 470, -2, `<div style="position:absolute;inset:0;background:#f1ede6"></div>${CW(cast.lucia, 60, 30, 400, { mouth: 'big', brows: 'up', armL: 10, armR: 10 })}<div class="spark" style="left:40px;top:80px">✦</div><div class="spark" style="left:440px;top:150px;font-size:44px">✦</div>`, 'Corte y peinado')}
    ${P(cast.carmen, 720, 656, 300, { mouth: 'big', brows: 'up', armL: 150, armR: 10, scissors: true })}`),
  frame(9, `
    <h2 style="left:72px;top:150px;font-size:96px">Súbelas <em style="font-size:108px">esta semana.</em></h2>
    <div class="d" style="top:340px;right:120px">Entra en tu Perfil de Empresa de Google y añádelas en «Fotos».</div>
    <div class="tile" style="top:500px"><i>☀</i><div>Con luz de día<span>Junto a una ventana o en la calle.</span></div></div>
    <div class="tile" style="top:660px"><i>✕</i><div>Sin filtros<span>Que se vea como es de verdad.</span></div></div>
    <div class="tile" style="top:820px"><i>↻</i><div>Una nueva cada mes<span>Una ficha viva da confianza.</span></div></div>
    ${P(cast.carmen, 740, 700, 270, { mouth: 'big', brows: 'up', armL: 10, armR: -150, phone: true })}
    <div class="handle" style="top:1150px">Compártelo con quien tenga su ficha sin fotos.</div>
    <div class="handle" style="top:1220px;color:#e2481b;font-weight:600">@by.xperiencestudio</div>`, { foot: false }),
];
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  for (let i = 0; i < S.length; i++) {
    await pg.setContent(S[i]); await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(150);
    const bad = await pg.evaluate(() => [...document.querySelectorAll('body *')].filter(e => { const r = e.getBoundingClientRect(); return r.width && !e.closest('svg') && !e.closest('.ph') && (r.right > 1081 || r.left < -1 || r.bottom > 1351) }).map(e => e.className + ':' + (e.textContent || '').slice(0, 20)));
    if (bad.length) console.log('OVERFLOW', i + 1, bad);
    await pg.screenshot({ path: path.join(OUT, `${PREFIX}-${i + 1}.png`) });
  }
  await b.close(); console.log('ok');
})();
