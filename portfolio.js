const SITE={github:"https://github.com/sahandkhodayi",linkedin:"https://linkedin.com/in/sahandkhodayi",telegram:"https://t.me/ShGody"};
const P=[
{id:"01",slug:"larpy",title:"L.A.R.P.Y.",category:"Desktop AI",question:"How can an AI study companion help without getting in the way?",desc:"A native desktop study companion built with PySide6 and Qt. It combines streaming AI chat, local conversation history, and a deliberate snapshot workflow for study material.",tags:["Python","PySide6 / Qt","LLM API","SQLite","Desktop"],status:"In development",art:"larpy",repo:"https://github.com/sahandkhodayi/L.A.R.P.Y",detail:["Native PySide6 / Qt desktop application","Streaming assistant responses and cancellable work","Local conversation history with SQLite","Explicit screenshot or image import with review","Optional local Pix2Text CPU extraction; only reviewed text can be sent"],notes:["Native, not web-wrapped","Local-first snapshot flow","Streaming, cancellation, and persistence"]},
{id:"02",slug:"black-hole-lab",title:"Black Hole Lab",category:"Scientific ML",question:"How closely can a learned model follow a numerical photon trajectory?",desc:"A study of photon trajectories around a Schwarzschild black hole. SciPy DOP853 provides the numerical reference for comparing a supervised MLP with teacher-guided PPO.",tags:["Differential equations","SciPy","MLP","PPO","Simulation"],status:"Built",art:"blackhole",repo:"https://github.com/sahandkhodayi/Black-Hole",demo:"https://larpsociety.ir/Black-Hole/",detail:["Schwarzschild photon-orbit equation","SciPy solve_ivp with DOP853 reference","Supervised MLP and reference-guided PPO","Autoregressive prediction on held-out trajectories","Model approximates reference trajectories, not a physical solver"],notes:["Numerical reference with DOP853","Recorded five-trajectory test: normalized RMSE 0.04115 (MLP) vs 0.28818 (PPO)","Results are specific to the recorded split and setup"]},
{id:"03",slug:"nn-from-scratch",title:"NN from Scratch",category:"Deep Learning",question:"How does backpropagation work when every step is implemented by hand?",desc:"A neural network implemented with Python and NumPy from first principles: custom neurons and layers, forward propagation, backpropagation, gradient calculation, and a training loop. An accompanying GUI makes its learning process visible.",tags:["Python","NumPy","Backpropagation","Visualization"],status:"Built",art:"neural",repo:"https://github.com/sahandkhodayi/NN-s-from-scratch-with-viuals",detail:["Python and NumPy implementation","Custom neurons, layers, weights, and biases","Forward pass, chain-rule backpropagation, gradient descent","Network structure, decision boundary, and error curve"],notes:["No autograd: forward and backward passes are implemented directly","The companion interface exposes the network and training behavior"]},
{id:"04",slug:"number-guesser",title:"AI Number Guesser",category:"Computer Vision",question:"Can a CNN trained in Python be used from a C application?",desc:"A hybrid desktop application with a C drawing interface and a PyTorch-trained convolutional neural network on MNIST. C and Python are connected for real-time handwritten digit inference.",tags:["C","Python","PyTorch","CNN","MNIST"],status:"Built",art:"vision",repo:"https://github.com/sahandkhodayi/Number-Guesser",detail:["28 × 28 grayscale handwritten digit input","CNN trained with PyTorch on MNIST","C drawing canvas and desktop UI","C / Python integration for real-time prediction"],notes:["Cross-language integration between a native C interface and a Python model","The user draws a digit, prepares the input, and receives a prediction"]},
{id:"05",slug:"ml-models-from-scratch",title:"Machine Learning Models",category:"Classical ML",question:"What does gradient descent actually do to a model?",desc:"Linear and logistic regression implemented from scratch with NumPy, including feature normalization, gradient descent, evaluation metrics, and the mathematics behind each update.",tags:["Python","NumPy","Regression","Optimization"],status:"Built",art:"regression",repo:"https://github.com/sahandkhodayi/Machine-learning-Models",detail:["Linear regression and logistic regression","NumPy implementation without a high-level estimator","Gradient descent and feature normalization","R² and classification accuracy"],notes:["Loss functions and gradients are derived and implemented directly","Training curves and prediction comparisons make optimization visible"]},
{id:"06",slug:"math-network",title:"Math Network",category:"Mathematical ML",question:"Why are high-frequency functions harder for a plain MLP to learn?",desc:"A PyTorch MLP learns mathematical functions using Fourier-feature inputs. The project compares the target function with the model approximation and explores how input representation changes learning behavior.",tags:["PyTorch","MLP","Fourier Features","Mathematics"],status:"Built",art:"fourier",repo:"https://github.com/sahandkhodayi/Math-Network",detail:["PyTorch multi-layer perceptron","Fourier feature encoding","Visual comparison of target and learned function"],notes:["Fourier features provide a richer representation for rapid variation","Target and predicted functions can be inspected visually"]},
{id:"07",slug:"sys-journey",title:"System Journey",category:"Computer Systems",question:"What happens underneath the abstractions application code relies on?",desc:"A connected learning repository that links CSAPP and OSTEP concepts with explanations, runnable experiments, exercises, quizzes, and a generated book-like website.",tags:["C","Linux","Operating Systems","Architecture","Systems"],status:"In development",art:"chip",repo:"https://github.com/sahandkhodayi/sys-journey",detail:["C, compilation, linking, and machine representation","Processes, virtual memory, concurrency, storage, and networking","Runnable experiments paired with explanations","Exercises, quizzes, and a generated documentation website"],notes:["A connected path from machine-level details to operating-system abstractions","Learning through experiments, observations, and explanation"]}
];
const MEDIA={
"larpy":[["image","/media/project-assets/larpy-icon.png","L.A.R.P.Y. application icon from the project repository"]],
"black-hole-lab":[
["image","/media/project-assets/black-hole-rays.png","Schwarzschild photon trajectory from the Black Hole repository"],
["image","/media/project-assets/black-hole-trajectories.png","DOP853 reference trajectory dataset"],
["image","/media/project-assets/black-hole-prediction-comparison.png","DOP853 reference vs MLP and PPO predictions"],
["image","/media/project-assets/black-hole-mean-error.png","MLP vs PPO component error on held-out rays"],
["image","/media/project-assets/black-hole-rollout.png","MLP autoregressive rollout validation"],
["image","/media/project-assets/black-hole-heldout-error.png","Held-out error by test ray"]
],
"nn-from-scratch":[["image","/media/project-assets/nn-from-scratch-gui.jpg","Neural Network Playground — actual project GUI"]],
"number-guesser":[["image","/media/project-assets/number-guesser-demo.gif","Number Guesser Pro — actual desktop application screenshot"]],
"ml-models-from-scratch":[
["image","/media/project-assets/ml-models-graph.png","Optimization graph from the Machine Learning Models repository"],
["image","/media/ml-models-from-scratch/data.png","Training data and regression setup"],
["image","/media/ml-models-from-scratch/logistic%20(1).png","Logistic regression visualization"]
],
"math-network":[["image","/media/math-network/photo_2026-09-19_17-52-15.jpg","Math Network experiment"],["video","/media/math-network/Recording%202026-09-19%20175009.mp4","Math Network training run"]]
};
const app=document.getElementById("app");
function esc(s){return String(s||"").replace(/[&<>\"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c];});}
const ART_FILES={
larpy:"/media/project-assets/larpy-icon.png",
blackhole:"/media/project-assets/black-hole-rays.png",
neural:"/media/project-assets/nn-from-scratch-gui.jpg",
vision:"/media/project-assets/number-guesser-demo.gif",
regression:"/media/project-assets/ml-models-graph.png",
fourier:"/media/math-network/photo_2026-09-19_17-52-15.jpg",
computer:"/media/project-assets/larpy-icon.png"
};
function art(name,label){
if(name==="chip"){
return '<figure class="project-art project-art-terminal" role="img" aria-label="System Journey repository structure and curriculum"><div class="terminal-art-window"><div class="terminal-art-bar"><i></i><i></i><i></i><b>sys-journey</b></div><pre><span class="terminal-muted">$ tree -L 2</span>\nsys-journey/\n├── book/\n├── curriculum/\n│   ├── CSAPP/\n│   └── OSTEP/\n├── assessments/\n├── catalog/\n└── sitegen/build.py\n\n<span class="terminal-green">133 pages built</span>\n<span class="terminal-muted">C · memory · processes · Linux</span></pre></div></figure>';
}
var src=ART_FILES[name]||ART_FILES.larpy;
return '<figure class="project-art art-'+esc(name)+'"><img src="'+src+'" alt="'+esc(label)+'" loading="lazy" decoding="async"></figure>';
}
function tags(list){return '<div class="project-tags">'+list.map(function(t){return '<span>'+esc(t)+'</span>';}).join("")+"</div>";}
function card(p){return '<a class="project-card '+(p.slug==="larpy"?"featured":"")+' reveal" href="#/projects/'+p.slug+'">'+art(p.art,p.title+" generated cover art")+'<div class="project-card-content"><div class="project-card-meta"><span>'+esc(p.category)+'</span><span>'+p.id+" / 07</span></div><div class=\"project-card-title\"><h3>"+esc(p.title)+'</h3><span>↗</span></div><p>'+esc(p.desc)+'</p>'+tags(p.tags.slice(0,4))+"</div></a>";}
function homeProject(p,i){return '<a class="story-project reveal" href="#/projects/'+p.slug+'"><span class="story-project-no">'+String(i+1).padStart(2,"0")+'</span>'+art(p.art,p.title+" project artwork")+'<div class="story-project-copy"><div class="story-project-meta"><span>'+esc(p.category)+'</span><span>'+esc(p.status)+'</span></div><h3>'+esc(p.title)+'</h3><p>'+esc(p.desc)+'</p><div class="story-project-tags">'+p.tags.slice(0,4).map(function(t){return '<span>'+esc(t)+'</span>';}).join("")+'</div></div><span class="story-project-arrow">↗</span></a>';}
function Home(){
const featured=P.find(function(p){return p.slug==="larpy";})||P[0];
return '<div class="page scroll-story"><div class="wrap story-wrap">'+
'<section class="story-section story-hero" id="intro" data-story-section><div class="story-hero-grid"><div class="story-hero-copy reveal"><div class="eyebrow"><i class="signal"></i> SAHAND KHODAYI <b></b> AI / SYSTEMS</div><h1>Building intelligence.<br><em>Understanding the machine.</em></h1><p>I’m a computer engineering student exploring AI and machine learning from first principles, with a parallel interest in the mathematics and systems underneath software. I learn by building, measuring, and making the hidden parts visible.</p><div class="hero-actions"><a class="button primary" href="#work">Explore my work <span>↓</span></a><a class="button quiet" href="#cv">View CV <span>↗</span></a></div><div class="hero-footnote"><span>COMPUTER ENGINEERING</span><i></i><span>AI / ML</span><i></i><span>C / SYSTEMS</span></div></div><div class="story-hero-visual story-hero-core reveal"><div class="larpy-core-stage" id="larpy-core-stage" aria-label="Interactive L.A.R.P.Y. orbital core. Drag to rotate."><div class="core-stage-reticle" aria-hidden="true"></div></div><div class="core-stage-footer"><span><i></i> KINETIC KNOWLEDGE ENGINE</span><span class="core-stage-hint">DRAG TO ROTATE</span><button type="button" id="larpy-core-reset" aria-label="Reset L.A.R.P.Y. core rotation">RESET ↺</button></div></div></div></section>'+
'<section class="story-section story-focus" id="focus" data-story-section><div class="story-section-head reveal"><span class="eyebrow">01 / WHAT I EXPLORE</span><h2>Three layers.<br><em>One connected curiosity.</em></h2><p>I’m interested in the full path from mathematical ideas to learned behavior and the machines that execute it.</p></div><div class="focus-grid"><article class="focus-item reveal"><span class="focus-no">01</span><span class="focus-kicker">LEARNING</span><h3>AI & Machine Learning</h3><p>Classical ML, deep learning, neural networks, computer vision, and experiments that make model behavior easier to inspect.</p><span class="focus-foot">PYTORCH · NUMPY · CV</span></article><article class="focus-item reveal"><span class="focus-no">02</span><span class="focus-kicker">FOUNDATIONS</span><h3>Mathematics</h3><p>Linear algebra, calculus, probability, optimization, and the mathematical structure behind algorithms and function approximation.</p><span class="focus-foot">LINEAR ALGEBRA · OPTIMIZATION</span></article><article class="focus-item reveal"><span class="focus-no">03</span><span class="focus-kicker">EXECUTION</span><h3>Systems & C</h3><p>Memory, compilation, architecture, operating systems, and the low-level details hidden beneath everyday software.</p><span class="focus-foot">C · LINUX · OS</span></article></div></section>'+
'<section class="story-section story-method" id="approach" data-story-section><div class="story-section-head reveal"><span class="eyebrow">02 / HOW I WORK</span><h2>Build it. Measure it.<br><em>Understand why.</em></h2><p>I prefer projects that expose their own mechanisms: code you can inspect, experiments you can reproduce, and results with clear limits.</p></div><div class="method-line"><article class="method-step reveal"><span>01</span><h3>Build</h3><p>Turn a question into a small working system. Implement the essential pieces instead of hiding them behind abstractions.</p></article><article class="method-step reveal"><span>02</span><h3>Measure</h3><p>Run experiments, compare approaches, inspect failure cases, and keep the evaluation tied to what was actually tested.</p></article><article class="method-step reveal"><span>03</span><h3>Explain</h3><p>Document the pipeline, assumptions, and limitations so the result is useful to someone other than its author.</p></article></div></section>'+
'<section class="story-section story-feature" id="featured" data-story-section><div class="story-section-head reveal"><span class="eyebrow">03 / CURRENTLY BUILDING</span><h2>A desktop assistant,<br><em>not another chatbot.</em></h2></div><div class="featured-project reveal"><div class="featured-project-art">'+art(featured.art,"L.A.R.P.Y. generated project artwork")+'</div><div class="featured-project-copy"><div class="story-project-meta"><span>'+esc(featured.category)+'</span><span>FEATURED PROJECT</span></div><h3>'+esc(featured.title)+'</h3><p>'+esc(featured.desc)+'</p><div class="story-project-tags">'+featured.tags.slice(0,4).map(function(t){return '<span>'+esc(t)+'</span>';}).join("")+'</div><a class="text-link" href="#/projects/larpy">Explore L.A.R.P.Y. ↗</a></div></div></section>'+
'<section class="story-section story-work" id="work" data-story-section><div class="story-section-head reveal"><span class="eyebrow">04 / SELECTED PROJECTS</span><div class="work-heading-row"><h2>Projects & experiments.</h2><span class="work-count">07 PROJECTS</span></div><p>Seven builds across desktop AI, scientific machine learning, neural networks, computer vision, classical ML, mathematical modeling, and computer systems. Open a project for its implementation, engineering notes, evidence, and source code.</p></div><div class="story-project-list">'+P.filter(function(p){return p.slug!=="larpy";}).map(function(p,i){return homeProject(p,i+1);}).join("")+'</div><a class="text-link work-index-link" href="#/projects">Open the full project index ↗</a></section>'+
'<section class="story-section story-about" id="about" data-story-section><div class="story-section-head reveal"><span class="eyebrow">05 / A LITTLE CONTEXT</span><h2>Learning in public.<br><em>Building in the open.</em></h2></div><div class="about-story-grid"><div class="about-story-main reveal"><span class="about-story-label">EDUCATION</span><h3>Computer Engineering</h3><p>Shahid Madani University of Azerbaijan</p><p class="about-muted">Undergraduate student · Term 3</p><div class="about-story-rule"></div><span class="about-story-label">COMMUNITY</span><h3>StudyBuild</h3><p>Member of a small programming community centered on collaborative learning.</p></div><div class="about-story-side reveal"><span class="about-story-label">CURRENT TOOLKIT</span><div class="tool-list">'+["Python","C","PyTorch","NumPy","Scikit-learn","OpenCV","Linux / WSL2","Git","Qt / PySide6","SQLite"].map(function(t){return "<span>"+t+"</span>";}).join("")+'</div><p class="about-side-note">My focus is broad AI/ML, supported by mathematics and systems knowledge — not one framework or one model family.</p><div class="about-story-rule"></div><span class="about-story-label">AREAS I KEEP STUDYING</span><div class="knowledge-list"><div><b>Classical machine learning</b><span>Regression, optimization, feature scaling, evaluation, generalization</span></div><div><b>Deep learning</b><span>MLPs, CNNs, backpropagation, representation learning, training dynamics</span></div><div><b>LLMs & AI agents</b><span>Language-model APIs, tool use, agent workflows, context and application integration</span></div><div><b>Reinforcement learning</b><span>Policy optimization, PPO experiments, reward design, evaluation and limitations</span></div><div><b>Computer vision</b><span>Image processing, visual representations, feature extraction, CNN inference</span></div><div><b>Mathematics & scientific computing</b><span>Linear algebra, calculus, probability, differential equations, numerical methods</span></div><div><b>Scientific machine learning</b><span>Learning from numerical simulations, trajectory prediction, error analysis</span></div><div><b>Systems & software engineering</b><span>C, memory, compilation, architecture, operating systems, Linux, desktop applications</span></div></div></div></div></section>'+
'<section class="story-section story-contact" id="cv" data-story-section><div class="cv-story-card reveal"><div><span class="eyebrow">06 / NEXT</span><h2>Want the full picture?</h2><p>See my education, technical skills, independent study, and selected projects in one place.</p><div class="cv-story-actions"><a class="button primary" href="#/cv">Open CV <span>↗</span></a><a class="button quiet" href="https://github.com/sahandkhodayi" target="_blank" rel="noopener noreferrer">GitHub <span>↗</span></a><a class="button quiet" href="https://linkedin.com/in/sahandkhodayi" target="_blank" rel="noopener noreferrer">LinkedIn <span>↗</span></a><a class="button quiet" href="https://t.me/ShGody" target="_blank" rel="noopener noreferrer">Telegram <span>↗</span></a></div></div><div class="cv-story-mark" aria-hidden="true">LS<span>·</span></div></div><div class="end-note reveal"><span>THANKS FOR SCROLLING.</span><span>QUESTIONS INTO CODE. RESULTS INTO KNOWLEDGE.</span></div></section>'+
'</div></div>';
}
function Research(){return "\n<div class=\"page research-page\"><div class=\"wrap research-wrap\">\n<div class=\"cv-toolbar\"><a class=\"back-link\" href=\"#/\">← Back to portfolio</a><span class=\"paper-kicker\">RESEARCH / DIFFERENTIAL EQUATIONS</span></div>\n<article class=\"paper-sheet\">\n<header class=\"paper-header\"><div class=\"paper-header-copy\"><span class=\"eyebrow\">COURSE RESEARCH REPORT · 2026</span><h1>Numerical simulation of photon trajectories around a Schwarzschild black hole</h1><p class=\"paper-subtitle\">Solving the photon geodesic equation with DOP853 and comparing machine-learning models: MLP and PPO.</p></div><img class=\"paper-cover\" src=\"/media/project-assets/black-hole-rays.png\" alt=\"Illustration of a Schwarzschild black hole and its accretion disk\" loading=\"eager\"></header>\n<div class=\"paper-meta-grid\"><div><span>AUTHORS</span><strong>Sahand Khodayi<br>Shirin Aghajani Azar</strong></div><div><span>COURSE</span><strong>Differential Equations</strong></div><div><span>INSTRUCTOR</span><strong>Dr. Haghighatdoost</strong></div><div><span>SUBJECT</span><strong>General Relativity · Scientific ML</strong></div></div>\n<section class=\"paper-section\"><div class=\"paper-section-heading\"><span>01</span><h2>Abstract</h2></div><p>We study the paths of light in the gravitational field of a non-rotating, uncharged Schwarzschild black hole. After normalizing the Schwarzschild radius to one and using the inverse-radius variable, the photon-orbit equation is written as a second-order ordinary differential equation. SciPy's adaptive DOP853 integrator generates numerical reference trajectories. A supervised multilayer perceptron (MLP) and a reference-guided Proximal Policy Optimization (PPO) agent are then compared on unseen trajectories using autoregressive rollout.</p><p>The recorded experiment reports a mean normalized RMSE of <strong>0.041151 for MLP</strong> and <strong>0.288180 for PPO</strong> over five held-out rays. These values describe this implementation and split only; they are not a general ranking of supervised learning and reinforcement learning.</p></section>\n<section class=\"paper-section paper-equation-section\"><div class=\"paper-section-heading\"><span>02</span><h2>Physical model</h2></div><p>The model is a static, spherically symmetric Schwarzschild black hole. With the Schwarzschild radius normalized to one and u = 1/r, the photon-orbit equation is written below. Both derivatives are with respect to the angular coordinate φ:</p><div class=\"paper-equation\" role=\"math\" aria-label=\"The second derivative of u with respect to phi, plus u, equals three halves u squared\"><span class=\"equation-fraction\"><span>d<sup>2</sup>u</span><span>d&phi;<sup>2</sup></span></span><span class=\"equation-operator\">+</span><span>u</span><span class=\"equation-operator\">=</span><span class=\"equation-fraction\"><span>3</span><span>2</span></span><span>u<sup>2</sup></span></div><p>The event horizon lies at r/rₛ = 1, while the Schwarzschild photon sphere is at r/rₛ = 1.5. The study focuses on escaping scattering trajectories with a turning point outside the photon sphere.</p></section>\n<section class=\"paper-section\"><div class=\"paper-section-heading\"><span>03</span><h2>Method and experiment design</h2></div><div class=\"paper-method-grid\"><div><b>Numerical reference</b><p>The ODE is converted to a first-order system and integrated with SciPy solve_ivp using DOP853.</p></div><div><b>Dataset</b><p>Thirty complete escaping trajectories are generated. Splitting by full ray avoids leakage between neighboring points from the same path.</p></div><div><b>Models</b><p>A supervised MLP is compared with PPO, whose reward is guided by distance from the DOP853 reference.</p></div><div><b>Evaluation</b><p>Both models predict autoregressively on the same five test rays excluded from training and checkpoint selection.</p></div></div><img class=\"paper-wide-figure\" src=\"/media/project-assets/black-hole-trajectories.png\" alt=\"Original DOP853 reference photon trajectories from Black Hole Lab\" loading=\"lazy\"><p class=\"paper-caption\">Experiment pipeline. The split is performed by complete trajectory: 21 training rays, 4 validation rays, and 5 test rays.</p></section>\n<section class=\"paper-section\"><div class=\"paper-section-heading\"><span>04</span><h2>Recorded results</h2></div><p>The following values are the means across the five shared held-out test trajectories, as recorded in the report.</p><div class=\"paper-results-table\"><div class=\"paper-results-head\"><span>METRIC</span><span>MLP</span><span>PPO</span></div><div><span>Normalized RMSE</span><strong>0.041151</strong><strong>0.288180</strong></div><div><span>u-component RMSE</span><strong>0.003937</strong><strong>0.103868</strong></div><div><span>v-component RMSE</span><strong>0.011515</strong><strong>0.067933</strong></div></div><img class=\"paper-wide-figure paper-chart\" src=\"/media/project-assets/black-hole-mean-error.png\" alt=\"Original MLP vs PPO held-out component error comparison\" loading=\"lazy\"><p class=\"paper-caption\">Original component-error figure from the project repository. The normalized trajectory RMSE values are reported in the table above.</p><div class=\"paper-figure-grid\"><figure><img src=\"/media/project-assets/black-hole-prediction-comparison.png\" alt=\"DOP853 reference compared with learned trajectory predictions\" loading=\"lazy\"><figcaption>Trajectory prediction compared with the numerical reference</figcaption></figure><figure><img src=\"/media/project-assets/black-hole-heldout-error.png\" alt=\"Held-out error by ray\" loading=\"lazy\"><figcaption>Error across the five held-out rays</figcaption></figure><figure><img src=\"/media/project-assets/black-hole-rollout.png\" alt=\"MLP autoregressive rollout validation\" loading=\"lazy\"><figcaption>Autoregressive rollout validation</figcaption></figure></div></section>\n<section class=\"paper-section\"><div class=\"paper-section-heading\"><span>05</span><h2>Interpretation and limitations</h2></div><ul class=\"paper-limitations\"><li>The dataset contains 30 trajectories, with only five reserved for testing.</li><li>The training budgets and optimization procedures for MLP and PPO are not fully matched.</li><li>PPO uses a reward computed from the DOP853 reference, so it is reference-guided rather than independent of the numerical solution.</li><li>Autoregressive rollout can accumulate small prediction errors over time.</li><li>The learned models approximate trajectories generated by the numerical solver; they do not replace the physical equation or constitute a new relativistic solver.</li></ul></section>\n<section class=\"paper-section paper-files\"><div class=\"paper-section-heading\"><span>06</span><h2>Research files</h2></div><p>The portfolio repository has a dedicated folder for this project summary. The technical repository contains the implementation, numerical trajectory data, experiment configuration, research figures, and reproduction instructions.</p><div class=\"paper-actions\"><a class=\"button primary\" href=\"https://github.com/sahandkhodayi/Black-Hole\" target=\"_blank\" rel=\"noopener noreferrer\">Open research repository ↗</a><a class=\"button quiet\" href=\"https://github.com/sahandkhodayi/Black-Hole/tree/main/docs/research\" target=\"_blank\" rel=\"noopener noreferrer\">Research folder & figures ↗</a><a class=\"button quiet\" href=\"https://github.com/sahandkhodayi/sahandkhodayi.github.io/tree/main/research/black-hole-lab\" target=\"_blank\" rel=\"noopener noreferrer\">Portfolio research folder ↗</a><a class=\"button quiet\" href=\"https://github.com/sahandkhodayi/sahandkhodayi.github.io/blob/main/research/black-hole-lab/paper-summary.md\" target=\"_blank\" rel=\"noopener noreferrer\">Paper summary file ↗</a><a class=\"button quiet\" href=\"https://larpsociety.ir/Black-Hole/\" target=\"_blank\" rel=\"noopener noreferrer\">Interactive project ↗</a></div><div class=\"paper-source-list\"><a href=\"https://github.com/sahandkhodayi/Black-Hole/blob/main/README.md\" target=\"_blank\" rel=\"noopener noreferrer\"><span>README</span><small>Project overview and setup</small>↗</a><a href=\"https://github.com/sahandkhodayi/Black-Hole/tree/main/src\" target=\"_blank\" rel=\"noopener noreferrer\"><span>src/</span><small>Numerical solver and model implementation</small>↗</a><a href=\"https://github.com/sahandkhodayi/Black-Hole/tree/main/data\" target=\"_blank\" rel=\"noopener noreferrer\"><span>data/</span><small>Reference trajectories and split manifests</small>↗</a><a href=\"https://github.com/sahandkhodayi/Black-Hole/tree/main/docs/research\" target=\"_blank\" rel=\"noopener noreferrer\"><span>docs/research/</span><small>Research figures and supporting notes</small>↗</a></div></section>\n<footer class=\"paper-footer\"><span>LARPSOCIETY · SAHAND KHODAYI</span><span>AI / ML · MATHEMATICS · SYSTEMS</span></footer>\n</article><div class=\"paper-bottom-links\"><a href=\"#/projects/black-hole-lab\">← Black Hole Lab project details</a><a href=\"#/\">Back to portfolio top ↑</a></div></div></div>";}
function Projects(){return '<div class="page"><div class="wrap"><section class="page-heading reveal"><span class="eyebrow">PROJECT INDEX / 07</span><h1>A record of<br><em>building and learning.</em></h1><p>Selected implementations, research experiments, and ongoing systems work. Each project starts with a question and ends with something inspectable.</p></section><div class="project-grid project-grid-page">'+P.map(card).join("")+'</div></div></div>';}
function Detail(slug){var p=P.find(function(x){return x.slug===slug;});if(!p)return '<div class="page"><div class="wrap page-heading"><span class="eyebrow">404 / NOT FOUND</span><h1>Wrong <em>path.</em></h1><a class="button primary" href="#/projects">Back to projects</a></div></div>';var specs=p.detail.map(function(t,i){return '<div class="spec-row"><span>'+String(i+1).padStart(2,"0")+'</span><b>'+esc(["Architecture","Implementation","Method","Evaluation","Scope"][i]||"Detail")+'</b><p>'+esc(t)+"</p></div>";}).join("");var notes=p.notes.map(function(t,i){return '<article><span>0'+(i+1)+'</span><h3>'+esc(["What is built","Engineering choice","Interpretation"][i]||"Design note")+'</h3><p>'+esc(t)+"</p></article>";}).join("");var items=(MEDIA[slug]||[]).map(function(m){return "<figure>"+(m[0]==="video"?'<video controls preload="metadata"><source src="'+esc(m[1])+'"></video>':'<img src="'+esc(m[1])+'" alt="'+esc(m[2])+'" loading="lazy">')+"<figcaption>"+esc(m[2])+"</figcaption></figure>";}).join("");return '<div class="page"><div class="wrap project-detail"><a class="back-link" href="#/projects">← Back to selected work</a><header class=\"detail-hero reveal\"><div class=\"detail-heading\"><div class=\"eyebrow\">'+esc(p.category)+" <b></b> "+esc(p.status)+'</div><h1>'+esc(p.title)+'</h1><p class=\"detail-question\">'+esc(p.question)+'</p><p class=\"detail-lead\">'+esc(p.desc)+'</p>'+tags(p.tags)+'<div class=\"detail-actions\"><a class=\"button primary\" href=\"'+esc(p.repo)+'\" target=\"_blank\" rel=\"noopener noreferrer\">Open source repository ↗</a>'+(p.demo?'<a class=\"button quiet\" href=\"'+esc(p.demo)+'\" target=\"_blank\" rel=\"noopener noreferrer\">Live project ↗</a>':"")+(p.slug==="black-hole-lab"?'<a class="button quiet" href="#/research">Read research paper ↗</a>':"")+'</div></div>'+art(p.art,p.title+" project artwork")+'</header><section class="detail-section reveal"><div class="detail-section-head"><span class="eyebrow">IMPLEMENTATION</span><h2>How it is put together.</h2></div><div class="spec-list">'+specs+'</div></section><section class="detail-section reveal"><div class="detail-section-head"><span class="eyebrow">ENGINEERING NOTES</span><h2>What matters in this build.</h2></div><div class="highlight-grid">'+notes+'</div></section>'+(items?'<section class="detail-section reveal"><div class="detail-section-head"><span class="eyebrow">PROJECT MEDIA</span><h2>From the actual project.</h2></div><div class="media-grid">'+items+'</div></section>':"")+'<section class="detail-section reveal"><div class="detail-section-head"><span class="eyebrow">NEXT QUESTIONS</span><h2>What I want to understand next.</h2></div><div class="question-list"><div><span>Q01</span><p>What are the limits of this approach, and how should they be measured?</p></div><div><span>Q02</span><p>Which experiment would best test the next design decision?</p></div><div><span>Q03</span><p>How can the implementation become easier to inspect and reproduce?</p></div></div></section></div></div>';}
function About(){return '<div class="page"><div class="wrap"><section class="about-hero reveal"><span class="eyebrow">ABOUT</span><h1>Curious about<br><em>what makes things work.</em></h1><p class="about-lead">I’m Sahand, a computer engineering student interested in understanding intelligent systems from the mathematics behind learning to the software and hardware underneath them.</p></section><div class="about-grid"><section class="about-block reveal"><span class="eyebrow">EDUCATION</span><h2>Computer Engineering</h2><p>Shahid Madani University of Azerbaijan<br><span class="muted">Undergraduate student · Term 3</span></p></section><section class="about-block reveal"><span class="eyebrow">FOCUS</span><h2>AI, math, and systems.</h2><p>Machine learning from first principles, neural networks, computer vision, mathematical modeling, C, memory, and operating systems.</p></section><section class="about-block reveal"><span class="eyebrow">TOOLKIT</span><h2>Things I work with.</h2><div class="tool-list">'+["Python","C","PyTorch","NumPy","Scikit-learn","OpenCV","Linux / WSL2","Git","Qt / PySide6","SQLite"].map(function(t){return "<span>"+t+"</span>";}).join("")+'</div></section><section class="about-block reveal"><span class="eyebrow">OUTSIDE THE CODE</span><h2>Learning in public.</h2><p>Member of StudyBuild, a small programming community centered on collaborative learning. LARPSOCIETY is my personal space for selected projects and technical notes.</p></section></div><section class="cv-panel reveal"><div><span class="eyebrow">CURRICULUM VITAE</span><h2>More about my work and background.</h2><p>A current summary of projects, tools, education, and independent study — including L.A.R.P.Y., Black Hole Lab, and System Journey.</p></div><a class="button primary" href="#/cv">Open CV ↗</a></section><section class="contact-panel reveal"><span class="eyebrow">FIND ME ELSEWHERE</span><div><a href="'+SITE.github+'" target="_blank" rel="noopener noreferrer">GitHub ↗</a><a href="'+SITE.linkedin+'" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></div></section></div></div>';}
function CV(){var skill=[["Languages","Python, C, SQL"],["ML / DL","NumPy, PyTorch, Scikit-learn, Pandas, Keras; regression, classification, MLPs, CNNs, backpropagation"],["Computer vision","OpenCV, MediaPipe, MNIST image pipelines"],["Systems","Linux / WSL2, Git, CLI, Qt / PySide6, SQLite"],["Analysis","Matplotlib, Seaborn, CSV workflows"],["English","C1"]];return '<div class="page cv-page"><div class="wrap"><div class="cv-toolbar"><a class="back-link" href="#/about">← About</a><button class="button primary" id="print-cv">Print / Save as PDF ↓</button></div><article class="cv-sheet"><header class="cv-header"><div><span class="eyebrow">CURRICULUM VITAE / DECEMBER 2026</span><h1>Sahand Khodayi</h1><p>Computer Engineering Student · AI / Machine Learning · Computer Systems</p></div><div class="cv-links"><a href="'+SITE.github+'" target="_blank">GitHub ↗</a><a href="'+SITE.linkedin+'" target="_blank">LinkedIn ↗</a><a href="'+SITE.telegram+'" target="_blank">Telegram ↗</a><span>+98 933 725 5273</span></div></header><section class="cv-summary"><h2>Profile</h2><p>Computer Engineering undergraduate at Shahid Madani University of Azerbaijan. I study AI/ML through hands-on implementations, focusing on the mathematics behind models, building algorithms from first principles, and understanding the systems underneath software. Currently seeking an AI/ML internship.</p></section><div class="cv-two-col"><section class="cv-block"><h2>Technical Skills</h2><dl class="cv-skills">'+skill.map(function(s){return "<div><dt>"+esc(s[0])+"</dt><dd>"+esc(s[1])+"</dd></div>";}).join("")+'</dl></section><section class="cv-block"><h2>Education</h2><p><strong>B.Sc. Computer Engineering</strong><br>Shahid Madani University of Azerbaijan<br><span>Undergraduate · Term 3</span></p><h2>Community</h2><p><strong>StudyBuild</strong><br>Member of a programming community focused on collaborative learning.</p><h2>Independent Study</h2><p>MIT 6.S191, MIT Linear Algebra (Gilbert Strang), Stanford Probability, MIT Algorithms and Data Structures, CS50, and Andrew Ng’s Machine Learning / Deep Learning Specialization. Reading: Mathematics for Machine Learning, Hands-On Machine Learning, Stewart Calculus, Blitzstein Probability, Strang Linear Algebra, and CLRS.</p></section></div><section class="cv-block cv-work"><div class="cv-section-head"><h2>Selected Projects</h2><span>07 PROJECTS</span></div>'+P.map(function(p){return '<article class="cv-project"><div><h3>'+esc(p.title)+'</h3><span>'+esc(p.category)+" · "+esc(p.status)+'</span></div><p>'+esc(p.desc)+(p.slug==="black-hole-lab"?" Recorded five-trajectory test: normalized RMSE 0.04115 (MLP) vs 0.28818 (PPO).":"")+'</p><a href="'+esc(p.repo)+'" target="_blank" rel="noopener noreferrer">Repository ↗</a></article>';}).join("")+'</section><footer class="cv-footer"><span>LARPSOCIETY · Sahand Khodayi</span><span>AI / ML · Mathematics · Systems</span></footer></article></div></div>';}
function observe(){var els=document.querySelectorAll(".reveal:not(.in-view)");if(!("IntersectionObserver"in window)){els.forEach(function(e){e.classList.add("in-view");});return;}if(window._revealObserver)window._revealObserver.disconnect();window._revealObserver=new IntersectionObserver(function(rows){rows.forEach(function(r){if(r.isIntersecting){r.target.classList.add("in-view");window._revealObserver.unobserve(r.target);}});},{threshold:.12,rootMargin:"0px 0px -36px 0px"});els.forEach(function(e){window._revealObserver.observe(e);});}
function closeMenu(){var n=document.getElementById("nav"),b=document.getElementById("menu");if(n&&b){n.classList.remove("open");b.setAttribute("aria-expanded","false");}}
function initStoryScroll(){
var sections=Array.from(document.querySelectorAll("[data-story-section]"));
var links=Array.from(document.querySelectorAll("#nav [data-section-link]"));
var fill=document.getElementById("rail-progress-fill");
function update(){
var root=document.documentElement,max=root.scrollHeight-window.innerHeight,amount=max>0?Math.max(0,Math.min(1,window.scrollY/max)):0;
if(fill)fill.style.height=(amount*100).toFixed(2)+"%";
var current=sections[0]&&sections[0].id;
sections.forEach(function(s){if(s.getBoundingClientRect().top<=window.innerHeight*.42)current=s.id;});
links.forEach(function(a){var active=a.getAttribute("href")==="#"+current;a.classList.toggle("active",active);if(active)a.setAttribute("aria-current","location");else a.removeAttribute("aria-current");});
}
if(!window._storyScrollBound){window.addEventListener("scroll",function(){if(window._storyScrollUpdate)window._storyScrollUpdate();},{passive:true});window.addEventListener("resize",function(){if(window._storyScrollUpdate)window._storyScrollUpdate();});window._storyScrollBound=true;}
window._storyScrollUpdate=update;update();
}
function syncRouteNavigation(page){
  document.documentElement.dataset.route=page;
  var links=Array.from(document.querySelectorAll("#nav a"));
  links.forEach(function(link){
    var route=link.getAttribute("data-route-link");
    var active=route===page&&page!=="home";
    link.classList.toggle("active",active);
    if(active)link.setAttribute("aria-current","page");
    else if(route)link.removeAttribute("aria-current");
  });
}
function render(){
var hash=location.hash||"#/";
if(hash.charAt(0)==="#"&&hash.indexOf("#/")!==0&&hash.length>1){
var sectionId=decodeURIComponent(hash.slice(1));
if(app.dataset.view!=="home"){app.innerHTML=Home();app.dataset.view="home";document.title="LARPSOCIETY — Sahand Khodayi";observe();initStoryScroll();}
if(window.initLarpyCore)window.initLarpyCore();
syncRouteNavigation("home");
closeMenu();
requestAnimationFrame(function(){var el=document.getElementById(sectionId);if(el)el.scrollIntoView({behavior:window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});});
return;
}
var r=hash.replace(/^#\/?/,"").split("/"),page=r[0]||"home",s=r[1]||"";
if(page==="projects"&&s)app.innerHTML=Detail(s);else app.innerHTML=({home:Home,research:Research,projects:Projects,about:About,cv:CV}[page]||Home)();
app.dataset.view=page;
if(window.initLarpyCore)window.initLarpyCore();
document.title=page==="projects"&&s?((P.find(function(p){return p.slug===s;})||{}).title||"Project")+" — LARPSOCIETY":({home:"LARPSOCIETY — Sahand Khodayi",projects:"Selected Work — LARPSOCIETY",about:"About — LARPSOCIETY",cv:"CV — Sahand Khodayi",research:"Research — Sahand Khodayi"}[page]||"LARPSOCIETY");
syncRouteNavigation(page);
window.scrollTo({top:0,behavior:window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
closeMenu();observe();
if(page==="home")initStoryScroll();
var pr=document.getElementById("print-cv");if(pr)pr.addEventListener("click",function(){window.print();});
}
var menu=document.getElementById("menu"),nav=document.getElementById("nav");if(menu&&nav){menu.addEventListener("click",function(){var open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));});nav.addEventListener("click",function(e){if(e.target.closest("a"))closeMenu();});document.addEventListener("keydown",function(e){if(e.key==="Escape")closeMenu();});}
document.addEventListener("pointermove",function(e){if(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;document.documentElement.style.setProperty("--px",e.clientX+"px");document.documentElement.style.setProperty("--py",e.clientY+"px");},{passive:true});

function initExperienceControls(){
  const root=document.documentElement;
  const body=document.body;
  const themeButton=document.getElementById("theme-toggle");
  const glitchButton=document.getElementById("glitch-trigger");
  const reducedMotion=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)");
  const SCRAMBLE="!<>-_\\/[]{}—=+*^?#@$%&0123456789ABCDEF";
  const phrases=["// SIGNAL LOST","// CARRIER DROPPED","// DECRYPTING...","!! GLITCH !!","0xDEADBEEF","NULL // NULL // NULL","> _"];
  let transitionState="idle";
  let firstSwitchDone=false;
  let transitionFrame=0;
  let autoGlitchTimer=0;
  let glitchHeadingTimer=0;
  let matrixFrame=0;
  let matrixCanvas=null;
  let matrixContext=null;
  let matrixColumns=0;
  let matrixDrops=[];
  let matrixLastFrame=0;
  let glitchNodes=new Set();

  const transition=document.createElement("div");
  transition.id="theme-transition";
  transition.setAttribute("aria-hidden","true");
  transition.innerHTML=
    '<div class="tt-loading"><div class="tt-loading-inner">'+
      '<div class="tt-loading-eyebrow">// SIGNAL INTERCEPT //</div>'+
      '<div class="tt-title" id="tt-title">SWITCHING LAYER</div>'+
      '<div class="tt-loading-bar"><div class="tt-loading-fill" id="tt-fill"></div></div>'+
      '<div class="tt-loading-meta"><span id="tt-progress">0%</span><span id="tt-label">STANDBY</span></div>'+
      '<div class="tt-loading-hint">█▒░ RECALIBRATING PHOSPHOR ░▒█</div>'+
    '</div></div>'+
    '<div class="tt-sweep" id="tt-sweep"><div class="tt-sweep-band"></div><div class="tt-sweep-tears"></div><div class="tt-sweep-line"></div></div>'+
    '<div class="tt-flash"></div>';
  body.appendChild(transition);
  const sweep=transition.querySelector("#tt-sweep");
  const loadingTitle=transition.querySelector("#tt-title");
  const loadingLabel=transition.querySelector("#tt-label");
  const progress=transition.querySelector("#tt-progress");
  const fill=transition.querySelector("#tt-fill");

  const crt=document.createElement("div");
  crt.className="larp-crt-overlay";
  crt.setAttribute("aria-hidden","true");
  body.appendChild(crt);

  let matrixColumnGap=17;
  let matrixInterval=42;
  let matrixMobile=false;
  function isLarp(){return root.classList.contains("larp-mode");}
  function updateThemeButton(enabled){
    if(!themeButton)return;
    themeButton.setAttribute("aria-pressed",String(enabled));
    themeButton.classList.toggle("is-active",enabled);
    const label=themeButton.querySelector(".theme-toggle-label");
    if(label)label.textContent=enabled?"LARP ACTIVE":"LARP MODE";
    themeButton.setAttribute("aria-label",enabled?"Turn off L.A.R.P.Y. mode (K)":"Turn on L.A.R.P.Y. mode (K)");
    themeButton.title=enabled?"L.A.R.P.Y. mode active · press K to exit":"L.A.R.P.Y. mode · press K to activate";
  }
  function applyTheme(enabled,persist){
    root.classList.toggle("larp-mode",enabled);
    body.classList.toggle("larpy-mode",enabled);
    updateThemeButton(enabled);
    if(persist!==false){
      try{localStorage.setItem("larpy-theme",enabled?"on":"off");}catch(_error){}
    }
    try{if(enabled)activateLarpAtmosphere();else deactivateLarpAtmosphere();}
    catch(error){console.warn("Optional L.A.R.P.Y. ambience failed to initialize; controls remain active.",error);}
  }
  let savedTheme="off";
  try{savedTheme=localStorage.getItem("larpy-theme")||"off";}catch(_error){}
  applyTheme(savedTheme==="on",false);

  function scrambleText(element,finalText,duration){
    const startTime=performance.now();
    const length=finalText.length;
    function frame(now){
      const t=Math.min(1,(now-startTime)/duration);
      let result="";
      for(let i=0;i<length;i++){
        const character=finalText[i];
        if(character===" "||t*length>=i)result+=character;
        else result+=SCRAMBLE[Math.floor(Math.random()*SCRAMBLE.length)];
      }
      element.textContent=result;
      if(t<1)requestAnimationFrame(frame);
      else element.textContent=finalText;
    }
    requestAnimationFrame(frame);
  }
  function easeInOut(t){return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;}
  function setSweepY(y){sweep.style.transform="translate3d(0,"+y+"vh,0)";}
  function finishTransition(){
    if(transitionFrame)cancelAnimationFrame(transitionFrame);
    transitionFrame=0;
    transition.classList.remove("active","phase-loading","phase-sweep","tt-swap","quick");
    setSweepY(-45);
    transitionState="idle";
  }
  function runSweep(target,duration){
    transitionState="sweep";
    transition.classList.remove("phase-loading");
    transition.classList.add("active","phase-sweep");
    setSweepY(-45);
    const startTime=performance.now();
    let flipped=false;
    const midpoint=27.5;
    function step(now){
      const t=Math.min(1,(now-startTime)/duration);
      const y=-45+(100+45)*easeInOut(t);
      setSweepY(y);
      if(!flipped&&y>=midpoint){
        applyTheme(target,true);
        flipped=true;
        transition.classList.add("tt-swap");
        window.setTimeout(()=>transition.classList.remove("tt-swap"),360);
      }
      if(t<1)transitionFrame=requestAnimationFrame(step);
      else{
        if(!flipped)applyTheme(target,true);
        transitionFrame=0;
        window.setTimeout(finishTransition,160);
      }
    }
    transitionFrame=requestAnimationFrame(step);
  }
  function playFirstSwitch(target){
    transitionState="loading";
    transition.classList.add("active","phase-loading");
    fill.style.width="0%";
    progress.textContent="0%";
    loadingTitle.textContent="SWITCHING LAYER";
    loadingLabel.textContent=target?"L.A.R.P.Y. / PURPLE SIGNAL":"STANDARD / RESTORE";
    scrambleText(loadingTitle,"SWITCHING LAYER",620);
    scrambleText(loadingLabel,target?"L.A.R.P.Y. / PURPLE SIGNAL":"STANDARD / RESTORE",1050);
    const startTime=performance.now();
    const loadDuration=1250;
    function load(now){
      const t=Math.min(1,(now-startTime)/loadDuration);
      const pct=Math.floor(t*100);
      progress.textContent=pct+"%";
      fill.style.width=pct+"%";
      if(t<1)transitionFrame=requestAnimationFrame(load);
      else{
        transitionFrame=0;
        progress.textContent="100%";
        fill.style.width="100%";
        runSweep(target,980);
      }
    }
    transitionFrame=requestAnimationFrame(load);
  }
  function switchTheme(){
    if(transitionState!=="idle")return;
    const target=!isLarp();
    if(reducedMotion&&reducedMotion.matches){
      applyTheme(target,true);
      firstSwitchDone=true;
      return;
    }
    if(!firstSwitchDone){
      firstSwitchDone=true;
      playFirstSwitch(target);
    }else{
      transitionState="sweep";
      transition.classList.add("active","phase-sweep","quick");
      runSweep(target,680);
    }
  }
  if(themeButton)themeButton.addEventListener("click",switchTheme);

  function pickHeadings(){
    return Array.from(document.querySelectorAll(
      ".story-hero-copy h1,.page-heading h1,.about-hero h1,.detail-heading h1,.paper-header h1,.cv-header h1"
    ));
  }
  function triggerHeadingGlitch(){
    const candidates=pickHeadings().filter(el=>!el.classList.contains("fx-glitching"));
    if(!candidates.length)return;
    const element=candidates[Math.floor(Math.random()*candidates.length)];
    element.classList.add("fx-glitching");
    window.setTimeout(()=>element.classList.remove("fx-glitching"),340);
  }
  function stopHeadingGlitchLoop(){
    if(glitchHeadingTimer)window.clearTimeout(glitchHeadingTimer);
    glitchHeadingTimer=0;
  }
  function scheduleHeadingGlitch(){
    stopHeadingGlitchLoop();
    if(!isLarp()||document.hidden||(reducedMotion&&reducedMotion.matches))return;
    glitchHeadingTimer=window.setTimeout(()=>{
      if(isLarp()&&!document.hidden)triggerHeadingGlitch();
      scheduleHeadingGlitch();
    },7200+Math.random()*7800);
  }

  function resizeMatrix(){
    if(!matrixCanvas)return;
    matrixMobile=window.matchMedia&&window.matchMedia("(max-width:760px)").matches;
    const ratio=Math.min(window.devicePixelRatio||1,1);
    matrixCanvas.width=Math.max(1,Math.floor(window.innerWidth*ratio));
    matrixCanvas.height=Math.max(1,Math.floor(window.innerHeight*ratio));
    matrixCanvas.style.width=window.innerWidth+"px";
    matrixCanvas.style.height=window.innerHeight+"px";
    matrixContext.setTransform(ratio,0,0,ratio,0,0);
    matrixColumnGap=matrixMobile?24:17;
    matrixInterval=matrixMobile?86:42;
    matrixColumns=Math.ceil(window.innerWidth/matrixColumnGap);
    matrixDrops=Array.from({length:matrixColumns},()=>Math.random()*-45);
  }
  function drawMatrix(now){
    if(!matrixCanvas||!isLarp()||document.hidden){
      matrixFrame=0;
      return;
    }
    if(now-matrixLastFrame>matrixInterval){
      matrixLastFrame=now;
      matrixContext.fillStyle="rgba(5,2,8,.13)";
      matrixContext.fillRect(0,0,window.innerWidth,window.innerHeight);
      matrixContext.font=matrixMobile?"11px ui-monospace, monospace":"13px ui-monospace, monospace";
      matrixContext.textBaseline="top";
      const chars="01アイウエオ<>{}[]/*+-=$#@!?;:";
      for(let i=0;i<matrixColumns;i++){
        const character=chars[Math.floor(Math.random()*chars.length)];
        const x=i*matrixColumnGap;
        const y=matrixDrops[i]*(matrixMobile?17:15);
        matrixContext.fillStyle="rgba(168,85,247,.42)";
        matrixContext.fillText(character,x,y);
        if(y>window.innerHeight&&Math.random()>.987)matrixDrops[i]=0;
        matrixDrops[i]++;
      }
    }
    matrixFrame=requestAnimationFrame(drawMatrix);
  }
  function startMatrix(){
    if(reducedMotion&&reducedMotion.matches)return;
    if(document.hidden||matrixFrame)return;
    if(!matrixCanvas){
      matrixCanvas=document.createElement("canvas");
      matrixCanvas.id="larp-matrix";
      matrixCanvas.setAttribute("aria-hidden","true");
      body.appendChild(matrixCanvas);
      matrixContext=matrixCanvas.getContext("2d",{alpha:true});
      if(!matrixContext){matrixCanvas.remove();matrixCanvas=null;return;}
      resizeMatrix();
    }
    matrixFrame=requestAnimationFrame(drawMatrix);
  }
  function stopMatrix(){
    if(matrixFrame)cancelAnimationFrame(matrixFrame);
    matrixFrame=0;
    if(matrixContext&&matrixCanvas)matrixContext.clearRect(0,0,window.innerWidth,window.innerHeight);
    if(matrixCanvas){matrixCanvas.remove();matrixCanvas=null;matrixContext=null;}
  }
  function activateLarpAtmosphere(){
    startMatrix();
    scheduleHeadingGlitch();
  }
  function deactivateLarpAtmosphere(){
    stopMatrix();
    stopHeadingGlitchLoop();
  }
  window.addEventListener("resize",resizeMatrix,{passive:true});
  document.addEventListener("visibilitychange",()=>{
    if(document.hidden)stopMatrix();
    else if(isLarp())activateLarpAtmosphere();
  });

  function scrambleOverlay(element,finalText,duration){
    const startTime=performance.now();
    const length=finalText.length;
    function frame(now){
      const t=Math.min(1,(now-startTime)/duration);
      let result="";
      for(let i=0;i<length;i++){
        const character=finalText[i];
        result+=(character===" "||t*length>=i)?character:SCRAMBLE[Math.floor(Math.random()*SCRAMBLE.length)];
      }
      element.textContent=result;
      if(t<1)requestAnimationFrame(frame);
      else element.textContent=finalText;
    }
    requestAnimationFrame(frame);
  }
  function buildGlitch(manual){
    const glitch=document.createElement("div");
    glitch.className="global-glitch"+(manual?"":" is-auto");
    glitch.setAttribute("aria-hidden","true");
    const jitter=document.createElement("div");
    jitter.className="gg-jitter";
    glitch.appendChild(jitter);
    const sliceCount=manual?4+Math.floor(Math.random()*5):2+Math.floor(Math.random()*2);
    for(let i=0;i<sliceCount;i++){
      const slice=document.createElement("div");
      const isRed=Math.random()>.5;
      slice.className="gg-slice "+(isRed?"r":"b");
      slice.style.top=(Math.random()*100)+"%";
      slice.style.height=(manual?3+Math.random()*25:2+Math.random()*13)+"px";
      slice.style.setProperty("--sx",((Math.random()-.5)*(manual?60:24)).toFixed(1)+"px");
      slice.style.animationDelay=(Math.random()*.12).toFixed(2)+"s";
      glitch.appendChild(slice);
    }
    const band=document.createElement("div");
    band.className="gg-band";
    band.style.top=(20+Math.random()*60)+"%";
    band.style.setProperty("--by",((Math.random()-.5)*(manual?100:38)).toFixed(0)+"px");
    glitch.appendChild(band);
    const roll=document.createElement("div");
    roll.className="gg-roll";
    glitch.appendChild(roll);
    const flash=document.createElement("div");
    flash.className="gg-flash";
    glitch.appendChild(flash);
    const text=document.createElement("div");
    text.className="gg-scramble";
    text.textContent=phrases[Math.floor(Math.random()*phrases.length)];
    glitch.appendChild(text);
    scrambleOverlay(text,text.textContent,manual?440:300);
    return glitch;
  }
  function triggerGlitch(manual){
    if(!manual&&reducedMotion&&reducedMotion.matches)return;
    const glitch=buildGlitch(manual);
    body.appendChild(glitch);
    glitchNodes.add(glitch);
    const app=document.getElementById("app");
    if(app){
      app.classList.add("app-glitch-jolt");
      window.setTimeout(()=>app.classList.remove("app-glitch-jolt"),manual?430:300);
    }
    if(isLarp())triggerHeadingGlitch();
    window.setTimeout(()=>{
      glitch.remove();
      glitchNodes.delete(glitch);
    },manual?850:560);
  }
  if(glitchButton)glitchButton.addEventListener("click",()=>triggerGlitch(true));

  document.addEventListener("keydown",event=>{
    if(event.defaultPrevented||event.repeat||event.ctrlKey||event.metaKey||event.altKey)return;
    const target=event.target;
    if(target&&(target.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)))return;
    const palette=document.getElementById("palette");
    if(palette&&!palette.hidden)return;
    const key=event.key.toLowerCase();
    if(key==="k"){
      event.preventDefault();
      switchTheme();
    }else if(key==="g"){
      event.preventDefault();
      triggerGlitch(true);
    }
  },true);

  autoGlitchTimer=window.setInterval(()=>{
    if(!document.hidden)triggerGlitch(false);
  },30000);
  window.addEventListener("pagehide",()=>{
    if(transitionFrame)cancelAnimationFrame(transitionFrame);
    window.clearInterval(autoGlitchTimer);
    stopMatrix();
    stopHeadingGlitchLoop();
    glitchNodes.forEach(node=>node.remove());
    glitchNodes.clear();
  },{once:true});
}

let routeTransitionTimer=0;
let routeAnimationCleanupTimer=0;
let routeTransitionToken=0;
function renderWithRouteTransition(){
  const target=location.hash||"#/";
  if(!target.startsWith("#/")){
    render();
    return;
  }
  const reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isResearch=target==="#/research"||target.startsWith("#/research?")||target.startsWith("#/research/");
  const token=++routeTransitionToken;
  window.clearTimeout(routeTransitionTimer);
  window.clearTimeout(routeAnimationCleanupTimer);
  app.classList.remove("route-enter","route-enter-reduced");
  app.classList.add(reduced?"route-leave-reduced":"route-leave");
  routeTransitionTimer=window.setTimeout(()=>{
    if(token!==routeTransitionToken)return;
    render();
    app.classList.remove("route-leave","route-leave-reduced");
    app.classList.add(reduced?"route-enter-reduced":"route-enter");
    // Keep the entry class for the full animation duration. Removing it after two
    // animation frames cancelled the Research reveal before it could be seen.
    const animationDuration=reduced?650:(isResearch?1900:950);
    requestAnimationFrame(()=>{
      requestAnimationFrame(()=>{
        routeAnimationCleanupTimer=window.setTimeout(()=>{
          if(token===routeTransitionToken)app.classList.remove("route-enter","route-enter-reduced");
        },animationDuration);
      });
    });
  },reduced?85:145);
}
window.addEventListener("hashchange",renderWithRouteTransition);
render();
initExperienceControls();