// Everything around the scene in the browser: the same screens as the Android app (HomeScreen.kt, PlayScreen.kt, Sheets.kt), built from its pictures, words and signs.
// data.js (made by tools/build_web.py) brings KEYS, LANGS, ICONS, STORE, ADS, VERSION and BUILD. The game itself answers through window.bdj (web Main.kt).
// Saving, language, sound, videos, sharing: whatever differs between our site and the game portals is asked of window.PORTAL (web/nen_tang), never decided here.
(() => { 'use strict';
const $ = (s, r = document) => r.querySelector(s), el = id => document.getElementById(id), ui = el('ui'), veil = el('veil');
const MODES = ['picture', 'loop', 'tangle', 'sort'], ART = {HOOK: 'hook', SHUFFLE: 'shuffle', UNDO: 'undo', HINT: 'bulb'};
// The twelve colors of the wool, in the order of the game.
const WOOL = ['#e23a46', '#ff8826', '#ffcb34', '#34ac54', '#26becd', '#3062de', '#884ed6', '#ff84ba', '#8c5838', '#f8eede', '#383c54', '#aada4a'];
const P = window.PORTAL, {query, box, own, touch} = P, {apple, installed: standalone} = own ? A2HS : {apple: false, installed: true}, android = own && /Android/i.test(navigator.userAgent), page = document.documentElement;
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'})[c]);
const today = () => { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000); };
let words = {}, lang = 'en', h = null, S = null, screen = '', sheet = '', mode = 'picture', levels = 'picture', intro = null, party = 0, day = null, owed = 0, fresh = null, offered = false, asked = 0, install = null, last = '', busy = false, calm = 0; page.classList.toggle('touch', touch);

// ---- words ----------------------------------------------------------------------------------------------------------------
const T = (k, ...a) => (words[k] ?? k).replace(/%(\d)\$[sd]/g, (_, i) => a[i - 1] ?? '');
/** The best language for the browser, or for the portal: exact, then the same tongue; Chinese by its script. */
function guess() {
  const have = LANGS.map(l => l[0]); for (const raw of P.language ? [P.language] : navigator.languages || [navigator.language || 'en']) {
    const t = raw.replace('_', '-'), b = t.split('-')[0].toLowerCase(), as = {tl: 'fil', iw: 'he', in: 'id'}[b] || b; const hit = have.find(x => x.toLowerCase() === t.toLowerCase()); if (hit) return hit;
    if (b === 'zh') return /hant|tw|hk|mo/i.test(t) ? 'zh-TW' : 'zh-CN'; if (b === 'sr' && /latn/i.test(t)) return 'sr-Latn'; if (have.includes(as)) return as;
  } return 'en'; }
async function speak(tag) {
  // Mạng yếu: xin lại tệp chữ vài lần rồi mới về tiếng Anh; đang chơi mà đổi tiếng không được thì giữ tiếng cũ.
  const bring = async (l, n) => { for (;;) try { const r = await fetch(`words/${l}.json`); if (!r.ok) throw r.status; return await r.json(); } catch (e) { if (--n < 1) throw e; await new Promise(d => setTimeout(d, 1200)); } };
  const was = lang, old = Object.keys(words).length; lang = tag && LANGS.some(l => l[0] === tag) ? tag : guess(); let list; try { list = await bring(lang, 4); } catch { if (old) { lang = was; return; } lang = 'en'; list = await bring('en', 40); }
  words = Object.fromEntries(KEYS.map((k, i) => [k, list[i]])); document.documentElement.lang = lang; document.documentElement.dir = /^(ar|ur|he)$/.test(lang) ? 'rtl' : 'ltr'; $('#load b').textContent = T('app_name'); document.title = T('app_name') + ' – ' + T('mode_picture') + ', ' + T('mode_sort'); }

// ---- pieces ---------------------------------------------------------------------------------------------------------------
const icon = n => { const [line, fill, pen] = ICONS[n]; const e = `<g class="e" stroke-linecap="round" stroke-linejoin="round">${fill ? `<path d="${fill}" stroke-width="3.4"/>` : ''}${line ? `<path d="${line}" stroke-width="${pen + 3.2}"/>` : ''}</g>`; return `<svg class="i${n === 'BACK' ? ' turn' : ''}" viewBox="0 0 24 24" aria-hidden="true">${e}<g stroke-linecap="round" stroke-linejoin="round">${fill ? `<path d="${fill}" fill="currentColor" fill-rule="evenodd" stroke="currentColor" stroke-width=".8"/>` : ''}${line ? `<path d="${line}" fill="none" stroke="currentColor" stroke-width="${pen}"/>` : ''}</g></svg>`; };
const art = (n, c = '') => `<img src="art/${n}.webp" alt=""${c ? ` class="${c}"` : ''}>`, title = (t, tag = 'span', c = '') => `<${tag} class="t ${c}" data-fit>${esc(t)}</${tag}>`;
const button = (act, inside, c, name, v) => `<button class="b ${c}" data-a="${act}"${v != null ? ` data-v="${esc(v)}"` : ''}${name ? ` aria-label="${esc(name)}" title="${esc(name)}"` : ''}><span>${inside}</span></button>`;
const wide = (act, text, c = '', {i, a, tail, v} = {}) => button(act, (i ? icon(i).replace('viewBox', 'style="color:#fff" viewBox') : '') + (a ? art(a) : '') + title(text) + (tail != null ? `<span class="t" dir="ltr">${tail}</span>` : ''), 'w ' + c, '', v);
/** Google Play: always there on Android phones, pale until the game is in the store; elsewhere only once it is. */
const market = c => STORE || android ? wide('open', T('web_store'), 'blue ' + c + (STORE ? '' : ' off'), {i: 'PLAY', v: STORE}).replace('<button', STORE ? '<button' : '<button disabled') : '';
const sign = (act, i, name, c = 'blue', v) => button(act, icon(i).replace('viewBox', 'style="color:#fff" viewBox'), 's ' + c, name, v);
const purse = n => `<div class="purse coins">${art('art_coin')}<span>${n.toLocaleString('en-US')}</span></div>`, prize = p => `<span class="prize">${art('art_coin')}+${p.coins}${p.tool ? ` ${art('art_' + ART[p.tool])}×${p.count}` : ''}</span>`;
const dots = (n, c = '') => { const on = n ? (n - 1) % 7 + 1 : 0; return `<div class="dots ${c}">${[1, 2, 3, 4, 5, 6, 7].map(i => `<i${i <= on ? ' class="on"' : ''}></i>`).join('')}${art('art_ticket')}</div>`; };
const card = (head, body, {c = '', close = 'close', k = ''} = {}) => `<section class="card ${k}" role="dialog" aria-modal="true" aria-label="${esc(head)}">${title(head, 'h2', c)}${close ? sign(close, 'CLOSE', T('close'), 'red') : ''}<div>${body}</div></section>`;
/** One knitted row of the scarf, a stripe for every color in the order in which it was finished. */
const knit = row => `<div class="knit" aria-hidden="true">${[...row].map(c => `<i style="--c:${WOOL[c.charCodeAt(0) - 97]}"></i>`).join('')}</div>`;
/** Lettering that is too wide for its place gets smaller; the name of a way to play would rather take a second line than become too small to read. */
function fit(root) { for (const e of root.querySelectorAll('[data-fit]')) { e.style.fontSize = ''; e.classList.remove('rows'); let s = parseFloat(getComputedStyle(e).fontSize); const full = s, least = s * .55, name = e.matches('.menu .mode .t'); const head = e.tagName === 'H2', p = head ? e : e.parentElement, line = document.createRange(); line.selectNodeContents(e);
  const wide = () => line.getBoundingClientRect().width / e.getBoundingClientRect().width * e.offsetWidth > e.clientWidth - 32;   // chữ canh giữa tràn đều hai bên nên scrollWidth không thấy
  const tall = () => name && e.classList.contains('rows') && new Set([...line.getClientRects()].map(r => Math.round(r.top))).size > 2;
  while (s > least && (head && wide() || tall() || e.scrollWidth > e.clientWidth + 1 && e.clientWidth || p.scrollWidth > p.clientWidth + 1)) { s -= 1; e.style.fontSize = s + 'px'; if (name && s < full * .72 && !e.classList.contains('rows') && /\s/.test(e.textContent)) { e.classList.add('rows'); s = full * .85; e.style.fontSize = s + 'px'; } } } }
let toastAt = 0; function say(k, v) { const t = el('toast'); t.textContent = T(k, v); t.classList.add('on'); clearTimeout(toastAt); toastAt = setTimeout(() => t.classList.remove('on'), 2300); }
const flag = (k, d) => bdj.flag(k, d);

// ---- sound ----------------------------------------------------------------------------------------------------------------
const NAMES = 'tap send pull done twist park drop basket land peg refuse covered ice thaw reveal hook shuffle unlock coin star win stuck needles'.split(' '), SCALE = [0, 2, 4, 7, 9, 12], buffers = {};
/** The finished scarf has the screen for itself before the card comes. */
const PARTY = 1300;
let ctx = null, stale = false, olds = [], tune = null, wanted = 0, tuned = -1, lost = 0, run = 0, pulled = 0; const heard = {};
/** A file that did not arrive is asked for again after these waits: on a weak network the whole visit would otherwise go without that sound. */
const LATER = [1000, 4000, 15000];
const fetched = (n, i = 0) => fetch(`snd/${n}.mp3`).then(r => { if (!r.ok) throw new Error(n); return r.arrayBuffer(); }).then(b => ctx.decodeAudioData(b)).then(b => { buffers[n] = b; }).catch(() => { if (i < LATER.length) setTimeout(fetched, LATER[i], n, i + 1); });
/** The ways out that are no longer used. Closed only when their last sound is over: the board plays its sound when the finger comes down, and the new way out comes when it is lifted. */
const drop = () => { for (const c of olds) try { c.close().catch(() => {}); } catch { /* Closed already. */ } olds = []; };
/** Takes a new way out for the sounds; what has been read stays good for it. */
function renew() {
  const C = window.AudioContext || window.webkitAudioContext, old = ctx; if (!C) return; stale = false; ctx = new C(); const me = ctx; me.onstatechange = () => { if (me === ctx && me.state === 'interrupted') stale = true; };
  if (old) { drop(); olds = [old]; old.onstatechange = null; setTimeout(() => { if (olds[0] === old) drop(); }, 3000); } else for (const n of NAMES) fetched(n); }
const rouse = () => { try { ctx.resume().catch(() => {}); } catch { /* The next tap tries again. */ } };
/**
 * Called on every tap. An iPhone cuts the sounds off when the player goes to another app, takes a call or watches a video, and the old AudioContext may stay silent for good afterwards,
 * though it says "running" and takes every resume(); the music is an <audio> element and comes back by itself. So after every pause the first finished tap gets a new one: only a finger that is lifted counts as the player's doing.
 */
const LIFTED = /^(pointerup|touchend|click|keydown)$/;
function wake(e) { if (!ctx || stale && !still() && LIFTED.test(e?.type)) renew(); if (!ctx) return; if (ctx.state !== 'running' && !still()) rouse(); music(); }
/** Every reason to be silent but the player's own switches: page hidden, an ad on the screen, stopped or muted by the portal. */
const still = () => document.hidden || P.held || !P.sound;
function hush() { if (ctx) { if (still()) { stale = true; drop(); try { ctx.suspend().catch(() => {}); } catch { /* Closed. */ } } else rouse(); } music(); }
P.change = () => { hush(); window.bdj?.videos(P.videos); };
/** The saved game came late: the player goes on in the same place, with everything that was there before. */
P.restored = () => { if (!window.bdj || !S) return; load(); bdj.dress(S.scenery); bdj.coins(0); hush(); speak(box.get('lang')).then(() => { if (screen === 'home' && !sheet) { mode = S.last; home(); } else paint(); }); };
function music() {
  if (!ctx || !window.bdj) return; if (!flag('music', true) || still()) { tune?.pause(); return; }
  if (tuned !== wanted) { tune?.pause(); const e = tune = new Audio(`snd/music${wanted}.mp3`); e.loop = true; e.volume = .32; tuned = wanted; e.onplaying = () => { lost = 0; };
    // A player that failed stays silent for good, so the next call makes a new one.
    e.onerror = () => { if (e !== tune) return; tuned = -1; if (lost < LATER.length) setTimeout(music, LATER[lost++]); }; }
  tune.play().catch(() => {}); }
function play(n, volume = 1, rate = 1) { if (!ctx || !buffers[n] || still() || !flag('sound', true)) return; const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = buffers[n]; s.playbackRate.value = Math.min(2, Math.max(.5, rate)); g.gain.value = volume; s.connect(g).connect(ctx.destination); s.start(); }
const feel = ms => { if (touch && navigator.vibrate && flag('shake', true)) navigator.vibrate(ms); }, up = n => 2 ** (n / 12), starAt = s => 520 + s * 260;
function cue(k, value) {
  const now = performance.now(); if (now - (heard[k] || 0) < ({PULL: 45, LAND: 50, ICE_STEP: 60}[k] || 20)) return; heard[k] = now;
  switch (k) {
    // Stitch after stitch climbs up the scale and stays there as long as the wool keeps running.
    case 'PULL': run = now - pulled < 420 ? run + 1 : 0; pulled = now; play('pull', .5, up(SCALE[Math.min(SCALE.length - 1, run / 3 | 0)])); break;
    case 'SEND': play('send', .75, .95 + Math.random() * .1); feel(8); break; case 'LAND': play('land', .6, .94 + Math.random() * .14); feel(6); break;
    case 'DONE': case 'PEG': case 'BASKET': play(k.toLowerCase(), .85); feel(16); break; case 'REFUSE': case 'COVERED': play(k.toLowerCase(), .8); feel([14, 40, 14]); break; case 'STUCK': play('stuck', .7); feel(28); break;
    case 'WIN': play('win'); feel(28); play('needles', .55); for (let s = 0; s < value; s++) setTimeout(() => { play('star', .9, up([0, 4, 7][s])); feel(14); }, PARTY + starAt(s)); break;
    case 'UNLOCK': if (mute) break; play('unlock', .9); feel(12); break;
    default: { const v = {TAP: ['tap', .5], TWIST: ['twist', .8], PARK: ['park', .6], DROP: ['drop', .7], ICE_STEP: ['ice', .5], THAW: ['thaw', .8], REVEAL: ['reveal', .6], HOOK: ['hook', .85], SHUFFLE: ['shuffle', .85]}[k]; if (v) play(...v); } } }

// ---- videos for help --------------------------------------------------------------------------------------------------------
// Only what the player asks for: one tap, one video, one prize. Where they come from is up to the portal.
let film = null, wish = null, dry = 0, watched = false; const videos = () => P.canVideo() && Date.now() > dry;
/** The prize comes only after the whole video. Nothing to show, a blocked script or a closed video: the game goes on as before. */
function watch(name, prize) {
  if (film) return; if (P.consent?.needed()) { wish = [name, prize, sheet]; show('ads'); return; }
  let seen = false, late = 0; const me = film = {}, at = last, wait = ms => { clearTimeout(late); if (film === me) late = setTimeout(() => { if (!seen) end(false); }, ms); };
  const pay = () => { watched = name === 'double'; prize(); P.flush(); }, end = won => {
    // Given up on it, and it came after all and was watched to the end: the promise is kept, or paid in coins when its card is gone.
    if (film !== me) { if (won) { dry = 0; if (last === at) pay(); else { const was = bdj.read(today()).coins; bdj.coins(150); P.flush(); if (!$('.purse.coins', veil) && !$('.purse.coins', ui)) say('free_done', 150); flow(was); } } return; }
    film = null; clearTimeout(late); el('film').hidden = true; hush(); if (won) pay(); else if (!seen) { dry = Date.now() + 60000; say('no_video'); if (screen === 'play' || sheet) cards(true); } };
  $('#film p').textContent = T('loading'); el('film').hidden = false; wait(9000);
  P.video(name, {sound: flag('sound', true), live: () => film === me, wait: () => wait(30000), open: () => { seen = true; clearTimeout(late); }, end}); }
/** On the portals the button says in words that a video comes; on our site the picture does. */
const free = (act, text, c = '', o = {}) => !videos() ? '' : own ? wide(act, text, c, {i: 'VIDEO', ...o}) : wide(act, text, c + ' ad', {i: 'VIDEO', ...o}).replace(/(<span class="t " data-fit>.*?<\/span>)/, `<span class="two">$1<small>${esc(T('ad_watch'))}</small></span>`);
/** Between two rounds the portal may show an ad. The first wins stay without, so does the pause right after a video for double coins, and our own site never has one. */
async function rest(name, go) { if (!P.breaks || S.wins < 3) return go(); if (busy) return; if (watched) { watched = false; return go(); } busy = true; const slow = setTimeout(() => { $('#film p').textContent = ''; el('film').hidden = false; }, 500); try { await P.rest(name); } catch { /* No ad, then. */ } clearTimeout(slow); el('film').hidden = true; busy = false; go(); }
/** News for the portal and for our own numbers: where players stop. */
const tell = (what, x) => { P.say('level_' + what, {world: x.mode, level: String(x.number)}); const n = {started: 'progression_started', completed: 'progression_completed', failed: 'progression_failed'}[what]; if (n) P.note(n, {level_id: x.mode + '_' + x.number, step_index: x.number, mode: x.mode, stars: what === 'completed' ? x.stars : undefined}); };

// ---- celebration ------------------------------------------------------------------------------------------------------------
const paper = el('party'), pen = paper.getContext('2d'); let scraps = [], began = 0, going = false;
function throwPaper(power) { scraps = Array.from({length: 34 + 26 * power}, (_, i) => { const l = i % 2 === 0, a = (52 + Math.random() * 32) * Math.PI / 180, v = 1.15 + Math.random() * 1.2; return {x: l ? -.03 : 1.03, vx: Math.cos(a) * v * (l ? .62 : -.62), vy: -Math.sin(a) * v, at: .25 + (i >> 1) % power * .42 + Math.random() * .12, s: .6 + Math.random() * .5, c: WOOL[Math.random() * 8 | 0], spin: Math.random() * 14 - 7, turn: 5 + Math.random() * 8, round: Math.random() < .25}; }); began = performance.now(); draw(); }
/** Every coin that is won or paid is seen on its way, see coins.js. What it is worth is booked and kept before that; here it is only shown. */
COINS.set({image: 'art/art_coin.webp', sound: (kind, i, n) => { play('coin', .45, up(kind === 'in' ? SCALE[Math.min(SCALE.length - 1, i * SCALE.length / n | 0)] : 4 - i * 9 / n)); if (i % 3 === 0) feel(6); }});
/** Coins that are won but still lie on the winner's card: the purse gets them when they have flown there. */
const inPurse = () => h.coins - owed;
/** From [was] to what the player has now: coins fly out of the purse to [thing], or from there into the purse. Then [then], and no taps before that. */
function flow(was, thing, then) { load(); was -= owed; owed = 0; /* what still lay on the winner's card comes along */ const sum = S.coins.toLocaleString('en-US'); for (const p of document.querySelectorAll('.purse.coins')) if (screen !== 'play' || veil.contains(p)) p.lastChild.textContent = sum; const ms = COINS.move({purse: $('.purse.coins', veil) || $('.purse.coins', ui), other: thing, was, now: S.coins}); if (then) { calm = performance.now() + ms + 60; setTimeout(then, ms + 60); } }
/** The coins of the winner's card, or as many of them as have not flown yet. */
function earn(n, from) { n = Math.min(n, owed); if (n <= 0 || !h) return; const was = inPurse(); owed -= n; COINS.move({purse: $('.purse.coins', ui), other: from, was, now: inPurse()}); status(); }
/** The extra place on the board, for coins that pay for it. */
const spotBox = () => { const a = bdj.placeAt(); return a ? {left: a[0], top: a[1], width: a[2], height: a[3]} : $('.stage', ui); };
/** A moment without taps after a card has opened or closed, or a level has begun. */
function rested() { calm = Math.max(calm, performance.now() + 320); window.bdj?.calm(); }
/** The lock springs open before the way is free. */
let mute = false; function opened(then) { play('unlock', .9); feel(12); const e = $('.shut', veil), on = () => { COINS.done(); then(); }; if (!e) return on(); e.classList.add('open'); calm = performance.now() + 430; setTimeout(on, 430); }
function draw() { if (going) return; going = true; requestAnimationFrame(frame); }
function frame() {
  const d = Math.min(devicePixelRatio || 1, 2), w = innerWidth, H = innerHeight, now = performance.now(); if (paper.width !== Math.round(w * d) || paper.height !== Math.round(H * d)) { paper.width = Math.round(w * d); paper.height = Math.round(H * d); } pen.setTransform(d, 0, 0, d, 0, 0); pen.clearRect(0, 0, w, H); let alive = false; const s = (now - began) / 1000;
  if (s < 4.4) for (const p of scraps) { const t = s - p.at; alive = true; if (t <= 0) continue; const e = (1 - Math.exp(-1.7 * t)) / 1.7, x = p.x * w + p.vx * e * H * .62 + Math.sin(t * 3 + p.turn) * 8, y = (.8 + p.vy * e + .62 * (t - e)) * H; if (y > H + 12) continue; const f = Math.cos(t * p.turn), k = 12 * p.s; pen.save(); pen.translate(x, y); pen.rotate(p.spin * t); pen.scale(1, Math.max(.12, Math.abs(f))); pen.fillStyle = p.c; pen.globalAlpha = f < 0 ? .84 : 1; pen.beginPath(); p.round ? pen.arc(0, 0, k * .42, 0, 7) : pen.rect(-k / 2, -k * .34, k, k * .68); pen.fill(); pen.restore(); }
  if (alive) requestAnimationFrame(frame); else { going = false; scraps = []; pen.clearRect(0, 0, w, H); } }

// ---- screens --------------------------------------------------------------------------------------------------------------
const load = () => S = bdj.read(today());
/** Tells the engine which part of the window is free for the board. */
function place() { const s = $('.stage', ui); if (!s || !window.bdj) return; const r = s.getBoundingClientRect(); bdj.area(r.left, r.top, r.right, r.bottom); }
const modeCard = (x, small) => { const on = (small ? levels : mode) === x; return `<button class="mode${on ? ' on' : ''}" role="tab" aria-selected="${on}" data-a="${small ? 'tab' : 'mode'}" data-v="${x}">${art('mode_' + x)}<p>${title(T('mode_' + x))}${small ? '' : `<em>${S.front[MODES.indexOf(x)]}</em>`}</p></button>`; };
const DOWN = '<svg class="down" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const tabs = () => `<div class="tabs" role="tablist">${MODES.map(x => modeCard(x, true)).join('')}</div>`, starSum = () => `<div class="purse">${art('art_star')}<span>${S.sums[MODES.indexOf(levels)]}</span></div>`;
/** All levels of a mode, for the page and for the card over the running level. Gold is the next one to play, the ring marks the one that is running. */
function grid() {
  const k = MODES.indexOf(levels), open = S.open[k], front = S.front[k], more = S.more[k], hard = bdj.hard(levels), here = screen === 'play' && h?.mode === levels ? h.number : 0; let g = '';
  for (let i = 1; i <= Math.max(hard.length, open); i++) {
    const lock = i > open && more[i - 1] !== '1' && i !== here /* A friend's level: the way back into it is free. */, born = fresh && i >= fresh.from && i <= fresh.to, s = lock ? 0 : bdj.stars(levels, i), now = i === front && !s, x = hard[i - 1] || 0;
    g += `<button class="b lv ${lock ? 'lock' : now ? 'gold' : x === 2 ? 'violet' : x === 1 ? 'red' : ''}${i === here ? ' here' : ''}${born ? ' born' : ''}"${born ? ` style="--i:${i - fresh.from}"` : ''} data-a="${lock ? 'locked' : 'level'}" data-v="${i}"${lock ? ` aria-label="${esc(T('open_one', i))}"` : ''}><span><b class="t">${i}</b>${lock ? icon('LOCK') : now ? icon('PLAY') : `<span class="st">${[1, 2, 3].map(q => art(q <= s ? 'art_star' : 'art_star_off')).join('')}</span>`}</span></button>`; }
  return `<div class="grid">${g}</div>`; }
/** Scrolls the list to the level the player has just asked for, otherwise to the running one, otherwise to the next one. */
function aim(box) { const e = box && ((asked && $(`[data-v="${asked}"]`, box)) || $('.here', box) || $('.gold', box)); if (e) box.scrollTop = e.offsetTop - (box.contains(e.offsetParent) ? 0 : box.offsetTop) - (box.clientHeight - e.offsetHeight) / 2; /* Not by getBoundingClientRect: the card is still springing open and smaller than it is going to be. */ }
function paint() {
  load(); const top = `<div class="bar">${purse(S.coins)}<div class="x"></div>${S.wins ? `<button class="flame${S.done ? ' on' : ''}" data-a="sheet" data-v="streak" aria-label="${esc(T('streak'))}, ${S.streak}">${art('art_flame')}<span>${S.streak}</span></button>` : ''}<button class="gift${S.giftReady ? ' on' : ''}" data-a="sheet" data-v="gift" aria-label="${esc(T('gift_title'))}">${art('art_gift')}</button>${sign('sheet', 'GEAR', T('settings'), 'blue', 'settings')}</div>`;
  if (sheet === 'settings') ui.innerHTML = settings();
  else if (screen === 'home') {
    const n = S.run && S.run.mode === mode ? S.run.number : S.front[MODES.indexOf(mode)], logo = T('logo').split('|');
    ui.innerHTML = `<main class="home">${top}<h1 class="logo" style="margin-block:2px 0" aria-label="${esc(T('app_name'))}">${logo.map(l => title(l)).join('')}</h1><button class="mine" data-a="sheet" data-v="scarf" aria-label="${esc(T('scarf'))}, ${S.wins}">${art('art_scarf')}${title(T('scarf'))}<b>${S.wins}</b></button><div class="side"><div class="stage"></div>${P.sharing ? sign('invite', 'SHARE', T('invite'), 'green') : ''}${standalone || apple ? '' : sign('sheet', 'PLUS', T('web_install'), 'gold', 'install')}</div><div class="menu" role="tablist">${MODES.map(x => modeCard(x)).join('')}<div class="go">${wide('play', T(S.run && S.run.mode === mode ? 'resume' : 'play') + '  ·  ' + T('level_n', n), 'main', {i: 'PLAY'})}${sign('map', 'GRID', T('levels'), 'gold')}</div>${android ? market('get') : apple && !standalone ? wide('sheet', T('web_ios'), 'blue get', {i: 'PLUS', v: 'install'}) : ''}</div></main>`;
  } else if (screen === 'levels') {
    ui.innerHTML = `<main class="levels"><div class="bar">${sign('back', 'BACK', T('back'))}${title(T('mode_' + levels), 'h1')}${starSum()}</div>${tabs()}<p>${esc(T('about_' + levels))}</p>${grid()}</main>`; aim($('.grid', ui));
  } else if (screen === 'play' && h) {
    ui.innerHTML = `<main class="play${h.number === 1 ? ' first' : ''}"><div class="bar"><div>${sign('sheet', 'PAUSE', T('pause'), 'blue', 'pause')}</div><button class="badge h${h.hard}" data-a="plate" aria-haspopup="dialog" aria-label="${esc(T('level_n', h.number))}, ${esc(T('levels'))}"><div>${h.hard ? art('art_flame', 'fire') : ''}${title(T('level_n', h.number))}${DOWN}</div><u><i style="width:6%"></i></u></button>${purse(inPurse())}</div><div class="stage"></div><div class="tools">${h.tools.map((t, i) => `<div class="tl" data-t="${t.id}">${button('tool', art('art_' + ART[t.id]), 'tool', T('tool_' + (t.id === 'HINT' ? 'hint' : t.id.toLowerCase())) + (touch ? '' : ` (${i + 1})`), t.id)}<kbd>${i + 1}</kbd><em></em></div>`).join('')}</div><div class="coach" hidden></div></main>`; status();
    if (h.hard && !h.done) { const w = document.createElement('div'); w.className = 'warn ' + (h.hard === 2 ? 'violet' : 'red'); w.innerHTML = `<div>${art('art_flame', 'fire').repeat(h.hard + 1)}</div>${title(T(h.hard === 2 ? 'very_hard' : 'hard'))}`; ui.firstChild.append(w); setTimeout(() => w.remove(), 1950); }
  }
  fit(ui); place(); }
/** Numbers of the running level, without building the screen anew. */
function status() {
  if (screen !== 'play' || sheet === 'settings' || !$('.play', ui)) return; $('.badge i', ui).style.width = Math.max(6, 100 * h.done / Math.max(1, h.total)) + '%'; const n = $('.purse', ui).lastChild, c = inPurse().toLocaleString('en-US'); if (n.textContent !== c) n.textContent = c;
  for (const t of h.tools) { const e = $(`[data-t=${t.id}]`, ui); if (!e) continue; const m = e.lastChild; m.textContent = t.n || '+'; m.className = t.n ? '' : 'no'; e.classList.toggle('busy', t.id === 'HINT' && h.thinking); e.classList.toggle('on', t.id === 'HOOK' && h.choosing); }
  const k = $('.coach', ui), text = h.phase !== 'PLAY' ? '' : h.choosing ? T('note_pick') : h.coach > 1 ? T('coach_loop_wait') : h.coach > 0 ? T('coach_' + h.mode) : ''; k.hidden = !text; if (text) k.textContent = text; }

// ---- cards ----------------------------------------------------------------------------------------------------------------
/** Neither enough coins nor a video to get some: the button is pale and the card says why. */
const poor = price => h.coins < price && !videos();
const shop = (head, picture, text, price, buy) => card(head, `<div class="disc">${art(picture)}</div><p>${esc(text)}</p>${free('free', T('free'), 'main', {v: buy})}${wide(buy, String(price), 'gold' + (videos() ? '' : ' main') + (poor(price) ? ' off' : ''), {a: 'art_coin'})}${poor(price) ? lack() : ''}`, {close: 'dismiss', k: 'duo'});
/** Challenge a friend: our own card with a link, or the portal's own window. */
const dare = c => P.sharing ? wide(P.sharing === 'link' ? 'sheet' : 'dare', T('share_title'), c + 'violet', {i: 'SHARE', v: 'share'}) : '';
/** A price behind the words: with the number of a level right before it the coin has to stand in between. */
const cost = n => art('art_coin') + n, lack = () => `<p class="lack">${esc(T('need_coins'))}</p>`;
const CARDS = {
  win() { const a = h.stars; return card(T(['', 'win_ok', 'win_good', 'win_title'][a]), `<div class="stars">${[0, 1, 2].map(i => `<span>${art('art_star_off', 'off')}${i < a ? art('art_star', 'got').replace('<img', `<img style="animation-delay:${starAt(i) - 170}ms"`) : ''}</span>`).join('')}</div><div class="sum">${art('art_coin')}<span class="t">+${h.reward * (h.doubled ? 2 : 1)}</span></div>${day ? `<button class="lit${day.prize ? ' big' : ''}" data-a="sheet" data-v="streak">${art('art_flame', 'fire')}<div>${esc(T('streak'))}${day.prize ? prize(day.prize) : dots(day.days)}</div><span class="t">${day.days}</span></button>` : ''}${h.doubled ? '' : free('double', T('win_double'), 'gold', {tail: '×2'})}${wide('next', T('next'), 'big main', {i: 'PLAY'})}<div class="row">${sign('home', 'HOME', T('home'))}${sign('retry', 'RETRY', T('restart'))}${dare('low ')}</div>`, {c: 'green', close: '', k: 'win duo'}).replace('<div>', '<div>' + (S.rows.length ? knit(S.rows[S.rows.length - 1]) : '')); },
  /** One more place comes first, as long as there is one; after that the helper that gets things going. When nothing can help any more the card says so by offering only a new start. */
  stuck() {
    const tool = h.canSpot ? '' : h.rescue || '', over = !h.canSpot && !tool, t = tool && h.tools.find(x => x.id === tool), price = t ? t.price : h.spotPrice, film_ = videos() && h.rescued < P.revives;
    if (over) return card(T('stuck_title'), `<div class="disc low">${art('art_undo')}</div>${wide('retry', T('restart'), 'big main', {i: 'RETRY'})}<div class="row">${sign('home', 'HOME', T('home'))}</div>`, {c: 'red', close: '', k: 'duo'});
    return card(T('stuck_title'), `<div class="disc low">${art(tool ? 'art_' + ART[tool] : 'art_spot')}</div><p>${esc(T(tool ? 'about_' + tool.toLowerCase() : h.mode === 'sort' ? 'stuck_sort' : h.mode === 'tangle' ? 'stuck_tangle' : 'stuck_spool'))}</p>${t && t.n ? wide('use', T('use'), 'main', {tail: t.n, v: tool}) : (film_ ? free('freeon', T('go_on'), 'main', {v: tool}) : '') + wide('goon', T('go_on'), 'gold' + (film_ ? '' : ' main') + (h.coins < price && !film_ ? ' off' : ''), {a: 'art_coin', tail: price, v: tool}) + (h.coins < price && !film_ ? lack() : '')}<div class="row">${wide('retry', T('restart'), 'low blue', {i: 'RETRY'})}${sign('home', 'HOME', T('home'))}</div>`, {c: 'red', close: '', k: 'duo'}); },
  levels: () => card(T('levels'), `<div class="own">${purse(S.coins)}${starSum()}</div>${tabs()}${grid()}`, {k: 'map'}),
  /** A level that is still shut. Winning in a row opens it for nothing, and the card says so first. */
  locked() {
    const one = bdj.openPrice, pack = bdj.pack(levels, asked), film_ = videos(), poor_ = S.coins < one, front = S.front[MODES.indexOf(levels)];
    return card(T('level_n', asked), `<div class="disc low shut">${art('mode_' + levels)}${icon('LOCK')}</div>${purse(S.coins)}<p>${esc(T('open_text'))}</p>${free('unfilm', T('open_one', asked), 'main')}${wide('uncoin', T('open_one', asked), 'gold' + (film_ || poor_ ? '' : ' main') + (poor_ ? ' off' : ''), {tail: cost(one)})}${pack ? wide('unpack', T('open_more', pack.from, pack.to), 'violet' + (S.coins < pack.price ? ' off' : ''), {tail: cost(pack.price)}) : ''}${poor_ ? lack() : ''}${poor_ && !film_ ? wide('level', T('level_n', front), 'main', {i: 'PLAY', v: front}) : ''}`, {k: 'duo'}); },
  offer: () => shop(T('tool_' + h.offer.toLowerCase()), 'art_' + ART[h.offer], T('about_' + h.offer.toLowerCase()), h.offerPrice, 'buy'), spot: () => shop(T('spot_title'), 'art_spot', T('spot_text'), h.spotPrice, 'spot'),
  intro: () => card(T('tool_' + intro.toLowerCase()), `<div class="disc">${art('art_' + ART[intro])}</div><p>${esc(T('about_' + intro.toLowerCase()))}</p>${wide('first', T('use'), 'main')}`, {k: 'duo'}),
  pause: () => card(T('pause'), `${wide('close', T('resume'), 'main', {i: 'PLAY'})}${wide('retry', T('restart'), 'blue', {i: 'RETRY'})}${dare('')}<div class="row">${sign('home', 'HOME', T('home'))}${sign('flip', 'SOUND', T('sound'), flag('sound', true) ? 'blue' : 'lock', 'sound')}${sign('flip', 'MUSIC', T('music'), flag('music', true) ? 'blue' : 'lock', 'music')}${sign('sheet', 'GEAR', T('settings'), 'blue', 'settings')}</div>`),
  gift: () => card(T('gift_title'), `<div class="days">${S.gifts.map((g, i) => { const d = i + 1, past = d < S.giftDay || d === S.giftDay && !S.giftReady; return `<div class="${past ? 'past' : d === S.giftDay ? 'now' : ''}">${esc(T('day_n', d))}<span>${art(d === 7 ? 'art_coins' : 'art_coin')}${g.tool ? art('art_' + ART[g.tool]) : ''}</span><b>+${g.coins}${past ? ' ✓' : ''}</b></div>`; }).join('')}</div>${S.giftReady ? free('take', T('gift_take'), 'gold', {tail: '×2', v: 2}) + wide('take', T('gift_take'), 'main', {i: 'CHECK', v: 1}) : `<p class="sm">${esc(T('gift_wait'))}</p>`}`, {c: 'violet', k: 'duo'}),
  scarf: () => card(T('scarf'), `<div class="long">${S.rows.slice().reverse().map(knit).join('') || art('art_scarf')}</div><p><b>${esc(T('scarf_rows', S.wins.toLocaleString('en-US')))}</b></p><p class="sm">${esc(T('scarf_text'))}</p>${wide('play', T('play'), 'main', {i: 'PLAY'})}`, {c: 'violet', k: 'duo'}),
  streak: () => card(T('streak'), `<div class="big-fire${S.streak ? '' : ' off'}">${art('art_flame', S.done ? 'fire' : '')}<span class="t">${S.streak}</span></div>${dots(S.streak, 'l')}<p><b>${esc(T(S.done ? 'streak_done' : 'streak_today'))}</b></p>${S.lost && videos() ? `<div class="lost"><b>${esc(T('streak_lost', S.lost))}</b>${free('mend', T('streak_mend'), 'gold')}</div>` : ''}<div class="line"><span>${esc(T('streak_goal', S.goal))}</span>${prize(S.goalPrize)}</div><div class="line">${art('art_ticket').replace('<img', '<img style="height:40px"')}<span>${esc(T('streak_ticket'))} <span dir="ltr">${S.tickets}/2</span><small>${esc(T('streak_ticket_text'))}</small></span></div>`, {k: 'duo'}),
  ads: () => card(T('ask_ads_title'), `<p>${esc(T('ask_ads_brief'))}</p>${wide('agree', T('yes'), 'main', {i: 'VIDEO'})}`, {close: 'refuse'}),
  share() { const [t, u] = challenge(), e = encodeURIComponent; return card(T('share_title'), `<div class="pic">${art('mode_' + h.mode)}${title(T('share_head'), 'span')}</div><p>${esc(t)}</p>${navigator.share ? wide('send', T('share_link'), 'main', {i: 'SHARE'}) : `<div class="to">${[['WhatsApp', `https://wa.me/?text=${e(t + '\n' + u)}`], ['Telegram', `https://t.me/share/url?url=${e(u)}&text=${e(t)}`], ['Facebook', `https://www.facebook.com/sharer/sharer.php?u=${e(u)}`], ['X', `https://x.com/intent/post?text=${e(t)}&url=${e(u)}`]].map(([n, l]) => wide('open', n, 'low blue', {v: l})).join('')}</div>`}<input class="url" readonly value="${esc(u)}" aria-label="${esc(T('share_link'))}">`, {c: 'violet', k: 'duo'}); },
  install: () => card(T(apple ? 'web_ios' : 'web_install'), `<img src="icon/192.png" class="face" alt="">${apple ? `<ol class="steps scroll">${A2HS.steps(lang).map(s => `<li><span class="ap">${s.svg}</span><span>${esc(s.text)}${s.more ? `<small>${esc(s.more)}</small>` : ''}</span></li>`).join('')}</ol>` : install ? wide('install', T('web_install'), 'main', {i: 'PLUS'}) : `<p>${esc(T('web_menu'))}</p>`}${apple ? '' : market('')}`),
  language: () => card(T('language'), `<div class="langs" role="radiogroup">${[['', T('language_auto')], ...LANGS].map(([t, n]) => { const on = (box.get('lang') || '') === t; return `<button role="radio" aria-checked="${on}" class="${on ? 'on' : ''}" data-a="lang" data-v="${t}"><b lang="${t || lang}">${esc(n)}</b>${on ? '✓' : ''}</button>`; }).join('')}</div>`),
};
const pick = (kind, list, now, w) => `<div class="picks" role="radiogroup">${list.map(([k, a, v]) => `<button class="pk${w ? ' wide' : ''}${v === now ? ' on' : ''}" role="radio" aria-checked="${v === now}" data-a="dress" data-v="${kind}:${v}">${art(a)}<span data-fit>${esc(T(k))}</span></button>`).join('')}</div>`;
const line = (i, k, on, text) => `<button class="line" role="switch" aria-checked="${on}" data-a="flip" data-v="${k}">${icon(i)}<span>${esc(T(k === 'shake' ? 'vibration' : k))}${text ? `<small>${esc(T(text))}</small>` : ''}</span><i class="tg"></i></button>`, go = (i, k, act, v) => `<button class="line" data-a="${act}"${v ? ` data-v="${v}"` : ''}>${icon(i)}<span>${esc(T(k))}</span></button>`;
const settings = () => `<main class="set"><div class="stage"></div>${card(T('settings'), `<div class="scroll"><h3>${esc(T('scenery'))}</h3>${pick('scenery', [-1, 0, 1, 2, 3, 4].map(n => ['look_' + (n < 0 ? 'auto' : n), 'look_' + (n < 0 ? 'auto' : n), n]), S.scenery, true)}<h3>${esc(T('play_with'))}</h3>${line('SOUND', 'sound', flag('sound', true))}${line('MUSIC', 'music', flag('music', true))}${touch && navigator.vibrate ? line('SHAKE', 'shake', flag('shake', true)) : ''}${line('SHAPES', 'shapes', flag('shapes', false), 'shapes_text')}<h3>${esc(T('more'))}</h3>${go('GLOBE', 'language', 'sheet', 'language')}${standalone ? '' : go('PLUS', 'web_install', 'sheet', 'install')}${STORE ? go('PLAY', 'web_store', 'open', STORE) : ''}${P.sharing ? go('SHARE', 'invite', 'invite') : ''}${own ? go('SHIELD', 'privacy', 'open', '../privacy/') : ''}${P.consent?.open() ? go('VIDEO', 'ad_choices', 'choices') : ''}${P.mail ? go('MAIL', 'contact', 'open', P.mail) : ''}<p class="ver" dir="ltr">Yarn Sort Scarf ${VERSION} · ${BUILD}</p></div>`)}</main>`;
/** Shows the card that belongs to the state of the game, or none. */
function cards(fresh) {
  const k = sheet && sheet !== 'settings' ? sheet : screen !== 'play' || !h || sheet ? '' : intro ? 'intro' : h.phase === 'WON' ? (performance.now() < party ? '' : 'win') : h.offer ? 'offer' : h.offerSpot ? 'spot' : h.phase === 'STUCK' ? 'stuck' : ''; P.playing = screen === 'play' && h?.phase === 'PLAY' && !k && !sheet; /* Nothing goes on and nothing is won behind a sheet. */ window.bdj?.still(screen === 'play' && !!sheet && sheet !== 'settings' && sheet !== 'language'); if (k === last && !fresh) return; const new_ = k !== last; last = k; veil.classList.toggle('on', !!k); veil.classList.toggle('still', !new_); veil.innerHTML = k ? CARDS[k]() : ''; /* The second tap of a quick pair belongs to the button that has just gone, not to the board or to a price that is now in the same place. */ if (new_) rested(); if (!k) return; if (new_) el('toast').classList.remove('on'); fit(veil); if (k === 'levels') aim($('.grid', veil)); if (!new_) veil.firstChild.style.animation = 'none';
  if (k === 'win' && new_) { const t = starAt(h.stars - 1); setTimeout(() => { if (last === 'win') earn(h.reward, $('.sum', veil)); }, t + 480); if (day) setTimeout(() => { play(day?.prize ? 'unlock' : 'full', 1, 1.15); if (last === 'win' && day?.prize) setTimeout(() => { if (last === 'win') earn(day.prize.coins, $('.lit .prize', veil)); }, 700); }, t + 760); } }
function show(k) { const was = sheet; sheet = k; if (k === 'settings' || was === 'settings') COINS.done(); if (screen === 'play' && h?.phase === 'PLAY' && !was !== !k) tell(k ? 'paused' : 'resumed', h); if ((was === 'settings') !== (k === 'settings') || k === 'settings') { bdj.near(k === 'settings'); paint(); } if (k && k !== 'settings') load(); cards(true); }

// ---- what the player does ---------------------------------------------------------------------------------------------------
const challenge = () => [T('share_try', h.number, T('app_name')), `${location.origin}${location.pathname}?m=${h.mode}&l=${h.number}`];
const send = (text, url) => navigator.share ? navigator.share({text, url}).catch(() => {}) : navigator.clipboard?.writeText(text + '\n' + url).then(() => say('share_link'), () => {});
// What was painted last is forgotten: the way back into the level that was left a moment ago has to paint it again.
const start = (m, n) => { screen = 'play'; shown = ''; sheet = ''; watched = false; intro = null; mode = m; day = null; owed = 0; wanted = m === 'picture' || m === 'sort' ? 0 : 1; COINS.done(); music(); bdj.play(m, n); rested(); };
/** From the list into a level. What was begun in the running one is kept; the running level itself only needs the list to go away. */
const enter = n => { if (screen === 'play' && h.mode === levels && h.number === n && h.phase === 'PLAY') { sheet = 'levels'; show(''); return; } if (screen === 'play') bdj.leave(); start(levels, n); };
/** Back to the list, at the place where the player was. */
const tiles = () => { if (screen === 'play') show('levels'); else { sheet = ''; paint(); cards(true); } };
/** After a level that a friend sent the player goes back to the own row. */
const next = () => { load(); rest('next', () => start(h.mode, bdj.after(h.mode, h.number))); };
/** Leaving or repeating a level that is over is a pause; in the middle of a level it is not. */
// No ad after a card that has just offered a video and was turned down: CrazyGames forbids both in one place.
const over = (name, go) => { load(); h && (h.phase === 'WON' || h.phase === 'STUCK' && !h.canSpot && !h.rescue) && screen === 'play' ? rest(name, go) : go(); };
function home() { COINS.done(); owed = 0; if (screen === 'play') bdj.leave(); screen = 'home'; sheet = ''; intro = null; bdj.home(mode); P.flush(); paint(); cards(true); if (!offered && S.giftReady && S.wins > 0) { offered = true; setTimeout(() => { if (screen === 'home' && !sheet) show('gift'); }, 700); } }
function back() {
  if (film || busy || performance.now() < calm) return true; if (sheet === 'ads') ACTS.refuse(); else if (sheet === 'language') show('settings'); else if (sheet === 'locked') { if (screen === 'play') tiles(); else show(''); } else if ((sheet === 'settings' || sheet === 'share') && screen === 'play' && h.phase === 'PLAY') { show('pause'); } else if (sheet) show(''); else if (intro) { intro = null; cards(); } else if (screen === 'levels') { screen = 'home'; if (mode !== levels) { mode = levels; bdj.home(mode); } paint(); }
  else if (screen === 'play' && (h.offer || h.offerSpot)) bdj.dismiss(); else if (screen === 'play' && h.choosing) bdj.tool('HOOK'); else if (screen === 'play' && h.phase === 'PLAY') show('pause'); else if (screen === 'play') home(); else return false; return true; }
const ACTS = {
  back, close: () => { if (intro) { intro = null; cards(); } else back0(); }, dismiss: () => bdj.dismiss(), sheet: show, home, retry: () => over('retry', () => { COINS.done(); owed = 0; sheet = ''; day = null; bdj.retry(); }), next, dare: () => P.share('challenge'),
  mode: x => { if (x === mode) ACTS.map(); else { mode = x; bdj.home(x); paint(); } }, map: () => { COINS.done(); levels = mode; asked = 0; screen = 'levels'; paint(); rested(); }, tab: x => { levels = x; asked = 0; if (sheet) cards(true); else paint(); }, play: () => start(mode, S.run && S.run.mode === mode ? S.run.number : S.front[MODES.indexOf(mode)]), level: n => enter(+n),
  // The plate with the number of the running level opens the list of levels; a level that is still shut can be opened with a video or with coins, several of them at once with coins.
  plate: () => { if (h.phase === 'PLAY' && h.done < h.total && !last) { levels = h.mode; asked = 0; show('levels'); } }, locked: n => { asked = +n; show('locked'); },
  unfilm: () => { const m = levels, n = asked; watch('open_level', () => { mute = true; bdj.unlock(m, n, 0); mute = false; levels = m; opened(() => enter(n)); }); }, uncoin: () => { const was = S.coins, n = asked; mute = true; const ok = bdj.unlock(levels, n, bdj.openPrice); mute = false; if (!ok) return say('need_coins'); P.flush(); flow(was, $('.shut', veil), () => opened(() => enter(n))); },
  unpack: () => { const was = S.coins, p = bdj.pack(levels, asked); mute = true; const ok = bdj.unlockPack(levels, asked); mute = false; if (!ok) return say('need_coins'); P.flush(); flow(was, $('.shut', veil), () => opened(() => { fresh = p; tiles(); fresh = null; })); },
  tool: t => { const n = h.tools.find(x => x.id === t).n; if (n > 0 && !flag('seen_' + t, false)) { intro = t; cards(); } else bdj.tool(t); }, first: () => { const t = intro; bdj.setFlag('seen_' + t, true); intro = null; cards(); bdj.tool(t); }, use: t => bdj.tool(t),
  buy: () => { const t = h.offer, was = h.coins; bdj.setFlag('seen_' + t, true); if (!bdj.buy(t)) return say('need_coins'); flow(was, $(`[data-t=${t}]`, ui)); }, spot: () => { const was = h.coins, to = spotBox(); if (!bdj.buySpot()) return say('need_coins'); flow(was, to); }, goon: t => { const was = h.coins, to = t ? $(`[data-t=${t}]`, ui) : spotBox(); if (!(t ? bdj.buy(t) : bdj.buySpot())) return say('need_coins'); flow(was, to); },
  free: b => watch('help', () => b === 'spot' ? bdj.spot() : (bdj.setFlag('seen_' + h.offer, true), bdj.give(h.offer))), freeon: t => watch('go_on', () => { bdj.rescued(); t ? bdj.give(t) : bdj.spot(); }), double: () => watch('double', () => { bdj.double(); owed += h.reward; cards(true); earn(h.reward, $('.sum', veil)); }),
  mend: () => watch('streak', () => { const was = bdj.read(today()).coins, d = bdj.mend(today()); play('unlock'); load(); if (day) day = {...day, days: S.streak}; if (screen !== 'play') paint(); cards(true); if (d?.prize) flow(was, $('.big-fire', veil)); }), agree: () => { P.consent.yes(); const [n, p, s] = wish; wish = null; sheet = s; cards(true); watch(n, p); }, refuse: () => { const s = wish?.[2] || ''; wish = null; show(s); }, choices: () => P.consent.change(),
  take: n => { if (+n === 2) return watch('gift', () => ACTS.took(2)); ACTS.took(1); }, took: n => { load(); const was = S.coins; if (!S.giftReady) { /* The gift was taken while the video was still on its way: it is paid in coins. */ if (n === 2) { bdj.coins(150); P.flush(); flow(was); } return; } const from = $('.now', veil)?.getBoundingClientRect(); bdj.takeGift(today(), n); P.flush(); say('gift_done'); paint(); cards(true); flow(was, from); },
  flip: k => { const v = !flag(k, k !== 'shapes'); bdj.setFlag(k, v); if (k === 'sound' && v) renew(); music(); if (sheet === 'settings') { const e = $(`[data-v=${k}]`, ui); e.setAttribute('aria-checked', v); } else cards(true); },
  dress: v => { const [k, n] = v.split(':'); S[k] = +n; bdj.dress(S.scenery); for (const e of ui.querySelectorAll(`[data-v^="${k}:"]`)) { const on = e.dataset.v === v; e.classList.toggle('on', on); e.setAttribute('aria-checked', on); } },
  lang: async t => { box.set('lang', t || null); await speak(t); paint(); cards(true); }, invite: () => P.sharing === 'portal' ? P.share('invite') : send(T('share_game', T('app_name')), new URL('..', location.href.split('?')[0]).href), send: () => send(...challenge()), open: u => window.open(u, /^mailto/.test(u) ? '_self' : '_blank', 'noopener'), install: async () => { if (!install) return; install.prompt(); await install.userChoice; install = null; show(''); },
};
const back0 = () => { if (sheet === 'pause') show(''); else back(); };
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (busy || P.held || performance.now() < calm) return; if (!b) { if (e.target.classList?.contains('url')) { e.target.select(); navigator.clipboard?.writeText(e.target.value).catch(() => {}); } return; } play('tap', .7); feel(6); ACTS[b.dataset.a](b.dataset.v); });
// Tiếng chỉ mở được trong một thao tác của người chơi, và với ngón tay thì trình duyệt tính lúc nhấc tay (pointerup, touchend, click), không tính lúc đặt xuống. Thiếu mấy dòng này thì lần chạm đầu câm, iPhone có thể câm mãi.
for (const e of ['pointerdown', 'pointerup', 'touchend', 'click']) document.addEventListener(e, wake, {capture: true, passive: true}); el('stage').addEventListener('pointermove', e => { if (e.pointerType === 'mouse' && window.bdj && screen === 'play') e.target.style.cursor = bdj.over(e.clientX, e.clientY) ? 'pointer' : ''; }); document.addEventListener('contextmenu', e => { if (!e.target.closest?.('input')) e.preventDefault(); });
// Keyboard: Esc back (our site only: the portals leave it to the browser), Enter the main button, 1 to 4 the helpers, H hint, P pause.
document.addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey || !window.bdj || !screen || busy || film || P.held) return; wake(e); const k = e.key;
  if (k === 'Escape') { if (own) { back(); e.preventDefault(); } } else if ((k === 'Enter' || k === ' ') && !document.activeElement?.closest?.('button,input')) { ($('.main', veil.classList.contains('on') ? veil : ui) || {click() {}}).click(); e.preventDefault(); }
  else if (screen === 'play' && h?.phase === 'PLAY' && !last && !sheet && !e.repeat) { const t = /^[1-4]$/.test(k) ? h.tools[k - 1] : k === 'h' || k === 'H' ? h.tools.find(x => x.id === 'HINT') : null; if (t) ACTS.tool(t.id); else if (k === 'p' || k === 'P') show('pause'); } });
