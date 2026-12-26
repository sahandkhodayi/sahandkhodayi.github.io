window.SITE = {
  name: "Sahand Khodayi",
  handle: "sahand",
  identity: "AI / ML / mathematics / computer vision / C / systems",
  motto: "build it. break it. understand it.",
  github: "https://github.com/sahandkhodayi",
};

window.PROJECTS = [
  {
    id: "001",
    slug: "number-guesser",
    title: "Number Guesser",
    question: "Can a CNN trained in Python run identically in C?",
    tagline: "Draw a digit. Watch a CNN read it.",
    blurb: "Handwritten digit recognition with a PyTorch-trained CNN and a C inference backend. The Lab demo visualizes the same pipeline in the browser.",
    tags: ["pytorch", "cnn", "c", "mnist"],
    status: "active",
    lab: true,
    source: "github.com/sahandkhodayi/Number-Guesser",
    spec: [
      ["input", "28 × 28 grayscale"],
      ["model", "convolutional neural net"],
      ["training", "PyTorch / Python"],
      ["inference", "C"],
      ["interface", "Python GUI"],
    ],
    experiments: [
      { title: "PyTorch → C parity", body: "Run the same input through both implementations and compare the result." },
      { title: "MNIST preprocessing", body: "Test scaling, cropping, centering, and normalization — then break each one and watch accuracy drop." },
      { title: "Convolution explorer", body: "Move a 3×3 kernel across a digit and see each output value calculated." },
    ],
    questions: [
      "Can C reproduce the trained model exactly?",
      "How much does preprocessing matter?",
      "What happens between the model and the machine?",
    ],
  },
  {
    id: "002",
    slug: "nn-from-scratch",
    title: "NN from Scratch",
    question: "How does backpropagation work without autograd?",
    tagline: "Build the network. Watch gradients move.",
    blurb: "A neural network written with Python and NumPy only — forward pass, backpropagation, and gradient descent, from first principles.",
    tags: ["python", "numpy", "backprop"],
    status: "built",
    lab: true,
    source: "github.com/sahandkhodayi/NN-s-from-scratch-with-viuals",
    spec: [
      ["language", "Python + NumPy"],
      ["model", "neurons · layers · weights · biases"],
      ["training", "backpropagation + gradient descent"],
      ["visuals", "training and network state"],
    ],
    experiments: [
      { title: "Forward pass", body: "Watch values flow through a 3-4-2 network, node by node." },
      { title: "Activation comparison", body: "Compare ReLU, sigmoid, and tanh on the same input." },
      { title: "Backprop from scratch", body: "Implement the chain rule manually and watch the weights update." },
    ],
    questions: [
      "How does backprop work without autograd?",
      "How does the network change while training?",
    ],
  },
  {
    id: "003",
    slug: "ml-models-from-scratch",
    title: "ML Models",
    question: "What does gradient descent actually do to a model?",
    tagline: "Move the data. Watch the model learn.",
    blurb: "Linear and logistic regression implemented with NumPy, focused on the math behind learning — loss, gradients, and gradient descent.",
    tags: ["python", "numpy", "regression"],
    status: "built",
    lab: true,
    source: "github.com/sahandkhodayi/Machine-learning-Models",
    spec: [
      ["language", "Python + NumPy"],
      ["models", "linear + logistic regression"],
      ["loss", "MSE + cross-entropy"],
      ["optimizer", "gradient descent"],
    ],
    experiments: [
      { title: "Gradient descent", body: "Drag the starting point and learning rate; watch the parameter slide toward the minimum." },
      { title: "Learning-rate lab", body: "Same starting point. Three learning rates. One diverges." },
      { title: "Normalization explorer", body: "Compare raw, standardized, and normalized features and see optimization speed change." },
    ],
    questions: [
      "How does normalization affect learning?",
      "Why does logistic regression use sigmoid?",
    ],
  },
  {
    id: "004",
    slug: "math-network",
    title: "Math Network",
    question: "Why are high-frequency functions harder for an MLP?",
    tagline: "Press train. Watch a curve appear.",
    blurb: "A PyTorch network that learns mathematical functions using Fourier-feature inputs. Same architecture, wildly different behaviour on high-frequency targets.",
    tags: ["pytorch", "mlp", "fourier"],
    status: "built",
    lab: true,
    source: "github.com/sahandkhodayi/Math-Network",
    spec: [
      ["framework", "PyTorch"],
      ["model", "MLP"],
      ["encoding", "Fourier features"],
      ["activation", "Tanh"],
    ],
    experiments: [
      { title: "Function approximator", body: "Watch an MLP learn sin(x) from scratch." },
      { title: "Fourier features", body: "Compare a plain MLP with Fourier-feature inputs on a high-frequency target." },
    ],
    questions: [
      "Why are high-frequency functions harder?",
      "What changes when the input representation changes?",
    ],
  },,
  {
    id: "005",
    slug: "black-hole-lab",
    title: "Black Hole Lab",
    question: "How closely can a learned model follow a numerical photon trajectory?",
    tagline: "Simulate the orbit. Compare the models.",
    blurb: "An interactive study of photon trajectories around a Schwarzschild black hole. Numerical solutions from SciPy's DOP853 solver provide the reference for comparing a supervised MLP with teacher-guided PPO.",
    tags: ["physics", "numerical methods", "mlp", "ppo"],
    status: "built",
    source: "github.com/sahandkhodayi/Black-Hole",
    demo: "https://larpsociety.ir/Black-Hole/",
    spec: [
      ["orbit equation", "u'' + u = (3/2)u²"],
      ["reference solver", "SciPy solve_ivp · DOP853"],
      ["models", "supervised MLP · teacher-guided PPO"],
      ["evaluation", "autoregressive prediction on held-out photon trajectories"],
      ["scope", "approximating numerical reference trajectories"]
    ],
    experiments: [
      { title: "Photon orbit simulation", body: "Explore how the reference trajectory bends around the Schwarzschild black hole." },
      { title: "Model comparison", body: "Inspect the held-out trajectory comparisons and error plots for MLP and PPO." }
    ],
    questions: [
      "How accurately can a learned model approximate a numerical reference trajectory?",
      "How does supervised next-state prediction compare with teacher-guided reinforcement learning?",
      "What can a five-trajectory test set actually tell us?"
    ]
  },
  {
    id: "006",
    slug: "larpy",
    title: "L.A.R.P.Y.",
    question: "How should an AI study companion fit into the desktop without interrupting the work?",
    tagline: "A native assistant for the workbench.",
    blurb: "A native PySide6 desktop study companion with streaming AI chat, local conversation history, screenshot capture, and optional CPU-based OCR. The screenshot stays local; reviewed extracted text is what can be sent to the text API.",
    tags: ["python", "pyside6", "desktop", "llm api", "ocr"],
    status: "active",
    source: "github.com/sahandkhodayi/L.A.R.P.Y",
    spec: [
      ["interface", "native PySide6 / Qt Widgets"],
      ["assistant", "streaming chat through an OpenAI-compatible API"],
      ["history", "local SQLite conversation persistence"],
      ["snapshot", "screen capture and image import"],
      ["ocr", "optional local Pix2Text CPU extraction"]
    ],
    experiments: [
      { title: "Streaming desktop chat", body: "Keep the conversation responsive while model output arrives incrementally." },
      { title: "Snapshot workflow", body: "Capture or import a study page, review extracted text, then ask about it." },
      { title: "Local-first reading", body: "OCR runs locally; only the text you choose to send reaches the text API." }
    ],
    questions: [
      "How can a desktop assistant stay out of the way until it is needed?",
      "Which study workflows benefit from local capture and OCR?",
      "How should streaming, cancellation, and history behave in a reliable assistant?"
    ]
  },
  {
    id: "007",
    slug: "sys-journey",
    title: "System Journey",
    question: "What happens underneath the abstractions that application code relies on?",
    tagline: "From C and memory to processes and the OS.",
    blurb: "A growing, hands-on CS systems guide that connects CSAPP and OSTEP concepts with explanations, code experiments, exercises, and a generated book-like site.",
    tags: ["C", "operating systems", "computer architecture", "Linux"],
    status: "active",
    source: "github.com/sahandkhodayi/sys-journey",
    spec: [
      ["foundations", "C · compilation · memory · pointers"],
      ["systems", "processes · virtual memory · concurrency"],
      ["approach", "explanations paired with runnable experiments"],
      ["practice", "exercises · quizzes · chapter projects"],
      ["format", "generated documentation site"]
    ],
    experiments: [
      { title: "C and memory experiments", body: "Compile and inspect small programs to connect source code to machine behavior." },
      { title: "OS concepts", body: "Work through processes, memory, and concurrency with runnable examples." }
    ],
    questions: [
      "What does a compiler and linker actually produce?",
      "How do virtual memory and processes shape program behavior?",
      "How can low-level experiments make operating-system concepts easier to reason about?"
    ]
  }
];