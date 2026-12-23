// The game on our own website. Everything that depends on where the game runs is behind window.PORTAL; the game itself (ui.js, game.js) is the same everywhere.
// tools/build_web.py puts one file of this folder into the build as portal.js: this one for our site, bridge.js for the portals that Playgama Bridge knows, crazygames.js for CrazyGames; luu.js holds the rules for the saved game on all of them. A new place needs only a new file with the same names.
//   own       our own site: links to the store and the privacy page, home screen, offline copy, back button, Esc
//   mail      address of the contact line in the settings; only our own site has one
//   ready     resolves when the saved game is there; nothing of the game may load before
//   box       get(key), set(key, text or null): what the player owns. flush() writes at once
//   language  language chosen by the place, or null for that of the browser        touch   fingers, not a mouse
//   sound, held   the place allows sound; the place has stopped the game. It calls change() when one of them turns
//   restored()    called by the place when the saved game arrives after the start: box now holds it, show it. Until then nothing may be written over it
//   sharing   'link' with our address, 'portal' through share(id), '' none
//   videos, canVideo(), video(name, {sound, open, end, live}), warm(sound)   rewarded video: end(true) only after the whole video
//   consent   null, or what our own site has to ask before the first video
//   rest(name)     a pause between two rounds where the place may show an ad; resolves when the game may go on
//   say(message, data), note(event, data), progress(0..1)   news for the place: start of a level, end of a level, loading
//   straight  a new player starts in level 1 instead of the menu        revives   rescues by video for one try at a level        breaks   rest() may bring an ad
window.PORTAL = (() => { 'use strict';
  const query = new URLSearchParams(location.search), vn = /Saigon|Ho_Chi_Minh/.test(Intl.DateTimeFormat().resolvedOptions().timeZone) || (navigator.languages || []).some(l => /^vi\b/i.test(l));   // In Vietnam the player is asked first, elsewhere Google's own message does it. Windows calls Hanoi time Asia/Bangkok, hence the language.
  const box = {get: k => { try { return localStorage.getItem('ysc_' + k); } catch { return null; } }, set: (k, v) => { try { v == null ? localStorage.removeItem('ysc_' + k) : localStorage.setItem('ysc_' + k, v); } catch { /* Private window: play on without saving. */ } }};
  // Videos by AdSense. ADS (data.js) is '' until AdSense has approved the site, 'test' for Google's pretend ads, 'on' for real ones.
  let ready = false, queued = null; const push = o => (window.adsbygoogle = window.adsbygoogle || []).push(o);
  /** Loads Google's script once, after the first yes. A break asked for before it is ready would end at once, so it waits in [queued]. */
  function studio(sound) { if (document.getElementById('gads')) return; box.set('ads', '1'); const s = document.createElement('script'); s.id = 'gads'; s.async = true; s.crossOrigin = 'anonymous'; s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8011591735458610'; if (ADS === 'test') s.dataset.adbreakTest = 'on'; push({preloadAdBreaks: 'on', sound: sound ? 'on' : 'off', onReady: () => { ready = true; queued?.(); queued = null; }}); document.head.append(s); }
  const me = {own: true, mail: 'mailto:thanhnm0001@gmail.com?subject=Yarn%20Sort%20Scarf%20Web', ready: Promise.resolve(), query, box, flush() {}, language: null, touch: matchMedia('(pointer:coarse)').matches, sound: true, held: false, change() {}, restored() {}, sharing: 'link', share() {}, straight: false, revives: Infinity, breaks: false,
    get videos() { return !!ADS; }, canVideo: () => !!ADS && navigator.onLine, warm: sound => { if (ADS && box.get('ads') === '1') studio(sound); },
    consent: {needed: () => vn && box.get('ads') !== '1', yes: () => box.set('ads', '1'), open: () => !!ADS && (vn ? box.get('ads') === '1' : !!window.googlefc?.showRevocationMessage), change: () => { if (vn) { box.set('ads', null); location.reload(); } else window.googlefc.showRevocationMessage(); }},
    video(name, {sound, open, end, live}) { let won = false; const roll = () => { if (live()) push({type: 'reward', name, beforeAd: () => { hold(true); open(); }, afterAd() {}, beforeReward: go => { if (live()) go(); }, adDismissed() {}, adViewed: () => { won = true; }, adBreakDone: () => { hold(false); end(won); }}); }, hold = on => { me.held = on; me.change(); }; studio(sound); if (ready) roll(); else queued = roll; },
    rest: () => Promise.resolve(), say() {}, note() {}, progress() {}};
  return me;
})();
