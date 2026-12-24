# Mohamed Fazil Annoor Batcha — University Placement Portfolio

A recruiter-ready, zero-dependency portfolio website built for **Mohamed Fazil Annoor Batcha** (B.Tech CSE, Expected 2028 — B.S. Abdur Rahman Crescent Institute of Science and Technology, Chennai).

## Highlights

- **100% Grounded in Resume & Certificates**: Features education, CGPA (`7.5 / 10.0`), Livewire Thanjavur internship (`July 2026`), all 3 resume projects, languages, contact links, and all 3 verified Coursera certificates (`IBM`, `Packt`, `BITS Pilani`) with official verification URLs.
- **Flagship Niche Capstone — SecureRAG Studio (Live In-Browser)**:
  1. **SecureRAG Engine**: Real Web Crypto `SHA-256` document integrity hashing, sliding-window chunking with overlap controls, TF-IDF vectorization, cosine similarity ranking, grounded extractive synthesis with citations, file upload (`.txt`/`.md`), and FastAPI + `pgvector` JSON payload preview.
  2. **Adaptive Quiz & YouTube Recommender**: 5-question diagnostic skill check inspired by the Livewire Personalized Learning Platform project, generating topic mastery bars and tailored YouTube study search links.
  3. **ML Model Comparison Workbench**: Interactive SVG bar chart comparing supervised algorithms across Accuracy, Precision, Recall, and F1-Score across 3 illustrative classification scenarios.
- **Placement-Ready Polish**: Light/Dark theme toggle, project domain filters, architecture breakdown modal, copy-to-clipboard actions, responsive mobile menu, and clean `@media print` PDF resume output.

## Run Locally

From this folder:

```bash
python -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

## Free Hosting for Your Placement Resume Link

Because this is a pure static site (`index.html`, `styles.css`, `app.js`, `favicon.svg`), you can deploy it for free in under 2 minutes:

- **GitHub Pages**: Push this folder to a GitHub repo, go to **Settings → Pages**, and serve from `main` / root.
- **Netlify Drop**: Drag and drop the `fazil-portfolio` folder into Netlify Drop for an instant HTTPS URL.
- **Vercel**: Import the repo with no build command and output directory `.`.

> **Tip:** Before sending to recruiters, you can optionally add your GitHub profile URL inside `index.html` and `app.js` once your project repositories are public.

