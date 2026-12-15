// Carrusel · Bonos regalo de Navidad en 4 pasos (ilustrado con Carmen). Uso: OUT=/ruta node carrusel-bonos.js
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const { FONTS } = require('./base');
const { cast } = require('./chars');
const K = require('./escenas');
const OUT = process.env.OUT || path.join(__dirname, 'salida'); fs.mkdirSync(OUT, { recursive: true });
const PREFIX = process.env.PREFIX || 'martes-carrusel';
const N = 7;
const tick = (s = 44) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4.500 12.500l5 5L19.500 7"/></svg>`;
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
.tag{position:absolute;background:#fff;border-radius:40px;padding:14px 30px;font-size:34px;font-weight:600;box-shadow:0 4px 0 #d3c9b8;display:flex;gap:14px;align-items:center;white-space:nowrap;z-index:4}
.tag i{width:44px;height:44px;border-radius:50%;background:#e2481b;display:inline-flex;align-items:center;justify-content:center}
.tag.dk{background:#17130a;color:#fff;box-shadow:none}
.card{position:absolute;background:#fff;border-radius:36px;box-shadow:0 6px 0 #d3c9b8}
.row{display:flex;justify-content:space-between;align-items:baseline;font-size:48px;font-weight:500;letter-spacing:-.02em;padding:26px 0;border-bottom:3px solid #eee7dc}
.row:last-child{border:0}.row b{font-weight:700;color:#e2481b}
.bono{position:absolute;background:#fff;border-radius:34px;box-shadow:0 8px 0 #d3c9b8;overflow:hidden;display:flex}
.bono .band{width:90px;background:#e2481b;position:relative;flex:none}
.bono .band i{position:absolute;left:0;right:0;top:50%;height:16px;margin-top:-8px;background:#fbfaf8}
.bono .in{padding:34px 40px;flex:1}
.bono .t{font-family:'Instrument Serif',serif;font-style:italic;color:#e2481b;font-size:76px;line-height:1}
.bono .s{font-size:46px;font-weight:700;letter-spacing:-.03em;margin-top:10px}
.bono .l{display:flex;gap:16px;font-size:30px;color:#8a8378;margin-top:18px;align-items:baseline}
.bono .l b{color:#17130a;font-weight:600;font-size:32px;border-bottom:3px dotted #c9c3b8;flex:1;padding-bottom:2px}
.tile{position:absolute;width:420px;background:#fff;border-radius:32px;box-shadow:0 6px 0 #d3c9b8;padding:28px 30px;font-size:38px;font-weight:600;letter-spacing:-.02em;line-height:1.15;display:flex;gap:20px;align-items:center}
.tile i{width:76px;height:76px;border-radius:22px;background:#e2481b;color:#fff;font-style:normal;font-size:40px;display:flex;align-items:center;justify-content:center;flex:none}
.phone{position:absolute;background:#17130a;border-radius:60px;padding:18px}
.phone .scr{width:100%;height:100%;background:#f1ede6;border-radius:44px;overflow:hidden}
.bar2{height:90px;background:#fbfaf8;display:flex;align-items:center;gap:16px;padding:0 28px;font-size:32px;font-weight:600;border-bottom:3px solid #e7e2d9}
.av{width:54px;height:54px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;color:#fff;font-size:26px;font-weight:700}
.b{max-width:400px;padding:18px 22px;font-size:32px;line-height:1.2;margin:18px 20px 0}
.me{background:#17130a;color:#fbfaf8;border-radius:24px 24px 6px 24px;margin-left:auto}
.att{background:#17130a;border-radius:24px 24px 6px 24px;margin:18px 20px 0 auto;padding:12px;width:300px}
.att div{background:#fff;border-radius:16px;padding:16px 18px;border-left:22px solid #e2481b}
.att b{display:block;font-family:'Instrument Serif',serif;font-style:italic;color:#e2481b;font-size:44px;font-weight:400;line-height:1}
.att span{display:block;font-size:24px;font-weight:600;margin-top:6px;color:#17130a}
.note{position:absolute;background:#fffdf6;border-radius:20px;box-shadow:0 6px 0 #d3c9b8;padding:22px 30px;background-image:repeating-linear-gradient(#fffdf6 0 58px,#e7e2d9 58px 61px);font-size:32px;line-height:61px;font-weight:500}
.note u{display:block;text-decoration:none;font-weight:700;color:#e2481b;font-size:26px;letter-spacing:.06em;text-transform:uppercase}
.copy{position:absolute;left:72px;right:72px;background:#fff;border-radius:40px;box-shadow:0 8px 0 #d3c9b8;padding:44px 50px;font-size:50px;line-height:1.24;letter-spacing:-.02em;font-weight:500}
.copy u{text-decoration:none;color:#e2481b;font-weight:700}
.copy small{display:block;font-size:28px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#8a8378;margin-bottom:16px}
.pill{position:absolute;left:72px;right:72px;background:#e2481b;color:#fff;border-radius:100px;padding:28px 44px;font-size:40px;font-weight:600;text-align:center}
.handle{position:absolute;left:72px;font-size:36px;font-weight:500;color:#17130a}
${K.css.split('\n').filter(l => /\.gift/.test(l)).join('\n')}
`;
const frame = (i, inner, { foot = true, floor = true } = {}) => `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body>
<div class="pg">${i}/${N}</div>${floor ? '<div class="floor"></div><div class="skirt"></div>' : ''}${inner}
${foot ? `<div class="ft"><span>${i === 1 ? 'Desliza →' : 'Bonos regalo'}</span><span>Guárdalo</span></div>` : ''}</body></html>`;
const item = (i, n, title, desc, scene) => frame(i, `<div class="num">${n}</div><h2>${title}</h2><div class="d">${desc}</div>${scene}`);
const C = (l, t, w, o) => `<div class="w" style="left:${l}px;top:${t}px">${cast.carmen('c' + l + t, { w, mouth: 'big', brows: 'up', ...o })}</div>`;
const bono = (l, t, w, rot, servicio = 'Corte + peinado', para = 'Lucía', cad = '31/03/2027', cod = 'CAR-014') => `<div class="bono" style="left:${l}px;top:${t}px;width:${w}px;transform:rotate(${rot}deg)"><div class="band"><i></i></div><div class="in">
  <div class="t">Bono regalo</div><div class="s">${servicio}</div>
  <div class="l">Para<b>${para}</b></div><div class="l">Válido hasta<b>${cad}</b></div><div class="l">Código<b>${cod}</b></div></div></div>`;

const S = [
  frame(1, `
    <div class="kick" style="top:160px">Navidad · 4 pasos</div>
    <h2 style="left:72px;top:212px;font-size:116px">Que este año te <em style="font-size:128px">regalen a ti.</em></h2>
    <div class="d" style="top:470px;right:430px">Vende bonos regalo de lo que ya haces.</div>
    ${bono(430, 560, 560, 4)}
    ${C(60, 640, 300, { armL: 10, armR: -125 })}
    ${K.gift(400, 990, 160, '#17130a', '#e2481b', -6)}${K.gift(850, 1010, 140, '#e2481b', '#fbfaf8', 6)}`),
  frame(2, `
    <h2 style="left:72px;top:160px;font-size:104px">Lo que haces <em style="font-size:116px">ya es un regalo.</em></h2>
    <div class="d" style="top:400px">Un corte, un masaje, una revisión del coche, una clase… Mucha gente no sabe qué regalar. Tú tienes la respuesta.</div>
    ${bono(72, 640, 600, -3, 'Corte + peinado', 'Lucía')}
    ${C(700, 560, 330, { armL: 150, armR: -10 })}
    <div class="tag dk" style="left:300px;top:1000px;transform:rotate(-2deg)"><i>${tick(26)}</i>Listo para regalar</div>`),
  item(3, 1, 'Elige 2 o 3 bonos <em>con precio cerrado</em>', 'Lo que más te piden, en formato regalo. Sin «desde»: el que regala quiere saber cuánto cuesta.',
    `${C(30, 590, 360, { armL: 12, armR: -110 })}
     <div class="card" style="left:400px;top:600px;width:610px;padding:16px 44px"><div class="row">Corte + peinado<b>25 €</b></div><div class="row">Color + corte<b>50 €</b></div><div class="row">Bono 3 cortes<b>40 €</b></div></div>
     <div class="tag" style="left:620px;top:560px;transform:rotate(3deg)"><i>${tick(26)}</i>Precio cerrado</div>`),
  item(4, 2, 'Hazle una tarjeta <em>bonita</em>', 'Con el móvil vale. Lo importante son 4 datos: qué incluye, para quién, hasta cuándo vale y un código.',
    `${bono(72, 640, 560, -2)}
     <div class="tag dk" style="left:660px;top:700px"><i>${tick(26)}</i>Qué incluye</div>
     <div class="tag dk" style="left:680px;top:800px"><i>${tick(26)}</i>Para quién</div>
     <div class="tag dk" style="left:690px;top:900px"><i>${tick(26)}</i>Hasta cuándo</div>
     <div class="tag dk" style="left:680px;top:1000px"><i>${tick(26)}</i>Código</div>`),
  item(5, 3, 'Avisa donde <em>ya te ven</em>', 'Esta semana, no el día 23. Así le das tiempo al que va con prisas.',
    `${C(700, 560, 340, { armL: 150, armR: -10 })}
     <div class="tile" style="left:72px;top:560px;width:600px"><i>1</i>Historia en Instagram</div>
     <div class="tile" style="left:72px;top:690px;width:600px"><i>2</i>Estado de WhatsApp</div>
     <div class="tile" style="left:72px;top:820px;width:600px"><i>3</i>Cartel en el mostrador</div>
     <div class="tile" style="left:72px;top:950px;width:600px"><i>4</i>Mensaje a tus clientes</div>`),
  item(6, 4, 'Cobra y envíalo <em>por WhatsApp</em>', 'Mándalo como imagen o PDF y apunta cada código en una lista para canjearlo sin líos.',
    `<div class="phone" style="left:72px;top:560px;width:470px;height:520px"><div class="scr">
       <div class="bar2"><span class="av" style="background:#5e7a6a">M</span>Marta</div>
       <div class="b me">¡Aquí tienes tu bono! 🎁</div>
       <div class="att"><div><b>Bono regalo</b><span>Corte + peinado · CAR-014</span></div></div></div></div>
     <div class="note" style="left:580px;top:560px;width:430px;transform:rotate(2deg)"><u>Bonos vendidos</u>CAR-014 · Lucía<br>CAR-015 · Pilar<br>CAR-016 · Rosa</div>
     ${C(830, 840, 170, { armL: 10, armR: 38, phone: true })}`),
  frame(7, `
    <h2 style="left:72px;top:160px;font-size:104px">Mensaje para <em style="font-size:116px">copiar.</em></h2>
    <div class="d" style="top:300px">Mándalo a tus clientes esta semana.</div>
    <div class="copy" style="top:410px"><small>Estado de WhatsApp o mensaje</small>¿Aún sin regalo para <u>[persona]</u>? Tenemos bonos regalo de <u>[servicio]</u> desde <u>[precio]</u> €. Te lo mando hoy por WhatsApp, listo para regalar 🎁</div>
    ${C(800, 800, 200, { armL: 150, armR: -10 })}
    ${K.gift(120, 950, 150, '#17130a', '#e2481b', -5)}${K.gift(320, 980, 120, '#e2481b', '#fbfaf8', 6)}
    <div class="handle" style="top:1150px">Guárdalo y compártelo con quien tenga un negocio.</div>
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
