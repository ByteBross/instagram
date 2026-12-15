// Episodio 8 · Lucía dejó plantada a Carmen (punto de vista de la clienta)
const { cast } = require('./chars');
const K = require('./escenas');
const { tickS, crossS, floor, W } = K;
const T = 33.6;
const tag = (t, txt, l, top, no = false, extra = '') => `<div class="tag${no ? ' no' : ''}" style="left:${l}px;top:${top}px;${extra}" data-in="${t}" data-fx="pop" data-d="0.25">${no ? crossS(28) : tickS(28)}${txt}</div>`;
const calI = (l, t, day, icon, attrs = '') => `<div class="cal" style="left:${l}px;top:${t}px" ${attrs}><u>${day}</u><b style="display:flex;align-items:center;justify-content:center;height:168px">${icon}</b></div>`;
const home = `${K.win(700, 620)}${floor}`;

module.exports = {
  name: 'miercoles-reel', duration: T, coverAt: 40.5, audio: 'audio/lucia-planton.mp3',
  stills: [1.0, 2.5, 5.2, 7.5, 9.6, 11.6, 13.4, 16.0, 18.4, 21.0, 22.9, 25.0, 26.8, 28.8, 31.0, 40.5],
  css: K.css + `
  .big1{position:absolute;left:84px;right:84px;background:#fff;border-radius:40px;box-shadow:0 8px 0 #d3c9b8;padding:30px 40px;z-index:5}
  .big1 u{display:block;text-decoration:none;font-size:32px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#e2481b}
  .big1 b{display:block;font-size:84px;font-weight:700;letter-spacing:-.04em;margin-top:6px}
  .big1 span{display:block;font-size:46px;color:#4d4740;font-weight:500;margin-top:2px}
  .cmp{display:flex;flex-direction:column;gap:26px;margin-top:56px}
  .cmp div{display:flex;align-items:center;gap:24px;font-size:52px;font-weight:500;letter-spacing:-.02em;line-height:1.15;border-radius:36px;padding:28px 34px}
  .cmp .bad{background:#1f1c18;color:#8f887c;text-decoration:line-through;text-decoration-color:#e2481b;text-decoration-thickness:6px}
  .cmp .good{background:#fbfaf8;color:#17130a}
  .cmp i{width:72px;height:72px;border-radius:50%;flex:none;display:flex;align-items:center;justify-content:center}
  .cmp .bad i{background:#4d4740}.cmp .good i{background:#e2481b}
  .clk2{position:absolute;width:200px;height:200px;border-radius:50%;background:#fff;border:14px solid #17130a;z-index:3}
  .clk2 i{position:absolute;left:50%;bottom:50%;width:12px;margin-left:-6px;border-radius:6px;background:#17130a;transform-origin:50% 100%}
  .clk2 .hh{height:50px}.clk2 .mm{height:74px;width:10px;margin-left:-5px;background:#e2481b}
  .clk2 b{position:absolute;left:50%;top:50%;width:22px;height:22px;margin:-11px;border-radius:50%;background:#17130a}
  .clk2 span{position:absolute;left:50%;top:100%;transform:translateX(-50%);margin-top:26px;font-size:44px;font-weight:700;white-space:nowrap;color:#17130a}
  `,
  body: `
<div class="sc light" data-s="0" data-e="2.9">${home}
  <div class="ttl" data-in="0" data-d="0.25">Lucía dejó <em>plantada</em> a Carmen.</div>
  <div class="big1" style="top:560px;right:430px" data-in="0.3" data-fx="left" data-d="0.3"><u>Sábado</u><b>11:00</b><span>Peluquería Carmen</span></div>
  <div class="stamp" style="left:120px;top:830px;transform:rotate(-6deg)" data-in="1.7" data-fx="pop" data-d="0.3">Plantón</div>
  ${W(600, 820, cast.lucia('a_lu', { w: 440, mouth: 'smile', brows: 'flat', armL: 10, armR: 38, phone: true }))}
  ${K.gift(380, 1250, 170, '#17130a', '#e2481b', -6)}${K.gift(200, 1290, 140, '#e2481b', '#fbfaf8', 5)}
</div>

<div class="sc light" data-s="2.9" data-e="7.95">${floor}
  <div class="ttl" data-in="2.96" data-d="0.25">No fue <em>por mala.</em></div>
  ${tag(4.5, 'Cena de empresa', 84, 560, false, 'font-size:46px')}
  ${tag(5.12, 'Regalos', 620, 640, false, 'font-size:46px')}
  ${tag(5.92, 'Festival del cole', 140, 780, false, 'font-size:46px')}
  ${W(330, 820, cast.lucia('b_lu', { w: 440, mouth: 'o', brows: 'worry', armL: 150, armR: -150 }))}
  ${K.gift(110, 1230, 170, '#17130a', '#e2481b', -6)}${K.gift(780, 1250, 150, '#e2481b', '#fbfaf8', 8)}${K.gift(830, 1130, 110, '#5e7a6a', '#fbfaf8', -4)}
  <div class="stamp" style="left:250px;top:1440px;transform:rotate(-3deg)" data-in="7.04" data-fx="pop" data-d="0.3">Se le olvidó</div>
</div>

<div class="sc light" data-s="7.95" data-e="12.3">${floor}
  <div class="ttl" data-in="8.0" data-d="0.25" style="font-size:100px">Le da tanta vergüenza…</div>
  <div class="ttl" style="top:470px;font-size:100px" data-in="10.9" data-d="0.25"><em>que ni escribe.</em></div>
  <div class="clk2" id="c_clk" style="left:800px;top:640px"><i class="hh"></i><i class="mm"></i><b></b><span>13:05</span></div>
  <div class="field" style="left:84px;right:330px;top:660px;min-height:150px"><div data-in="10.7" data-fx="out" data-d="0.2"><span data-in="9.0" data-fx="type" data-d="1.3">Perdona, Carmen, se me ha…</span></div></div>
  ${W(300, 860, cast.lucia('c_lu', { w: 440, mouth: 'sad', brows: 'worry', armL: 10, armR: 38, phone: true }))}
</div>

<div class="sc light" data-s="12.3" data-e="14.26">${home}
  <div class="think" style="left:110px;top:430px" data-in="12.9" data-fx="pop" data-d="0.3">«Ya no vuelvo…»<i style="width:60px;height:60px;left:340px;bottom:-80px"></i><i style="width:34px;height:34px;left:380px;bottom:-130px"></i></div>
  ${W(300, 820, cast.lucia('d_lu', { w: 460, mouth: 'flat', brows: 'worry', armL: 10, armR: 10 }))}
</div>

<div class="sc light" data-s="14.26" data-e="21.72">
  <div class="ttl" data-in="14.3" data-d="0.25" style="font-size:100px">Pero entonces le llega <em>esto:</em></div>
  <div class="phone" style="left:84px;top:500px;width:800px;height:840px" data-in="14.5" data-d="0.3"><div class="scr">
    <div class="bar2"><span class="av" style="background:#e2481b">C</span>Peluquería Carmen</div>
    <div class="chat">
      <div class="day" data-in="15.4" data-fx="fade" data-d="0.2">Sábado · 13:10</div>
      <div class="b them" data-in="16.4" data-fx="left" data-d="0.25">Hola, Lucía 👋<i>13:10</i></div>
      <div class="b them" data-in="17.36" data-fx="left" data-d="0.25">Hoy te esperaba a las 11. ¿Todo bien?<i>13:10</i></div>
      <div class="b them" data-in="19.8" data-fx="left" data-d="0.25">Si quieres, te busco otro hueco 😊<i>13:10</i></div>
    </div></div></div>
  ${tag(20.6, 'Sin reproches', 560, 450)}
  ${W(780, 1060, cast.lucia('e_lu', { w: 300, mouth: 'o', brows: 'up', armL: 10, armR: 38, phone: true }))}
</div>

<div class="sc light" data-s="21.72" data-e="23.92">${home}
  <div class="ttl" data-in="21.76" data-d="0.25" style="font-size:100px">Y pide cita <em>para el martes.</em></div>
  ${calI(110, 560, 'MARTES', tickS(110, '#e2481b'), 'data-in="22.5" data-fx="pop" data-d="0.3"')}
  ${W(470, 800, cast.lucia('f_lu', { w: 460, mouth: 'big', brows: 'up', armL: 150, armR: 38, phone: true }))}
  <div class="spark" style="left:400px;top:800px">✦</div><div class="spark" style="left:960px;top:1000px;font-size:60px">✦</div>
</div>

<div class="sc dark" data-s="23.92" data-e="27.12">
  <div class="mid"><div class="h2" data-in="24.0" data-d="0.25">Si alguien te falla, <em>no le riñas.</em></div>
  <div class="h2" style="margin-top:20px" data-in="26.2" data-d="0.25">Escríbele.</div>
  <div class="cmp"><div class="bad" data-in="25.2" data-fx="left" data-d="0.3"><i>${crossS(36)}</i>¿Otra vez? Me dejaste plantada.</div>
  <div class="good" data-in="26.3" data-fx="left" data-d="0.3"><i>${tickS(36)}</i>¿Todo bien? Te busco otro hueco.</div></div></div>
</div>

<div class="sc light" data-s="27.12" data-e="29.6">${K.salon('h', { client: cast.lucia('h_lu', { w: 400, cape: '#ffffff', mouth: 'big', brows: 'up' }), carmen: { mouth: 'big', brows: 'up' } })}
  <div class="ttl" data-in="27.2" data-d="0.25" style="font-size:100px">Recuperas la cita…</div>
  <div class="ttl" style="top:360px;font-size:100px" data-in="28.5" data-d="0.25"><em>y la clienta.</em></div>
  <div class="spark" style="left:520px;top:720px">✦</div>
</div>

<div class="sc acc" data-s="29.6" data-e="${T}">
  <div class="mid"><div class="h2" data-in="29.65" data-d="0.25">Cópialo para <em>el próximo plantón.</em></div>
  <div class="copy" data-in="30.1" data-d="0.3"><small>El mismo día · sin reproches</small>Hola, <u>[nombre]</u>. Hoy te esperaba a las <u>[hora]</u>. ¿Todo bien? Si quieres, te busco otro hueco 😊</div></div>
  <div class="handle" data-in="30.8" style="bottom:430px">@by.xperiencestudio</div>
</div>

<div class="sc light" data-s="40" data-e="41">${home}
  <div class="ttl" data-in="40" style="font-size:104px">Faltó a su cita… <em>y casi no vuelve.</em></div>
  <div class="stamp" style="left:110px;top:760px;transform:rotate(-6deg)" data-in="40">Plantón</div>
  ${W(330, 860, cast.lucia('cv_lu', { w: 460, mouth: 'sad', brows: 'worry', armL: 10, armR: 38, phone: true }))}
  ${K.gift(110, 1250, 170, '#17130a', '#e2481b', -6)}${K.gift(800, 1270, 140, '#e2481b', '#fbfaf8', 6)}
</div>`,
  tick: K.tick({
    T, talk: {},
    extra: `
    rot('#hca .armR', -62+S(t*9)*9); const sc=$('#hca .sci'); if(sc) sc.style.transform='scaleX('+(0.55+0.45*Math.abs(S(t*9)))+')';
    arm('b_lu','armL',150,18,7); arm('b_lu','armR',-150,18,7.6);
    arm('a_lu','armR',38,4,6); arm('c_lu','armR',38,5,18); arm('e_lu','armR',38,4,6);
    arm('f_lu','armL',150,14,9);
    const ck=$('#c_clk'); if(ck){ck.querySelector('.hh').style.transform='rotate('+(13.08*30)+'deg)'; ck.querySelector('.mm').style.transform='rotate('+(30+ (t-7.95)*8)+'deg)';}
    `,
  }),
};
