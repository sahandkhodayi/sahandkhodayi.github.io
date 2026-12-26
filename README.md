# LARPSOCIETY

A personal portfolio and technical journal for Sahand Khodayi, focused on artificial intelligence, machine learning, mathematics, computer vision, and computer systems.

## Design direction

The site uses a dark ocean-blue palette with restrained cyan accents, editorial typography, generated project artwork, and a clean responsive layout. A desktop workstation visual anchors the homepage; each project has a distinct cover image. Motion is intentionally subtle: page transitions, scroll reveals, gentle ambient lighting, and small hover responses. Reduced-motion preferences are respected.

The old interactive Lab route, navigation, and unused demo scripts have been removed. The site now centers on project narratives, generated cover art, and a printable CV page. Real screenshots and recordings remain separate from generated concept artwork.

## Projects

- L.A.R.P.Y. — native PySide6/Qt desktop study companion with streaming chat, local SQLite history, and an optional local snapshot/OCR workflow.
- Black Hole Lab — numerical Schwarzschild photon trajectories and a carefully scoped MLP/PPO comparison.
- NN from Scratch — NumPy implementation of forward/backward propagation with a visual companion.
- AI Number Guesser — C desktop interface connected to a PyTorch-trained CNN for handwritten-digit inference.
- Machine Learning Models — linear and logistic regression from scratch with NumPy.
- Math Network — PyTorch function approximation using Fourier features.
- System Journey — an in-progress connected learning repository for C, architecture, memory, operating systems, and networking.

## Media

- Project cards use original screenshots, app artwork, and scientific figures copied from the respective project repositories under media/project-assets/. Math Network uses its existing experiment screenshot. System Journey has a repository-tree terminal card because its repository contains no screenshot assets.
- The /cv route is an updated, printable English summary of the Persian CV. Use the Print / Save as PDF control to export a copy.
- media/ also contains real project screenshots, the Math Network recording, and original Black Hole Lab research figures copied from its source repository. The paper-style research page is available at #/research; its source summary is stored in research/black-hole-lab/.

## Structure

index.html       site shell and navigation
portfolio.css   visual system, responsive layout, and motion
portfolio.js     hash routing and page rendering with project content
media/            generated art and project media

The site is static and can be deployed directly to GitHub Pages or any static host. No backend or API key is required.
