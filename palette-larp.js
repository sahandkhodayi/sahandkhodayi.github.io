/* ============================================================
   palette-larp.js — LARP-mode palette
   Keep it minimal: no fake metadata. Just the extra commands.
   ============================================================ */
(function(){
  const HTML = document.documentElement;
  const isLarp = () => HTML.classList.contains('larp-mode');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  const style = document.createElement('style');
  style.id = 'palette-larp-styles';
  style.textContent = `
    html.larp-mode .palette{
      background:
        radial-gradient(ellipse at 50% 40%, rgba(168,85,247,.06) 0%, rgba(0,0,0,.92) 55%, #000 100%);
      align-items: center; padding-top: 0; padding-bottom: 0;
    }
    html.larp-mode .palette-box{
      width:min(720px, calc(100% - 32px));
      border:1px solid #4c1d95;
      background:#050208;
      box-shadow:0 20px 60px rgba(0,0,0,.9);
      padding:0; position:relative; font-family:var(--mono);
      max-height: min(80vh, 620px);
      display: flex; flex-direction: column; overflow: hidden;
    }
    .larp-pal-header{
      border-bottom:1px solid #2e1065;
      background:linear-gradient(180deg, rgba(30,10,60,.55) 0%, rgba(10,4,25,.3) 100%);
      padding:14px 18px 12px;
      flex-shrink: 0;
      display:flex; align-items:center; justify-content:space-between; gap:20px;
    }
    .larp-pal-header .lp-h{
      color:#c084fc; font-size:11px; letter-spacing:.2em; text-transform:uppercase;
    }
    .larp-pal-header .lp-h b{ color:#a855f7; font-weight:400; }
    .larp-pal-header .lp-exit{
      color:#4c1d95; font-size:10px; letter-spacing:.14em;
    }
    html.larp-mode .palette-bar{
      display:flex; align-items:center; gap:10px;
      padding:11px 18px; border-bottom:1px solid #2e1065;
      background:rgba(20,8,45,.5); flex-shrink: 0;
    }
    html.larp-mode .palette-bar .prompt{
      color:#a855f7; font-size:12px; white-space:nowrap; flex-shrink:0;
    }
    html.larp-mode .palette-bar input{
      flex:1; background:transparent; border:0; outline:0;
      color:#ede9fe; font-family:var(--mono); font-size:13px;
      caret-color:#a855f7; min-width:0;
    }
    html.larp-mode .palette-bar input::placeholder{ color:#4c1d95; }

    html.larp-mode .palette-list{
      flex: 1 1 auto; min-height: 0; overflow-y: auto; padding: 4px 0;
      background: linear-gradient(180deg, rgba(15,6,32,.4) 0%, rgba(5,2,10,.5) 100%);
    }
    html.larp-mode .palette-list::-webkit-scrollbar{ width:6px; }
    html.larp-mode .palette-list::-webkit-scrollbar-track{ background:#050208; }
    html.larp-mode .palette-list::-webkit-scrollbar-thumb{ background:#4c1d95; }

    .larp-row{
      display:grid; grid-template-columns:60px 1fr 1.6fr 18px;
      gap:12px; align-items:baseline;
      padding:9px 18px; font-size:12px;
      cursor:pointer; border-left:2px solid transparent;
      transition:background .1s ease, border-color .1s ease;
    }
    .larp-row:hover{ background:rgba(168,85,247,.05); }
    .larp-row.sel{ background:rgba(168,85,247,.1); border-left-color:#a855f7; }
    .larp-row .row-tag{
      font-size:9px; letter-spacing:.14em;
      color:#4c1d95;
    }
    .larp-row.sel .row-tag{ color:#a855f7; }
    .larp-cmd{ color:#ede9fe; }
    .larp-row.sel .larp-cmd{ color:#a855f7; }
    .larp-desc{ color:#4c1d95; font-size:11px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    .larp-row.sel .larp-desc{ color:#7c3aed; }
    .larp-arrow{ color:#4c1d95; text-align:right; }
    .larp-row.sel .larp-arrow{ color:#a855f7; }
    .larp-empty{
      padding:36px 18px; text-align:center;
      color:#4c1d95; font-size:12px; letter-spacing:.18em;
    }

    html.larp-mode .palette-foot{
      display:flex; align-items:center; gap:14px;
      padding:9px 18px; font-size:10px; letter-spacing:.14em;
      color:#7c3aed; border-top:1px solid #2e1065;
      background:rgba(15,6,32,.5); flex-shrink: 0;
    }
    html.larp-mode .palette-foot .larp-key{
      display:inline-block; padding:1px 6px;
      border:1px solid #2e1065; color:#ede9fe;
      margin-right:6px; font-size:10px;
    }
    html.larp-mode .palette-foot .larp-foot-right{
      margin-left:auto; color:#4c1d95; font-size:9px; letter-spacing:.2em;
    }
  `;
  document.head.appendChild(style);

  const LARP_CMDS = [
    { tag:'nav', cmd:'home',     desc:'go home',                    action:() => location.hash = '#/' },
    { tag:'nav', cmd:'lab',      desc:'the four demos',             action:() => location.hash = '#/lab' },
    { tag:'nav', cmd:'projects', desc:'writeups',                   action:() => location.hash = '#/projects' },
    { tag:'nav', cmd:'about',    desc:'who made this',              action:() => location.hash = '#/about' },
    { tag:'sys', cmd:'breach',   desc:'run the breach game',        action:() => window.__larpBreach && window.__larpBreach() },
    { tag:'sys', cmd:'theme',    desc:'switch back to amber',       action:() => { const e = new KeyboardEvent('keydown', {key:'k', bubbles:true}); document.dispatchEvent(e); } },
    { tag:'sys', cmd:'shutdown', desc:'halt the session',           action:() => window.__larpShutdown && window.__larpShutdown() },
    { tag:'sys', cmd:'reload',   desc:'reload the shell',           action:() => location.reload() },
  ];

  const box = () => document.querySelector('.palette-box');
  let originalBoxHTML = null;

  function buildLarpPalette(){
    const b = box();
    if (!b) return;
    if (b.dataset.larpBuilt === '1') return;
    if (originalBoxHTML === null) originalBoxHTML = b.innerHTML;
    b.dataset.larpBuilt = '1';
    b.innerHTML = `
      <div class="larp-pal-header">
        <div class="lp-h">// larp mode · <b>extra commands</b></div>
        <div class="lp-exit">press k to go back</div>
      </div>
      <div class="palette-bar">
        <span class="prompt">$</span>
        <input id="palette-input"
               placeholder="lab · projects · breach · shutdown"
               autocomplete="off" spellcheck="false"
               autocapitalize="off" autocorrect="off">
      </div>
      <div id="palette-list" class="palette-list"></div>
      <div class="palette-foot">
        <span><span class="larp-key">↑↓</span>navigate</span>
        <span><span class="larp-key">↵</span>execute</span>
        <span><span class="larp-key">esc</span>abort</span>
        <span class="larp-foot-right">larp · v1</span>
      </div>
    `;
    const inp = b.querySelector('#palette-input');
    if (inp){
      inp.addEventListener('keydown', e => { if (e.key === 'Enter') e.preventDefault(); });
      try { inp.value = ''; inp.focus(); } catch(e){}
      requestAnimationFrame(() => { try { inp.focus(); } catch(e){} });
    }
  }
  function restoreOriginalPalette(){
    const b = box();
    if (!b) return;
    if (originalBoxHTML !== null){
      b.innerHTML = originalBoxHTML;
      delete b.dataset.larpBuilt;
    }
  }

  let larpIdx = 0, larpFiltered = [];

  function renderLarpPalette(query){
    const list = document.getElementById('palette-list');
    if (!list) return;
    const q = (query || '').toLowerCase().trim();
    larpFiltered = !q ? LARP_CMDS : LARP_CMDS.filter(c =>
      c.cmd.includes(q) || c.desc.toLowerCase().includes(q) || c.tag.includes(q));
    if (larpIdx >= larpFiltered.length) larpIdx = 0;
    if (!larpFiltered.length){
      list.innerHTML = `<div class="larp-empty">no match for "${esc(q)}"</div>`;
      return;
    }
    list.innerHTML = larpFiltered.map((c,i) => {
      const sel = i === larpIdx;
      return `
        <div class="larp-row ${sel?'sel':''}" data-i="${i}">
          <span class="row-tag">${c.tag.toUpperCase()}</span>
          <span class="larp-cmd">${esc(c.cmd)}</span>
          <span class="larp-desc">${esc(c.desc)}</span>
          <span class="larp-arrow">${sel?'▌':' '}</span>
        </div>`;
    }).join('');
    list.querySelectorAll('.larp-row[data-i]').forEach(el => {
      el.addEventListener('click', () => runLarp(+el.dataset.i));
    });
    const sel = list.querySelector('.larp-row.sel');
    if (sel && sel.scrollIntoView) sel.scrollIntoView({block:'nearest'});
  }

  function closePalette(){ const pal = document.getElementById('palette'); if (pal) pal.hidden = true; }
  function runLarp(i){ const c = larpFiltered[i]; if (!c) return; closePalette(); if (c.action) c.action(); }

  const pal = document.getElementById('palette');
  if (pal){
    new MutationObserver(() => {
      if (pal.hidden) return;
      if (isLarp()){ larpIdx = 0; buildLarpPalette(); renderLarpPalette(''); }
      else { restoreOriginalPalette(); }
    }).observe(pal, { attributes:true, attributeFilter:['hidden'] });
  }

  document.addEventListener('input', e => {
    if (e.target.id !== 'palette-input') return;
    if (!isLarp()) return;
    setTimeout(() => renderLarpPalette(e.target.value), 0);
  });

  document.addEventListener('keydown', e => {
    if (!isLarp()) return;
    const p = document.getElementById('palette');
    if (!p || p.hidden) return;
    const t = e.target;
    if (t && t.id !== 'palette-input' && !p.contains(t)) return;
    if (e.key === 'Enter'){ e.preventDefault(); e.stopPropagation(); runLarp(larpIdx); }
    else if (e.key === 'ArrowDown'){
      e.preventDefault(); e.stopPropagation();
      larpIdx = Math.min(larpIdx + 1, Math.max(0, larpFiltered.length - 1));
      const inp = document.getElementById('palette-input');
      renderLarpPalette(inp ? inp.value : '');
    } else if (e.key === 'ArrowUp'){
      e.preventDefault(); e.stopPropagation();
      larpIdx = Math.max(larpIdx - 1, 0);
      const inp = document.getElementById('palette-input');
      renderLarpPalette(inp ? inp.value : '');
    }
  }, true);

  new MutationObserver(() => {
    const p = document.getElementById('palette');
    if (!p || p.hidden) return;
    if (isLarp()){ larpIdx = 0; buildLarpPalette(); renderLarpPalette(''); }
    else { restoreOriginalPalette(); }
  }).observe(HTML, { attributes:true, attributeFilter:['class'] });
})();