/* On the way down (true): before the portal's library, see luu.js. */ addEventListener('visibilitychange', () => { if (document.hidden) { window.bdj?.store(); P.flush(); } hush(); }, true); addEventListener('pagehide', () => { window.bdj?.store(); P.flush(); }, true);
addEventListener('pageshow', hush); addEventListener('beforeinstallprompt', e => { e.preventDefault(); install = e; }); addEventListener('resize', () => { strip(); fit(ui); fit(veil); });
/** iOS 26 and 27: a page put on the home screen with a see-through status bar (icons made before 22/12/2026) ends that much above the edge, and nothing can be drawn below. The home indicator lies in that strip, so the buttons may go down to the end of the page. */
function strip() { page.classList.remove('strip'); page.classList.toggle('strip', apple && standalone && innerHeight > innerWidth && screenHeight() - innerHeight > 30 && parseFloat(getComputedStyle(ui).paddingTop) > 30); }
const screenHeight = () => window.screen.height; strip();
// The back button of a phone closes what is open before it leaves the page.
let held = !own; document.addEventListener('pointerup', () => { if (!held && screen) { held = true; history.pushState(1, ''); } }); if (own) addEventListener('popstate', () => { held = false; if (back()) { held = true; history.pushState(1, ''); } });

// ---- what the game says -----------------------------------------------------------------------------------------------------
let noted = 0, shown = '', counting = false;
/** Asks the browser not to clear the saved levels when the disk is full. Firefox would show a question, so it is left alone. */
const keep = () => { if (own && !/firefox/i.test(navigator.userAgent)) navigator.storage?.persist?.().catch(() => {}); };
window.ui = {/** Tests tap at once. */ ready: () => { calm = 0; }, 
  hud(x) {
    const was = h; h = x; if (x.phase !== 'WON') owed = 0; if (screen !== 'play' || counting) return; if (x.phase === 'WON' && was?.phase !== 'WON') { counting = true; day = bdj.played(today()); counting = false; owed = x.reward + (day?.prize?.coins || 0); party = performance.now() + PARTY; throwPaper(x.stars); setTimeout(() => cards(), PARTY + 20); x = h; load(); keep(); /* Kept at once: who leaves right after winning must not lose the level. */ P.flush(); tell('completed', x); } else if (x.phase === 'STUCK' && was?.phase !== 'STUCK') tell('failed', x);
    const k = `${x.mode}:${x.number}:${x.phase === 'HOME'}`; if (k !== shown || x.done < (was?.done ?? 0) && !x.done) { shown = k; if (x.phase !== 'HOME') { paint(); if (x.phase === 'PLAY') tell('started', x); } } else status();
    if (x.noteId !== noted) { noted = x.noteId; const n = {FULL: 'note_full', FROZEN: 'note_frozen', TIED: 'note_tied', COVERED: 'note_covered', WAIT: 'note_wait'}[x.note]; if (n) say(n, x.noteValue); } cards(); },
  cue, wake, place,
  progress(k) { $('#load i').style.width = 6 + 94 * k + '%'; P.progress(k); },
  async start() {
    await speaking; bdj.videos(P.videos); P.warm(flag('sound', true)); S = bdj.read(today()); mode = S.last; const m = query.get('m'), n = parseInt(query.get('l')); if (MODES.includes(m) && n > 0 && n <= bdj.total(m)) { history.replaceState(null, '', location.pathname); start(m, n); } else if (MODES.length < 2 && P.straight && !S.wins && S.open.every(n => n === 1)) ACTS.play(); /* Four ways to play: everybody begins where they can be seen, a tap away from the level. */ else home();
    if (query.get('sheet')) { show(query.get('sheet')); history.replaceState(null, '', location.pathname); } if (query.get('levels')) { ACTS.map(); } if (query.has('again')) history.replaceState(null, '', location.pathname); el('load').classList.add('off'); setTimeout(() => { el('load').hidden = true; P.say('game_ready'); }, own ? 500 : 60);
    if (own && 'serviceWorker' in navigator && (location.protocol === 'https:' || query.has('sw'))) { const sw = navigator.serviceWorker, old = sw.controller;
      // A newer version has arrived: open it at once on the home screen, otherwise the next visit has it. A level is never interrupted.
      sw.addEventListener('controllerchange', () => { if (old && screen === 'home' && !sheet) location.reload(); }); sw.register('sw.js').catch(() => {}); } },
};
const speaking = P.ready.then(() => { page.classList.remove('wait'); return speak(query.get('lang') || box.get('lang')); }); if (!document.createElement('canvas').getContext('webgl2')) speaking.then(() => { $('#load p').textContent = T('web_old'); $('#load div').hidden = true; P.progress(1); });
})();
