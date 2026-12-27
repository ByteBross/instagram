// Piezas comunes de los reels: decorados, tarjetas de reseña, móvil y animación base.
// Úsalas junto a chars.js (cast) para que todo se vea igual cada semana.
const { cast } = require('./chars');
const ACC = '#e2481b', INK = '#17130a';
const STAR = 'M12 1.8l3.1 6.6 7.1.8-5.3 4.9 1.5 7.1L12 17.6l-6.4 3.6 1.5-7.1L1.8 9.2l7.1-.8z';
const stars = (n, s = 44, off = '#d3c9b8') => `<span class="stars">${[0, 1, 2, 3, 4].map(i => `<svg width="${s}" height="${s}" viewBox="0 0 24 24"><path d="${STAR}" fill="${i < n ? ACC : off}"/></svg>`).join('')}</span>`;
const tickS = (s = 56, c = '#fff') => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.500 12.500l5 5L19.500 7"/></svg>`;
const crossS = (s = 56, c = '#fff') => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="3.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>`;
const floor = '<div class="floor"></div><div class="skirt"></div>';
const W = (l, t, inner, attrs = '') => `<div class="w" style="left:${l}px;top:${t}px" ${attrs}>${inner}</div>`;
const flip = (w, inner) => `<div style="transform:scaleX(-1);width:${w}px;height:${w * 1.5}px">${inner}</div>`;
// Tarjeta de reseña genérica (sin logotipos de ninguna plataforma)
const review = ({ name, ini, col = '#4d5863', n = 1, when = 'hace 2 min', text = '', reply = '', style = '', id = '' }) => `
<div class="rv" style="${style}" ${id ? `id="${id}"` : ''}>
  <div class="rvh"><i style="background:${col}">${ini}</i><div><b>${name}</b><span>${when}</span></div></div>
  <div class="rvs">${stars(n, 50)}</div>
  ${text ? `<p>${text}</p>` : ''}${reply}
</div>`;
// Decorado: cocina con fregadero y grifo
const kitchen = (p = 'k', { drip = true } = {}) => `
  <div class="tiles"></div>
  <div class="cab"><i></i><i></i></div><div class="ctop"></div>
  <div class="sink"></div>
  <div class="tap"><i></i><b></b></div>
  ${drip ? [0, 1, 2].map(i => `<div class="kd" data-p="${i * 0.33}"></div>`).join('') : ''}`;
const cal = (l, t, day, num, attrs = '') => `<div class="cal" style="left:${l}px;top:${t}px" ${attrs}><u>${day}</u><b>${num}</b></div>`;
const frame = (l, t, w, h, col) => `<div class="frame" style="left:${l}px;top:${t}px;width:${w}px;height:${h}px"><i style="background:${col}"></i></div>`;
const win = (l, t) => `<div class="win" style="left:${l}px;top:${t}px"><i></i><b></b></div>`;

// Decorado: peluquería de Carmen (espejo, estantería, sillón, mostrador con móvil y reloj de pared).
// client = SVG del cliente sentado (se ocultan brazos y piernas) o null para el sillón vacío.
const salon = (p, { client = null, carmen = {}, cutting = true, mob = true, clock = null } = {}) => `
  <div class="mirror"><i></i><i></i></div>
  <div class="shelf"><b style="height:120px;background:${ACC}"></b><b style="height:90px;background:${INK}"></b><b style="height:140px;background:#c9b79c"></b><b style="height:100px;background:#6f7d8c"></b></div>
  ${clock ? `<div class="clk" id="${p}clk" data-h="${[].concat(clock)[0]}" data-t0="${[].concat(clock)[1] || 0}"><i class="hh"></i><i class="mm"></i><b></b></div>` : ''}
  ${floor}
  <div class="back"></div>
  ${client ? `<div class="w seated" style="left:110px;top:830px">${client}</div>` : ''}
  <div class="seat"></div><div class="pole"></div><div class="foot"></div>
  ${client && cutting ? [0, 1, 2, 3, 4].map(i => `<div class="hb" data-x="${[210, 300, 380, 250, 420][i]}" data-p="${i * 0.21}"></div>`).join('') : ''}
  <div class="w" style="left:${client ? 400 : 470}px;top:770px"><div style="transform:scaleX(-1);width:430px;height:645px">${cast.carmen(p + 'ca', { w: 430, armL: 10, armR: client && cutting ? -62 : 10, scissors: true, ...carmen })}</div></div>
  <div class="counter"><i></i></div>
  ${mob ? `<div class="mob" id="${p}mob"><i></i></div>` : ''}`;
