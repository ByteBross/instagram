// Episodio 5 · Marta mira las reseñas antes de llamar (punto de vista de la clienta)
const { cast } = require('./chars');
const K = require('./escenas');
const { stars, tickS, crossS, floor, W, review } = K;
const T = 33.7;
const tag = (t, txt, top, left = 84, no = false) => `<div class="tag${no ? ' no' : ''}" style="left:${left}px;top:${top}px" data-in="${t}" data-fx="pop" data-d="0.25">${no ? crossS(28) : tickS(28)}${txt}</div>`;
const zz = (l, t, s = 120) => `<div class="zz" style="left:${l}px;top:${t}px;font-size:${s}px">z</div>`;

module.exports = {
  name: 'miercoles-reel', duration: T, coverAt: 40.5, audio: 'audio/marta-a.mp3',
  stills: [1.6, 4.2, 5.3, 7.0, 9.4, 11.6, 15.8, 17.5, 21.3, 24.8, 27.2, 29.5, 32.4, 40.5],
  css: K.css + `
  .zz{position:absolute;font-family:'Instrument Serif';font-style:italic;color:#8a8378;z-index:6}
  .q{position:absolute;font-family:'Instrument Serif';font-style:italic;color:#e2481b;font-size:190px;line-height:1;z-index:6}
  .row{position:absolute;left:28px;right:28px;height:180px;background:#fff;border-radius:34px;display:flex;align-items:center;gap:26px;padding:0 30px;font-size:48px;font-weight:600;letter-spacing:-.02em}
  .row i{width:100px;height:100px;border-radius:50%;flex:none}
  .row span{display:block;font-size:31px;font-weight:400;color:#8a8378;margin-top:4px}
  .row b{margin-left:auto;color:#e2481b;font-size:36px;font-weight:600}
  .pill{position:absolute;background:#17130a;color:#fff;border-radius:60px;padding:18px 34px 18px 18px;font-size:42px;font-weight:600;display:flex;align-items:center;gap:18px;z-index:6;white-space:nowrap}
  .pill i{width:64px;height:64px;border-radius:50%;background:#e2481b;display:flex;align-items:center;justify-content:center}
  .dk{position:absolute;left:84px;right:84px;top:300px;font-size:120px;line-height:.98;font-weight:600;letter-spacing:-.045em}
  .dk em{font-size:1.08em}
  `,
  body: `
<div class="sc light" data-s="0" data-e="2.42">${K.win(700, 980)}${floor}
  <div class="ttl" data-in="0" data-d="0.25">Paco tiene una reseña de <em>1&nbsp;estrella.</em></div>
  ${W(60, 760, cast.paco('a_p', { w: 440, mouth: 'flat', brows: 'worry', armL: 12, armR: -12 }))}
  <div class="rv" style="left:520px;top:640px;padding:30px 36px" data-in="1.0" data-fx="pop" data-d="0.3">${stars(1, 72)}</div>
</div>

<div class="sc light" data-s="2.42" data-e="5.75">${K.frame(820, 960, 170, 210, '#b9c7b0')}${floor}
  <div class="ttl" data-in="2.58" data-d="0.25">Y aun así, Marta le llama <em>a él.</em></div>
  ${W(250, 760, cast.marta('b_m', { w: 440, mouth: 'smile', brows: 'up', armL: 12, armR: 38, phone: true }))}
  <div class="wave" data-on="3.5" style="left:700px;top:1140px"></div><div class="wave" data-on="3.5" style="left:700px;top:1140px"></div>
  <div class="pill" style="left:560px;top:620px" data-in="3.6" data-fx="pop" data-d="0.3"><i>${tickS(34)}</i>Llamando a Paco…</div>
  <div class="stamp" style="left:84px;top:1440px;font-size:96px" data-in="5.07" data-fx="pop" data-d="0.3">¿Por qué?</div>
</div>

<div class="sc light" data-s="5.75" data-e="7.75">${K.kitchen('k1')}${floor}
  <div class="ttl" data-in="5.97" data-d="0.25">Marta necesita <em>fontanero.</em></div>
  ${W(40, 760, cast.marta('c_m', { w: 440, mouth: 'o', brows: 'worry', armL: 150, armR: -150 }))}
  <div class="stamp" style="left:600px;top:700px;transform:rotate(-5deg)" data-in="6.6" data-fx="pop" data-d="0.3">¡Gotea!</div>
</div>

<div class="sc light" data-s="7.75" data-e="10.1">
  <div class="ttl" data-in="7.82" data-d="0.25" style="font-size:100px">Antes de llamar, <em>mira las reseñas.</em></div>
  <div class="phone" style="left:120px;top:560px;width:840px;height:860px" data-in="7.9" data-d="0.35"><div class="scr"><div class="bar2">Fontaneros cerca</div>
  ${[['#6f7d8c', 'Fontanero 1'], ['#b89b6a', 'Fontanero 2'], ['#17130a', 'Paco']].map((r, i) => `<div class="row" style="top:${160 + i * 205}px" data-in="${8.2 + i * 0.25}" data-fx="right" data-d="0.3"><i style="background:${r[0]}"></i><div>${r[1]}<span>Fontanería · 1,2 km</span></div><b>Reseñas →</b></div>`).join('')}
  </div></div>
  ${W(780, 1380, cast.marta('d_m', { w: 300, mouth: 'flat', brows: 'up', armL: 12, armR: -12 }))}
</div>

<div class="sc light" data-s="10.1" data-e="12.4">${floor}
  <div class="ttl" data-in="10.28" data-d="0.25" style="font-size:100px">El primero <em>no contesta a ninguna.</em></div>
  ${review({ name: 'Rosa M.', ini: 'R', col: '#b89b6a', n: 1, when: 'hace 3 semanas', text: 'Quedó en venir y no apareció.', reply: `<div class="rp none" data-in="10.9" data-fx="fade" data-d="0.3">Sin respuesta</div>`, style: 'left:70px;right:70px;top:520px' })}
  ${W(620, 1010, cast.f1('e_f1', { w: 330, mouth: 'flat', brows: 'flat', armL: 8, armR: -8 }), 'data-closed="0,99"')}
  ${zz(930, 1060)}${zz(985, 990, 150)}
</div>

<div class="sc light" data-s="12.4" data-e="16.55">${floor}
  <div class="ttl" data-in="12.55" data-d="0.25" style="font-size:100px">El segundo <em>sí contesta:</em></div>
  ${review({ name: 'Luis P.', ini: 'L', col: '#5e7a6a', n: 1, when: 'hace 1 mes', text: 'Me cobró más de lo que dijo.', reply: `<div class="rp bad"><u>Respuesta del propietario</u><span data-in="14.45" data-fx="fade" data-d="0.2">Eso es mentira.</span> <span data-in="15.46" data-fx="fade" data-d="0.2">A ver si pagas.</span></div>`, style: 'left:70px;right:70px;top:420px' })}
  ${W(640, 1010, cast.f2('f_f2', { w: 330, mouth: 'wavy', brows: 'angry', armL: 112, armR: -112 }))}
  <div class="stamp" style="left:84px;top:1180px;transform:rotate(-4deg);font-size:84px" data-in="15.95" data-fx="pop" data-d="0.3">Descartado</div>
</div>

<div class="sc light" data-s="16.55" data-e="22.0">
  <div class="ttl" data-in="16.68" data-d="0.25" style="font-size:100px">Y Paco <em>responde así:</em></div>
  ${review({ name: 'Antonio G.', ini: 'A', col: '#4d5863', n: 1, when: 'hace 2 días', text: '<span style="font-size:48px">Vino, cobró y al día siguiente seguía goteando.</span>', reply: `<div class="rp" data-in="17.2" data-fx="fade" data-d="0.35" style="font-size:46px"><u>Respuesta del propietario</u>Gracias por contarlo, Antonio. Siento que siga goteando. El sábado estaba en otra urgencia. Te llamo hoy y lo dejamos bien.</div>`, style: 'left:60px;right:60px;top:400px;padding:34px 40px' })}
  ${tag(18.35, 'Da las gracias', 1250)}${tag(19.35, 'No discute', 1340)}${tag(20.3, 'Ofrece una solución', 1430)}
  ${W(760, 1360, cast.paco('g_p', { w: 300, mouth: 'smile', brows: 'up', armL: 12, armR: -150 }))}
</div>

<div class="sc light" data-s="22.0" data-e="26.1">${K.frame(830, 980, 160, 200, '#e9b9a3')}${floor}
  <div class="ttl" data-in="22.12" data-d="0.25">Marta lo tiene <em>claro:</em></div>
  <div class="bub th" style="left:430px;top:540px;width:580px" data-in="23.55" data-fx="pop" data-d="0.3">«Si algo sale mal, <span data-in="24.81" data-fx="fade" data-d="0.2"><b style="color:#e2481b">este da la cara.</b>»</span></div>
  ${W(40, 760, cast.marta('h_m', { w: 440, mouth: 'big', brows: 'up', armL: 12, armR: 38, phone: true }))}
  <div class="wave" data-on="24.9" style="left:420px;top:1140px"></div>
  <div class="pill" style="left:500px;top:1180px" data-in="24.9" data-fx="pop" data-d="0.3"><i>${tickS(34)}</i>Llamando a Paco…</div>
</div>

<div class="sc light" data-s="26.1" data-e="30.05">${floor}
  <div class="dk"><div data-in="26.27" data-d="0.25">Una reseña mala <em>no te hunde.</em></div>
  <div data-in="28.38" data-d="0.25" style="margin-top:60px">Una mala respuesta, <em>sí.</em></div></div>
  ${W(90, 1080, cast.paco('i_p', { w: 330, mouth: 'big', brows: 'up', armL: 150, armR: -12 }), 'data-in="26.4" data-fx="left" data-d="0.35"')}
  ${W(640, 1080, cast.f2('i_f2', { w: 330, mouth: 'sad', brows: 'worry', armL: 8, armR: -8 }), 'data-in="28.5" data-fx="right" data-d="0.35"')}
</div>

<div class="sc acc" data-s="30.05" data-e="${T}">
  <div class="mid"><div class="h2" data-in="30.27" data-d="0.25">Guárdalo y revisa hoy <em>las tuyas.</em></div>
  <div class="chips">${['Gracias', 'Sin discutir', 'Solución'].map((c, i) => `<div data-in="${31.1 + i * 0.15}" data-fx="pop" data-d="0.25"><b>${i + 1}</b>${c}</div>`).join('')}</div></div>
  <div class="handle" data-in="31.8">@by.xperiencestudio</div>
</div>

<div class="sc light" data-s="40" data-e="41">${floor}
  <div class="ttl" data-in="40" style="font-size:112px">¿Por qué llama al de <em>1&nbsp;estrella?</em></div>
  <div class="rv" style="left:470px;top:600px;padding:30px 36px" data-in="40">${stars(1, 76)}</div>
  ${W(40, 760, cast.marta('cv_m', { w: 440, mouth: 'smile', brows: 'up', armL: 12, armR: 38, phone: true }))}
  <div class="q" style="left:820px;top:880px">?</div>
  <div class="stamp" style="left:84px;top:1450px;font-size:72px" data-in="40">Mira cómo responde</div>
</div>`,
  tick: K.tick({
    T, talk: { f_f2: [[14.45, 16.29]] },
    extra: `
    arm('c_m','armL',150,14,11); arm('c_m','armR',-150,14,11.5);
    arm('f_f2','armL',112,10,5); arm('f_f2','armR',-112,10,5);
    arm('g_p','armR',-150,12,8); arm('i_p','armL',150,14,8);
    $$('.zz').forEach((z,i)=>{const k=((t*0.7+i*0.5)%1); z.style.transform='translate('+(k*40)+'px,'+(-k*90)+'px)'; z.style.opacity=1-k;});
    const q=$('.q'); if(q) q.style.transform='translateY('+(S(t*2.4)*18)+'px) rotate('+(S(t*1.7)*10)+'deg)';
    `,
  }),
};
