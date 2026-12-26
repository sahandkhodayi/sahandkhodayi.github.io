/* ============================================================
   hacker-fx.js — LARP mode extras + global g glitch
   Improved glitch with RGB slices, frame jitter, text scramble.
   ============================================================ */
(function(){
  const HTML = document.documentElement;
  const isLarp = () => HTML.classList.contains('larp-mode');

  const style = document.createElement('style');
  style.id = 'larp-fx-styles';
  style.textContent = `
    html.larp-mode body{ background:#050208 !important; }
    html.larp-mode body::before{ opacity: 0 !important; }

    #larp-matrix{
      position:fixed;inset:0;z-index:0;pointer-events:none;opacity:0;
      transition:opacity 1s ease;
    }
    html.larp-mode #larp-matrix{ opacity:.2; }
    html.larp-mode .shell{ position:relative; z-index:1; }

    html.larp-mode body,
    html.larp-mode body *{
      cursor: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='22' height='22' viewBox='0 0 22 22'><rect x='10' y='0' width='2' height='8' fill='%23a855f7'/><rect x='10' y='14' width='2' height='8' fill='%23a855f7'/><rect x='0' y='10' width='8' height='2' fill='%23a855f7'/><rect x='14' y='10' width='8' height='2' fill='%23a855f7'/><rect x='10' y='10' width='2' height='2' fill='%23f3e8ff'/></svg>") 11 11, crosshair;
    }
    html.larp-mode a, html.larp-mode button,
    html.larp-mode summary, html.larp-mode [role='button']{
      cursor: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='22' height='22' viewBox='0 0 22 22'><rect x='10' y='0' width='2' height='8' fill='%23ff2d78'/><rect x='10' y='14' width='2' height='8' fill='%23ff2d78'/><rect x='0' y='10' width='8' height='2' fill='%23ff2d78'/><rect x='14' y='10' width='8' height='2' fill='%23ff2d78'/><rect x='9' y='9' width='4' height='4' fill='%23f3e8ff'/></svg>") 11 11, pointer;
    }
    html.larp-mode input, html.larp-mode textarea{ cursor: text; }

    html.larp-mode .hero-copy h1::after,
    html.larp-mode .big-title h1::after,
    html.larp-mode .portfolio h1::after,
    html.larp-mode .project-detail h1::after{
      content: "▊"; display:inline-block; margin-left:.12em;
      color: #a855f7;
      animation: fxBlink 1.1s steps(2) infinite;
      font-size: .65em;
    }
    @keyframes fxBlink{ 50%{ opacity:0; } }

    html.larp-mode .logo{ text-shadow:0 0 8px rgba(168,85,247,.4); }
    html.larp-mode .logo span{ color:#a855f7; animation:fxBlink 1.4s steps(2) infinite; }

    html.larp-mode .scanlines{
      background:repeating-linear-gradient(0deg,
        rgba(0,0,0,.32) 0px, rgba(0,0,0,.32) 1px,
        transparent 1px, transparent 3px);
      animation: fxScanRoll 10s linear infinite;
    }
    @keyframes fxScanRoll{
      0%   { background-position: 0 0; }
      100% { background-position: 0 40px; }
    }

    html.larp-mode a:hover,
    html.larp-mode button:hover,
    html.larp-mode .card:hover{
      text-shadow:
        -0.5px 0 0 rgba(255,45,120,.6),
         0.5px 0 0 rgba(0,180,255,.6),
         0 0 8px rgba(168,85,247,.45);
    }

    html.larp-mode .hero-copy h1,
    html.larp-mode .big-title h1,
    html.larp-mode .portfolio h1,
    html.larp-mode .project-detail h1{
      text-shadow: 0 0 14px rgba(168,85,247,.35);
    }

    /* fx-glitching applies to text on random schedule */
    .fx-glitching{
      animation: fxGlitch .28s steps(3) 1 !important;
    }
    @keyframes fxGlitch{
      0%   { transform: translate(0,0); filter:none; }
      15%  { transform: translate(-2px,1px); filter: hue-rotate(25deg) saturate(1.4); }
      30%  { transform: translate(2px,-1px); filter: hue-rotate(-15deg); }
      45%  { transform: translate(-1px,-2px); filter: brightness(1.3) contrast(1.1); }
      60%  { transform: translate(2px,1px); filter: none; }
      75%  { transform: translate(-2px,0); filter: hue-rotate(10deg); }
      100% { transform: translate(0,0); filter:none; }
    }

    /* ============================================================
       GLOBAL GLITCH (g key) — much improved
       ============================================================ */
    .global-glitch{
      position: fixed; inset: 0; z-index: 99998;
      pointer-events: none;
      overflow: hidden;
      mix-blend-mode: normal;
    }

    /* RGB slices tear the page */
    .global-glitch .gg-slice{
      position: absolute; left: 0; right: 0;
      animation: ggSlice .35s steps(2) 1 forwards;
      mix-blend-mode: screen;
    }
    @keyframes ggSlice{
      0%   { transform: translateX(0); opacity:.9; }
      40%  { transform: translateX(var(--sx, 12px)); opacity:1; }
      100% { transform: translateX(var(--sx, -8px)); opacity:0; }
    }
    .global-glitch .gg-slice.r{
      background: linear-gradient(90deg,
        rgba(255,45,120,.35) 0%, rgba(255,45,120,.15) 40%,
        transparent 100%);
    }
    .global-glitch .gg-slice.b{
      background: linear-gradient(90deg,
        transparent 0%, rgba(0,180,255,.15) 60%,
        rgba(0,180,255,.35) 100%);
    }

    /* horizontal RGB band across middle */
    .global-glitch .gg-band{
      position: absolute; left: 0; right: 0; height: 40px;
      background: linear-gradient(90deg,
        rgba(255,45,120,.25) 0%,
        rgba(255,255,255,.15) 45%,
        rgba(0,180,255,.25) 100%);
      mix-blend-mode: screen;
      filter: blur(3px);
      animation: ggBand .4s ease-out forwards;
    }
    @keyframes ggBand{
      0%   { opacity: 0; transform: translateY(-20px); }
      20%  { opacity: 1; }
      100% { opacity: 0; transform: translateY(var(--by, 30px)); }
    }

    /* full-frame jitter */
    .global-glitch .gg-jitter{
      position: absolute; inset: 0;
      background:
        linear-gradient(90deg,
          rgba(255,45,120,.06) 0%, transparent 20%,
          transparent 80%, rgba(0,180,255,.06) 100%),
        repeating-linear-gradient(0deg,
          transparent 0px, transparent 2px,
          rgba(255,255,255,.04) 2px, rgba(255,255,255,.04) 3px,
          transparent 3px, transparent 7px);
      animation: ggJitter .28s steps(4) 1 forwards;
    }
    @keyframes ggJitter{
      0%   { transform: translate(0,0);     filter: none; }
      20%  { transform: translate(-3px,1px); filter: hue-rotate(30deg); }
      40%  { transform: translate(2px,-2px); filter: hue-rotate(-20deg); }
      60%  { transform: translate(-2px,2px); filter: none; }
      80%  { transform: translate(3px,-1px); filter: brightness(1.2); }
      100% { transform: translate(0,0);     opacity: 0; }
    }

    /* scanline roll sweep */
    .global-glitch .gg-roll{
      position: absolute; left: 0; right: 0; height: 3px;
      background: rgba(255,255,255,.7);
      box-shadow: 0 0 20px rgba(255,255,255,.9),
                  0 0 40px rgba(168,85,247,.7);
      animation: ggRoll .5s cubic-bezier(.4,0,.6,1) 1 forwards;
      mix-blend-mode: screen;
    }
    @keyframes ggRoll{
      0%   { top: -3px; opacity: 0; }
      10%  { opacity: 1; }
      90%  { opacity: 1; }
      100% { top: 100%; opacity: 0; }
    }

    /* text scramble overlay */
    .global-glitch .gg-scramble{
      position: absolute; inset: 0;
      display: flex; align-items: center; justify-content: center;
      font-family: var(--mono, ui-monospace, monospace);
      font-size: 14px;
      letter-spacing: .2em;
      color: #a855f7;
      text-shadow:
        -1px 0 0 rgba(255,45,120,.6),
         1px 0 0 rgba(0,180,255,.6),
         0 0 12px rgba(168,85,247,.5);
      animation: ggScramble .55s steps(6) 1 forwards;
      pointer-events: none;
      z-index: 10;
    }
    @keyframes ggScramble{
      0%   { opacity: 0; transform: scale(.98); }
      15%  { opacity: 1; transform: scale(1); }
      85%  { opacity: 1; }
      100% { opacity: 0; transform: scale(1.01); }
    }

    /* quick inverted flash */
    .global-glitch .gg-flash{
      position: absolute; inset: 0;
      background: rgba(168,85,247,.04);
      animation: ggFlash .22s ease-out 1 forwards;
    }
    @keyframes ggFlash{
      0%   { opacity: 0; }
      30%  { opacity: 1; }
      100% { opacity: 0; }
    }

    @media (prefers-reduced-motion: reduce){
      #larp-matrix{ display: none; }
      html.larp-mode .scanlines{ animation: none; }
      .global-glitch{ display: none; }
    }
  `;
  document.head.appendChild(style);

  /* ==========================================================
     MATRIX RAIN
     ========================================================== */
  const canvas = document.createElement('canvas');
  canvas.id = 'larp-matrix';
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  const CHARS = '01アイウエオ<>{}[]/*+-=$#@!?;:';
  const FONT_SIZE = 15;
  let cols = 0, drops = [], matrixRaf = null;

  function resizeMatrix(){
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
    cols  = Math.ceil(canvas.width / FONT_SIZE);
    drops = new Array(cols).fill(0).map(() => Math.random() * -50);
  }
  resizeMatrix();
  window.addEventListener('resize', resizeMatrix);

  function drawMatrix(){
    ctx.fillStyle = 'rgba(5,2,8,0.13)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.font = FONT_SIZE + 'px monospace';
    ctx.textBaseline = 'top';
    for (let i = 0; i < cols; i++){
      const c = CHARS[Math.floor(Math.random() * CHARS.length)];
      const x = i * FONT_SIZE;
      const y = drops[i] * FONT_SIZE;
      ctx.fillStyle = 'rgba(168,85,247,.5)';
      ctx.fillText(c, x, y);
      if (y > canvas.height && Math.random() > 0.985) drops[i] = 0;
      drops[i]++;
    }
    matrixRaf = requestAnimationFrame(drawMatrix);
  }
  function startMatrix(){ if (matrixRaf) return; matrixRaf = requestAnimationFrame(drawMatrix); }
  function stopMatrix(){ if (matrixRaf){ cancelAnimationFrame(matrixRaf); matrixRaf = null; } ctx.clearRect(0,0,canvas.width,canvas.height); }

  /* ==========================================================
     RANDOM HEADING GLITCH
     ========================================================== */
  let glitchTimer = null;
  function pickHeadings(){
    return document.querySelectorAll('.hero-copy h1, .big-title h1, .portfolio h1, .project-detail h1, .home-block h2');
  }
  function triggerHeadingGlitch(){
    const els = pickHeadings();
    if (!els.length) return;
    const el = els[Math.floor(Math.random() * els.length)];
    el.classList.add('fx-glitching');
    setTimeout(() => el.classList.remove('fx-glitching'), 320);
  }
  function startGlitchLoop(){
    if (glitchTimer) return;
    const next = () => {
      glitchTimer = setTimeout(() => {
        if (isLarp()) triggerHeadingGlitch();
        if (isLarp()) next(); else glitchTimer = null;
      }, 7000 + Math.random() * 8000);
    };
    setTimeout(() => { if (isLarp()) triggerHeadingGlitch(); next(); }, 3500);
  }
  function stopGlitchLoop(){ if (glitchTimer){ clearTimeout(glitchTimer); glitchTimer = null; } }

  function activate(){
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    startMatrix();
    startGlitchLoop();
  }
  function deactivate(){ stopMatrix(); stopGlitchLoop(); }

  new MutationObserver(muts => {
    for (const m of muts) if (m.attributeName === 'class') isLarp() ? activate() : deactivate();
  }).observe(HTML, { attributes:true, attributeFilter:['class'] });

  if (isLarp()) activate();

  /* ==========================================================
     GLOBAL GLITCH (g) — full sequence
     ========================================================== */
  const SCRAMBLE_CHARS = '!<>-_\\/[]{}—=+*^?#@$%&0123456789ABCDEF';
  function scrambleElement(el, duration){
    const final = el.textContent;
    const len = final.length;
    const start = performance.now();
    function frame(now){
      const t = Math.min(1, (now - start) / duration);
      let out = '';
      for (let i = 0; i < len; i++){
        const c = final[i];
        if (t * len >= i || c === ' '){
          out += c;
        } else {
          out += SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        }
      }
      el.textContent = out;
      if (t < 1) requestAnimationFrame(frame);
      else el.textContent = final;
    }
    requestAnimationFrame(frame);
  }

  function buildGlitch(){
    const g = document.createElement('div');
    g.className = 'global-glitch';

    /* jitter layer */
    const jitter = document.createElement('div');
    jitter.className = 'gg-jitter';
    g.appendChild(jitter);

    /* horizontal RGB slices — random count */
    const sliceCount = 4 + Math.floor(Math.random() * 5);
    for (let i = 0; i < sliceCount; i++){
      const s = document.createElement('div');
      const isRed = Math.random() > 0.5;
      s.className = 'gg-slice ' + (isRed ? 'r' : 'b');
      s.style.top = (Math.random() * 100) + '%';
      s.style.height = (3 + Math.random() * 25) + 'px';
      s.style.setProperty('--sx', ((Math.random() - 0.5) * 60).toFixed(1) + 'px');
      s.style.animationDelay = (Math.random() * 0.15).toFixed(2) + 's';
      g.appendChild(s);
    }

    /* RGB band */
    const band = document.createElement('div');
    band.className = 'gg-band';
    band.style.top = (20 + Math.random() * 60) + '%';
    band.style.setProperty('--by', ((Math.random() - 0.5) * 100).toFixed(0) + 'px');
    g.appendChild(band);

    /* scanline roll */
    const roll = document.createElement('div');
    roll.className = 'gg-roll';
    g.appendChild(roll);

    /* inverted flash */
    const flash = document.createElement('div');
    flash.className = 'gg-flash';
    g.appendChild(flash);

    /* scrambled text overlay */
    const phrases = [
      '// SIGNAL LOST',
      '// CARRIER DROPPED',
      '// DECRYPTING...',
      '> _',
      '!! GLITCH !!',
      '0xDEADBEEF',
      'NULL // NULL // NULL',
    ];
    const scramble = document.createElement('div');
    scramble.className = 'gg-scramble';
    scramble.textContent = phrases[Math.floor(Math.random() * phrases.length)];
    g.appendChild(scramble);

    return g;
  }

  document.addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const tag = (e.target && e.target.tagName) || '';
    if (/input|textarea|select/i.test(tag)) return;
    if (e.target && e.target.isContentEditable) return;
    const pal = document.getElementById('palette');
    if (pal && !pal.hidden) return;
    if (e.key !== 'g' && e.key !== 'G') return;
    e.preventDefault();

    /* drop the overlay */
    const g = buildGlitch();
    document.body.appendChild(g);
    setTimeout(() => g.remove(), 750);

    /* jitter the actual page body briefly */
    document.body.style.transition = 'transform .05s ease';
    let j = 0;
    const jitterIv = setInterval(() => {
      document.body.style.transform =
        `translate(${(Math.random() - 0.5) * 4}px, ${(Math.random() - 0.5) * 2}px)`;
      if (++j > 6){
        clearInterval(jitterIv);
        document.body.style.transform = '';
      }
    }, 45);

    /* scramble one random heading */
    const headings = pickHeadings();
    if (headings.length){
      const el = headings[Math.floor(Math.random() * headings.length)];
      const final = el.textContent;
      /* temporarily disable the ::after cursor */
      el.dataset.fxScramble = '1';
      scrambleElement(el, 420);
      setTimeout(() => { el.textContent = final; delete el.dataset.fxScramble; }, 480);
    }

    if (isLarp()) triggerHeadingGlitch();

    /* scramble the logo dot */
    const logoSpan = document.querySelector('.logo span');
    if (logoSpan){
      const chars = '◆◇○●◉◎✦✧✶✷✸✹';
      let i = 0;
      const iv = setInterval(() => {
        logoSpan.textContent = chars[Math.floor(Math.random() * chars.length)];
        if (++i > 8){ clearInterval(iv); logoSpan.textContent = '●'; }
      }, 55);
    }
  }, true);
})();