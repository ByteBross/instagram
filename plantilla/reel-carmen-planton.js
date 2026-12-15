// Episodio 7 · A Carmen le dejan la silla vacía en pleno diciembre (punto de vista de la profesional)
const { cast } = require('./chars');
const K = require('./escenas');
const { tickS, crossS, floor, W } = K;
const T = 34.6;
const tag = (t, txt, l, top, no = false, extra = '') => `<div class="tag${no ? ' no' : ''}" style="left:${l}px;top:${top}px;${extra}" data-in="${t}" data-fx="pop" data-d="0.25">${no ? crossS(28) : tickS(28)}${txt}</div>`;
const client = (id, o = {}) => cast.lucia(id, { w: 400, cape: '#ffffff', skin: '#e2b089', hair: '#6b4a2f', style: 'short', shirt: '#6f7d8c', mouth: 'big', brows: 'up', ...o });

module.exports = {
  name: 'lunes-reel', duration: T, coverAt: 40.5, audio: 'audio/carmen-planton.mp3',
  stills: [1.0, 2.9, 5.0, 6.6, 8.2, 10.0, 12.4, 14.6, 17.4, 19.3, 21.0, 23.4, 25.6, 27.2, 29.0, 31.0, 33.8, 40.5],
  css: K.css + `
  .notis{position:absolute;left:84px;right:84px;top:520px}
  .nrow{background:#fff;border-radius:40px;padding:28px 34px;margin-bottom:26px;box-shadow:0 8px 0 #b83610;color:#17130a}
  .nrow div{font-size:48px;font-weight:600;letter-spacing:-.02em;line-height:1.15}
  .nrow span{display:block;font-size:32px;color:#8a8378;font-weight:500;margin-bottom:6px}
  .nrow .rep{margin-top:18px;display:inline-flex;align-items:center;gap:14px;background:#17130a;color:#fff;border-radius:40px;padding:12px 28px 12px 14px;font-size:38px;font-weight:600}
  .nrow .rep i{width:46px;height:46px;border-radius:50%;background:#8a8378;display:flex;align-items:center;justify-content:center}
  .x2{font-family:'Instrument Serif',serif;font-style:italic;color:#e2481b;font-size:560px;line-height:.8;margin-left:-20px}
  .lose{display:flex;flex-direction:column;gap:22px;margin-top:40px;align-items:flex-start}
  .lose div{font-size:50px;font-weight:600;letter-spacing:-.02em;background:#1f1c18;border-radius:60px;padding:22px 40px;display:flex;align-items:center;gap:20px}
  .lose i{width:58px;height:58px;border-radius:50%;background:#e2481b;display:flex;align-items:center;justify-content:center}
  .dusk{position:absolute;left:0;right:0;top:0;height:1400px;background:linear-gradient(#f3d9c4,#f6f1ea 70%)}
  .chat .b.me{max-width:680px}
  `,
  body: `
<div class="sc light" data-s="0" data-e="3.62">${K.salon('a', { clock: [11, 0], carmen: { mouth: 'sad', brows: 'worry', armL: 10, armR: 10 } })}
  <div class="ttl" data-in="0" data-d="0.25">En pleno diciembre, <em>la silla vacía.</em></div>
  <div class="stamp" style="left:120px;top:1010px;transform:rotate(-6deg)" data-in="2.0" data-fx="pop" data-d="0.3">Plantón</div>
</div>

<div class="sc light" data-s="3.62" data-e="7.0">${floor}
  <div class="ttl" data-in="3.65" data-d="0.25">Tenía cita <em>a las once…</em></div>
  ${K.agenda(84, 540, 640, 'Sábado', [{ h: '10:00', n: 'Pilar' }, { h: '11:00', n: 'Lucía', cls: 'hl', attrs: 'id="b_row"' }, { h: '12:00', n: 'Rosa' }, { h: '13:00', n: 'Inés' }], 'data-in="3.75" data-fx="left" data-d="0.35"')}
  <i class="strike" id="b_strike" style="position:absolute;left:300px;top:798px;width:170px;height:8px;border-radius:4px;background:#e2481b;z-index:6;transform-origin:left center"></i>
  ${tag(5.36, 'Ni vino', 84, 1170, true, 'font-size:52px;padding:18px 40px 18px 20px')}
  ${tag(6.12, 'Ni avisó', 84, 1300, true, 'font-size:52px;padding:18px 40px 18px 20px')}
  ${W(600, 860, cast.carmen('b_ca', { w: 400, mouth: 'o', brows: 'worry', armL: 10, armR: 38, phone: true }))}
</div>

<div class="sc acc" data-s="7.0" data-e="11.6">
  <div class="ttl" data-in="7.05" data-d="0.25" style="font-size:96px">Y esa mañana dijo que no <em>a tres clientas.</em></div>
  <div class="notis">
    ${[['¿Tienes hueco el sábado?', 7.7], ['¿Y a primera hora?', 8.5], ['¿Algo antes de Navidad?', 9.44]].map(([q, t0], i) => `<div class="nrow" data-in="${t0}" data-fx="pop" data-d="0.25"><span>Mensaje nuevo · ${['09:12', '09:40', '10:05'][i]}</span><div>${q}</div><div class="rep" data-in="${t0 + 0.45}" data-fx="pop" data-d="0.25"><i>${crossS(26)}</i>No tengo hueco</div></div>`).join('')}
  </div>
  ${W(770, 1340, cast.carmen('c_ca', { w: 260, mouth: 'sad', brows: 'worry', armL: 10, armR: 38, phone: true }))}
</div>

<div class="sc dark" data-s="11.6" data-e="13.3">
  <div class="mid"><div class="x2" data-in="11.65" data-fx="pop" data-d="0.3">×2</div>
  <div class="h2" data-in="11.75" data-d="0.25">Pierde <em>dos veces.</em></div>
  <div class="lose"><div data-in="12.2" data-fx="left" data-d="0.25"><i>${crossS(30)}</i>La que no vino</div><div data-in="12.5" data-fx="left" data-d="0.25"><i>${crossS(30)}</i>Las que no pudieron venir</div></div></div>
</div>

<div class="sc light" data-s="13.3" data-e="16.15"><div class="dusk"></div>${K.win(110, 640)}${floor}
  <div class="ttl" data-in="13.45" data-d="0.25">Desde entonces, <em>cada tarde:</em></div>
  <div class="cal" style="left:90px;top:1080px;width:380px"><u>CADA TARDE</u><b style="font-size:118px">19:30</b></div>
  ${W(470, 790, cast.carmen('e_ca', { w: 440, mouth: 'smile', brows: 'up', armL: 10, armR: 38, phone: true }))}
  <div class="spark" style="left:930px;top:900px">✦</div>
</div>

<div class="sc light" data-s="16.15" data-e="18.55">${floor}
  <div class="numb" data-in="16.2" data-fx="pop" data-d="0.25">1</div>
  <div class="ttl" style="left:250px;top:240px;font-size:96px" data-in="16.3" data-d="0.25">Mira la agenda <em>de mañana.</em></div>
  ${K.agenda(84, 560, 620, 'Mañana · sábado', [{ h: '10:00', n: 'Pilar' }, { h: '11:00', n: 'Rosa' }, { h: '12:00', n: 'Marisa' }, { h: '13:00', n: 'Ana' }], 'data-in="16.4" data-fx="left" data-d="0.35"')}
  ${W(700, 920, cast.carmen('f_ca', { w: 340, mouth: 'smile', brows: 'flat', armL: 10, armR: -120 }))}
</div>

<div class="sc light" data-s="18.55" data-e="22.1">
  <div class="numb" data-in="18.6" data-fx="pop" data-d="0.25">2</div>
  <div class="ttl" style="left:250px;top:240px;font-size:96px" data-in="18.7" data-d="0.25">Recordatorio con <em>respuesta rápida.</em></div>
  <div class="phone" style="left:84px;top:520px;width:800px;height:980px" data-in="18.75" data-d="0.3"><div class="scr">
    <div class="bar2"><span class="av" style="background:#6f7d8c">R</span>Rosa</div>
    <div class="chat">
      <div class="day" data-in="18.9" data-fx="fade" data-d="0.2">Hoy · 19:31</div>
      <div class="b me" data-in="20.4" data-fx="right" data-d="0.3">Hola, Rosa 👋 Te recuerdo tu cita mañana a las 11:00. ¿Me confirmas con un SÍ? Si no puedes venir, avísame y se lo doy a otra persona.<i>19:31</i></div>
      <div class="b them" data-in="21.4" data-fx="left" data-d="0.25">¡SÍ! Allí estaré 👍<i>19:33</i></div>
    </div>
    <div class="inp" style="position:absolute;left:0;right:0;bottom:30px"><div data-in="20.35" data-fx="out" data-d="0.1"><span data-in="19.05" data-fx="type" data-d="0.6">/recordatorio</span></div></div>
    </div></div>
  ${W(830, 1240, cast.carmen('g_ca', { w: 240, mouth: 'big', brows: 'up', armL: 150, armR: -10 }))}
</div>

<div class="sc light" data-s="22.1" data-e="26.2">${floor}
  <div class="numb" data-in="22.15" data-fx="pop" data-d="0.25">3</div>
  <div class="ttl" style="left:250px;top:240px;font-size:96px" data-in="22.25" data-d="0.25">¿No puede? <em>El hueco, para otra.</em></div>
  ${K.agenda(84, 560, 640, 'Mañana · sábado', [{ h: '11:00', n: 'Rosa' }, { h: '12:00', n: '<span id="h_old">Marisa</span><span id="h_new" style="color:#e2481b">Inés</span>', attrs: 'id="h_row"', x: '<i class="strike" id="h_strike" style="width:200px"></i>' }, { h: '13:00', n: 'Ana' }])}
  <div class="bub th" style="left:300px;top:1010px;font-size:48px" data-in="23.3" data-fx="pop" data-d="0.25">No puedo, lo siento 🙏</div>
  ${tag(25.0, 'Hueco cubierto', 470, 790)}
  ${W(770, 1080, cast.carmen('h_ca', { w: 280, mouth: 'big', brows: 'up', armL: 10, armR: 38, phone: true }))}
</div>

<div class="sc light" data-s="26.2" data-e="29.7">${K.salon('i', { client: client('i_cl'), carmen: { mouth: 'big', brows: 'up' }, clock: [11, 26.2] })}
  <div class="ttl" data-in="26.3" data-d="0.25" style="font-size:100px">Cinco minutos al día…</div>
  <div class="ttl" style="top:360px;font-size:100px" data-in="28.1" data-d="0.25"><em>y la silla, llena.</em></div>
  <div class="spark" style="left:520px;top:720px">✦</div><div class="spark" style="left:60px;top:1180px;font-size:60px">✦</div>
</div>

<div class="sc acc" data-s="29.7" data-e="${T}">
  <div class="mid"><div class="h2" data-in="29.75" data-d="0.25">Cópialo para <em>tus clientes.</em></div>
  <div class="copy" data-in="30.2" data-d="0.3"><small>La tarde antes de la cita</small>Hola, <u>[nombre]</u> 👋 Te recuerdo tu cita mañana a las <u>[hora]</u>. ¿Me confirmas con un SÍ? Si no puedes venir, avísame y se lo doy a otra persona.</div></div>
  <div class="handle" data-in="31.0" style="bottom:430px">@by.xperiencestudio</div>
</div>

<div class="sc light" data-s="40" data-e="41">${K.salon('cv', { clock: [11, 40], carmen: { mouth: 'sad', brows: 'worry', armL: 10, armR: 10 } })}
  <div class="ttl" data-in="40" style="font-size:104px">Agenda llena… <em>y la silla vacía.</em></div>
  <div class="stamp" style="left:120px;top:1010px;transform:rotate(-6deg)" data-in="40">Plantón</div>
</div>`,
  tick: K.tick({
    T, talk: {},
    extra: `
    // Carmen corta el pelo en la escena final
    rot('#ica .armR', -62+S(t*9)*9); const sc=$('#ica .sci'); if(sc) sc.style.transform='scaleX('+(0.55+0.45*Math.abs(S(t*9)))+')';
    arm('e_ca','armR',38,4,6); arm('g_ca','armL',150,14,9); arm('h_ca','armR',38,4,7);
    arm('f_ca','armR',-120,8,5);
    // tachón de la agenda y cambio de nombre
    const bs=$('#b_strike'); if(bs) bs.style.transform='scaleX('+eo(cl((t-5.3)/0.35))+')';
    const st=$('#h_strike'); if(st) st.style.transform='scaleX('+eo(cl((t-23.6)/0.35))+')';
    const ho=$('#h_old'), hn=$('#h_new'); if(ho&&hn){const sw=t>=24.5; ho.style.display=sw?'none':''; hn.style.display=sw?'':'none'; if(st) st.style.opacity=sw?0:1; hn.style.opacity=cl((t-24.5)/0.25);}
    `,
  }),
};