// Agenda de papel: rows = [{h:'11:00', n:'Lucía', cls:'hl', attrs:'id="x"'}]
const agenda = (l, t, w, title, rows, attrs = '') => `<div class="ag" style="left:${l}px;top:${t}px;width:${w}px" ${attrs}><u>${title}</u>${rows.map(r => `<p class="${r.cls || ''}" ${r.attrs || ''}><b>${r.h}</b><span>${r.n}</span>${r.x || ''}</p>`).join('')}</div>`;
// Caja de regalo
const gift = (l, t, s, col = ACC, rib = '#fbfaf8', rot = 0) => `<div class="gift" style="left:${l}px;top:${t}px;width:${s}px;height:${s * 0.8}px;background:${col};transform:rotate(${rot}deg)"><i style="background:${rib}"></i><b style="background:${rib}"></b><s style="background:${rib};left:27%"></s><s style="background:${rib};left:49%"></s></div>`;

// Lavacabezas de la peluquería. clog=true: atascado, con agua que rebosa y charco. Pensado para t=940 (suelo en 1400).
const washbasin = (l, t, { clog = true } = {}) => `<div class="lav" style="left:${l}px;top:${t}px">
  <div class="lvneck"></div><div class="lvbowl"></div><div class="lvrim"></div>
  ${clog ? `<div class="lvwater"></div>${[0, 1, 2, 3].map(i => `<div class="lvbb" data-p="${i * 0.25}" data-x="${70 + i * 85}"></div>`).join('')}${[0, 1, 2, 3].map(i => `<div class="lvd" data-p="${i * 0.27}" data-x="${i % 2 ? 418 : -16}"></div>`).join('')}` : ''}
  <div class="lvped"></div></div>${clog ? `<div class="pud" style="left:${l - 40}px;top:${1380}px"></div>` : ''}`;
