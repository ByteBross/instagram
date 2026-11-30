// Episodio 6 · Antonio escribió la reseña en caliente (punto de vista del cliente enfadado)
const { cast } = require('./chars');
const K = require('./escenas');
const { stars, tickS, crossS, floor, W } = K;
const T = 34.6;
const calI = (l, t, day, icon) => `<div class="cal" style="left:${l}px;top:${t}px"><u>${day}</u><b style="display:flex;align-items:center;justify-content:center;height:168px">${icon}</b></div>`;
const dropI = `<svg width="90" height="120" viewBox="0 0 26 38"><path d="M13 0 C13 0 0 16 0 25 a13 13 0 0 0 26 0 C26 16 13 0 13 0z" fill="#5aa7d6"/></svg>`;
const tag = (t, txt, l, top, no = false) => `<div class="tag${no ? ' no' : ''}" style="left:${l}px;top:${top}px" data-in="${t}" data-fx="pop" data-d="0.25">${no ? crossS(28) : tickS(28)}${txt}</div>`;

module.exports = {
  name: 'viernes-reel', duration: T, coverAt: 40.5, audio: 'audio/antonio-a.mp3',
  stills: [1.5, 4.6, 6.8, 8.9, 11.9, 14.6, 18.6, 21.0, 25.2, 27.6, 29.4, 31.3, 33.4, 40.5],
  css: K.css + `
  .puddle{position:absolute;left:560px;top:1420px;width:420px;height:44px;border-radius:50%;background:#5aa7d6;opacity:.55;transform-origin:center}
  .pill{position:absolute;background:#17130a;color:#fff;border-radius:60px;padding:18px 34px 18px 18px;font-size:42px;font-weight:600;display:flex;align-items:center;gap:18px;z-index:6;white-space:nowrap}
  .pill i{width:64px;height:64px;border-radius:50%;background:#e2481b;display:flex;align-items:center;justify-content:center}
  .bigb{position:absolute;font-family:'Inter Tight',sans-serif;font-style:normal;background:#17130a;color:#fbfaf8;border-radius:56px 56px 14px 56px;padding:44px 54px;font-size:84px;line-height:1.08;font-weight:600;letter-spacing:-.035em;transform-origin:right bottom;z-index:6}
  .copy{background:#fff;color:#17130a;border-radius:40px;padding:40px 46px;font-size:52px;line-height:1.22;letter-spacing:-.02em;font-weight:500;margin-top:50px}
  .copy u{text-decoration:none;color:#e2481b;font-weight:700}
  .copy small{display:block;font-size:28px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#8a8378;margin-bottom:14px}
  .xo{position:absolute;width:150px;height:150px;border-radius:50%;background:#8a8378;display:flex;align-items:center;justify-content:center;z-index:7}
  `,
  body: `
<div class="sc light" data-s="0" data-e="2.35">${K.win(700, 960)}${floor}
  <div class="ttl" data-in="0" data-d="0.25">Antonio le puso <em>1&nbsp;estrella</em> a Paco.</div>
  ${W(60, 760, cast.antonio('a_a', { w: 440, mouth: 'wavy', brows: 'angry', armL: 10, armR: 38, phone: true }))}
  <div class="puff" data-on="0" data-off="9" style="left:230px;top:820px"></div><div class="puff" data-on="0" data-off="9" style="left:320px;top:810px"></div><div class="puff" data-on="0" data-off="9" style="left:170px;top:840px"></div>
  <div class="rv" style="left:540px;top:640px;padding:30px 36px" data-in="0.9" data-fx="pop" data-d="0.3">${stars(1, 72)}</div>
</div>

<div class="sc light" data-s="2.35" data-e="5.45">${floor}
  <div class="ttl" data-in="2.57" data-d="0.25">Y todo se podía haber evitado <em>con un mensaje.</em></div>
  <div class="bigb" style="right:84px;top:700px" data-in="4.15" data-fx="pop" data-d="0.35">¿Todo bien con el grifo?</div>
  <div class="spark" style="left:110px;top:1010px">✦</div><div class="spark" style="left:960px;top:1060px;font-size:60px">✦</div>
  ${W(120, 900, cast.antonio('b_a', { w: 340, mouth: 'smile', brows: 'up', armL: 10, armR: 38, phone: true }))}
</div>

<div class="sc light" data-s="5.45" data-e="7.7">${K.kitchen('k1', { drip: false })}${floor}
  <div class="ttl" data-in="5.7" data-d="0.25">El viernes, Paco le arregla <em>el grifo.</em></div>
  ${calI(770, 470, 'VIERNES', tickS(110, '#e2481b'))}
  ${W(-20, 800, cast.antonio('c_a', { w: 400, mouth: 'big', brows: 'up', armL: 10, armR: -150 }))}
  ${W(300, 800, cast.paco('c_p', { w: 400, mouth: 'smile', brows: 'up', armL: 10, armR: -110, wrench: true }))}
</div>

<div class="sc light" data-s="7.7" data-e="9.75">${K.kitchen('k2')}${floor}
  <div class="ttl" data-in="7.87" data-d="0.25">El sábado, <em>vuelve a gotear.</em></div>
  ${calI(770, 470, 'SÁBADO', dropI)}
  <div class="puddle" id="puddle"></div>
  ${W(40, 760, cast.antonio('d_a', { w: 440, mouth: 'o', brows: 'worry', armL: 150, armR: -150 }))}
</div>

<div class="sc light" data-s="9.75" data-e="12.7">${K.frame(860, 1100, 150, 190, '#b9c7b0')}${floor}
  <div class="ttl" data-in="9.94" data-d="0.25">Antonio le llama…</div>
  <div class="ttl" style="top:370px" data-in="11.39" data-d="0.25"><em>y nadie contesta.</em></div>
  ${W(60, 760, cast.antonio('e_a', { w: 440, mouth: 'flat', brows: 'worry', armL: 10, armR: 38, phone: true }))}
  <div class="wave" data-on="10.0" data-off="11.4" style="left:530px;top:1140px"></div><div class="wave" data-on="10.0" data-off="11.4" style="left:530px;top:1140px"></div>
  <div class="pill" style="left:540px;top:680px" data-in="10.0" data-fx="pop" data-d="0.3"><i>${tickS(34)}</i>Llamando a Paco…</div>
  <div class="stamp" style="left:520px;top:880px;transform:rotate(-4deg)" data-in="11.45" data-fx="pop" data-d="0.3">Sin respuesta</div>
</div>

<div class="sc light" data-s="12.7" data-e="15.15">${floor}
  <div class="ttl" data-in="12.91" data-d="0.25" style="font-size:100px">Así que escribe la reseña <em>en caliente.</em></div>
  <div class="field" style="left:84px;right:84px;top:560px;min-height:300px"><div style="margin-bottom:14px">${stars(1, 60)}</div><span data-in="13.2" data-fx="type" data-d="1.6">Vino, cobró y al día siguiente seguía goteando.</span></div>
  ${W(80, 900, cast.antonio('f_a', { w: 440, mouth: 'wavy', brows: 'angry', armL: 10, armR: 38, phone: true }))}
  <div class="puff" data-on="12.8" data-off="16" style="left:250px;top:960px"></div><div class="puff" data-on="12.8" data-off="16" style="left:340px;top:950px"></div><div class="puff" data-on="12.8" data-off="16" style="left:190px;top:980px"></div>
</div>

<div class="sc light" data-s="15.15" data-e="19.0">${K.win(90, 980)}${floor}
  <div class="ttl" data-in="15.34" data-d="0.25" style="font-size:96px">Lo único que necesitaba era que alguien le preguntara:</div>
  <div class="bub th" style="left:84px;top:700px;font-size:96px;font-weight:600;padding:30px 50px" data-in="18.26" data-fx="pop" data-d="0.3">¿Todo bien?</div>
  ${W(620, 820, cast.antonio('g_a', { w: 420, mouth: 'flat', brows: 'up', armL: 10, armR: -10 }))}
</div>

<div class="sc light" data-s="19.0" data-e="28.2">
  <div class="ttl" data-in="19.15" data-d="0.25" style="font-size:96px">Ahora Paco manda esto <em>al día siguiente:</em></div>
  <div class="phone" style="left:70px;top:500px;width:800px;height:960px" data-in="19.3" data-d="0.35"><div class="scr">
    <div class="bar2"><span class="av" style="background:#4d5863">A</span>Antonio</div>
    <div data-in="23.3" data-fx="out" data-d="0.1"><div class="b me" style="position:absolute;right:28px;top:220px;font-size:60px;padding:6px 34px 18px;letter-spacing:4px" data-in="21.0" data-fx="fade" data-d="0.3">···</div></div>
    <div class="chat">
      <div class="day" data-in="19.8" data-fx="fade" data-d="0.3">Al día siguiente · 10:00</div>
      <div class="b me" data-in="23.37" data-fx="right" data-d="0.25">Hola, soy Paco 👋<i>10:00</i></div>
      <div class="b me" data-in="24.7" data-fx="right" data-d="0.25">¿Qué tal sigue el grifo?<i>10:00</i></div>
      <div class="b me" data-in="25.97" data-fx="right" data-d="0.25">Si notas algo, me dices y me paso.<i>10:00</i></div>
      <div class="b them" data-in="27.05" data-fx="left" data-d="0.25">Pues gotea un poquito…<i>10:04</i></div>
    </div></div></div>
  ${tag(20.2, 'Para copiar', 600, 470)}
  ${W(800, 1250, cast.paco('h_p', { w: 280, mouth: 'smile', brows: 'up', armL: 10, armR: 38, phone: true }))}
</div>

<div class="sc light" data-s="28.2" data-e="31.85">${floor}
  <div class="ttl" data-in="28.42" data-d="0.25" style="font-size:100px">Los problemas le llegan <em>a él…</em></div>
  <div class="ttl" style="top:460px;font-size:100px" data-in="30.49" data-d="0.25">…y no a las reseñas.</div>
  ${W(40, 820, cast.paco('i_p', { w: 400, mouth: 'big', brows: 'up', armL: 10, armR: 38, phone: true }))}
  ${tag(28.9, 'A su móvil', 70, 720)}
  <div class="rv" style="left:560px;top:880px;padding:30px 36px" data-in="30.4" data-fx="pop" data-d="0.3">${stars(1, 76)}</div>
  <div class="xo" style="left:720px;top:870px" data-in="30.75" data-fx="pop" data-d="0.3">${crossS(90)}</div>
  ${W(600, 1060, cast.antonio('i_a', { w: 300, mouth: 'big', brows: 'up', armL: 10, armR: -150 }), 'data-in="30.6" data-fx="right" data-d="0.35"')}
</div>

<div class="sc acc" data-s="31.85" data-e="${T}">
  <div class="mid"><div class="h2" data-in="32.02" data-d="0.25">Cópialo para <em>tus clientes.</em></div>
  <div class="copy" data-in="32.5" data-d="0.3"><small>Al día siguiente del trabajo</small>Hola, soy <u>[tu nombre]</u>. ¿Qué tal sigue <u>[el arreglo]</u>? Si notas algo, me dices y me paso.</div></div>
  <div class="handle" data-in="33.1" style="bottom:380px">@by.xperiencestudio</div>
</div>

<div class="sc light" data-s="40" data-e="41">${floor}
  <div class="ttl" data-in="40" style="font-size:108px">El mensaje que le habría ahorrado <em>1&nbsp;estrella.</em></div>
  <div class="bigb" style="right:70px;top:620px;font-size:76px" data-in="40">¿Todo bien con el grifo?</div>
  ${W(60, 800, cast.antonio('cv_a', { w: 420, mouth: 'smile', brows: 'up', armL: 10, armR: 38, phone: true }))}
  <div class="spark" style="left:900px;top:1100px">✦</div>
</div>`,
  tick: K.tick({
    T, talk: {},
    extra: `
    arm('a_a','armR',38,4,22); arm('f_a','armR',38,4,22);
    arm('c_a','armR',-150,12,8); arm('c_p','armR',-110,8,10);
    arm('d_a','armL',150,14,11); arm('d_a','armR',-150,14,11.5);
    arm('i_a','armR',-150,12,8);
    const pu=$('#puddle'); if(pu) pu.style.transform='scaleX('+(0.4+cl((t-7.7)/2)*0.6)+')';
    `,
  }),
};
