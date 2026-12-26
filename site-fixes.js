/* UI polish — hint button, minimal overrides */
(function(){
  const style = document.createElement('style');
  style.textContent = `
    #app a, #nav a, footer a { text-decoration:none !important; }
    #app a:hover, #nav a:hover, footer a:hover { text-decoration:none !important; }
  `;
  document.head.appendChild(style);

  /* ---------- [?] hint ---------- */
  const btn = document.getElementById('hint-btn');
  if (!btn) return;

  const hintPanel = document.createElement('div');
  hintPanel.className = 'hint-panel';
  hintPanel.setAttribute('hidden', '');
  hintPanel.innerHTML = `
    <div class="hint-inner">
      <div class="hint-head">
        <span>// shortcuts</span>
        <button class="hint-close" aria-label="close">×</button>
      </div>
      <div class="hint-rows">
        <div class="hint-row"><kbd>/</kbd><span>open command palette</span></div>
        <div class="hint-row"><kbd>ctrl</kbd><kbd>k</kbd><span>open command palette</span></div>
        <div class="hint-row"><kbd>k</kbd><span>toggle <b>larp mode</b></span></div>
        <div class="hint-row"><kbd>g</kbd><span>screen glitch</span></div>
        <div class="hint-row"><kbd>esc</kbd><span>close overlays</span></div>
      </div>
      <div class="hint-foot">
        some commands are hidden — try <code>breach</code> in the palette
      </div>
    </div>
  `;
  document.body.appendChild(hintPanel);

  const hintStyle = document.createElement('style');
  hintStyle.textContent = `
    .hint-panel{
      position:fixed;inset:0;z-index:940;
      background:rgba(0,0,0,.6);
      display:flex;align-items:center;justify-content:center;
      opacity:0;pointer-events:none;
      transition:opacity .2s ease;
      padding:20px;
    }
    .hint-panel:not([hidden]){ opacity:1;pointer-events:auto;display:flex; }
    .hint-panel[hidden]{ display:none; }
    .hint-inner{
      width:min(420px,100%);
      border:1px solid var(--line2);
      background:#0c0703;
      box-shadow:0 20px 60px rgba(0,0,0,.9);
      font-family:var(--mono);font-size:12px;
    }
    .hint-head{
      display:flex;justify-content:space-between;align-items:center;
      padding:10px 14px;
      border-bottom:1px solid var(--line);
      background:rgba(20,12,4,.4);
    }
    .hint-head span{ color:var(--accent);font-size:10px;letter-spacing:.2em;text-transform:uppercase; }
    .hint-close{
      background:none;border:0;color:var(--fg4);
      font-size:16px;cursor:pointer;padding:0 4px;line-height:1;
    }
    .hint-close:hover{ color:var(--accent); }
    .hint-rows{ padding:6px 0; }
    .hint-row{
      display:grid;grid-template-columns:auto 1fr;
      gap:12px;align-items:center;
      padding:9px 14px;
      border-bottom:1px dashed var(--line);
      color:var(--fg3);font-size:12px;
    }
    .hint-row:last-child{ border-bottom:0; }
    .hint-row kbd{
      display:inline-block;padding:2px 7px;
      border:1px solid var(--line2);
      background:var(--accentbg);color:var(--accent);
      font-family:var(--mono);font-size:10px;
      letter-spacing:.05em;min-width:22px;text-align:center;
      margin-right:2px;
    }
    .hint-row b{ color:var(--accent);font-weight:500; }
    .hint-foot{
      padding:11px 14px;
      border-top:1px solid var(--line);
      color:var(--fg4);font-size:11px;
      background:rgba(20,12,4,.3);
    }
    .hint-foot code{
      color:var(--accent);font-family:var(--mono);
      border:1px solid var(--line2);padding:1px 5px;
      background:var(--accentbg);
    }
  `;
  document.head.appendChild(hintStyle);

  function open(){ hintPanel.removeAttribute('hidden'); }
  function close(){ hintPanel.setAttribute('hidden', ''); }

  btn.addEventListener('click', open);
  hintPanel.querySelector('.hint-close').addEventListener('click', close);
  hintPanel.addEventListener('click', e => { if (e.target === hintPanel) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
})();