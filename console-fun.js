/* ============================================================
   console-fun.js — playful console output + on-page toasts
   ============================================================ */
(function(){
  /* ==========================================================
     TOAST SYSTEM — visible on-page feedback
     ========================================================== */
  const toastStyle = document.createElement('style');
  toastStyle.textContent = `
    .c-toast{
      position: fixed;
      bottom: 24px;
      left: 50%;
      transform: translateX(-50%) translateY(20px);
      background: #0c0703;
      border: 1px solid var(--line2, #453224);
      padding: 10px 16px;
      font-family: var(--mono, ui-monospace, monospace);
      font-size: 12px;
      letter-spacing: .06em;
      color: var(--cream, #f0e6d7);
      z-index: 99999;
      opacity: 0;
      transition: opacity .25s ease, transform .25s ease;
      pointer-events: none;
      max-width: calc(100% - 40px);
    }
    .c-toast.show{
      opacity: 1;
      transform: translateX(-50%) translateY(0);
    }
    .c-toast b{ color: var(--accent, #c9945f); font-weight: 500; }
    .c-toast code{
      color: var(--accent, #c9945f);
      border: 1px solid var(--line2, #453224);
      padding: 1px 6px;
      background: rgba(201,148,95,.08);
      margin: 0 3px;
    }
    html.larp-mode .c-toast{
      background: #050208;
      border-color: #4c1d95;
      color: #c084fc;
    }
    html.larp-mode .c-toast b{ color: #a855f7; }
    html.larp-mode .c-toast code{
      color: #d8b4fe;
      border-color: #4c1d95;
      background: rgba(168,85,247,.1);
    }
  `;
  document.head.appendChild(toastStyle);

  let toastEl = null;
  let toastTimer = null;
  function toast(html, duration){
    if (!toastEl){
      toastEl = document.createElement('div');
      toastEl.className = 'c-toast';
      document.body.appendChild(toastEl);
    }
    toastEl.innerHTML = html;
    requestAnimationFrame(() => toastEl.classList.add('show'));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, duration || 2600);
  }

  /* expose globally so other scripts can trigger toasts */
  window.__cToast = toast;

  /* ==========================================================
     ASCII BANNER IN CONSOLE
     ========================================================== */
  const banner = [
    '',
    '  ███████╗ ██╗  ██╗ ██████╗ ██████╗  █████╗ ██╗ ███████╗',
    '  ██╔════╝ ██║  ██║██╔═══██╗██╔══██╗██╔══██╗██║ ██╔════╝',
    '  ███████╗ ███████║██║   ██║██║  ██║███████║██║ █████╗  ',
    '  ╚════██║ ██╔══██║██║   ██║██║  ██║██╔══██║██║ ██╔══╝  ',
    '  ███████║ ██║  ██║╚██████╔╝██████╔╝██║  ██║██║ ███████╗',
    '  ╚══════╝ ╚═╝  ╚═╝ ╚═════╝ ╚═════╝ ╚═╝  ╚═╝╚═╝ ╚══════╝'
  ].join('\n');

  const amber   = 'color:#c9945f;font-family:monospace;font-size:10px;line-height:1.15';
  const dim     = 'color:#6f6054;font-family:monospace;font-size:11px';
  const accent  = 'color:#c9945f;font-family:monospace;font-size:12px;font-weight:500';
  const ghost   = 'color:#453224;font-family:monospace;font-size:11px;font-style:italic';

  console.log('%c' + banner, amber);
  console.log('');
  console.log('%cyou opened devtools. respect.', accent);
  console.log('');
  console.log('%cthings to try:', dim);
  console.log('%c  press "k"               → toggle LARP mode', dim);
  console.log('%c  press "g"               → screen glitch', dim);
  console.log('%c  press "/" or ctrl+k     → command palette', dim);
  console.log('%c  type "larpsociety"      → (anywhere on the page)', dim);
  console.log('');
  console.log('%cheaders of the honest club:', dim);
  console.log('%c  if a Lab demo says SIMULATION, it is.', dim);
  console.log('%c  if it says TOY MODEL, it is.', dim);
  console.log('%c  the Caesar cipher card is a Caesar cipher.', dim);
  console.log('');
  console.log('%csource: github.com/sahandkhodayi/sahandkhodayi.github.io', ghost);
  console.log('%creach out: t.me/ShGody', accent);
  console.log('');

  /* ==========================================================
     WARN / ERROR — playful comment suffix
     ========================================================== */
  const origWarn = console.warn.bind(console);
  const origError = console.error.bind(console);

  const warnComments = [
    '// this is fine.',
    '// panic.log',
    '// blame the CSS',
    '// the pixels are sad',
    '// even the browser is confused',
    '// have you tried turning it off and on again',
  ];

  console.warn = function(...args){
    if (args.length && typeof args[0] === 'string'){
      const tag = warnComments[Math.floor(Math.random() * warnComments.length)];
      args[0] = args[0] + '%c ' + tag;
      args.push('color:#6f6054;font-style:italic;font-family:monospace;font-size:11px');
    }
    origWarn.apply(console, args);
  };

  console.error = function(...args){
    if (args.length && typeof args[0] === 'string'){
      args[0] = args[0] + '%c // welp.';
      args.push('color:#c04a3a;font-style:italic;font-family:monospace;font-size:11px');
    }
    origError.apply(console, args);
  };

  window.addEventListener('error', e => {
    if (!e.message) return;
    console.log('%c// the runtime lost its mind for a second.', 'color:#8a6ba8;font-style:italic');
    console.log('%c// if it keeps happening, tell me: t.me/ShGody', ghost);
  });

  window.addEventListener('unhandledrejection', () => {
    console.log('%c// a promise broke its promise.', 'color:#8a6ba8;font-style:italic');
  });

  /* ==========================================================
     SECRET WORD — "larpsociety" typed anywhere
     Fires visible toast + console message
     ========================================================== */
  const SECRET = 'larpsociety';
  let buf = '';
  let lastFire = 0;

  document.addEventListener('keydown', e => {
    if (!e.key || e.key.length !== 1) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    /* skip if focus is in a real input */
    const t = e.target;
    if (t && (/input|textarea|select/i.test(t.tagName) || t.isContentEditable)) return;

    buf = (buf + e.key.toLowerCase()).slice(-SECRET.length);

    /* small visual feedback as they type — every 3rd character */
    if (buf.length >= 3 && SECRET.startsWith(buf)){
      if (buf.length >= 5){
        /* tiny hint */
        if (toastEl && toastEl.classList.contains('show')) return;
      }
    }

    if (buf === SECRET){
      const now = Date.now();
      if (now - lastFire < 5000) return;
      lastFire = now;
      buf = '';

      console.log('');
      console.log('%c>> you typed it.', accent);
      console.log('%c   something is waiting inside the palette.', dim);
      console.log('%c   try: /  →  breach', accent);
      console.log('');

      toast('found it. try <code>/</code> → <code>breach</code>', 4200);
    }
  });

  /* ==========================================================
     FIRST VISIT HINT — 8 seconds after load, one gentle nudge
     ========================================================== */
  const HINT_KEY = 'khodaie_hint_shown';
  let shown = false;
  try { shown = sessionStorage.getItem(HINT_KEY) === '1'; } catch(e){}
  if (!shown){
    setTimeout(() => {
      toast('press <code>/</code> for commands &nbsp;·&nbsp; press <code>k</code> for larp mode', 5200);
      try { sessionStorage.setItem(HINT_KEY, '1'); } catch(e){}
    }, 8000);
  }
})();