// Carrusel · Felicitar la Navidad a tus clientes sin parecer un anuncio: 3 mensajes (ilustrado con Paco y Carmen).
// Uso: OUT=/ruta node carrusel-felicitar.js
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const { FONTS } = require('./base');
const { cast, char } = require('./chars');
const OUT = process.env.OUT || path.join(__dirname, 'salida'); fs.mkdirSync(OUT, { recursive: true });
const PREFIX = process.env.PREFIX || 'jueves-carrusel';
const N = 7;
const tick = (s = 44) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4.500 12.500l5 5L19.500 7"/></svg>`;
const cross = (s = 44) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>`;
const laura = (id, o = {}) => char({ id, skin: '#f2d0b0', shirt: '#e9b9a3', hair: '#b07a3e', style: 'bob', ...o });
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
.msg{position:absolute;border-radius:40px 40px 40px 12px;padding:34px 40px;font-size:44px;line-height:1.22;letter-spacing:-.02em;font-weight:500}
.msg.bad{background:#fff;color:#8a8378;box-shadow:0 6px 0 #d3c9b8}
.msg.good{background:#17130a;color:#fbfaf8}
.lbl{position:absolute;font-size:30px;font-weight:700;letter-spacing:.08em;text-transform:uppercase}
.copy{position:absolute;left:72px;right:72px;background:#fff;border-radius:40px;box-shadow:0 8px 0 #d3c9b8;padding:40px 48px;font-size:48px;line-height:1.24;letter-spacing:-.02em;font-weight:500}
.copy u{text-decoration:none;color:#e2481b;font-weight:700}
.copy small{display:block;font-size:28px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#8a8378;margin-bottom:16px}
.rule{position:absolute;left:72px;width:620px;background:#fff;border-radius:32px;box-shadow:0 6px 0 #d3c9b8;padding:26px 30px;display:flex;gap:22px;align-items:center}
.rule i{width:80px;height:80px;border-radius:24px;background:#e2481b;color:#fff;font-style:normal;font-size:44px;font-weight:700;display:flex;align-items:center;justify-content:center;flex:none}
.rule b{display:block;font-size:42px;font-weight:700;letter-spacing:-.025em;line-height:1.1}
.rule span{display:block;font-size:32px;color:#6b655c;margin-top:4px;line-height:1.2}
.arrow{position:absolute;font-size:80px;color:#e2481b;font-weight:700}
.spark{position:absolute;color:#e2481b;font-size:60px}
.chip{position:absolute;left:72px;background:#17130a;color:#fff;border-radius:60px;padding:20px 36px 20px 20px;font-size:40px;font-weight:600;display:flex;align-items:center;gap:18px;white-space:nowrap}
.chip i{min-width:58px;height:58px;border-radius:30px;background:#e2481b;font-style:normal;display:flex;align-items:center;justify-content:center;font-size:32px;font-weight:700}
.handle{position:absolute;left:72px;font-size:36px;font-weight:500;color:#17130a}
`;
const frame = (i, inner, { foot = true } = {}) => `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body>
<div class="pg">${i}/${N}</div><div class="floor"></div><div class="skirt"></div>${inner}
${foot ? `<div class="ft"><span>${i === 1 ? 'Desliza →' : 'Felicitar sin vender'}</span><span>Guárdalo</span></div>` : ''}</body></html>`;
const P = (fn, l, t, w, o, flip = false) => `<div class="w" style="left:${l}px;top:${t}px">${flip ? `<div style="transform:scaleX(-1);width:${w}px;height:${w * 1.5}px">` : ''}${fn('p' + l + t, { w, ...o })}${flip ? '</div>' : ''}</div>`;
// escena de abajo: quien envía (izquierda, con móvil) → quien recibe (derecha, contento)
const pair = (from, to, extraTo = {}) => `${P(from, 90, 790, 200, { mouth: 'smile', brows: 'up', armL: 10, armR: 38, phone: true })}
  <div class="arrow" style="left:420px;top:890px">→</div><div class="spark" style="left:560px;top:860px">✦</div>
  ${P(to, 740, 790, 200, { mouth: 'big', brows: 'up', armL: 150, armR: -10, ...extraTo })}`;
const msgSlide = (i, n, title, small, text, scene) => frame(i, `<div class="num">${n}</div><h2>${title}</h2>
  <div class="copy" style="top:380px"><small>${small}</small>${text}</div>${scene}`);

