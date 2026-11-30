// Episodio 4 · Paco recibe su primera reseña de 1 estrella (punto de vista del profesional)
const { cast, char } = require('./chars');
const K = require('./escenas');
const { stars, tickS, floor, W, review } = K;
const T = 33.9;
const ant = { name: 'Antonio G.', ini: 'A', col: '#4d5863', n: 1 };
const line = (t, n, txt) => `<span class="ln" data-in="${t}" data-fx="fade" data-d="0.3"><b>${n}</b>${txt} </span>`;

module.exports = {
  name: 'lunes-reel', duration: T, coverAt: 40.5, audio: 'audio/paco-b.mp3',
  stills: [1.5, 4.6, 7.9, 11.0, 12.2, 14.2, 16.5, 19.2, 22.0, 25.0, 27.5, 29.8, 32.5, 40.5],
  css: K.css + `
  .badge{position:absolute;right:84px;top:620px;width:420px;background:#fff;border-radius:40px;padding:34px 30px;text-align:center;box-shadow:0 8px 0 #d3c9b8;z-index:5}
  .badge b{display:block;font-size:150px;font-weight:700;letter-spacing:-.05em;line-height:1}
  .badge span{display:block;font-size:36px;color:#8a8378;margin-top:10px}
  .ln{display:inline}.ln b{display:inline-flex;width:46px;height:46px;border-radius:50%;background:#e2481b;color:#fff;font-size:28px;font-weight:700;align-items:center;justify-content:center;margin-right:10px;vertical-align:4px}
  .step{position:absolute;left:84px;display:flex;align-items:center;gap:24px;font-size:56px;font-weight:600;letter-spacing:-.035em;z-index:6}
  .step i{width:84px;height:84px;border-radius:24px;background:#e2481b;color:#fff;font-style:normal;font-size:52px;font-weight:700;display:flex;align-items:center;justify-content:center;flex:none}
  .breath{position:absolute;left:540px;top:1000px;width:10px;height:10px;border-radius:50%;background:#e2481b;opacity:.12}
  .eye{position:absolute;width:92px;height:56px;border-radius:50%;background:#fff;border:6px solid #17130a;z-index:6;display:flex;align-items:center;justify-content:center}
  .eye i{width:28px;height:28px;border-radius:50%;background:#17130a}
  .strike{position:absolute;left:84px;top:650px;width:0;height:10px;background:#e2481b;z-index:7;border-radius:5px}
  `,
  body: `
<div class="sc light" data-s="0" data-e="3.1">${K.win(640, 1010)}${floor}
  <div class="ttl" data-in="0" data-d="0.25">Paco tiene <em>23 reseñas</em> de cinco estrellas.</div>
  ${W(40, 740, cast.paco('p1', { w: 440, mouth: 'big', brows: 'up', armL: 150, armR: -150 }))}
  <div class="badge" data-in="0.9" data-fx="pop" data-d="0.35">${stars(5, 64)}<b>23</b><span>reseñas</span></div>
  <div class="spark" style="left:520px;top:700px">✦</div><div class="spark" style="left:980px;top:1080px;font-size:60px">✦</div><div class="spark" style="left:60px;top:680px;font-size:56px">✦</div>
</div>

<div class="sc light" data-s="3.1" data-e="5.3">${floor}
  <div class="ttl" data-in="3.15" data-d="0.25">Y hoy le llega la primera <em>de una.</em></div>
  <div class="noti" id="noti" style="left:84px;right:84px;top:600px" data-in="4.25" data-fx="pop" data-d="0.3"><i><svg width="76" height="76" viewBox="0 0 24 24"><path d="M12 1.8l3.1 6.6 7.1.8-5.3 4.9 1.5 7.1L12 17.6l-6.4 3.6 1.5-7.1L1.8 9.2l7.1-.8z" fill="#fff"/></svg></i><div><span>Nueva reseña · Antonio G.</span>${stars(1, 84)}</div></div>
  ${W(300, 760, cast.paco('p2', { w: 440, mouth: 'o', brows: 'worry', armL: 10, armR: 38, phone: true }))}
  <div class="wave" data-on="4.3" style="left:760px;top:700px"></div>
</div>

<div class="sc light" data-s="5.3" data-e="8.85">${floor}
  ${review({ ...ant, style: 'left:70px;right:70px;top:300px', text: `<span data-in="5.43" data-fx="fade" data-d="0.2">«Vino,</span> <span data-in="6.07" data-fx="fade" data-d="0.2">cobró</span> <span data-in="6.68" data-fx="fade" data-d="0.5">y al día siguiente seguía goteando.»</span>` })}
  ${W(560, 860, cast.paco('p3', { w: 420, mouth: 'sad', brows: 'worry', armL: 10, armR: 38, phone: true }))}
  <div class="bub th" style="left:120px;top:1000px;font-size:120px;padding:10px 44px 24px" data-in="7.6" data-fx="pop" data-d="0.3">…</div>
</div>

<div class="sc light" data-s="8.85" data-e="12.6">${floor}
  <div class="ttl" data-in="9.03" data-d="0.25">Su primer impulso: <span data-in="10.31" data-fx="fade" data-d="0.2"><em>contestar en caliente.</em></span></div>
  <div class="field" style="left:84px;right:84px;top:540px;min-height:220px"><span data-in="10.2" data-fx="type" data-d="1.5">¡Eso es mentira! Yo lo dejé perfecto y encima…</span></div>
  <div class="strike" id="strike"></div>
  ${W(80, 900, cast.paco('p4', { w: 440, mouth: 'wavy', brows: 'angry', armL: 10, armR: 38, phone: true }))}
  <div class="puff" data-on="9.2" data-off="11.9" style="left:250px;top:930px"></div><div class="puff" data-on="9.2" data-off="11.9" style="left:340px;top:920px"></div><div class="puff" data-on="9.2" data-off="11.9" style="left:190px;top:950px"></div>
  <div class="stamp" style="left:560px;top:1080px;font-size:120px;padding:6px 44px" data-in="11.89" data-fx="pop" data-d="0.3">ERROR</div>
</div>

<div class="sc light" data-s="12.6" data-e="15.05">${floor}
  <div class="breath" id="breath"></div>
  <div class="ttl" data-in="12.75" data-d="0.25">Respira…</div>
  <div class="ttl" style="top:370px" data-in="13.79" data-d="0.25"><em>y contesta así:</em></div>
  ${W(320, 760, cast.paco('p5', { w: 440, mouth: 'smile', brows: 'flat', armL: 20, armR: -20 }), 'data-closed="12.6,13.75"')}
</div>

<div class="sc light" data-s="15.05" data-e="25.95">
  ${[['1', 'Da las gracias', 15.24], ['2', 'Reconoce, sin discutir', 17.24], ['3', 'Explica en una frase', 20.43], ['4', 'Solución por privado', 22.82]].map((s, i) => `<div class="step" style="top:${236 + i * 108}px" data-in="${s[2]}" data-fx="left" data-d="0.3"><i>${s[0]}</i>${s[1]}</div>`).join('')}
  ${review({ ...ant, when: 'hace 1 h', style: 'left:60px;right:60px;top:690px;padding:34px 40px', text: '<span style="font-size:44px;color:#8a8378">«Vino, cobró y al día siguiente seguía goteando.»</span>', reply: `<div class="rp" style="font-size:52px;min-height:430px"><u>Respuesta del propietario</u>${line(15.89, 1, 'Gracias por contarlo, Antonio.')}${line(17.93, 2, 'Siento que siga goteando.')}${line(21.06, 3, 'El sábado estaba en otra urgencia.')}${line(23.62, 4, 'Te llamo hoy y lo dejamos bien.')}</div>` })}
  ${W(760, 1400, cast.paco('p6', { w: 300, mouth: 'smile', brows: 'up', armL: 10, armR: -150 }))}
</div>

<div class="sc light" data-s="25.95" data-e="30.65">${floor}
  <div data-in="28.4" data-fx="out" data-d="0.2"><div class="ttl" data-in="26.12" data-d="0.25" style="font-size:100px">Esa respuesta no es solo para <em>Antonio.</em></div></div>
  <div class="ttl" data-in="28.58" data-d="0.25" style="font-size:100px">Es para todos los que <em>vienen detrás.</em></div>
  <div class="rv" style="left:84px;right:84px;top:560px;padding:26px 34px" data-in="26.3" data-d="0.3"><div style="display:flex;align-items:center;gap:20px;font-size:38px;font-weight:600">${stars(1, 40)}<span style="color:#8a8378;font-weight:500">Antonio G.</span></div><div class="rp" style="margin-top:16px;font-size:38px;padding:20px 26px"><u>Respuesta del propietario</u>Gracias por contarlo, Antonio. Siento que siga goteando…</div></div>
  <div data-in="28.4" data-fx="out" data-d="0.2">${W(330, 820, cast.antonio('qa', { w: 400, mouth: 'flat', brows: 'flat', armL: 10, armR: 38, phone: true }), 'data-in="26.2" data-fx="up" data-d="0.35"')}</div>
  ${[['marta', 30], ['lucia', 280], ['carmen', 530], ['cli', 780]].map((c, i) => W(c[1], 1010, (cast[c[0]] || ((id, o) => char({ id, skin: '#e2b089', shirt: '#6f7d8c', hair: '#6b4a2f', style: 'short', ...o })))('q' + i, { w: 260, mouth: 'smile', brows: 'up', armL: 10, armR: 38, phone: true }), `data-in="${28.7 + i * 0.18}" data-fx="right" data-d="0.35"`)).join('')}
  ${[30, 280, 530, 780].map((x, i) => `<div class="eye" style="left:${x + 84}px;top:930px" data-in="${29.1 + i * 0.18}" data-fx="pop" data-d="0.25"><i></i></div>`).join('')}
</div>

<div class="sc acc" data-s="30.65" data-e="${T}">
  <div class="mid"><div class="h2" data-in="30.83" data-d="0.25">Guárdalo para cuando te llegue <em>la tuya.</em></div>
  <div class="chips">${['Gracias', 'Reconoce', 'Explica', 'Solución'].map((c, i) => `<div data-in="${31.3 + i * 0.15}" data-fx="pop" data-d="0.25"><b>${i + 1}</b>${c}</div>`).join('')}</div></div>
  <div class="handle" data-in="31.9">@by.xperiencestudio</div>
</div>

<div class="sc light" data-s="40" data-e="41">${floor}
  <div class="ttl" data-in="40" style="top:250px;font-size:116px">Te dejan una reseña de <em>1&nbsp;estrella.</em></div>
  <div class="noti" style="left:84px;right:84px;top:640px" data-in="40"><i><svg width="76" height="76" viewBox="0 0 24 24"><path d="M12 1.8l3.1 6.6 7.1.8-5.3 4.9 1.5 7.1L12 17.6l-6.4 3.6 1.5-7.1L1.8 9.2l7.1-.8z" fill="#fff"/></svg></i><div><span>Nueva reseña</span>${stars(1, 84)}</div></div>
  ${W(330, 820, cast.paco('pc', { w: 420, mouth: 'o', brows: 'worry', armL: 10, armR: 38, phone: true }))}
  <div class="stamp" style="left:84px;top:1450px;font-size:76px" data-in="40">¿Qué contestas?</div>
</div>`,
  tick: K.tick({
    T, talk: {},
    extra: `
    arm('p1','armL',150,14,9); arm('p1','armR',-150,14,9.5);
    const n=$('#noti'); if(n&&t>4.4&&t<5.2){n.style.transform='rotate('+(S(t*60)*2.5)+'deg)';}
    arm('p4','armR',38,4,22);
    const st=$('#strike'); if(st){const k=eo(cl((t-11.9)/0.3)); st.style.width=(k*912)+'px';}
    const br=$('#breath'); if(br){const k=0.5-0.5*Math.cos((t-12.6)*2.6); const r=200+k*260; br.style.width=br.style.height=(r*2)+'px'; br.style.marginLeft=br.style.marginTop=(-r)+'px';}
    arm('p6','armR',-150,12,8);
    `,
  }),
};
