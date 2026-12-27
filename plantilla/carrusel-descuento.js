// Carrusel · «¿Me haces un descuentillo?» 3 respuestas para no bajar el precio (ilustrado con Paco, Carmen, Lucía y Marta).
// Uso: OUT=/ruta PREFIX=jueves-carrusel node carrusel-descuento.js
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const { FONTS } = require('./base');
const { cast } = require('./chars');
const OUT = process.env.OUT || path.join(__dirname, 'salida'); fs.mkdirSync(OUT, { recursive: true });
const PREFIX = process.env.PREFIX || 'jueves-carrusel';
const N = 7;
const tick = (s = 44) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4.500 12.500l5 5L19.500 7"/></svg>`;
const cross = (s = 44) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>`;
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
h2{position:absolute;left:220px;right:72px;top:152px;font-size:84px;line-height:1;font-weight:600;letter-spacing:-.045em}
h2 em{font-size:92px}
.d{position:absolute;left:72px;right:72px;top:370px;font-size:44px;line-height:1.25;color:#4d4740;letter-spacing:-.015em}
.w{position:absolute}.ch{position:absolute}
.ft{position:absolute;left:72px;right:72px;bottom:52px;display:flex;justify-content:space-between;font-size:32px;color:#6b655c;z-index:5}
.tag{position:absolute;background:#17130a;color:#fff;border-radius:40px;padding:14px 30px 14px 16px;font-size:34px;font-weight:600;display:flex;gap:14px;align-items:center;white-space:nowrap;z-index:4}
.tag i{width:44px;height:44px;border-radius:50%;background:#e2481b;display:inline-flex;align-items:center;justify-content:center}
.tag.no i{background:#8a8378}
.msg{position:absolute;border-radius:40px 40px 40px 12px;padding:30px 38px;font-size:44px;line-height:1.22;letter-spacing:-.02em;font-weight:500}
.msg.r{border-radius:40px 40px 12px 40px}
.msg.bad{background:#fff;color:#8a8378;box-shadow:0 6px 0 #d3c9b8}
.msg.good{background:#17130a;color:#fbfaf8}
.msg.wh{background:#fff;color:#17130a;box-shadow:0 6px 0 #d3c9b8}
.lbl{position:absolute;font-size:30px;font-weight:700;letter-spacing:.08em;text-transform:uppercase}
.copy{position:absolute;left:72px;right:72px;background:#fff;border-radius:40px;box-shadow:0 8px 0 #d3c9b8;padding:40px 48px;font-size:48px;line-height:1.24;letter-spacing:-.02em;font-weight:500}
.copy u{text-decoration:none;color:#e2481b;font-weight:700}
.copy small{display:block;font-size:28px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#8a8378;margin-bottom:16px}
.copy .ej{display:block;margin-top:20px;padding-top:18px;border-top:3px solid #eee7dc;font-size:32px;color:#6b655c;line-height:1.3}
.big{position:absolute;left:72px;right:72px;font-size:76px;line-height:1.02;font-weight:600;letter-spacing:-.04em}
.big em{font-size:86px}
.arrow{position:absolute;font-size:80px;color:#e2481b;font-weight:700}
.spark{position:absolute;color:#e2481b;font-size:60px}
.chip{position:absolute;left:72px;background:#17130a;color:#fff;border-radius:60px;padding:20px 36px 20px 20px;font-size:40px;font-weight:600;display:flex;align-items:center;gap:18px;white-space:nowrap}
.chip i{min-width:58px;height:58px;border-radius:30px;background:#e2481b;font-style:normal;display:flex;align-items:center;justify-content:center;font-size:32px;font-weight:700}
.price{position:absolute;background:#fff;border-radius:28px;box-shadow:0 6px 0 #d3c9b8;padding:18px 30px;font-size:64px;font-weight:700;letter-spacing:-.03em;z-index:4}
.price s{color:#b5aea3;text-decoration-thickness:6px;text-decoration-color:#e2481b}
.handle{position:absolute;left:72px;font-size:36px;font-weight:500;color:#17130a}
`;
const frame = (i, inner, { foot = true } = {}) => `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body>
<div class="pg">${i}/${N}</div><div class="floor"></div><div class="skirt"></div>${inner}
${foot ? `<div class="ft"><span>${i === 1 ? 'Desliza →' : '¿Me haces descuento?'}</span><span>Guárdalo</span></div>` : ''}</body></html>`;
const P = (fn, l, t, w, o, flip = false) => `<div class="w" style="left:${l}px;top:${t}px">${flip ? `<div style="transform:scaleX(-1);width:${w}px;height:${w * 1.5}px">` : ''}${fn('p' + l + t, { w, ...o })}${flip ? '</div>' : ''}</div>`;
// escena de abajo: profesional (izquierda, con móvil) → cliente (derecha)
const pair = (from, to, extraTo = {}, tagTxt = '') => `${P(from, 90, 790, 200, { mouth: 'smile', brows: 'up', armL: 10, armR: 38, phone: true })}
  <div class="arrow" style="left:450px;top:850px">→</div>
  ${tagTxt ? `<div class="tag" style="left:330px;top:980px;transform:rotate(-3deg)"><i>${tick(26)}</i>${tagTxt}</div>` : ''}
  ${P(to, 760, 790, 200, { mouth: 'big', brows: 'up', armL: 10, armR: 38, phone: true, ...extraTo })}`;
const msgSlide = (i, n, title, small, text, ej, scene) => frame(i, `<div class="num">${n}</div><h2>${title}</h2>
  <div class="copy" style="top:350px"><small>${small}</small>${text}${ej ? `<span class="ej">${ej}</span>` : ''}</div>${scene}`);

