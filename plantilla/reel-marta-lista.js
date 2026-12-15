// Episodio 9 · Marta y la lista de espera de Carmen (punto de vista de la clienta que no encuentra hueco)
const { cast } = require('./chars');
const K = require('./escenas');
const { tickS, crossS, floor, W } = K;
const T = 33.6;
const tag = (t, txt, l, top, no = false, extra = '') => `<div class="tag${no ? ' no' : ''}" style="left:${l}px;top:${top}px;${extra}" data-in="${t}" data-fx="pop" data-d="0.25">${no ? crossS(28) : tickS(28)}${txt}</div>`;
const labelI = (s = 28) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linejoin="round"><path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.4" fill="#fff"/></svg>`;
const ltag = (t, txt, l, top, extra = '') => `<div class="tag" style="left:${l}px;top:${top}px;${extra}" data-in="${t}" data-fx="pop" data-d="0.25">${labelI(28)}${txt}</div>`;

module.exports = {
  name: 'viernes-reel', duration: T, coverAt: 40.5, audio: 'audio/marta-lista.mp3',
  stills: [1.2, 4.8, 8.6, 11.4, 14.8, 16.6, 19.0, 20.8, 22.4, 24.6, 26.4, 28.6, 31.0, 40.5],
  css: K.css + `
  .kick2{position:absolute;left:84px;top:240px;font-size:38px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#e2481b;z-index:6}
  .door{position:absolute;left:780px;top:640px;width:280px;height:760px;background:#b89b6a;border-radius:22px 22px 0 0;box-shadow:inset 0 0 0 16px #a3875a}
  .door i{position:absolute;left:40px;top:330px;width:34px;height:34px;border-radius:50%;background:#17130a}
  .door b{position:absolute;left:30px;right:30px;top:80px;padding:12px 0;border-radius:12px;background:#fbfaf8;color:#17130a;font-size:34px;line-height:1.1;font-weight:700;letter-spacing:.02em;text-align:center}
  .lst{position:absolute;background:#fff;border-radius:36px;box-shadow:0 8px 0 #d3c9b8;padding:24px 40px;z-index:5}
  .lst u{display:flex;align-items:center;gap:14px;text-decoration:none;font-size:32px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#e2481b;padding:10px 0 18px;border-bottom:4px solid #eee7dc}
  .lst u i{width:46px;height:46px;border-radius:50%;background:#e2481b;display:flex;align-items:center;justify-content:center}
  .lst p{display:flex;align-items:center;gap:24px;font-size:52px;font-weight:500;letter-spacing:-.02em;padding:18px 0;border-bottom:3px solid #eee7dc}
  .lst p:last-child{border:0}
  .lst p span{width:78px;height:78px;border-radius:50%;color:#fff;font-size:38px;font-weight:700;display:flex;align-items:center;justify-content:center;flex:none}
  .copy .tip{display:block;margin-top:22px;padding-top:20px;border-top:3px solid #eee7dc;font-size:38px;color:#4d4740;line-height:1.25}
  `,
  body: `
<div class="sc light" data-s="0" data-e="3.0">${K.win(110, 620)}${floor}
  <div class="ttl" data-in="0" data-d="0.25" style="font-size:100px">Marta quiere cortarse el pelo <em>antes de Nochebuena.</em></div>
  ${K.cal(720, 640, 'DIC', '24', 'data-in="0.6" data-fx="pop" data-d="0.3"')}
  ${W(260, 820, cast.marta('a_ma', { w: 460, mouth: 'smile', brows: 'up', armL: 10, armR: -150 }))}
  <div class="spark" style="left:960px;top:900px;font-size:70px">✦</div>
</div>

<div class="sc light" data-s="3.0" data-e="5.75">${floor}
  <div class="ttl" data-in="3.04" data-d="0.25">Escribe a Carmen…</div>
  ${K.agenda(84, 440, 660, 'Semana de Nochebuena', [{ h: 'Lun', n: 'Lleno' }, { h: 'Mar', n: 'Lleno' }, { h: 'Mié', n: 'Lleno' }, { h: 'Jue', n: 'Lleno' }], 'data-in="3.3" data-fx="left" data-d="0.35"')}
  <div class="stamp" style="left:84px;top:1080px;transform:rotate(-5deg)" data-in="4.45" data-fx="pop" data-d="0.3">Agenda llena</div>
  ${W(700, 940, cast.marta('b_ma', { w: 360, mouth: 'o', brows: 'worry', armL: 10, armR: 38, phone: true }))}
</div>

<div class="sc light" data-s="5.75" data-e="12.45"><div class="door"><b>OTRA<br>PELUQUERÍA</b><i></i></div>${floor}
  <div class="kick2" data-in="5.84" data-d="0.25">Antes</div>
  <div class="ttl" style="top:300px;font-size:100px" data-in="5.9" data-d="0.25">La respuesta habría sido…</div>
  <div class="bub th" style="left:84px;top:560px;font-size:62px" data-in="8.08" data-fx="pop" data-d="0.3">«Lo siento, no tengo hueco 😔»</div>
  <div class="w" id="walkw" style="left:120px;top:880px">${cast.marta('c_ma', { w: 380, mouth: 'flat', brows: 'flat', armL: 14, armR: -14 })}</div>
  <div class="stamp" style="left:84px;top:1440px;transform:rotate(-3deg)" data-in="11.5" data-fx="pop" data-d="0.3">Clienta perdida</div>
</div>

<div class="sc light" data-s="12.45" data-e="17.1">
  <div class="kick2" data-in="12.48" data-d="0.25">Ahora</div>
  <div class="ttl" style="top:300px;font-size:100px" data-in="12.55" data-d="0.25">Carmen <em>contesta:</em></div>
  <div class="phone" style="left:84px;top:520px;width:800px;height:820px" data-in="12.7" data-d="0.3"><div class="scr">
    <div class="bar2"><span class="av" style="background:#e2481b">C</span>Peluquería Carmen</div>
    <div class="chat">
      <div class="b me" data-in="12.9" data-fx="right" data-d="0.25">¿Tienes hueco antes de Nochebuena? 🙏<i>10:12</i></div>
      <div class="b them" data-in="14.16" data-fx="left" data-d="0.3">No tengo hueco, pero te apunto en la lista de espera. Si se libera uno, eres la primera en saberlo 😊<i>10:14</i></div>
      <div class="b me" data-in="16.5" data-fx="right" data-d="0.25">¡Genial, gracias!<i>10:14</i></div>
    </div></div></div>
  ${ltag(16.0, 'Lista de espera', 540, 470)}
  ${W(800, 1180, cast.marta('d_ma', { w: 260, mouth: 'big', brows: 'up', armL: 10, armR: 38, phone: true }))}
</div>

<div class="sc light" data-s="17.1" data-e="21.3">
  <div class="ttl" data-in="17.2" data-d="0.25" style="font-size:100px">La víspera, una clienta <em>no puede ir.</em></div>
  <div class="phone" style="left:84px;top:520px;width:800px;height:820px" data-in="17.35" data-d="0.3"><div class="scr">
    <div class="bar2"><span class="av" style="background:#6f7d8c">R</span>Rosa</div>
    <div class="chat">
      <div class="b me" data-in="17.6" data-fx="right" data-d="0.25">Hola, Rosa 👋 Te recuerdo tu cita mañana a las 11:00. ¿Me confirmas con un SÍ?<i>19:31</i></div>
      <div class="b them" data-in="20.3" data-fx="left" data-d="0.25">Lo siento, no puedo ir 🙏<i>19:40</i></div>
    </div></div></div>
  ${tag(20.8, 'Hueco libre', 600, 470)}
  ${W(790, 1150, cast.carmen('e_ca', { w: 280, mouth: 'o', brows: 'up', armL: 10, armR: 38, phone: true }))}
</div>

<div class="sc light" data-s="21.3" data-e="25.1">${floor}
  <div class="ttl" data-in="21.36" data-d="0.25" style="font-size:96px">Carmen escribe <em>a su lista…</em></div>
  <div class="lst" style="left:84px;top:470px;width:620px" data-in="21.5" data-fx="left" data-d="0.3"><u><i>${labelI(26)}</i>Lista de espera</u>
    <p><span style="background:#5e7a6a">M</span>Marta</p><p><span style="background:#b89b6a">E</span>Elena</p><p><span style="background:#4d5863">S</span>Sonia</p></div>
  <div class="bub" style="left:84px;top:975px;width:600px;font-size:50px" data-in="22.0" data-fx="pop" data-d="0.3">¡Se me ha liberado un hueco mañana a las 11! ¿Lo quieres?</div>
  <div class="bub th r" style="left:715px;top:975px;font-size:72px;font-weight:600" data-in="23.4" data-fx="pop" data-d="0.3">¡¡SÍ!! 🙋‍♀️</div>
  ${tag(24.2, 'Marta, la primera', 84, 1260, false, 'font-size:46px')}
  ${W(760, 1140, cast.marta('f_ma', { w: 300, mouth: 'big', brows: 'up', armL: 150, armR: 38, phone: true }))}
</div>

<div class="sc light" data-s="25.1" data-e="29.4">${K.salon('g', { client: cast.marta('g_ma', { w: 400, cape: '#ffffff', mouth: 'big', brows: 'up' }), carmen: { mouth: 'big', brows: 'up' } })}
  <div class="ttl" data-in="25.2" data-d="0.25" style="font-size:96px">Un «no hay hueco» no es un no:</div>
  <div class="ttl" style="top:450px;font-size:96px" data-in="27.84" data-d="0.25"><em>es un «te aviso».</em></div>
</div>

<div class="sc acc" data-s="29.4" data-e="${T}">
  <div class="mid"><div class="h2" data-in="29.45" data-d="0.25">Cópialo para <em>tu lista de espera.</em></div>
  <div class="copy" data-in="29.9" data-d="0.3"><small>Cuando se libere un hueco</small>¡Hola, <u>[nombre]</u>! Se me ha liberado un hueco mañana a las <u>[hora]</u>. ¿Te lo guardo?<span class="tip">Truco: crea la etiqueta «Lista de espera» en WhatsApp Business.</span></div></div>
  <div class="handle" data-in="30.6" style="bottom:400px">@by.xperiencestudio</div>
</div>

<div class="sc light" data-s="40" data-e="41">${K.win(110, 640)}${floor}
  <div class="ttl" data-in="40" style="font-size:104px">No había hueco… <em>y aun así, tuvo cita.</em></div>
  ${K.cal(720, 660, 'DIC', '24', 'data-in="40"')}
  ${W(260, 840, cast.marta('cv_ma', { w: 460, mouth: 'big', brows: 'up', armL: 150, armR: 38, phone: true }))}
  <div class="spark" style="left:960px;top:920px;font-size:70px">✦</div>
</div>`,
  tick: K.tick({
    T, talk: {},
    extra: `
    rot('#gca .armR', -62+S(t*9)*9); const sc=$('#gca .sci'); if(sc) sc.style.transform='scaleX('+(0.55+0.45*Math.abs(S(t*9)))+')';
    arm('a_ma','armR',-150,10,6); arm('f_ma','armL',150,16,9); arm('cv_ma','armL',150,10,6);
    arm('e_ca','armR',38,4,7); arm('d_ma','armR',38,4,6);
    // Marta se va a otra peluquería
    const ww=$('#walkw'); if(ww){const k=cl((t-10.0)/2.2); ww.style.transform='translateX('+(k*k*640)+'px)'; ww.style.opacity=1-cl((t-11.9)/0.3); const sw=t>10.0?S(t*13)*26:0; rot('#c_ma .legL',sw); rot('#c_ma .legR',-sw); rot('#c_ma .armL',14-sw*0.8); rot('#c_ma .armR',-14-sw*0.8);}
    `,
  }),
};
