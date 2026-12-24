/* Xu bay, dùng chung cho mọi game web (mẫu gốc: skill android-app-factory, templates/xu/coins.js). Không cần thư viện.
   Luật: mỗi lần được xu hay tiêu xu, người chơi phải nhìn thấy xu đi từ đâu tới đâu, và số trong ví chạy theo từng đồng.
     COINS.set({image: 'art/art_coin.webp', sound: (kind, i, n) => ...})   // kind: 'in' đồng rơi vào ví, 'out' đồng rơi vào món vừa mua
     const ms = COINS.move({purse, other, was: 150, now: 210})             // now > was: xu bay từ other vào ví. now < was: từ ví sang other
   purse: phần tử ví, có <img> đồng xu và <span> số. other: phần tử, DOMRect, hoặc bỏ trống (giữa màn hình). Trả về số mili giây tới lúc đồng cuối rơi xuống.
   Ví được chép một bản nổi lên trên mọi lớp phủ, nên thẻ đang mở hay màn hình vừa vẽ lại cũng không che mất. Trò chơi trừ, cộng xu và lưu TRƯỚC, hiệu ứng chỉ là hình: tắt trang giữa chừng không mất gì. */
window.COINS = (() => { 'use strict';
const o = {image: 'art/art_coin.webp', size: 36, z: 6, sound() {}, show: n => n.toLocaleString('en-US')}, picture = new Image(), TAU = Math.PI * 2, any = (a, b) => a + Math.random() * (b - a);
let flights = [], sparks = [], rings = [], up = null, paper = null, pen = null, going = false, before = 0, rang = 0;
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const box = e => !e ? {left: innerWidth / 2 - 20, top: innerHeight / 2 - 20, width: 40, height: 40} : e.getBoundingClientRect ? e.getBoundingClientRect() : e;
const middle = r => [r.left + r.width / 2, r.top + r.height / 2];
/** The purse once more, above every card; [shown] is the number that stands on it now. */
function raise(purse, was, now) {
  const r = box(purse), c = getComputedStyle(purse), k = r.height / parseFloat(c.height) || 1, e = purse.cloneNode(true); e.removeAttribute('id'); e.removeAttribute('data-a'); e.className = 'coins-up'; e.setAttribute('aria-hidden', 'true');
  e.style.cssText = `position:fixed;z-index:${o.z};margin:0;box-sizing:border-box;pointer-events:none;display:flex;align-items:center;direction:ltr;transform-origin:0 0;transform:scale(${k});transition:opacity .22s;` + ['height', 'padding', 'gap', 'border', 'borderRadius', 'background', 'boxShadow', 'color', 'font', 'fontWeight', 'letterSpacing'].map(p => `${p.replace(/[A-Z]/g, m => '-' + m.toLowerCase())}:${c[p]}`).join(';').replaceAll('"', "'");
  const img = purse.querySelector('img'), i = e.querySelector('img'), t = e.querySelector('span'), ic = img && getComputedStyle(img); if (i) { i.style.width = ic.width; i.style.height = ic.height; i.style.animation = 'none'; } document.body.append(e);
  t.textContent = o.show(now); let w = e.offsetWidth; t.textContent = o.show(was); w = Math.max(w, e.offsetWidth); e.style.minWidth = w + 'px'; w *= k; const right = r.left + r.width / 2 > innerWidth / 2;
  e.style.left = Math.max(2, right ? r.right - w : r.left) + 'px'; e.style.top = r.top + 'px'; purse.style.visibility = 'hidden'; const at = i ? middle(box(i)) : middle(box(e));
  return {e, i, t, purse, x: at[0], y: at[1], shown: was, end: 0, left: 0}; }
function lower(u) { clearTimeout(u.end); u.purse.style.visibility = ''; u.e.style.opacity = 0; setTimeout(() => u.e.remove(), 240); if (up === u) up = null; }
/** The sum itself, written beside the purse for a moment. */
function label(u, d) {
  const e = document.createElement('b'), r = box(u.e), low = r.top > innerHeight * .7, side = !!u.purse.closest('.card') || Math.abs(r.left + r.width / 2 - innerWidth / 2) < innerWidth * .16; e.textContent = (d > 0 ? '+' : '−') + o.show(Math.abs(d)); e.setAttribute('aria-hidden', 'true');
  e.style.cssText = `position:fixed;z-index:${o.z + 1};left:${side ? r.right + 42 : r.left + r.width / 2}px;top:${side ? r.top + r.height / 2 - 13 : low ? r.top - 30 : r.bottom + 4}px;font:${getComputedStyle(u.e).font};font-weight:900;font-size:22px;line-height:1;color:${d > 0 ? '#ffe14d' : '#ffd0c4'};-webkit-text-stroke:5px ${d > 0 ? '#8a4300' : '#8f1d18'};paint-order:stroke fill;pointer-events:none;direction:ltr;white-space:nowrap`;
  document.body.append(e); const y = side || low ? -1 : 1; e.animate([{transform: 'translate(-50%,0) scale(.4)', opacity: 0}, {transform: `translate(-50%,${y * 4}px) scale(1.15)`, opacity: 1, offset: .16}, {transform: `translate(-50%,${y * 6}px) scale(1)`, opacity: 1, offset: .74}, {transform: `translate(-50%,${y * 16}px) scale(1)`, opacity: 0}], {duration: 1300, easing: 'ease-out'}).onfinish = () => e.remove(); setTimeout(() => e.remove(), 1500); }
const bump = (e, s, ms) => e?.animate?.([{scale: 1}, {scale: s, offset: .35}, {scale: 1}], {duration: ms, easing: 'ease-out'});
function move({purse, other, was, now}) {
  const d = now - was; if (!d || !purse?.isConnected) return 0;
  if (up && up.purse !== purse && Math.hypot(box(purse).left - box(up.e).left, box(purse).top - box(up.e).top) > 60) { for (const f of flights) if (f.u === up) f.over = true; lower(up); }
  // A second sum on its way to the same purse goes on with the number that stands there.
  const u = up || (up = raise(purse, was, now)); clearTimeout(u.end); if (u.purse !== purse) { u.purse.style.visibility = ''; u.purse = purse; purse.style.visibility = 'hidden'; } label(u, d);
  const still = calm(), n = still ? 1 : Math.min(14, Math.max(5, Math.ceil(Math.abs(d) / 9))), r = box(other), [x, y] = middle(r), win = d > 0, begin = performance.now(), wide = Math.min(92, Math.max(46, innerWidth * .15)); u.left += n;
  for (let i = 0; i < n; i++) {
    const a = win ? -Math.PI / 2 + (i / (n - 1 || 1) - .5) * TAU * .82 + any(-.2, .2) : 0, q = any(.55, 1) * wide, from = win ? [x, y] : [u.x, u.y], rest = win ? [x + Math.cos(a) * q * 1.15, y + Math.sin(a) * q * .8] : from, to = win ? [u.x, u.y] : [x + any(-.22, .22) * r.width, y + any(-.18, .18) * r.height];
    const long = Math.hypot(to[0] - rest[0], to[1] - rest[1]) || 1, side = (i % 2 ? 1 : -1) * any(.1, .32) * Math.min(long, 420), mid = [(rest[0] + to[0]) / 2 - (to[1] - rest[1]) / long * side, (rest[1] + to[1]) / 2 + (to[0] - rest[0]) / long * side];
    flights.push({u, i, n, win, other, from, rest, mid, to, share: Math.round(d * (i + 1) / n) - Math.round(d * i / n), burst: still ? 0 : win ? 300 : 0, go: begin + (still ? 0 : win ? 380 + i * 46 : i * 40), at: begin + (win ? i * 12 : i * 40), ms: still ? 1 : win ? 430 : 480, spin: any(6, 11) * (i % 2 ? 1 : -1), tilt: any(-.35, .35), sway: any(0, TAU), last: 0, over: false, left: false}); }
  if (!going) { going = true; before = begin; requestAnimationFrame(frame); }
  const all = still ? 260 : (win ? 380 + (n - 1) * 46 + 430 : (n - 1) * 40 + 480); u.end = setTimeout(() => finish(u), all + 900); return all; }
/** Whatever has not been drawn (page in the background) is counted here. */
function finish(u) { for (const f of flights) if (f.u === u && !f.over) { f.over = true; if (f.win || !f.left) u.shown += f.share; } u.t.textContent = o.show(u.shown); if (up === u) lower(u); }
const smooth = k => k * k * (3 - 2 * k);
function star(x, y, s, turn, fill, alpha) { pen.save(); pen.translate(x, y); pen.rotate(turn); pen.globalAlpha = alpha; pen.fillStyle = fill; pen.beginPath(); pen.moveTo(0, -s); pen.quadraticCurveTo(0, 0, s, 0); pen.quadraticCurveTo(0, 0, 0, s); pen.quadraticCurveTo(0, 0, -s, 0); pen.quadraticCurveTo(0, 0, 0, -s); pen.fill(); pen.restore(); }
/** A coin that turns in the air: when it stands on its side the thick golden edge is seen. */
function token(x, y, s, turn, tilt) {
  const c = Math.cos(turn), w = Math.max(.05, Math.abs(c)), e = Math.sin(turn) * (c < 0 ? -1 : 1) * s * .13, a = s / 2 * w, b = s / 2; pen.save(); pen.translate(x, y); pen.rotate(tilt);
  pen.fillStyle = '#b96a08'; pen.beginPath(); pen.ellipse(e, 0, a, b * .97, 0, 0, TAU); pen.rect(Math.min(0, e), -b * .97, Math.abs(e), b * 1.94); pen.fill(); pen.fillStyle = '#f2a81d'; pen.beginPath(); pen.ellipse(e * .5, 0, a, b * .97, 0, 0, TAU); pen.fill();
  if (picture.complete && picture.naturalWidth) pen.drawImage(picture, -a, -b, a * 2, b * 2); else { pen.fillStyle = '#ffd23e'; pen.beginPath(); pen.ellipse(0, 0, a, b, 0, 0, TAU); pen.fill(); } pen.restore(); }
function land(f) {
  const u = f.u; f.over = true; u.left--; if (f.win) { u.shown += f.share; u.t.textContent = o.show(u.shown); bump(u.i, 1.38, 170); } else { const e = f.other?.isConnected ? f.other : null; if (f.i % 2 === 0) bump(e, 1.07, 170); }
  rings.push({x: f.to[0], y: f.to[1], t: 0}); for (let k = 0; k < 5; k++) { const a = any(0, TAU), v = any(50, 150); sparks.push({x: f.to[0], y: f.to[1], vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 0, life: any(.28, .5), s: any(4, 8), turn: any(0, 3)}); }
  const t = performance.now(); if (t - rang > 50) { rang = t; o.sound(f.win ? 'in' : 'out', f.i, f.n); } }
function frame() {
  const now = performance.now(), dt = Math.min(.05, (now - before) / 1000), D = Math.min(devicePixelRatio || 1, 2), W = innerWidth, H = innerHeight; before = now;
  if (!paper) { paper = document.createElement('canvas'); paper.setAttribute('aria-hidden', 'true'); paper.style.cssText = `position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:${o.z + 1}`; pen = paper.getContext('2d'); document.body.append(paper); }
  if (paper.width !== Math.round(W * D) || paper.height !== Math.round(H * D)) { paper.width = Math.round(W * D); paper.height = Math.round(H * D); } pen.setTransform(D, 0, 0, D, 0, 0); pen.clearRect(0, 0, W, H);
  for (const f of flights) { if (f.over || now < f.at) continue;
    if (!f.left) { f.left = true; if (!f.win) { f.u.shown += f.share; f.u.t.textContent = o.show(f.u.shown); bump(f.u.i, .8, 150); } }
    const k = (now - f.go) / f.ms, born = Math.min(1, (now - f.at) / 130); if (k >= 1) { land(f); continue; } let x, y, s = o.size;
    if (k <= 0) { const b = f.burst ? 1 - (1 - Math.min(1, (now - f.at) / f.burst)) ** 3 : 1; x = f.from[0] + (f.rest[0] - f.from[0]) * b; y = f.from[1] + (f.rest[1] - f.from[1]) * b + Math.sin(now / 160 + f.sway) * 3 * b; s *= .35 + .75 * born; }
    else { const e = f.win ? k * k * (.1 + .9 * k) : smooth(k), g = 1 - e; x = g * g * f.rest[0] + 2 * g * e * f.mid[0] + e * e * f.to[0]; y = g * g * f.rest[1] + 2 * g * e * f.mid[1] + e * e * f.to[1]; s *= f.win ? 1.1 - .3 * e : .78 + .32 * Math.sin(Math.min(1, k * 1.15) * Math.PI); }
    if (k > 0 && now - f.last > 42) { f.last = now; sparks.push({x: x + any(-5, 5), y: y + any(-5, 5), vx: any(-14, 14), vy: any(-6, 26), t: 0, life: any(.3, .55), s: any(3, 6.5), turn: any(0, 3)}); }
    token(x, y, s, now / 1000 * f.spin + f.sway, f.tilt); }
  for (const p of sparks) { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; const k = p.t / p.life; if (k < 1) star(p.x, p.y, p.s * Math.sin(Math.min(1, k * 1.4 + .25) * Math.PI * .9), p.turn + k * 2, k < .5 ? '#fffbe0' : '#ffe27a', 1 - k * k); }
  for (const r of rings) { r.t += dt / .32; if (r.t < 1) { pen.globalAlpha = (1 - r.t) * .8; pen.strokeStyle = '#ffe58a'; pen.lineWidth = 4 * (1 - r.t) + .5; pen.beginPath(); pen.arc(r.x, r.y, 12 + 18 * r.t, 0, TAU); pen.stroke(); pen.globalAlpha = 1; } }
  flights = flights.filter(f => !f.over); sparks = sparks.filter(p => p.t < p.life); rings = rings.filter(r => r.t < 1);
  if (flights.length || sparks.length || rings.length) requestAnimationFrame(frame); else { going = false; paper.remove(); paper = null; } }
return {move, set(x) { Object.assign(o, x); picture.src = o.image; picture.decode?.().catch(() => {}); return this; }, /** The page changes: the raised purse goes at once. */ done() { const u = up; if (u) { finish(u); u.e.remove(); } }, /** Coins are still on their way. */ get busy() { return flights.length > 0; }};
})();