const lupa = (s = 40) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="#8a8378" stroke-width="2.8" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg>`;
// Lista de contactos del móvil. rows = [{n:'Paco Bar', c:'#b89b6a', hl:true, hlAttrs:'data-in=..', attrs:'data-in=..'}]
const contacts = (q, rows, { typeAt = null } = {}) => `<div class="srch">${lupa(44)}<span ${typeAt !== null ? `data-in="${typeAt}" data-fx="type" data-d="0.45"` : ''}>${q}</span></div>
  ${rows.map(r => `<div class="ct ${r.cls || ''}" ${r.attrs || ''}><span style="background:${r.c}">${r.ini || r.n[0]}</span>${r.n}${r.hl ? `<div class="cthl" ${r.hlAttrs || ''}><span>${tickS(40)}</span>${r.n}</div>` : ''}</div>`).join('')}`;
// Tarjeta de contacto para reenviar (burbuja de chat, sin logotipos). fwd = muestra «Reenviado».
const vcard = ({ name = 'Paco · Fontanero', what = 'Fugas, atascos y calentadores', line = 'Contesto rápido por WhatsApp 👇', btn = 'Escribir a Paco', fwd = false, cls = '', attrs = '' } = {}) => `<div class="vc ${cls}" ${attrs}>${fwd ? `<small>↪ Reenviado</small>` : ''}
  <div class="vch"><span>🔧</span><div><b>${name}</b><p>${what}</p></div></div>
  <p class="vcl">${line}</p><div class="vcb">${btn}</div></div>`;

const css = `
  .logo,#bar{display:none}
  .sc.light{background:#f6f1ea}
  .floor{position:absolute;left:0;right:0;top:1400px;bottom:0;background:#e4dccf}
  .skirt{position:absolute;left:0;right:0;top:1384px;height:16px;background:#d3c9b8}
  .ttl{position:absolute;left:84px;right:100px;top:240px;font-size:108px;line-height:.98;font-weight:600;letter-spacing:-.045em;z-index:6}
  .ttl em{font-size:1.1em}
  .ch{position:absolute}.w{position:absolute}
  .stars{display:inline-flex;gap:4px;vertical-align:middle}
  .bub{position:absolute;background:${INK};color:#fbfaf8;border-radius:44px 44px 44px 10px;padding:34px 42px;font-size:56px;line-height:1.16;letter-spacing:-.02em;font-weight:500;transform-origin:left bottom;z-index:6}
  .bub.r{border-radius:44px 44px 10px 44px;transform-origin:right bottom}
  .bub.th{background:#fff;color:${INK};box-shadow:0 6px 0 #d3c9b8}
  .stamp{position:absolute;border:8px solid ${ACC};color:${ACC};font-size:72px;font-weight:700;letter-spacing:-.02em;padding:10px 34px;border-radius:26px;transform-origin:center;background:#fbfaf8;z-index:7;white-space:nowrap}
  .rv{position:absolute;background:#fff;border-radius:40px;padding:40px 44px;box-shadow:0 8px 0 #d3c9b8;z-index:5}
  .rvh{display:flex;gap:24px;align-items:center}
  .rvh i{width:104px;height:104px;border-radius:50%;color:#fff;font-style:normal;font-size:52px;font-weight:700;display:flex;align-items:center;justify-content:center;flex:none}
  .rvh b{display:block;font-size:52px;font-weight:600;letter-spacing:-.02em}
  .rvh span{display:block;font-size:34px;color:#8a8378;margin-top:2px}
  .rvs{margin:22px 0 4px}
  .rv p{font-size:58px;line-height:1.18;letter-spacing:-.02em;margin-top:14px}
  .rp{margin-top:30px;background:#f1ede6;border-radius:28px;padding:28px 32px;font-size:50px;line-height:1.22;letter-spacing:-.015em}
  .rp u{display:block;text-decoration:none;font-size:30px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#8a8378;margin-bottom:10px}
  .rp.bad{background:#fde6dd}.rp.bad u{color:${ACC}}
  .rp.none{background:none;border:4px dashed #d3c9b8;color:#8a8378;text-align:center}
  .noti{position:absolute;background:#fff;border-radius:40px;padding:30px 36px;display:flex;gap:28px;align-items:center;box-shadow:0 8px 0 #d3c9b8;z-index:6}
  .noti i{width:120px;height:120px;border-radius:28px;background:${ACC};flex:none;display:flex;align-items:center;justify-content:center}
  .noti div{font-size:46px;font-weight:600;letter-spacing:-.02em;line-height:1.15}
  .noti span{display:block;font-size:38px;font-weight:500;color:#8a8378;letter-spacing:0;margin-bottom:6px}
  .phone{position:absolute;background:${INK};border-radius:80px;padding:24px;z-index:5}
  .phone .scr{position:relative;width:100%;height:100%;background:#f1ede6;border-radius:58px;overflow:hidden;color:${INK}}
  .bar2{height:120px;background:#fbfaf8;display:flex;align-items:center;gap:22px;padding:0 40px;font-size:44px;font-weight:600;letter-spacing:-.02em;border-bottom:3px solid #e7e2d9}
  .bar2 .av{width:72px;height:72px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;color:#fff;font-size:36px;font-weight:700}
  .chat{padding:30px 28px;display:flex;flex-direction:column;gap:22px}
  .b{max-width:640px;padding:24px 30px 18px;font-size:44px;line-height:1.2;letter-spacing:-.012em;position:relative}
  .b i{display:block;font-style:normal;font-size:24px;opacity:.6;margin-top:6px;text-align:right}
  .them{align-self:flex-start;background:#fff;border-radius:30px 30px 30px 8px}
  .me{align-self:flex-end;background:${INK};color:#fbfaf8;border-radius:30px 30px 8px 30px}
  .day{align-self:center;background:#e4dccf;color:#4d4740;font-size:28px;font-weight:600;border-radius:20px;padding:8px 22px;letter-spacing:.02em}
  .field{position:absolute;background:#fff;border:5px solid ${INK};border-radius:40px;padding:26px 34px;font-size:48px;line-height:1.2;font-weight:500;letter-spacing:-.02em;z-index:6}
  .spark{position:absolute;color:${ACC};font-size:90px;line-height:1;z-index:6}
  .puff{position:absolute;width:70px;height:70px;border-radius:50%;background:#c9c3b8;opacity:0;z-index:6}
  .wave{position:absolute;width:0;height:0;border:8px solid ${ACC};border-radius:50%;opacity:0}
  .handle{position:absolute;left:84px;bottom:440px;font-size:46px;font-weight:500}
  .mid{position:absolute;left:84px;right:120px;top:50%;transform:translateY(-54%)}
  .chips{display:flex;flex-wrap:wrap;gap:16px;margin-top:50px}
  .chips div{font-size:40px;font-weight:600;border-radius:60px;padding:16px 30px;background:#14120f;color:#fff;display:flex;gap:14px;align-items:center}
  .chips b{width:52px;height:52px;border-radius:50%;background:#fff;color:${ACC};display:inline-flex;align-items:center;justify-content:center;font-size:32px}
  .ok{position:absolute;display:flex;align-items:center;gap:26px;font-size:62px;font-weight:600;letter-spacing:-.035em;left:84px;z-index:6}
  .ok i{width:96px;height:96px;border-radius:28px;background:${ACC};color:#fff;font-style:normal;font-size:60px;font-weight:700;display:flex;align-items:center;justify-content:center;flex:none}
  .tag{position:absolute;background:${INK};color:#fff;border-radius:50px;padding:14px 30px 14px 16px;font-size:38px;font-weight:600;display:flex;align-items:center;gap:14px;transform-origin:left center;z-index:7;white-space:nowrap}
  .tag svg{width:44px;height:44px;background:${ACC};border-radius:50%;padding:8px}
  .tag.no svg{background:#8a8378}
  .cal{position:absolute;width:300px;background:#fff;border-radius:26px;overflow:hidden;box-shadow:0 5px 0 #d3c9b8;text-align:center;transform-origin:top center;z-index:4}
  .cal u{display:block;text-decoration:none;background:${ACC};color:#fff;font-size:38px;font-weight:600;letter-spacing:.08em;padding:14px 0}
  .cal b{display:block;font-size:140px;font-weight:700;letter-spacing:-.04em;line-height:1.2;color:${INK}}
  .frame{position:absolute;background:#fff;border-radius:10px;padding:16px;box-shadow:0 4px 0 #d3c9b8}.frame i{display:block;width:100%;height:100%;border-radius:4px}
  .win{position:absolute;width:250px;height:300px;border:14px solid #fff;border-radius:18px;background:#cfe3ee;box-shadow:0 4px 0 #d3c9b8}
  .win i{position:absolute;left:50%;top:0;bottom:0;width:12px;margin-left:-6px;background:#fff}.win b{position:absolute;top:50%;left:0;right:0;height:12px;margin-top:-6px;background:#fff}
  .tiles{position:absolute;left:0;right:0;top:760px;height:330px;background-color:#fbfaf8;background-image:linear-gradient(#e7e2d9 3px,transparent 3px),linear-gradient(90deg,#e7e2d9 3px,transparent 3px);background-size:110px 110px}
  .cab{position:absolute;left:0;right:0;top:1110px;height:290px;background:#c9b79c;display:flex;gap:16px;padding:30px 40px}
  .cab i{flex:1;border-radius:14px;background:#d8c8ae}
  .ctop{position:absolute;left:0;right:0;top:1090px;height:30px;background:#8a8378}
  .sink{position:absolute;left:520px;top:1060px;width:360px;height:44px;border-radius:0 0 30px 30px;background:#c9c3b8}
  .tap{position:absolute;left:640px;top:890px;width:40px;height:180px;background:#8a8378;border-radius:12px}
  .tap i{position:absolute;left:0;top:0;width:150px;height:36px;border-radius:18px;background:#8a8378}
  .tap b{position:absolute;left:112px;top:20px;width:36px;height:46px;border-radius:0 0 12px 12px;background:#6b655c}
  .kd{position:absolute;left:0;top:0;width:24px;height:34px;background:#5aa7d6;border-radius:50% 50% 50% 50%/62% 62% 38% 38%;opacity:0}

  .mirror{position:absolute;left:70px;top:590px;width:400px;height:560px;border:18px solid #fff;border-radius:200px 200px 30px 30px;background:#cfe3ee;box-shadow:0 5px 0 #d3c9b8;overflow:hidden}
  .mirror i{position:absolute;top:-40px;left:90px;width:36px;height:800px;background:rgba(255,255,255,.55);transform:rotate(24deg)}.mirror i+i{left:160px;width:16px}
  .shelf{position:absolute;left:620px;top:600px;width:380px;height:170px;border-bottom:18px solid #b89b6a;display:flex;align-items:flex-end;gap:22px;padding:0 30px}
  .shelf b{width:56px;border-radius:14px 14px 4px 4px;display:block}
  .back{position:absolute;left:170px;top:1010px;width:280px;height:300px;border-radius:50px;background:#4d4740}
  .seat{position:absolute;left:140px;top:1225px;width:340px;height:120px;border-radius:36px;background:${INK}}
  .pole{position:absolute;left:290px;top:1340px;width:40px;height:70px;background:#8a8378}
  .foot{position:absolute;left:210px;top:1400px;width:200px;height:26px;border-radius:13px;background:#8a8378}
  .seated .armL,.seated .armR,.seated .legL,.seated .legR{display:none}
  .hb{position:absolute;left:0;top:0;width:22px;height:10px;border-radius:5px;background:#6b4a2f}
  .counter{position:absolute;left:800px;top:1190px;width:300px;height:210px;background:#c9b79c}.counter i{position:absolute;left:-16px;right:0;top:-22px;height:26px;border-radius:10px;background:#b89b6a}
  .mob{position:absolute;left:880px;top:1020px;width:104px;height:160px;border-radius:22px;background:${INK};transform-origin:center bottom;z-index:5}
  .mob i{position:absolute;inset:11px;border-radius:10px;background:#fbfaf8}
  .clk{position:absolute;left:850px;top:810px;width:170px;height:170px;border-radius:50%;background:#fff;border:12px solid ${INK};z-index:3}
  .clk i{position:absolute;left:50%;bottom:50%;width:10px;margin-left:-5px;border-radius:5px;background:${INK};transform-origin:50% 100%}
  .clk .hh{height:42px}.clk .mm{height:62px;width:8px;margin-left:-4px;background:${ACC}}
  .clk b{position:absolute;left:50%;top:50%;width:18px;height:18px;margin:-9px;border-radius:50%;background:${INK}}
  .ag{position:absolute;background:#fff;border-radius:36px;box-shadow:0 8px 0 #d3c9b8;padding:6px 44px 14px;z-index:5;color:${INK}}
  .ag u{display:block;text-decoration:none;font-size:32px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:${ACC};padding:26px 0 16px;border-bottom:4px solid #eee7dc}
  .ag p{display:flex;align-items:center;gap:28px;font-size:56px;font-weight:500;letter-spacing:-.02em;padding:22px 0;border-bottom:3px solid #eee7dc;position:relative;white-space:nowrap}
  .ag p:last-child{border:0}.ag p b{font-weight:700;width:150px;flex:none}
  .ag p.hl{color:${ACC}}.ag p.mut{color:#b5aea3}
  .ag .strike{position:absolute;left:170px;top:50%;height:8px;margin-top:-4px;border-radius:4px;background:${ACC};transform-origin:left center}
  .gift{position:absolute;border-radius:16px;box-shadow:0 6px 0 rgba(0,0,0,.12)}
  .gift i{position:absolute;left:50%;top:0;bottom:0;width:18%;transform:translateX(-50%)}
  .gift b{position:absolute;top:30%;left:0;right:0;height:16%}
  .gift s{position:absolute;top:-20%;width:24%;height:24%;border-radius:50% 50% 12% 50%}
  .gift s+s{border-radius:50% 50% 50% 12%}
  .copy{background:#fff;color:${INK};border-radius:40px;padding:40px 46px;font-size:52px;line-height:1.22;letter-spacing:-.02em;font-weight:500;margin-top:50px}
  .copy u{text-decoration:none;color:${ACC};font-weight:700}
  .copy small{display:block;font-size:28px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#8a8378;margin-bottom:14px}
  .inp{background:#fff;border-radius:60px;padding:22px 34px;font-size:46px;font-weight:500;min-height:98px;border:4px solid ${ACC};margin:0 28px}
  .numb{position:absolute;left:84px;top:236px;width:130px;height:130px;border-radius:36px;background:${ACC};color:#fff;font-size:92px;font-weight:700;display:flex;align-items:center;justify-content:center;z-index:6}
  .think{position:absolute;background:#fff;color:${INK};border-radius:80px;padding:40px 56px;font-size:84px;font-weight:600;letter-spacing:-.035em;box-shadow:0 8px 0 #d3c9b8;z-index:6;white-space:nowrap}
  .think i{position:absolute;border-radius:50%;background:#fff;box-shadow:0 5px 0 #d3c9b8}
  .lav{position:absolute;width:420px;height:460px}
  .lvneck{position:absolute;left:300px;top:10px;width:28px;height:140px;border-radius:14px;background:#8a8378}
  .lvneck::after{content:'';position:absolute;right:0;top:0;width:120px;height:28px;border-radius:14px;background:#8a8378}
  .lvbowl{position:absolute;left:0;top:140px;width:420px;height:160px;border-radius:0 0 210px 210px/0 0 160px 160px;background:${INK}}
  .lvrim{position:absolute;left:-12px;top:126px;width:444px;height:36px;border-radius:18px;background:#4d4740;z-index:2}
  .lvwater{position:absolute;left:4px;top:98px;width:412px;height:62px;border-radius:50%;background:#5aa7d6;z-index:3;transform-origin:50% 100%}
  .lvbb{position:absolute;left:0;top:0;width:30px;height:30px;border-radius:50%;border:5px solid #fff;opacity:0;z-index:4}
  .lvd{position:absolute;left:0;top:0;width:24px;height:34px;background:#5aa7d6;border-radius:50% 50% 50% 50%/62% 62% 38% 38%;z-index:4}
  .lvped{position:absolute;left:175px;top:290px;width:70px;height:170px;background:#4d4740}
  .pud{position:absolute;width:500px;height:46px;border-radius:50%;background:#5aa7d6;opacity:.55;transform-origin:center;z-index:1}
  .srch{margin:26px 28px 14px;background:#fff;border-radius:40px;padding:18px 28px;font-size:46px;font-weight:500;display:flex;gap:18px;align-items:center;min-height:92px}
  .ct{position:relative;display:flex;align-items:center;gap:26px;padding:20px 36px;font-size:50px;font-weight:500;letter-spacing:-.02em;border-bottom:3px solid #e7e2d9;background:#fbfaf8;white-space:nowrap}
  .ct>span{width:84px;height:84px;border-radius:50%;color:#fff;font-weight:700;font-size:40px;display:flex;align-items:center;justify-content:center;flex:none}
  .ct.none{color:#8a8378;justify-content:center;background:none;border:0;font-size:46px}
  .cthl{position:absolute;inset:0;display:flex;align-items:center;gap:26px;padding:20px 36px;background:#fde6dd;color:${ACC};font-weight:700;box-shadow:inset 0 0 0 5px ${ACC}}
  .cthl>span{width:84px;height:84px;border-radius:50%;background:${ACC};display:flex;align-items:center;justify-content:center;flex:none}
  .ctl{position:absolute;background:#fff;border-radius:40px;overflow:hidden;box-shadow:0 8px 0 #d3c9b8;z-index:5;color:${INK}}
  .ctl .srch{background:#f1ede6}.ctl .ct{background:#fff}.ctl .ct:last-child{border:0}
  .vc{align-self:flex-start;background:#fff;color:${INK};border-radius:30px 30px 30px 8px;padding:24px 28px;width:640px;position:relative}
  .vc small{display:block;font-size:30px;font-style:italic;color:#8a8378;margin-bottom:12px}
  .vch{display:flex;gap:22px;align-items:center}
  .vch>span{width:96px;height:96px;border-radius:50%;background:${ACC};display:flex;align-items:center;justify-content:center;font-size:50px;flex:none}
  .vch b{display:block;font-size:46px;font-weight:700;letter-spacing:-.02em;line-height:1.1}
  .vch p{font-size:36px;color:#4d4740;margin-top:6px;line-height:1.2}
  .vcl{font-size:38px;margin:20px 0 16px;line-height:1.2}
  .vcb{background:${ACC};color:#fff;border-radius:22px;text-align:center;font-size:40px;font-weight:600;padding:18px 0}
  .vc.lg{position:absolute;padding:36px 40px;border-radius:44px;box-shadow:0 8px 0 #d3c9b8;z-index:5}
  .vc.lg .vch>span{width:112px;height:112px;font-size:58px}.vc.lg .vch b{font-size:50px;white-space:nowrap}.vc.lg .vch p{font-size:38px}
  .vc.lg .vcl{font-size:40px;margin:26px 0 20px}.vc.lg .vcb{font-size:44px;padding:22px 0;border-radius:26px}
`;

// Animación base: zoom lento de cámara, balanceo, parpadeo y bocas que hablan.
// talk = { idDelPersonaje: [[inicio, fin], ...] }; extra = código JS que se ejecuta en cada fotograma.
const tick = ({ talk = {}, extra = '', T }) => `(t,cl,eo,back)=>{
  const S=Math.sin, $=(q)=>document.querySelector(q), $$=(q)=>document.querySelectorAll(q);
  const talk=${JSON.stringify(talk)};
  $$('.sc').forEach(s=>{const a=+s.dataset.s,b=+s.dataset.e; if(t>=a&&t<b&&b<${T}&&!s.classList.contains('acc')){s.style.transform='scale('+(1+0.035*(t-a)/(b-a))+')';s.style.transformOrigin='50% 60%';}});
  $$('.ch').forEach((c,i)=>{
    const ph=i*1.7;
    c.querySelector('.bob').style.transform='translateY('+(S(t*3.2+ph)*6)+'px)';
    c.querySelector('.head').style.transform='rotate('+(S(t*2.1+ph)*2.5)+'deg)';
    const closed=c.dataset.closed&&c.dataset.closed.split(',').map(Number).reduce((o,v,j,a)=>o||(j%2===0&&t>=v&&t<a[j+1]),false);
    c.querySelector('.eyes').style.transform='scaleY('+((closed||((t+ph)%2.7)<0.12)?0.12:1)+')';
    const tk=(talk[c.id]||[]).some(r=>t>=r[0]&&t<r[1]) && (Math.floor(t*9)%2===0);
    c.querySelector('.mouthT').style.display=tk?'':'none'; c.querySelector('.mouth').style.display=tk?'none':'';
  });
  const rot=(sel,a)=>{const e=$(sel); if(e) e.style.transform='rotate('+a+'deg)';};
  const arm=(id,cls,base,amp,sp)=>rot('#'+id+' .'+cls, base+S(t*sp)*amp);
  $$('.kd').forEach(d=>{const k=((t*1.1+ +d.dataset.p)%1); d.style.transform='translate(758px,'+(930+k*k*150)+'px)'; d.style.opacity=k>0.9?0:1;});
  $$('.spark').forEach((s,i)=>{s.style.transform='scale('+(0.7+0.4*Math.abs(S(t*3+i*1.3)))+') rotate('+(t*40+i*30)+'deg)';});
  $$('.wave').forEach((w,i)=>{const k=((t*1.6+i*0.5)%1); const r=30+k*150; w.style.width=w.style.height=(r*2)+'px'; w.style.marginLeft=w.style.marginTop=(-r)+'px'; w.style.opacity=(1-k)*0.8*(+w.dataset.on<=t?1:0)*(w.dataset.off&&t>+w.dataset.off?0:1);});
  $$('.puff').forEach((p,i)=>{const k=((t*1.2+i*0.33)%1); p.style.transform='translate('+(S(i*2+k*4)*30)+'px,'+(-k*160)+'px) scale('+(0.5+k)+')'; p.style.opacity=(t>=+p.dataset.on&&t<+p.dataset.off)?(1-k)*0.9:0;});

  $$('.seated .ch').forEach(c=>{c.querySelector('.bob').style.transform='none';});
  $$('.hb').forEach(d=>{const k=((t*0.8+ +d.dataset.p)%1); d.style.transform='translate('+(+d.dataset.x+S(k*9)*14)+'px,'+(930+k*330)+'px) rotate('+(k*300)+'deg)'; d.style.opacity=k>0.92?0:1;});
  $$('.clk').forEach(c=>{const h=+c.dataset.h+ Math.max(0,t-(+c.dataset.t0))*0.06; c.querySelector('.hh').style.transform='rotate('+((h%12)*30)+'deg)'; c.querySelector('.mm').style.transform='rotate('+((h%1)*360)+'deg)';});
  $$('.lvwater').forEach(w=>{w.style.transform='scaleY('+(1.05+0.22*S(t*5))+') scaleX('+(1+0.015*S(t*7))+')';});
  $$('.lvbb').forEach(b=>{const k=((t*0.9+ +b.dataset.p)%1); b.style.transform='translate('+(+b.dataset.x)+'px,'+(112-k*90)+'px) scale('+(0.5+k*0.7)+')'; b.style.opacity=k<0.82?0.95:0;});
  $$('.lvd').forEach(d=>{const k=((t*1.25+ +d.dataset.p)%1); d.style.transform='translate('+(+d.dataset.x)+'px,'+(150+k*k*300)+'px)'; d.style.opacity=k>0.93?0:1;});
  $$('.pud').forEach(p=>{p.style.transform='scaleX('+(0.8+0.2*Math.abs(S(t*0.9)))+')';});
  ${extra}
}`;

module.exports = { ACC, INK, stars, tickS, crossS, floor, W, flip, review, kitchen, cal, frame, win, salon, agenda, gift, washbasin, lupa, contacts, vcard, css, tick };
