// Episodio 10 · El lavacabezas de Carmen (punto de vista de quien necesita un profesional y se lo recomiendan)
const { cast } = require('./chars');
const K = require('./escenas');
const { tickS, crossS, floor, W } = K;
const T = 31.8;
const tag = (t, txt, l, top, no = false, extra = '') => `<div class="tag${no ? ' no' : ''}" style="left:${l}px;top:${top}px;${extra}" data-in="${t}" data-fx="pop" data-d="0.25">${no ? crossS(28) : tickS(28)}${txt}</div>`;
const pacos = (t0, hlAt) => [
  { n: 'Paco', c: '#6f7d8c', attrs: `data-in="${t0}" data-fx="left" data-d="0.22"` },
  { n: 'Paco Bar', c: '#b89b6a', attrs: `data-in="${t0 + 0.2}" data-fx="left" data-d="0.22"` },
  { n: 'Paco Cuñado', c: '#5e7a6a', attrs: `data-in="${t0 + 0.4}" data-fx="left" data-d="0.22"` },
  { n: 'Paco Fontanero', c: '#e2481b', hl: hlAt !== null, hlAttrs: `data-in="${hlAt}" data-fx="fade" data-d="0.3"`, attrs: `data-in="${t0 + 0.6}" data-fx="left" data-d="0.22"` },
];

