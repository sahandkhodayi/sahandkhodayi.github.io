/* ============================================================
   app.js — Sahand Khodayi
   Routes: home, lab, projects, projects/<slug>, about.
   ============================================================ */
const { SITE, PROJECTS } = window;
const MEDIA = window.MEDIA || {};
const app = document.getElementById('app');
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const route = () => (location.hash.replace(/^#\/?/, '').split('/')[0] || 'home');
const subroute = () => (location.hash.replace(/^#\/?/, '').split('/')[1] || '');
const project = slug => PROJECTS.find(p => p.slug === slug);

/* ============================================================
   VIEWS
   ============================================================ */
function Home(){
  const featured=PROJECTS[0], count=String(PROJECTS.length).padStart(2,'0');
  return `<div class="page"><div class="wrap">
    <section class="home">
      <div class="hero-top"><span class="eyebrow">LARPSOCIETY / FIELD NOTES</span><span class="hero-state"><i></i> OPEN SYSTEM</span></div>
      <div class="hero-layout">
        <div class="hero-copy">
          <h1>AI from the model<br><em>down to the machine.</em></h1>
          <p>Projects and interactive experiments across machine learning, mathematics, computer vision, C, and low-level systems. I build to understand the mechanisms — then make the interesting parts something you can explore.</p>
          <div class="hero-actions"><a class="pill hot" href="#/lab">Explore the lab <span>↗</span></a><a class="pill" href="#/projects">Selected projects</a></div>
        </div>
        <aside class="focus-panel" aria-label="Research areas">
          <div class="focus-head"><span>Research areas</span><span>01—03</span></div>
          <div class="focus-item"><span>01</span><div><b>AI / Machine Learning</b><small>neural networks · learning · vision</small></div></div>
          <div class="focus-item"><span>02</span><div><b>Mathematics</b><small>linear algebra · calculus · optimization</small></div></div>
          <div class="focus-item"><span>03</span><div><b>Systems / C</b><small>memory · operating systems · internals</small></div></div>
        </aside>
      </div>
    </section>
    <section class="home-block"><div class="hb-label">01 / Featured lab</div><div><h2>Touch the machinery.</h2><p>Focused experiments that turn the hidden steps of a model or algorithm into something you can manipulate and inspect.</p></div><a class="hb-action" href="#/lab">Enter the lab</a></section>
    <section class="home-block"><div class="hb-label">02 / Current work</div><div><h2>${esc(featured.title)}</h2><p>${esc(featured.question)} The project write-up connects the idea, implementation, and interactive reconstruction.</p></div><a class="hb-action" href="#/projects/${featured.slug}">Open project</a></section>
    <section class="home-block"><div class="hb-label">03 / Project index</div><div><h2>${count} projects and experiments.</h2><p>From neural networks built from scratch to native AI tools and the systems beneath software. Each entry starts with a technical question.</p></div><a class="hb-action" href="#/projects">Browse projects</a></section>
  </div></div>`;
}

function Lab(){
  return `<div class="page"><div class="wrap"><div class="big-title"><span class="label">Interactive experiments</span><h1>Touch the<br><em>machinery.</em></h1><p>Move an input, change a parameter, step through a computation, and inspect what changes. Each demo identifies whether it is a real computation, a simulation, or a toy model.</p></div><div id="lab-mounts"></div></div></div>`;
}

function Projects(){
  return `<div class="page"><div class="wrap"><div class="big-title"><span class="label">Project index</span><h1>Things made<br><em>to understand.</em></h1><p>Each project began as a question that was easier to answer by building something. Open an entry for its pipeline, experiments, media, and source.</p></div>
    <div class="project-grid">${PROJECTS.map((p,i)=>`<a class="card" href="#/projects/${p.slug}"><span class="card-index">${String(i+1).padStart(2,'0')}</span><div class="card-top"><span>${esc(p.title)}</span><span class="card-arrow">↗</span></div><p>${esc(p.question)}</p><span class="small-link">${p.tags.slice(0,3).map(esc).join(' · ')}</span></a>`).join('')}</div>
  </div></div>`;
}

function renderMedia(slug){
  const items = MEDIA[slug] || [];
  if (!items.length) return '';
  return `
    <section class="project-media">
      <h3>media</h3>
      <div class="media-grid">
        ${items.map(m => {
          if (m.type === 'video'){
            return `<figure class="media-item">
              <video controls preload="metadata" ${m.poster ? `poster="${esc(m.poster)}"` : ''}>
                <source src="${esc(m.src)}">
              </video>
              ${m.caption ? `<figcaption>${esc(m.caption)}</figcaption>` : ''}
            </figure>`;
          }
          return `<figure class="media-item">
            <img src="${esc(m.src)}" alt="${esc(m.caption || '')}" loading="lazy">
            ${m.caption ? `<figcaption>${esc(m.caption)}</figcaption>` : ''}
          </figure>`;
        }).join('')}
      </div>
    </section>`;
}

function ProjectDetail(slug){
  const p=project(slug||subroute());
  if(!p)return `<div class="page"><div class="wrap"><div class="big-title"><span class="label">404 / Project not found</span><h1>Wrong rabbit hole.</h1><a href="#/projects" class="pill">Back to projects →</a></div></div></div>`;
  const sourceUrl=p.source?(p.source.startsWith('http')?p.source:'https://'+p.source):'';
  return `<div class="page"><div class="wrap"><div class="project-detail">
    <a href="#/projects" class="back-link">Projects</a><span class="label">${esc(p.id)} · ${esc(p.status)}</span><h1>${esc(p.title)}</h1>
    <div class="question-lead">${esc(p.question)}</div><p class="lead">${esc(p.blurb)}</p><div class="tags">${p.tags.map(t=>`<span>${esc(t)}</span>`).join('')}</div>
    ${renderMedia(p.slug)}
    <div class="detail-grid"><div><h3>The pipeline</h3>${p.spec.map(x=>`<div class="step"><b>${esc(x[0])}</b><span>${esc(x[1])}</span></div>`).join('')}</div>
    <div><h3>Experiments</h3>${(p.experiments||[]).map(e=>`<div class="experiment-row"><b>${esc(e.title)}</b><span>${esc(e.body)}</span></div>`).join('')}${p.lab?`<a class="pill hot" href="#/lab">Explore the interactive lab →</a>`:''}</div></div>
    <div class="detail-grid"><div><h3>Questions</h3>${(p.questions||[]).map((q,i)=>`<div class="question"><span>Q${String(i+1).padStart(2,'0')}</span>${esc(q)}</div>`).join('')}</div>
    <div><h3>Source</h3><p class="dim">Implementation, history, and technical details live in the public repository.</p>${sourceUrl?`<a class="pill hot" href="${esc(sourceUrl)}" target="_blank" rel="noopener noreferrer">Open repository ↗</a>`:''}${p.demo?`<a class="pill" href="${esc(p.demo)}" target="_blank" rel="noopener noreferrer">Open live demo ↗</a>`:''}</div></div>
  </div></div></div>`;
}

function About(){
  return `<div class="page"><div class="wrap"><div class="portfolio">
    <span class="label">About the operator</span><h1>SAHAND<br><em>KHODAYI</em></h1>
    <p class="lead">AI / Machine Learning · Mathematics · C / Systems</p>
    <p class="bio">I am a computer engineering student interested in understanding intelligent systems from the mathematics behind learning to the software and hardware underneath them. This site is a public workbench: projects, experiments, and explanations built while learning.</p>
    <div class="portfolio-actions"><a class="pill hot" href="https://github.com/sahandkhodayi" target="_blank" rel="noopener noreferrer">GitHub ↗</a><a class="pill" href="#/lab">The lab</a><a class="pill" href="#/projects">Projects</a></div>
    <div class="portfolio-work"><h2>Selected work</h2>${PROJECTS.map(p=>`<a href="#/projects/${p.slug}"><span>${esc(p.id)}</span><b>${esc(p.title)}</b><small>${esc(p.tags.join(' · '))}</small><i>↗</i></a>`).join('')}</div>
  </div></div></div>`;
}

/* ============================================================
   RENDER
   ============================================================ */
function render(){
  const r=route(),sub=subroute();
  let view;
  if(r==='projects'&&sub)view=()=>ProjectDetail(sub);
  else view={home:Home,lab:Lab,projects:Projects,about:About}[r]||Home;
  if(!app)return;
  app.innerHTML=view();
  document.querySelectorAll('#nav a').forEach(a=>{
    const href=a.getAttribute('href'),active=href==='#/'+r||(r==='home'&&href==='#/');
    a.classList.toggle('active',active);
    if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
  });
  document.title=r==='projects'&&sub?(project(sub)?.title||'Project')+' — LARPSOCIETY':({home:'LARPSOCIETY — AI / Systems / Experiments',lab:'Lab — LARPSOCIETY',projects:'Projects — LARPSOCIETY',about:'About — LARPSOCIETY'}[r]||'LARPSOCIETY');
  window.scrollTo(0,0);
  startClock();
  if(r==='lab')window.dispatchEvent(new CustomEvent('lab:mount'));
}

/* ============================================================
   CLOCK
   ============================================================ */
function startClock(){
  const el = document.getElementById('clock');
  if (!el) return;
  const tick = () => {
    const d = new Date();
    el.textContent = [d.getHours(), d.getMinutes(), d.getSeconds()]
      .map(n => String(n).padStart(2, '0')).join(':');
  };
  tick();
  clearInterval(startClock._h);
  startClock._h = setInterval(tick, 1000);
}

/* ============================================================
   COMMAND PALETTE
   ============================================================ */
const CMDS = [
  { cmd: 'home',     desc: 'go home',           action: () => location.hash = '#/' },
  { cmd: 'lab',      desc: 'the four demos',    action: () => location.hash = '#/lab' },
  { cmd: 'projects', desc: 'writeups',          action: () => location.hash = '#/projects' },
  { cmd: 'about',    desc: 'who made this',     action: () => location.hash = '#/about' },
  { cmd: 'github',   desc: 'open github',       action: () => window.open('https://github.com/sahandkhodayi', '_blank') },
  { cmd: 'theme',    desc: 'toggle LARP mode',  action: () => { const e = new KeyboardEvent('keydown', {key:'k', bubbles:true}); document.dispatchEvent(e); } },
  { cmd: 'breach',   desc: 'run the breach game', action: () => window.__larpBreach && window.__larpBreach() },
  { cmd: 'shutdown', desc: 'halt the session',  action: () => window.__larpShutdown && window.__larpShutdown() },
  { cmd: 'reload',   desc: 'reload',            action: () => location.reload() },
];

let palIdx = 0, palFiltered = CMDS;
function openPalette(){
  const el = document.getElementById('palette');
  if (!el) return;
  el.hidden = false; palIdx = 0; palFiltered = CMDS; drawPalette();
  const input = document.getElementById('palette-input');
  input.value = ''; input.focus();
}
function closePalette(){ const el = document.getElementById('palette'); if (el) el.hidden = true; }
function drawPalette(){
  const list = document.getElementById('palette-list');
  if (!list) return;
  list.innerHTML = palFiltered.length
    ? palFiltered.map((c,i) => `
        <div class="pal-item ${i === palIdx ? 'sel' : ''}" data-i="${i}">
          <span class="pal-cmd">${esc(c.cmd)}</span>
          <span class="pal-desc">${esc(c.desc)}</span>
        </div>`).join('')
    : `<div class="pal-item dim">no matching command</div>`;
  list.querySelectorAll('.pal-item[data-i]').forEach(el => {
    el.addEventListener('click', () => runPalette(+el.dataset.i));
  });
}
function runPalette(i){ const c = palFiltered[i]; if (!c) return; closePalette(); c.action(); }

document.addEventListener('keydown', e => {
  const pal = document.getElementById('palette');
  const isOpen = pal && !pal.hidden;
  const typing = /input|textarea/i.test(e.target.tagName);
  if (((e.key === '/' && !isOpen && !typing) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k'))){
    e.preventDefault(); openPalette(); return;
  }
  if (isOpen){
    if (e.key === 'Escape'){ e.preventDefault(); closePalette(); }
    else if (e.key === 'ArrowDown'){ e.preventDefault(); palIdx = Math.min(palIdx + 1, palFiltered.length - 1); drawPalette(); }
    else if (e.key === 'ArrowUp'){ e.preventDefault(); palIdx = Math.max(palIdx - 1, 0); drawPalette(); }
    else if (e.key === 'Enter'){ e.preventDefault(); runPalette(palIdx); }
  }
});
document.addEventListener('input', e => {
  if (e.target.id !== 'palette-input') return;
  const q = e.target.value.toLowerCase().trim();
  palFiltered = !q ? CMDS : CMDS.filter(c => c.cmd.includes(q) || c.desc.toLowerCase().includes(q));
  palIdx = 0; drawPalette();
});
document.addEventListener('click', e => {
  const pal = document.getElementById('palette');
  if (!pal || pal.hidden) return;
  const footBtn = e.target.closest('.palette-foot [data-act]');
  if (footBtn){
    const act = footBtn.dataset.act;
    if (act === 'close') return closePalette();
    if (act === 'up'){ palIdx = Math.max(palIdx - 1, 0); drawPalette(); }
    if (act === 'down'){ palIdx = Math.min(palIdx + 1, palFiltered.length - 1); drawPalette(); }
    if (act === 'run') runPalette(palIdx);
    return;
  }
  if (e.target === pal) closePalette();
});

/* ============================================================
   MOBILE MENU
   ============================================================ */
document.addEventListener('click', e => {
  const btn = e.target.closest('#menu');
  const nav = document.getElementById('nav');
  if (btn && nav){
    const open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  if (e.target.closest('#nav a')){
    document.getElementById('nav')?.classList.remove('open');
  }
});

/* ============================================================
   BOOT
   ============================================================ */
window.addEventListener('hashchange', render);
render();