// Piezas comunes de los reels: decorados, tarjetas de reseña, móvil y animación base.
// Úsalas junto a chars.js (cast) para que todo se vea igual cada semana.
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
  ${extra}
}`;

module.exports = { ACC, INK, stars, tickS, crossS, floor, W, flip, review, kitchen, cal, frame, win, css, tick };