module.exports = {
  name: 'lunes-reel', duration: T, coverAt: 40.5, audio: 'audio/carmen-lavacabezas.mp3',
  stills: [1.4, 4.3, 7.6, 10.3, 14.2, 15.9, 19.9, 22.6, 25.4, 30.5, 40.5],
  css: K.css + `
  .wave{z-index:7}
  .copy .tip{display:block;margin-top:22px;padding-top:20px;border-top:3px solid #eee7dc;font-size:38px;color:#4d4740;line-height:1.25}
  .pill2{align-self:center;background:#17130a;color:#fff;font-size:32px;font-weight:600;border-radius:24px;padding:10px 26px}
  `,
  body: `
<div class="sc light" data-s="0" data-e="3.2">${floor}
  <div class="ttl" data-in="0" data-d="0.25" style="font-size:100px">A 2 días de Nochebuena, <em>se atasca el lavacabezas.</em></div>
  ${K.washbasin(580, 940)}
  <div class="stamp" style="left:600px;top:760px;transform:rotate(-5deg)" data-in="1.7" data-fx="pop" data-d="0.3">¡Atascado!</div>
  ${W(40, 763, cast.carmen('a_ca', { w: 440, mouth: 'o', brows: 'worry', armL: 150, armR: -150 }))}
</div>

<div class="sc light" data-s="3.2" data-e="4.9">${floor}
  <div class="ttl" data-in="3.26" data-d="0.25">Y con la agenda <em>llena.</em></div>
  ${K.agenda(84, 520, 620, 'Martes 22', [{ h: '10:00', n: 'Antonio' }, { h: '11:00', n: 'Ana' }, { h: '12:00', n: 'Elena' }, { h: '13:00', n: 'Sonia' }], 'data-in="3.3" data-fx="left" data-d="0.3"')}
  <div class="stamp" style="left:84px;top:1150px;transform:rotate(-5deg)" data-in="4.15" data-fx="pop" data-d="0.3">Sin un hueco</div>
  ${W(720, 908, cast.carmen('b_ca', { w: 340, mouth: 'o', brows: 'worry', armL: 10, armR: 38, phone: true }))}
</div>

<div class="sc light" data-s="4.9" data-e="9.47">${K.salon('c', { client: cast.antonio('c_an', { w: 400, cape: '#ffffff', mouth: 'smile', brows: 'up' }), cutting: false, carmen: { mouth: 'o', brows: 'worry' } })}
  <div class="ttl" data-in="4.97" data-d="0.25" style="font-size:96px">Antonio, desde el sillón:</div>
  <div class="bub" style="left:84px;top:470px;width:900px;font-size:60px" data-in="6.6" data-fx="pop" data-d="0.3">«Llama a Paco, el fontanero. ¡Es muy bueno!»</div>
</div>

<div class="sc light" data-s="9.47" data-e="10.95">${K.salon('d', { client: cast.antonio('d_an', { w: 400, cape: '#ffffff', mouth: 'smile', brows: 'up' }), cutting: false, carmen: { mouth: 'smile', brows: 'up' } })}
  <div class="bub th r" style="right:84px;top:330px;font-size:76px;font-weight:600" data-in="9.5" data-fx="pop" data-d="0.3">¿Me pasas su número? 🙏</div>
</div>

<div class="sc light" data-s="10.95" data-e="16.45">${floor}
  <div class="ttl" data-in="11.0" data-d="0.25" style="font-size:92px">Antonio busca «Paco»…</div>
  <div class="phone" style="left:84px;top:450px;width:800px;height:900px" data-in="11.1" data-d="0.3"><div class="scr">
    <div class="bar2">Contactos</div>
    ${K.contacts('Paco', pacos(13.15, 15.25), { typeAt: 11.5 })}
  </div></div>
  <div class="stamp" style="left:500px;top:350px;transform:rotate(-5deg)" data-in="13.8" data-fx="pop" data-d="0.3">¡4 Pacos!</div>
  ${W(800, 1024, cast.antonio('e_an', { w: 260, mouth: 'o', brows: 'worry', armL: 10, armR: 38, phone: true }))}
</div>

<div class="sc light" data-s="16.45" data-e="20.6">${floor}
  <div class="ttl" data-in="16.52" data-d="0.25" style="font-size:96px">Paco se lo puso <em>fácil:</em></div>
  <div class="phone" style="left:84px;top:420px;width:800px;height:940px" data-in="16.6" data-d="0.3"><div class="scr">
    <div class="bar2"><span class="av" style="background:#e2481b">P</span>Paco Fontanero</div>
    <div class="chat">
      <div class="day" data-in="16.7" data-fx="fade" data-d="0.3">Hace un mes</div>
      <div class="b them" data-in="16.9" data-fx="left" data-d="0.25">Guárdame como «Paco Fontanero», que si no, luego no me encuentras 😉<i>18:02</i></div>
      ${K.vcard({ attrs: 'data-in="18.67" data-fx="left" data-d="0.3"' })}
    </div></div></div>
  ${tag(19.75, 'Para reenviar', 620, 1300)}
  ${W(820, 1024, cast.paco('f_pa', { w: 250, mouth: 'smile', brows: 'up', armL: 10, armR: 38, phone: true }))}
</div>

<div class="sc light" data-s="20.6" data-e="23.35">${floor}
  <div class="ttl" data-in="20.69" data-d="0.25" style="font-size:96px">Un toque…</div>
  <div class="ttl" data-in="21.39" data-d="0.25" style="font-size:96px;top:340px"><em>y Carmen ya le escribe.</em></div>
  <div class="phone" style="left:84px;top:500px;width:800px;height:860px" data-in="20.75" data-d="0.3"><div class="scr">
    <div class="bar2"><span class="av" style="background:#4d5863">A</span>Antonio</div>
    <div class="chat">
      <div class="b them" data-in="20.8" data-fx="left" data-d="0.25">Toma, el de Paco 👇<i>12:38</i></div>
      ${K.vcard({ fwd: true, attrs: 'data-in="20.95" data-fx="left" data-d="0.25"' })}
    </div></div></div>
  <div class="wave" data-on="21.0" data-off="22.6" style="left:460px;top:1150px"></div><div class="wave" data-on="21.0" data-off="22.6" style="left:460px;top:1150px"></div>
  ${W(820, 1024, cast.carmen('g_ca', { w: 250, mouth: 'big', brows: 'up', armL: 10, armR: 38, phone: true }))}
</div>

<div class="sc light" data-s="23.35" data-e="25.98">${floor}
  <div class="ttl" data-in="23.42" data-d="0.25" style="font-size:96px">A los <em>10 minutos:</em></div>
  <div class="phone" style="left:84px;top:420px;width:800px;height:940px" data-in="23.45" data-d="0.3"><div class="scr">
    <div class="bar2"><span class="av" style="background:#e2481b">P</span>Paco Fontanero</div>
    <div class="chat">
      <div class="b me" data-in="23.5" data-fx="right" data-d="0.25">Hola, Paco 👋 Me ha pasado tu contacto Antonio. ¡Se me ha atascado el lavacabezas! 😱<i>12:40</i></div>
      <div class="pill2" data-in="23.9" data-fx="pop" data-d="0.25">10 minutos después</div>
      <div class="b them" data-in="24.6" data-fx="left" data-d="0.25">¡Hola, Carmen! Me paso a las 15:00 y lo dejamos listo 👍<i>12:50</i></div>
    </div></div></div>
  ${tag(25.2, 'Clienta nueva', 600, 1300)}
  ${W(820, 1024, cast.paco('h_pa', { w: 250, mouth: 'big', brows: 'up', armL: 10, armR: -110, wrench: true }))}
</div>

<div class="sc acc" data-s="25.98" data-e="${T}">
  <div class="mid"><div class="h2" data-in="26.05" data-d="0.25" style="font-size:100px">Si quieres que te recomienden, <em>ponlo fácil.</em></div>
  <div class="copy" data-in="26.8" data-d="0.3"><small>Al terminar cada trabajo, di esto</small>«Guárdame como <u>[nombre] [oficio]</u>, que si no, luego no me encuentras 😉»<span class="tip">Y mándale tu contacto por WhatsApp para que lo pueda reenviar.</span></div></div>
  <div class="handle" data-in="27.6" style="bottom:360px">@by.xperiencestudio</div>
</div>

<div class="sc light" data-s="40" data-e="41">${floor}
  <div class="ttl" data-in="40" style="font-size:104px">Le recomiendan a «Paco»… <em>y le salen 4.</em></div>
  <div class="ctl" style="left:84px;top:640px;width:640px" data-in="40">${K.contacts('Paco', pacos(40, null))}</div>
  ${W(700, 879, cast.antonio('cv_an', { w: 360, mouth: 'o', brows: 'worry', armL: 10, armR: 38, phone: true }))}
  <div class="spark" style="left:960px;top:780px;font-size:70px">✦</div>
</div>`,
  tick: K.tick({
    T, talk: { c_an: [[6.6, 9.44]], dca: [[9.5, 10.86]] },
    extra: `
    arm('a_ca','armL',150,10,9); arm('a_ca','armR',-150,10,9.5);
    arm('h_pa','armR',-110,8,10);
    `,
  }),
};
