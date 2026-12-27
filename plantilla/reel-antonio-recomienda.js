// Episodio 12 · De 1 estrella a recomendarle (punto de vista del cliente que recomienda)
const { cast } = require('./chars');
const K = require('./escenas');
const { stars, tickS, crossS, floor, W } = K;
const T = 32.4;
const tag = (t, txt, l, top, no = false, extra = '') => `<div class="tag${no ? ' no' : ''}" style="left:${l}px;top:${top}px;${extra}" data-in="${t}" data-fx="pop" data-d="0.25">${no ? crossS(28) : tickS(28)}${txt}</div>`;
const chatI = (s = 60) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4z"/></svg>`;
const sendI = (s = 44) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="#fff"><path d="M3 20l18-8L3 4v6l12 2-12 2z"/></svg>`;

module.exports = {
  name: 'viernes-reel', duration: T, coverAt: 40.5, audio: 'audio/antonio-recomienda.mp3',
  stills: [1.6, 4.8, 9.0, 11.9, 16.2, 18.7, 23.5, 29.5, 40.5],
  css: K.css + `
  .wave{z-index:7}
  .arrow{position:absolute;font-size:120px;font-weight:700;color:#e2481b;z-index:6}
  .sheet{position:absolute;left:0;right:0;bottom:0;background:#fff;border-radius:44px 44px 0 0;padding:26px 36px 40px;box-shadow:0 -6px 0 #e7e2d9}
  .sheet small{display:block;font-size:30px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#8a8378;margin-bottom:16px}
  .sheet .row{display:flex;align-items:center;gap:24px;font-size:48px;font-weight:600;letter-spacing:-.02em}
  .sheet .row span{width:84px;height:84px;border-radius:50%;background:#e2481b;color:#fff;font-size:40px;display:flex;align-items:center;justify-content:center;flex:none}
  .sheet .row i{margin-left:auto;width:96px;height:96px;border-radius:50%;background:#e2481b;display:flex;align-items:center;justify-content:center}
  .noti.lg div{font-size:56px;line-height:1.15}.noti.lg span{font-size:40px}
  .copy .tip{display:block;margin-top:22px;padding-top:20px;border-top:3px solid #eee7dc;font-size:38px;color:#4d4740;line-height:1.25}
  `,
  body: `
<div class="sc light" data-s="0" data-e="2.85">${K.win(700, 980)}${floor}
  <div class="ttl" data-in="0" data-d="0.25" style="font-size:104px">Hace un mes, Antonio le puso <em>1&nbsp;estrella</em> a Paco.</div>
  ${W(60, 763, cast.antonio('a_an', { w: 440, mouth: 'wavy', brows: 'angry', armL: 10, armR: 38, phone: true }))}
  <div class="puff" data-on="0" data-off="9" style="left:230px;top:820px"></div><div class="puff" data-on="0" data-off="9" style="left:320px;top:810px"></div><div class="puff" data-on="0" data-off="9" style="left:170px;top:840px"></div>
  <div class="rv" style="left:560px;top:720px;padding:30px 36px" data-in="0.9" data-fx="pop" data-d="0.3">${stars(1, 72)}</div>
</div>

<div class="sc light" data-s="2.85" data-e="5.4">${floor}
  <div class="ttl" data-in="2.86" data-d="0.25" style="font-size:100px">Esta semana, <em>le ha conseguido una clienta.</em></div>
  ${W(30, 850, cast.antonio('b_an', { w: 380, mouth: 'big', brows: 'up', armL: 10, armR: -150 }))}
  <div class="arrow" style="left:450px;top:1020px" data-in="3.7" data-fx="left" data-d="0.3">→</div>
  ${W(640, 850, cast.carmen('b_ca', { w: 380, mouth: 'big', brows: 'up', armL: 10, armR: 38, phone: true }))}
  ${tag(4.4, 'Nueva clienta para Paco', 470, 700)}
</div>

<div class="sc light" data-s="5.4" data-e="9.65">${K.kitchen('k3', { drip: false })}${floor}
  <div class="ttl" data-in="5.42" data-d="0.25" style="font-size:100px">¿Qué pasó <em>entre medias?</em></div>
  ${tag(7.45, 'Le llamó', 84, 470)}
  ${tag(7.95, 'Volvió', 84, 570)}
  ${tag(8.85, 'Lo dejó bien', 84, 670)}
  ${W(-20, 821, cast.antonio('c_an', { w: 400, mouth: 'smile', brows: 'up', armL: 10, armR: -10 }))}
  ${W(330, 821, cast.paco('c_pa', { w: 400, mouth: 'smile', brows: 'up', armL: 10, armR: -110, wrench: true }))}
</div>

<div class="sc light" data-s="9.65" data-e="12.6">${floor}
  <div class="ttl" data-in="9.72" data-d="0.25" style="font-size:96px">Y al día siguiente: <em>«¿Todo bien?»</em></div>
  <div class="phone" style="left:84px;top:470px;width:800px;height:860px" data-in="9.8" data-d="0.3"><div class="scr">
    <div class="bar2"><span class="av" style="background:#e2481b">P</span>Paco Fontanero</div>
    <div class="chat">
      <div class="day" data-in="9.9" data-fx="fade" data-d="0.3">Al día siguiente · 10:00</div>
      <div class="b them" data-in="10.2" data-fx="left" data-d="0.25">Hola, soy Paco 👋 ¿Qué tal sigue el grifo?<i>10:00</i></div>
      <div class="b me" data-in="11.4" data-fx="right" data-d="0.25">¡Todo perfecto! Gracias por volver 👌<i>10:06</i></div>
    </div></div></div>
  ${W(810, 1024, cast.antonio('d_an', { w: 260, mouth: 'big', brows: 'up', armL: 10, armR: 38, phone: true }))}
</div>

<div class="sc light" data-s="12.6" data-e="17.05">${K.salon('e', { client: cast.antonio('e_an', { w: 400, cape: '#ffffff', mouth: 'smile', brows: 'up' }), cutting: false, carmen: { mouth: 'o', brows: 'worry' } })}
  <div class="ttl" data-in="12.67" data-d="0.25" style="font-size:96px">Cuando Carmen necesitó <em>un fontanero…</em></div>
  ${tag(13.9, 'Lavacabezas atascado 💧', 84, 480, true)}
  <div class="bub" style="left:84px;top:590px;font-size:72px;font-weight:600" data-in="15.37" data-fx="pop" data-d="0.3">¡Llama a Paco! 🔧</div>
</div>

<div class="sc light" data-s="17.05" data-e="19.7">${floor}
  <div class="ttl" data-in="17.07" data-d="0.25" style="font-size:96px">Reenviar su tarjeta: <em>un toque.</em></div>
  <div class="phone" style="left:84px;top:470px;width:800px;height:900px" data-in="17.1" data-d="0.3"><div class="scr">
    <div class="bar2"><span class="av" style="background:#e2481b">P</span>Paco Fontanero</div>
    <div class="chat">${K.vcard({})}</div>
    <div class="sheet" data-in="17.75" data-fx="up" data-d="0.3"><small>Reenviar a</small><div class="row"><span>C</span>Peluquería Carmen<i>${sendI()}</i></div></div>
  </div></div>
  <div class="wave" data-on="18.3" data-off="19.4" style="left:768px;top:1250px"></div><div class="wave" data-on="18.3" data-off="19.4" style="left:768px;top:1250px"></div>
  ${tag(18.9, 'Reenviado', 560, 1300)}
  ${W(830, 1024, cast.antonio('f_an', { w: 250, mouth: 'big', brows: 'up', armL: 10, armR: 38, phone: true }))}
</div>

<div class="sc light" data-s="19.7" data-e="24.95">${K.win(110, 1000)}${floor}
  <div class="ttl" data-in="19.77" data-d="0.25" style="font-size:100px">Esa tarde, <em>le llegó esto:</em></div>
  <div class="noti lg" style="left:84px;right:84px;top:520px" data-in="21.4" data-fx="pop" data-d="0.35"><i>${chatI()}</i><div><span>Paco Fontanero</span>Gracias por acordarte de mí, Antonio. ¡Feliz Navidad! 🎄</div></div>
  ${W(440, 763, cast.antonio('g_an', { w: 440, mouth: 'big', brows: 'up', armL: 10, armR: 38, phone: true }))}
  ${K.gift(170, 1260, 150, '#e2481b', '#fbfaf8', -6)}${K.gift(900, 1280, 120, '#17130a', '#e2481b', 5)}
  <div class="spark" style="left:380px;top:900px">✦</div><div class="spark" style="left:920px;top:960px;font-size:60px">✦</div>
</div>

<div class="sc acc" data-s="24.95" data-e="${T}">
  <div class="mid"><div class="h2" data-in="24.98" data-d="0.25" style="font-size:92px">A veces, el cliente que se quejó <em>es el que más te recomienda.</em></div>
  <div class="copy" data-in="26.0" data-d="0.3"><small>Cuando alguien te recomiende</small>¡Gracias por acordarte de mí, <u>[nombre]</u>! Ya he hablado con <u>[persona]</u>. Aquí me tienes para lo que necesites 🙌</div></div>
  <div class="handle" data-in="26.8" style="bottom:380px">@by.xperiencestudio</div>
</div>

<div class="sc light" data-s="40" data-e="41">${K.win(110, 1000)}${floor}
  <div class="ttl" data-in="40" style="font-size:112px">De 1 estrella… <em>a recomendarle.</em></div>
  <div class="rv" style="left:84px;top:560px;padding:26px 32px" data-in="40">${stars(1, 64)}</div>
  <div class="arrow" style="left:470px;top:560px;font-size:100px" data-in="40">→</div>
  ${tag(40, 'Te recomienda', 600, 590, false, 'font-size:44px')}
  ${W(330, 763, cast.antonio('cv_an', { w: 440, mouth: 'big', brows: 'up', armL: 10, armR: 38, phone: true }))}
  <div class="spark" style="left:900px;top:900px">✦</div>
</div>`,
  tick: K.tick({
    T, talk: { e_an: [[15.37, 16.86]] },
    extra: `
    arm('a_an','armR',38,4,22); arm('b_an','armR',-150,12,8); arm('c_pa','armR',-110,8,10);
    `,
  }),
};
