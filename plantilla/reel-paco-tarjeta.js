// Episodio 11 · «Me ha dado tu número un vecino» (punto de vista del profesional al que recomiendan)
const { cast, char } = require('./chars');
const K = require('./escenas');
const { tickS, crossS, floor, W } = K;
const T = 33.4;
const tag = (t, txt, l, top, no = false, extra = '') => `<div class="tag${no ? ' no' : ''}" style="left:${l}px;top:${top}px;${extra}" data-in="${t}" data-fx="pop" data-d="0.25">${no ? crossS(28) : tickS(28)}${txt}</div>`;
// Secundaria sin nombre: vecina que busca el número de Paco
const vecina = (id, o = {}) => char({ id, skin: '#f2d0b0', shirt: '#9aa88f', hair: '#d9b48a', style: 'bob', ...o });
const chatI = (s = 60) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4z"/></svg>`;
const noti = (t, top, who, txt) => `<div class="noti" style="left:84px;top:${top}px;width:660px" data-in="${t}" data-fx="right" data-d="0.3"><i>${chatI()}</i><div><span>${who}</span>${txt}</div></div>`;
const num = (t, n) => `<div class="numb" data-in="${t}" data-fx="pop" data-d="0.25">${n}</div>`;

module.exports = {
  name: 'miercoles-reel', duration: T, coverAt: 40.5, audio: 'audio/paco-recomienda.mp3',
  stills: [1.2, 4.2, 7.4, 9.6, 12.9, 16.4, 22.8, 26.3, 31.0, 40.5],
  css: K.css + `
  .bigq{position:absolute;background:#fff;color:#17130a;border-radius:60px 60px 60px 14px;padding:50px 56px;font-size:96px;line-height:1.04;font-weight:600;letter-spacing:-.045em;box-shadow:0 10px 0 #d3c9b8;transform-origin:left bottom;z-index:6}
  .ttl2{position:absolute;left:250px;right:84px;top:250px;font-size:92px;line-height:1;font-weight:600;letter-spacing:-.045em;z-index:6}
  .ttl2 em{font-size:1.1em}
  .think{white-space:normal;line-height:1.05}
  .copy .tip{display:block;margin-top:22px;padding-top:20px;border-top:3px solid #eee7dc;font-size:38px;color:#4d4740;line-height:1.25}
  .field small{display:block;font-size:28px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#8a8378;margin-bottom:8px}
  .field b{display:inline-flex;vertical-align:middle;margin-left:14px;width:56px;height:56px;border-radius:50%;background:#e2481b;align-items:center;justify-content:center}
  .h2 span,.h2 em{display:block}
  .wave{z-index:7}
  `,
  body: `
<div class="sc light" data-s="0" data-e="2.0">${K.win(760, 640)}${floor}
  <div class="bigq" style="left:84px;right:84px;top:300px" data-in="0" data-fx="pop" data-d="0.3">«Me ha dado tu número <em>un vecino.</em>»</div>
  ${W(300, 763, cast.paco('a_pa', { w: 440, mouth: 'big', brows: 'up', armL: 10, armR: 38, phone: true }))}
</div>

<div class="sc light" data-s="2.0" data-e="4.75">${floor}
  <div class="ttl" data-in="2.08" data-d="0.25" style="font-size:96px">Paco oye esa frase <em>casi todas las semanas.</em></div>
  ${noti(2.7, 600, 'Rafa', 'Me ha dado tu número mi vecino')}
  ${noti(3.3, 800, 'Pili', 'Me ha pasado tu contacto Lucía')}
  ${noti(3.9, 1000, 'Juan', 'Te recomienda mi cuñado')}
  ${W(770, 966, cast.paco('b_pa', { w: 300, mouth: 'big', brows: 'up', armL: 10, armR: 38, phone: true }))}
</div>

<div class="sc light" data-s="4.75" data-e="8.3">${floor}
  <div class="ttl" data-in="4.83" data-d="0.25" style="font-size:96px">Hasta que pensó:</div>
  <div class="think" style="left:84px;right:84px;top:420px;font-size:80px" data-in="5.89" data-fx="pop" data-d="0.3">¿Cuántos quisieron recomendarme… <em>y no me encontraron?</em></div>
  <div class="think" style="left:560px;top:760px;width:70px;height:70px;padding:0" data-in="5.7" data-fx="pop" data-d="0.2"></div>
  <div class="think" style="left:520px;top:850px;width:40px;height:40px;padding:0" data-in="5.6" data-fx="pop" data-d="0.2"></div>
  ${W(300, 821, cast.paco('c_pa', { w: 400, mouth: 'flat', brows: 'worry', armL: 10, armR: -130 }))}
</div>

<div class="sc light" data-s="8.3" data-e="10.1">${floor}
  <div class="ttl" data-in="8.37" data-d="0.25" style="font-size:96px">Buscan «fontanero»… <em>y nada.</em></div>
  <div class="ctl" style="left:84px;top:560px;width:620px" data-in="8.45" data-fx="left" data-d="0.3">${K.contacts('fontanero', [{ n: 'Sin resultados', c: 'none', cls: 'none', attrs: 'data-in="9.2" data-fx="fade" data-d="0.25"' }], { typeAt: 8.55 })}</div>
  <div class="stamp" style="left:84px;top:900px;transform:rotate(-5deg);font-size:64px" data-in="9.4" data-fx="pop" data-d="0.3">Cliente perdido</div>
  ${W(680, 850, vecina('d_ve', { w: 380, mouth: 'o', brows: 'worry', armL: 10, armR: 38, phone: true }))}
</div>

<div class="sc light" data-s="10.1" data-e="13.3">${K.kitchen('k4', { drip: false })}${floor}
  <div class="ttl" data-in="10.14" data-d="0.25" style="font-size:92px">Ahora, al terminar cada trabajo, <em>hace 3 cosas.</em></div>
  <div class="numb" style="top:560px;left:84px" data-in="12.3" data-fx="pop" data-d="0.25">1</div>
  <div class="numb" style="top:560px;left:244px" data-in="12.5" data-fx="pop" data-d="0.25">2</div>
  <div class="numb" style="top:560px;left:404px" data-in="12.7" data-fx="pop" data-d="0.25">3</div>
  ${W(60, 821, cast.paco('e_pa', { w: 400, mouth: 'smile', brows: 'up', armL: 10, armR: 20, wrench: true }))}
  ${W(660, 850, cast.lucia('e_lu', { w: 380, mouth: 'big', brows: 'up', armL: 10, armR: 38, phone: true }))}
</div>

<div class="sc light" data-s="13.3" data-e="17.8">${floor}
  ${num(13.35, 1)}
  <div class="ttl2" data-in="13.4" data-d="0.25">Que le guarden <em>con su oficio.</em></div>
  <div class="bub" style="left:84px;top:500px;width:900px;font-size:58px" data-in="13.9" data-fx="pop" data-d="0.3">«Guárdame como “Paco Fontanero”, que si no, luego no me encuentras 😉»</div>
  <div class="field" style="left:84px;top:770px;width:660px"><small>Nuevo contacto</small><span data-in="14.72" data-fx="type" data-d="0.7">Paco Fontanero</span><b data-in="15.6" data-fx="pop" data-d="0.25">${tickS(36)}</b></div>
  ${W(60, 908, cast.paco('f_pa', { w: 340, mouth: 'smile', brows: 'up', armL: 10, armR: 38 }))}
  ${W(700, 908, cast.lucia('f_lu', { w: 340, mouth: 'smile', brows: 'up', armL: 10, armR: 38, phone: true }))}
</div>

<div class="sc light" data-s="17.8" data-e="23.4">${floor}
  ${num(17.88, 2)}
  <div class="ttl2" data-in="17.9" data-d="0.25">Le manda <em>su tarjeta.</em></div>
  ${K.vcard({ cls: 'lg', name: 'Paco · Fontanero', line: 'Escríbeme por WhatsApp 👇', btn: 'Escribir a Paco', attrs: 'style="left:84px;top:470px;width:660px" data-in="18.6" data-fx="pop" data-d="0.3"' })}
  ${tag(20.65, 'Quién es', 764, 520)}
  ${tag(21.34, 'Qué arregla', 764, 610)}
  ${tag(22.28, 'Su enlace', 764, 740)}
  <div class="stamp" style="left:84px;top:970px;transform:rotate(-4deg)" data-in="19.6" data-fx="pop" data-d="0.3">Para reenviar ↪</div>
  ${W(770, 966, cast.paco('g_pa', { w: 300, mouth: 'big', brows: 'up', armL: 10, armR: 38, phone: true }))}
</div>

<div class="sc light" data-s="23.4" data-e="26.8">${floor}
  ${num(23.5, 3)}
  <div class="ttl2" data-in="23.55" data-d="0.25">Da <em>las gracias.</em></div>
  <div class="bub" style="left:84px;top:470px;width:860px;font-size:56px" data-in="24.5" data-fx="pop" data-d="0.3">¡Gracias por pasarle mi contacto a tu vecina, Lucía! 🙌</div>
  <div class="bub th r" style="right:84px;top:720px;font-size:64px;font-weight:600" data-in="25.9" data-fx="pop" data-d="0.3">¡A ti, Paco! 😊</div>
  ${W(60, 879, cast.paco('h_pa', { w: 360, mouth: 'big', brows: 'up', armL: 10, armR: 38, phone: true }))}
  ${W(660, 879, cast.lucia('h_lu', { w: 360, mouth: 'big', brows: 'up', armL: 150, armR: 38, phone: true }))}
  <div class="spark" style="left:500px;top:1000px">✦</div>
</div>

<div class="sc acc" data-s="26.8" data-e="${T}">
  <div class="mid"><div class="h2" style="font-size:96px"><span data-in="26.85" data-d="0.25">Que te recomienden no es suerte.</span><em data-in="28.77" data-d="0.25">Es ponerlo fácil.</em></div>
  <div class="copy" data-in="27.5" data-d="0.3"><small>Tu tarjeta para reenviar</small><u>[Tu nombre]</u> · <u>[tu oficio]</u> 🔧<br><u>[Qué haces, en pocas palabras]</u>.<br>Escríbeme por WhatsApp: <u>[tu enlace]</u><span class="tip">Tu enlace: wa.me/34 + tu número, sin espacios.</span></div></div>
  <div class="handle" data-in="29.3" style="bottom:330px">@by.xperiencestudio</div>
</div>

<div class="sc light" data-s="40" data-e="41">${floor}
  <div class="ttl" data-in="40" style="font-size:100px">«Me ha dado tu número un vecino.» <em>¿Y los que no te encuentran?</em></div>
  <div class="ctl" style="left:84px;top:760px;width:560px" data-in="40">${K.contacts('fontanero', [{ n: 'Sin resultados', c: 'none', cls: 'none' }])}</div>
  ${W(640, 879, cast.paco('cv_pa', { w: 360, mouth: 'flat', brows: 'worry', armL: 10, armR: -130 }))}
</div>`,
  tick: K.tick({
    T, talk: { f_pa: [[13.9, 17.67]] },
    extra: `
    arm('h_lu','armL',150,14,8);
    arm('c_pa','armR',-130,4,3); arm('cv_pa','armR',-130,4,3);
    `,
  }),
};