const S = [
  frame(1, `
    <div class="kick" style="top:160px">3 respuestas para copiar</div>
    <h2 style="left:72px;top:212px;font-size:110px">«¿Me haces <em style="font-size:124px">un descuentillo?»</em></h2>
    <div class="d" style="top:470px;right:200px">Cómo contestar sin bajar el precio (y sin perder al cliente).</div>
    <div class="msg wh" style="left:470px;top:640px;font-size:52px;font-weight:600">¿Me lo dejas en 50? 🙏</div>
    <div class="price" style="left:160px;top:640px;transform:rotate(-4deg)">60 €</div>
    ${P(cast.paco, 110, 790, 200, { mouth: 'smile', brows: 'up', armL: 10, armR: 38, phone: true })}
    ${P(cast.lucia, 740, 790, 200, { mouth: 'smile', brows: 'up', armL: 10, armR: -150 })}`),
  frame(2, `
    <h2 style="left:72px;top:150px;font-size:96px">Si lo bajas <em style="font-size:108px">a la primera…</em></h2>
    <div class="lbl" style="left:72px;top:290px;color:#8a8378">Así no</div>
    <div class="msg bad" style="left:72px;top:340px;width:760px">Venga, va… 50 y no se hable más 😅</div>
    <div class="big" style="top:540px">…el cliente entiende que <em>antes le cobrabas de más.</em></div>
    <div class="tag no" style="left:260px;top:760px;transform:rotate(3deg)"><i>${cross(26)}</i>Y la próxima, otra rebaja</div>
    ${P(cast.paco, 110, 790, 200, { mouth: 'sad', brows: 'worry', armL: 10, armR: 38, phone: true })}
    ${P(cast.lucia, 800, 790, 200, { mouth: 'big', brows: 'up', armL: 150, armR: 38, phone: true })}`),
  msgSlide(3, 1, 'Explica <em>qué incluye</em>', 'Respuesta 1',
    'El precio es <u>[precio]</u> porque incluye <u>[lo que incluye]</u>. Así no te llevas sorpresas.',
    'Ej.: material, desplazamiento, garantía, producto, revisión…',
    pair(cast.paco, cast.lucia, {}, 'Lo entiende')),
  msgSlide(4, 2, 'Da algo, <em>no quites euros</em>', 'Respuesta 2',
    'No puedo bajarlo, pero te incluyo <u>[un detalle pequeño]</u> sin coste 😊',
    'Ej.: revisar otro grifo, una hidratación, el envío…',
    pair(cast.carmen, cast.marta, {}, 'Se siente cuidada')),
  msgSlide(5, 3, 'Ajusta el servicio, <em>no el precio</em>', 'Respuesta 3',
    'Si quieres gastar menos, puedo hacerte solo <u>[versión sencilla]</u> por <u>[precio menor]</u>. Tú eliges.',
    'Ej.: solo corte, sin peinado · solo la reparación, sin la revisión',
    pair(cast.carmen, cast.lucia, {}, 'Decide ella')),
  frame(6, `
    <h2 style="left:72px;top:150px;font-size:96px">Y dilo <em style="font-size:108px">sin pedir perdón.</em></h2>
    <div class="lbl" style="left:72px;top:330px;color:#8a8378">Así no</div>
    <div class="msg bad" style="left:72px;top:380px;width:740px">Pues… serían unos 60, si te parece bien, si no lo hablamos… 😬</div>
    <div class="lbl" style="left:72px;top:640px;color:#e2481b">Así sí</div>
    <div class="msg good" style="left:72px;top:690px;width:740px">Son 60 €. ¿Te viene bien mañana a las 10?</div>
    <div class="tag" style="left:90px;top:890px;transform:rotate(-2deg)"><i>${tick(26)}</i>Precio + siguiente paso</div>
    ${P(cast.paco, 840, 790, 200, { mouth: 'big', brows: 'up', armL: 150, armR: 38, phone: true })}`),
  frame(7, `
    <h2 style="left:72px;top:160px;font-size:96px">Guárdalo para la próxima <em style="font-size:108px">rebaja.</em></h2>
    <div class="d" style="top:400px;right:160px">Tu precio no se defiende bajándolo: se defiende explicándolo.</div>
    <div class="chip" style="top:560px"><i>1</i>Explica qué incluye</div>
    <div class="chip" style="top:670px"><i>2</i>Da algo, no quites euros</div>
    <div class="chip" style="top:780px"><i>3</i>Ajusta el servicio, no el precio</div>
    ${P(cast.paco, 800, 760, 220, { mouth: 'big', brows: 'up', armL: 150, armR: -10 })}
    <div class="handle" style="top:1150px">Compártelo con quien siempre acaba rebajando.</div>
    <div class="handle" style="top:1220px;color:#e2481b;font-weight:600">@by.xperiencestudio</div>`, { foot: false }),
];
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  for (let i = 0; i < S.length; i++) {
    await pg.setContent(S[i]); await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(150);
    const bad = await pg.evaluate(() => [...document.querySelectorAll('body *')].filter(e => { const r = e.getBoundingClientRect(); return r.width && !e.closest('svg') && (r.right > 1081 || r.left < -1 || r.bottom > 1351) }).map(e => e.className + ':' + (e.textContent || '').slice(0, 20)));
    if (bad.length) console.log('OVERFLOW', i + 1, bad);
    await pg.screenshot({ path: path.join(OUT, `${PREFIX}-${i + 1}.png`) });
  }
  await b.close(); console.log('ok');
})();