const S = [
  frame(1, `
    <div class="kick" style="top:160px">Navidad · 3 mensajes para copiar</div>
    <h2 style="left:72px;top:212px;font-size:108px">Felicita a tus clientes <em style="font-size:120px">sin parecer un anuncio.</em></h2>
    ${P(cast.paco, 90, 600, 320, { mouth: 'smile', brows: 'up', armL: 10, armR: 38, phone: true })}
    <div class="msg good" style="left:440px;top:660px;width:560px">Hola, Lucía 👋 Gracias por confiar en mí este año. ¡Feliz Navidad!</div>
    <div class="tag" style="left:600px;top:960px;transform:rotate(-3deg)"><i>${tick(26)}</i>Se agradece</div>
    <div class="spark" style="left:930px;top:600px">✦</div>`),
  frame(2, `
    <h2 style="left:72px;top:160px;font-size:104px">¿Cuál abrirías <em style="font-size:116px">tú?</em></h2>
    <div class="lbl" style="left:72px;top:320px;color:#8a8378">Así no</div>
    <div class="msg bad" style="left:72px;top:370px;width:700px">¡¡FELICES FIESTAS!! 🎅🎄 Aprovecha nuestras OFERTAS: 20 % de descuento. ¡¡Llama ya!!</div>
    <div class="tag no" style="left:560px;top:612px;transform:rotate(3deg)"><i>${cross(26)}</i>Se borra sin leer</div>
    <div class="lbl" style="left:72px;top:700px;color:#e2481b">Así sí</div>
    <div class="msg good" style="left:72px;top:750px;width:700px">Hola, Lucía 👋 Gracias por confiar en mí este año. ¡Feliz Navidad! Un abrazo, Paco</div>
    <div class="tag" style="left:400px;top:965px;transform:rotate(-3deg)"><i>${tick(26)}</i>Se contesta</div>
    ${P(cast.lucia, 820, 790, 200, { mouth: 'big', brows: 'up', armL: 10, armR: 38, phone: true })}`),
  frame(3, `
    <h2 style="left:72px;top:160px;font-size:104px">3 reglas <em style="font-size:116px">antes de enviar</em></h2>
    <div class="rule" style="top:420px"><i>1</i><div><b>Con su nombre</b><span>Nada de «Estimado cliente».</span></div></div>
    <div class="rule" style="top:600px"><i>2</i><div><b>Uno a uno</b><span>Nunca en un grupo con todos.</span></div></div>
    <div class="rule" style="top:780px"><i>3</i><div><b>Sin oferta</b><span>Hoy solo das las gracias.</span></div></div>
    ${P(cast.paco, 740, 620, 300, { mouth: 'big', brows: 'up', armL: 150, armR: -10 })}`),
  msgSlide(4, 1, 'Para tus clientes <em>de este año</em>', 'Mensaje 1', 'Hola, <u>[nombre]</u> 👋 Gracias por confiar en <u>[tu negocio]</u> este año. Te deseo una Navidad estupenda y un 2027 lleno de cosas buenas.',
    pair(cast.paco, cast.lucia)),
  msgSlide(5, 2, 'Para tus <em>habituales</em>', 'Mensaje 2', '<u>[Nombre]</u>, qué gusto haberte tenido por aquí todo el año 😊 ¡Felices fiestas! Por cierto: el <u>[día]</u> cerramos. El resto, como siempre.',
    pair(cast.carmen, cast.marta)),
  msgSlide(6, 3, 'Para un presupuesto <em>en el aire</em>', 'Mensaje 3', 'Hola, <u>[nombre]</u>. No quería acabar el año sin desearte felices fiestas. Si en enero retomas lo de <u>[proyecto]</u>, aquí me tienes.',
    pair(cast.carmen, laura)),
  frame(7, `
    <h2 style="left:72px;top:160px;font-size:104px">Guárdalo y envíalos <em style="font-size:116px">esta semana.</em></h2>
    <div class="d" style="top:400px;right:120px">Lo que se agradece no es el mensaje: es que te acuerdes.</div>
    <div class="chip" style="top:580px"><i>1</i>Clientes de este año</div>
    <div class="chip" style="top:690px"><i>2</i>Tus habituales</div>
    <div class="chip" style="top:800px"><i>3</i>Presupuestos en el aire</div>
    ${P(cast.paco, 760, 700, 240, { mouth: 'big', brows: 'up', armL: 150, armR: -10 })}
    <div class="handle" style="top:1150px">Compártelo con quien tenga un negocio.</div>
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
