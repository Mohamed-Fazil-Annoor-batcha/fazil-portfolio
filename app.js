/* ==========================================================================
   Mohamed Fazil Annoor Batcha — Portfolio & SecureRAG Interactive Studio
   Pure ES6+ · Zero build step · Offline-ready vector search & SHA-256 hashing
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. Verified Portfolio Data (Grounded in Resume & Course Certificates)
     ------------------------------------------------------------------------ */
  const PROJECTS = [
    {
      id: "securerag",
      featured: true,
      category: "rag",
      categories: ["rag", "fullstack"],
      badge: "Flagship Niche Capstone",
      badgeClass: "badge-indigo",
      title: "SecureRAG — Zero-Trust Document Intelligence & Learning Studio",
      summary:
        "Unifies every core pillar of my profile in one live showcase: cryptographic document integrity hashing (SHA-256), vector-based RAG retrieval, adaptive quiz recommendations, and supervised ML evaluation.",
      bullets: [
        "Hashes every indexed document client-side with real Web Crypto SHA-256 to guarantee tamper-evident knowledge sources.",
        "Implements configurable sliding-window chunking, TF-IDF vectorization, cosine similarity ranking, and cited synthesis.",
        "Includes an interactive FastAPI + PostgreSQL/pgvector payload inspector, adaptive quiz engine, and ML metric comparator."
      ],
      stack: ["Python", "FastAPI", "RAG", "SHA-256", "JavaScript", "TF-IDF", "pgvector", "HTML5/CSS3"],
      status: "Live Interactive Demo Above",
      actionLabel: "Open Live Lab ↑",
      actionHref: "#flagship",
      architecture: [
        { step: "01", title: "Ingest & Hash", desc: "Validate .txt/.md or pasted corpus and compute real SHA-256 integrity fingerprint." },
        { step: "02", title: "Chunk & Overlap", desc: "Split text cleanly along boundaries with tunable chunk size and context overlap." },
        { step: "03", title: "Vector Retrieve", desc: "Build TF-IDF term vectors and rank chunks by cosine similarity against the query." },
        { step: "04", title: "Grounded Output", desc: "Synthesize extractive answers with inline chunk citations and FastAPI JSON preview." }
      ],
      details:
        "Built specifically to showcase the intersection of my resume projects (RAG Q&A + Personalized Learning + ML Prediction) and my three verified Coursera certificates (IBM Machine Learning, Packt Network Security & Cryptography, BITS Pilani Web Engineering)."
    },
    {
      id: "learning-platform",
      featured: false,
      category: "fullstack",
      categories: ["fullstack", "rag", "ml"],
      badge: "Internship + AI Full-Stack",
      badgeClass: "badge-emerald",
      title: "AI-Powered Personalized Learning Platform",
      summary:
        "Full-stack educational platform built around adaptive quizzing, student progress analytics, and AI-assisted study recommendations — aligned with my Livewire, Thanjavur internship (July 2026).",
      bullets: [
        "Recommends targeted educational YouTube videos based on each student's quiz performance and weak topics.",
        "Built quiz management, performance tracking, and AI-powered learning assistance workflows.",
        "Developed FastAPI backend APIs and PostgreSQL database integration for student records and progress."
      ],
      stack: ["Python", "FastAPI", "PostgreSQL", "JavaScript", "ML", "LLMs"],
      status: "Resume Project · Livewire (Jul 2026)",
      architecture: [
        { step: "01", title: "Quiz Engine", desc: "Serves topic-tagged diagnostic quizzes and captures item-level student responses." },
        { step: "02", title: "FastAPI Layer", desc: "Exposes REST endpoints for authentication, quiz submission, and progress retrieval." },
        { step: "03", title: "PostgreSQL Store", desc: "Persists student profiles, attempt histories, and per-topic mastery metrics." },
        { step: "04", title: "AI Recommender", desc: "Maps low-scoring topics to curated YouTube video resources and LLM study guidance." }
      ],
      details:
        "This project solves the one-size-fits-all learning gap for students by closing the loop between assessment data, relational tracking, and AI-driven video recommendations."
    },
    {
      id: "doc-qa-rag",
      featured: false,
      category: "rag",
      categories: ["rag", "fullstack"],
      badge: "Generative AI & RAG",
      badgeClass: "badge-indigo",
      title: "Intelligent Document Analysis & Q&A System",
      summary:
        "End-to-end Retrieval-Augmented Generation pipeline that turns uploaded documents into searchable vector knowledge bases for accurate, context-grounded LLM question answering.",
      bullets: [
        "Built document question answering with text extraction, chunking, and dense embedding generation.",
        "Used vector similarity search to supply an LLM with strictly relevant context windows before response generation.",
        "Developed REST APIs with FastAPI for document uploads, indexing workflows, and user Q&A interactions."
      ],
      stack: ["Python", "FastAPI", "LLMs", "RAG", "Embeddings", "Vector Database"],
      status: "Resume Project",
      architecture: [
        { step: "01", title: "Text Extraction", desc: "Parses uploaded files into normalized raw text ready for semantic segmentation." },
        { step: "02", title: "Chunk & Embed", desc: "Slices documents into overlapping chunks and converts each chunk into vector embeddings." },
        { step: "03", title: "Vector Search", desc: "Performs similarity lookup to surface the most relevant chunks per user query." },
        { step: "04", title: "Context Prompting", desc: "Injects retrieved context into the LLM prompt to reduce hallucinations." }
      ],
      details:
        "Designed to demonstrate core Generative AI backend engineering: ingestion APIs, embedding pipelines, vector retrieval, prompt grounding, and clean separation between storage and inference."
    },
    {
      id: "ml-prediction",
      featured: false,
      category: "ml",
      categories: ["ml"],
      badge: "Machine Learning",
      badgeClass: "badge-amber",
      title: "Machine Learning-Based Prediction System",
      summary:
        "Structured-data predictive modeling pipeline focused on rigorous preprocessing, algorithm benchmarking, feature selection, and reproducible evaluation.",
      bullets: [
        "Cleaned, preprocessed, and explored structured datasets to predict target outcomes reliably.",
        "Compared multiple supervised learning algorithms using appropriate evaluation metrics.",
        "Improved prediction reliability through targeted feature selection and iterative model evaluation."
      ],
      stack: ["Python", "NumPy", "Pandas", "Scikit-learn", "Matplotlib"],
      status: "Resume Project",
      architecture: [
        { step: "01", title: "EDA & Cleaning", desc: "Handles missing values, outliers, encoding, and visual distribution analysis." },
        { step: "02", title: "Feature Selection", desc: "Identifies high-signal predictors and scales features to prevent leakage." },
        { step: "03", title: "Model Training", desc: "Trains and benchmarks supervised classifiers/regressors including tree ensembles." },
        { step: "04", title: "Evaluation", desc: "Validates performance using balanced metrics such as Precision, Recall, and F1." }
      ],
      details:
        "Reinforced directly by IBM's 'Machine Learning with Python: Build Real-World ML Models' certification on Coursera, translating theory into structured experimentation."
    }
  ];

  const CERTIFICATES = [
    {
      issuerShort: "IBM",
      issuerFull: "IBM · offered through Coursera",
      accent: "#0f62fe",
      title: "Machine Learning with Python: Build Real-World ML Models",
      date: "Nov 1, 2026",
      credentialId: "0C5LNETDN0US",
      verifyUrl: "https://coursera.org/verify/0C5LNETDN0US",
      signatory: "Jeff Grossman, Joseph Santarcangelo, Saeed Aghabozorgi",
      skills: ["Supervised Learning", "Scikit-learn", "Model Evaluation"]
    },
    {
      issuerShort: "Packt",
      issuerFull: "Packt · offered through Coursera",
      accent: "#ea580c",
      title: "Fundamentals of Network Security and Cryptography",
      date: "Nov 1, 2026",
      credentialId: "8MM34CKGG4PW",
      verifyUrl: "https://coursera.org/verify/8MM34CKGG4PW",
      signatory: "Packt Authorized Course Certificate",
      skills: ["Cryptography", "Network Security", "Hashing & Integrity"]
    },
    {
      issuerShort: "BITS Pilani",
      issuerFull: "Birla Institute of Technology & Science, Pilani · Coursera",
      accent: "#4f46e5",
      title: "Programming with CSS, Javascript and HTML",
      date: "Nov 1, 2026",
      credentialId: "1QL6Q2WQWQNS",
      verifyUrl: "https://coursera.org/verify/1QL6Q2WQWQNS",
      signatory: "Rajiv Tandon, CEO — Strategic Initiatives, BITS Pilani",
      skills: ["HTML5", "CSS3", "JavaScript"]
    }
  ];

  const RAG_CORPORA = {
    resume: {
      label: "Fazil Resume & Credentials",
      prompts: [
        "What are Fazil's AI projects, internship, and certificates?",
        "Where does Fazil study and what is his CGPA?",
        "Which backend and database technologies does he use?"
      ],
      text: `Mohamed Fazil Annoor Batcha is an aspiring AI and Software Engineer based in Chennai, Tamil Nadu, India. Contact: fazil231799@gmail.com | +91 7010536442 | linkedin.com/in/mohamedfazilannoorbatcha.

Education: Pursuing a Bachelor of Technology (B.Tech) in Computer Science and Engineering at B.S. Abdur Rahman Crescent Institute of Science and Technology, Chennai, expected graduation 2028, with a CGPA of 7.5 out of 10.0. Core fundamentals include Data Structures & Algorithms, OOP, DBMS, Operating Systems, and Computer Networks.

Internship: Completed an internship at Livewire, Thanjavur in July 2026, developing a Personalized Learning Platform using Python.

Projects:
1. AI-Powered Personalized Learning Platform (Python, FastAPI, PostgreSQL, JavaScript, ML, LLMs). Recommends educational YouTube videos based on each student's quiz performance. Built quiz management, performance tracking, AI-powered learning assistance, backend APIs, and database integration.
2. Intelligent Document Analysis & Q&A System (Python, FastAPI, LLMs, RAG, Embeddings, Vector Database). Built document question answering with text extraction, chunking, and embeddings. Used vector search to supply an LLM relevant context and exposed REST APIs for uploads and queries.
3. Machine Learning-Based Prediction System (Python, NumPy, Pandas, Scikit-learn, Matplotlib). Cleaned and preprocessed structured datasets, compared supervised algorithms using evaluation metrics, and improved prediction reliability through feature selection.

Skills: Python, Java, JavaScript, HTML5, CSS3, FastAPI, REST APIs, PostgreSQL, MySQL, SQL, NumPy, Pandas, Matplotlib, Scikit-learn, Git, GitHub, Docker, VS Code, Supervised & Unsupervised Learning, Decision Trees, Random Forests, LLMs, Prompt Engineering, RAG, Embeddings, Vector Databases, AI APIs.

Verified Coursera Certificates (Nov 1, 2026):
- Machine Learning with Python: Build Real-World ML Models (IBM, Verify ID: 0C5LNETDN0US).
- Fundamentals of Network Security and Cryptography (Packt, Verify ID: 8MM34CKGG4PW).
- Programming with CSS, Javascript and HTML (BITS Pilani, Verify ID: 1QL6Q2WQWQNS).

Languages: Tamil (Native, Fluent) and English (Fluent).`
    },
    rag: {
      label: "RAG & FastAPI Architecture Notes",
      prompts: [
        "Why is chunk overlap important in RAG pipelines?",
        "How does FastAPI integrate with vector databases?",
        "What reduces LLM hallucinations in Q&A systems?"
      ],
      text: `Retrieval-Augmented Generation (RAG) grounds Large Language Model responses in verified external knowledge instead of relying purely on parametric memory. This reduces hallucinations, keeps answers up to date, and allows citation tracking back to exact source passages.

Ingestion pipeline: Documents undergo text extraction, whitespace normalization, and cryptographic hashing (such as SHA-256) to verify source integrity and skip duplicate re-indexing. Next, a sliding-window chunker splits text into fixed segments with overlap. Chunk overlap preserves sentences and concepts that cross chunk boundaries, preventing critical facts from being severed during retrieval.

Embedding and vector search: Each chunk is converted into a numeric vector representation. At query time, the user's question is projected into the same vector space and compared against stored chunks using cosine similarity. The top-K highest-scoring chunks are assembled into the LLM prompt context window.

Backend serving with FastAPI: FastAPI exposes strongly typed async REST endpoints such as POST /documents/ingest and POST /rag/query using Pydantic schemas. PostgreSQL paired with the pgvector extension lets engineers store relational metadata, user history, and vector embeddings inside a single transactional database.`
    },
    security: {
      label: "Network Security & Cryptography Notes",
      prompts: [
        "What is the difference between hashing and encryption?",
        "How does SHA-256 protect document integrity?",
        "Why should AI APIs validate uploaded files?"
      ],
      text: `Cryptographic hashing and encryption serve distinct security goals. Encryption is a two-way reversible transformation using a key to protect confidentiality, whereas cryptographic hashing is a one-way function producing a fixed-length digest to verify data integrity.

SHA-256 produces a 256-bit (64 hexadecimal character) digest. Even a single-character change in a document completely alters the SHA-256 hash due to the avalanche effect. In RAG and document intelligence systems, storing a document's SHA-256 digest enables tamper detection, auditability, and deduplication before chunks enter a vector database.

Network security fundamentals for APIs: Always enforce TLS/HTTPS in transit, validate and sanitize uploaded document types and payload sizes, apply rate limiting on LLM endpoints to prevent denial-of-wallet abuse, store API secrets in environment variables rather than source control, and apply least-privilege database roles in PostgreSQL.`
    }
  };

  const QUIZ_QUESTIONS = [
    {
      id: "q1",
      topic: "RAG & LLMs",
      question: "In a RAG pipeline, what is the primary role of chunk overlap during document splitting?",
      options: [
        "To compress vector embeddings into smaller integers",
        "To preserve semantic context that spans across chunk boundaries",
        "To encrypt text before storing it in PostgreSQL",
        "To eliminate the need for cosine similarity search"
      ],
      correct: 1,
      videoQuery: "RAG chunking overlap embeddings explained tutorial"
    },
    {
      id: "q2",
      topic: "Machine Learning",
      question: "When a binary classification dataset is heavily imbalanced (e.g., 97% negative, 3% positive), why is accuracy misleading?",
      options: [
        "Predicting the majority class always yields high accuracy while missing positive cases",
        "Accuracy cannot be calculated for binary targets",
        "Decision trees ignore imbalanced classes during inference",
        "Gradient boosting sets accuracy to zero on rare classes"
      ],
      correct: 0,
      videoQuery: "precision recall F1 score imbalanced dataset machine learning"
    },
    {
      id: "q3",
      topic: "Python & Backend",
      question: "What makes FastAPI especially well-suited for serving Python ML and RAG REST APIs?",
      options: [
        "It replaces relational databases with HTML templates",
        "Automatic Pydantic request validation, async support, and OpenAPI docs",
        "It runs exclusively inside the client web browser",
        "It removes the need to test API endpoints"
      ],
      correct: 1,
      videoQuery: "FastAPI REST API Python machine learning tutorial"
    },
    {
      id: "q4",
      topic: "Databases & SQL",
      question: "Which SQL clause filters grouped aggregate results (such as topics where a student averaged below 60%)?",
      options: ["WHERE", "ORDER BY", "HAVING", "DISTINCT"],
      correct: 2,
      videoQuery: "SQL GROUP BY HAVING vs WHERE interview questions"
    },
    {
      id: "q5",
      topic: "Security & Crypto",
      question: "Which property of SHA-256 makes it effective for verifying that an indexed document has not been altered?",
      options: [
        "It can be reversed back to plain text using a public key",
        "It is a one-way collision-resistant hash sensitive to any bit change",
        "It compresses PDF files by 90% losslessly",
        "It automatically rotates user passwords every minute"
      ],
      correct: 1,
      videoQuery: "SHA 256 hashing cryptography integrity explained"
    }
  ];

  const ML_SCENARIOS = {
    churn: {
      title: "Student Dropout / Retention Classification",
      takeaway:
        "Random Forest leads on F1-Score (0.86), balancing early-warning Recall with actionable Precision so mentors prioritize at-risk students without excessive false alarms.",
      models: [
        { name: "Logistic Regression", accuracy: 0.81, precision: 0.78, recall: 0.72, f1: 0.75 },
        { name: "Decision Tree", accuracy: 0.79, precision: 0.74, recall: 0.76, f1: 0.75 },
        { name: "Random Forest", accuracy: 0.88, precision: 0.87, recall: 0.85, f1: 0.86 },
        { name: "SVM (RBF Kernel)", accuracy: 0.85, precision: 0.84, recall: 0.80, f1: 0.82 },
        { name: "Gradient Boosting", accuracy: 0.87, precision: 0.86, recall: 0.83, f1: 0.84 }
      ]
    },
    placement: {
      title: "Placement Readiness Binary Prediction",
      takeaway:
        "Gradient Boosting achieves the highest balanced F1-Score (0.89), closely followed by Random Forest (0.88). Ensemble trees effectively capture non-linear skill + CGPA interactions.",
      models: [
        { name: "Logistic Regression", accuracy: 0.82, precision: 0.80, recall: 0.79, f1: 0.79 },
        { name: "Decision Tree", accuracy: 0.80, precision: 0.77, recall: 0.78, f1: 0.77 },
        { name: "Random Forest", accuracy: 0.88, precision: 0.89, recall: 0.87, f1: 0.88 },
        { name: "SVM (RBF Kernel)", accuracy: 0.84, precision: 0.83, recall: 0.81, f1: 0.82 },
        { name: "Gradient Boosting", accuracy: 0.90, precision: 0.90, recall: 0.88, f1: 0.89 }
      ]
    },
    fraud: {
      title: "Anomalous Request Detection (Imbalanced 96/4)",
      takeaway:
        "Notice how Logistic Regression shows 0.94 Accuracy yet only 0.48 Recall! On imbalanced security data, evaluating F1-Score and Recall prevents missing real anomalies.",
      models: [
        { name: "Logistic Regression", accuracy: 0.94, precision: 0.62, recall: 0.48, f1: 0.54 },
        { name: "Decision Tree", accuracy: 0.93, precision: 0.60, recall: 0.68, f1: 0.64 },
        { name: "Random Forest", accuracy: 0.97, precision: 0.86, recall: 0.80, f1: 0.83 },
        { name: "SVM (RBF Kernel)", accuracy: 0.96, precision: 0.79, recall: 0.72, f1: 0.75 },
        { name: "Gradient Boosting", accuracy: 0.97, precision: 0.84, recall: 0.85, f1: 0.84 }
      ]
    }
  };

  const METRIC_INFO = {
    f1: "<strong>F1-Score:</strong> Harmonic mean of Precision and Recall. Ideal when balancing false positives against missed positive detections.",
    accuracy: "<strong>Accuracy:</strong> Share of total predictions that were correct. Reliable on balanced classes, but can mask failures on rare events.",
    precision: "<strong>Precision:</strong> Out of all predicted positives, how many were truly positive. Critical when false alarms are expensive.",
    recall: "<strong>Recall:</strong> Out of all actual positives, how many the model caught. Critical for risk, security, and dropout detection."
  };

  const STOPWORDS = new Set([
    "a", "an", "and", "are", "as", "at", "be", "but", "by", "for", "from",
    "has", "have", "in", "into", "is", "it", "its", "of", "on", "or", "that",
    "the", "their", "this", "to", "was", "were", "what", "which", "who", "with",
    "does", "do", "how", "why", "where", "when", "can", "about", "using", "used"
  ]);

  /* ------------------------------------------------------------------------
     2. Helpers (Toast, Clipboard, Safe HTML, SHA-256)
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2400);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  async function computeSha256(text) {
    if (window.crypto && window.crypto.subtle) {
      const data = new TextEncoder().encode(text);
      const hashBuffer = await window.crypto.subtle.digest("SHA-256", data);
      return Array.from(new Uint8Array(hashBuffer))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
    }
    // Lightweight deterministic fallback for non-secure contexts
    let h1 = 0xdeadbeef ^ text.length;
    let h2 = 0x41c6ce57 ^ text.length;
    for (let i = 0; i < text.length; i++) {
      const ch = text.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    const hex = (n) => (n >>> 0).toString(16).padStart(8, "0");
    return `fallback-${hex(h1)}${hex(h2)}${hex(h1 ^ h2)}${hex(h1 + h2)}`;
  }

  /* ------------------------------------------------------------------------
     3. Theme Toggle, Mobile Nav, Scroll-Spy & Reveal Observer
     ------------------------------------------------------------------------ */
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("fazil-theme");
  if (savedTheme === "dark" || savedTheme === "light") {
    root.setAttribute("data-theme", savedTheme);
  }

  document.getElementById("theme-toggle").addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("fazil-theme", next);
    renderMlView();
  });

  document.getElementById("print-resume-btn").addEventListener("click", () => {
    window.print();
  });

  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mainNav = document.getElementById("main-nav");
  mobileMenuBtn.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
  });
  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      mobileMenuBtn.setAttribute("aria-expanded", "false");
    });
  });

  // Scroll-spy
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  const spyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navLinks.forEach((a) => {
            a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
          });
        }
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );
  sections.forEach((sec) => spyObserver.observe(sec));

  // Reveal on scroll
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  // Copy buttons delegate
  document.addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-copy]");
    if (!btn) return;
    const value = btn.getAttribute("data-copy");
    try {
      await navigator.clipboard.writeText(value);
      showToast(`Copied: ${value}`);
    } catch {
      const temp = document.createElement("textarea");
      temp.value = value;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      temp.remove();
      showToast(`Copied: ${value}`);
    }
  });

  /* ------------------------------------------------------------------------
     4. Lab Tabs Switching
     ------------------------------------------------------------------------ */
  const labTabs = Array.from(document.querySelectorAll(".lab-tab"));
  const labPanels = Array.from(document.querySelectorAll(".lab-panel"));

  labTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-tab");
      labTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      labPanels.forEach((panel) => {
        panel.hidden = panel.id !== `panel-${target}`;
        panel.classList.toggle("active", !panel.hidden);
      });
      if (target === "ml") {
        renderMlView();
      }
    });
  });

  /* ------------------------------------------------------------------------
     5. SecureRAG Engine (Chunking + SHA-256 + TF-IDF Cosine Retrieval)
     ------------------------------------------------------------------------ */
  const docPresetEl = document.getElementById("doc-preset");
  const docContentEl = document.getElementById("doc-content");
  const docCharCountEl = document.getElementById("doc-char-count");
  const docFileInput = document.getElementById("doc-file-input");
  const fileStatusEl = document.getElementById("file-status");
  const chunkSizeEl = document.getElementById("chunk-size");
  const chunkOverlapEl = document.getElementById("chunk-overlap");
  const topKEl = document.getElementById("top-k");
  const chunkSizeVal = document.getElementById("chunk-size-val");
  const chunkOverlapVal = document.getElementById("chunk-overlap-val");
  const topKVal = document.getElementById("top-k-val");
  const shaEl = document.getElementById("doc-sha256");
  const statChunksEl = document.getElementById("stat-chunks");
  const statVocabEl = document.getElementById("stat-vocab");
  const statLatencyEl = document.getElementById("stat-latency");
  const ragQueryEl = document.getElementById("rag-query");
  const ragQueryForm = document.getElementById("rag-query-form");
  const samplePromptsEl = document.getElementById("sample-prompts");
  const ragAnswerTextEl = document.getElementById("rag-answer-text");
  const answerMetaEl = document.getElementById("answer-meta");
  const ragChunksListEl = document.getElementById("rag-chunks-list");
  const ragApiJsonEl = document.getElementById("rag-api-json");

  let currentHash = "";

  function tokenize(text) {
    return text
      .toLowerCase()
      .replace(/[^a-z0-9+#.\s-]/g, " ")
      .split(/\s+/)
      .filter((t) => t.length > 1 && !STOPWORDS.has(t));
  }

  function chunkText(text, size, overlap) {
    const clean = text.replace(/\r\n/g, "\n").trim();
    if (!clean) return [];
    const step = Math.max(40, size - Math.min(overlap, size - 40));
    const chunks = [];
    let start = 0;
    let idx = 1;

    while (start < clean.length) {
      let end = Math.min(clean.length, start + size);
      if (end < clean.length) {
        const boundary = clean.lastIndexOf(" ", end);
        if (boundary > start + Math.floor(size * 0.55)) {
          end = boundary;
        }
      }
      const slice = clean.slice(start, end).trim();
      if (slice) {
        chunks.push({ id: `C-${String(idx).padStart(2, "0")}`, text: slice, tokens: tokenize(slice) });
        idx++;
      }
      if (end >= clean.length) break;
      start += step;
    }
    return chunks;
  }

  function computeTfIdfAndRetrieve(chunks, query, topK) {
    const df = new Map();
    chunks.forEach((c) => {
      new Set(c.tokens).forEach((term) => df.set(term, (df.get(term) || 0) + 1));
    });

    const N = Math.max(1, chunks.length);
    const idf = (term) => Math.log((N + 1) / ((df.get(term) || 0) + 1)) + 1;

    const toVec = (tokens) => {
      const tf = new Map();
      tokens.forEach((t) => tf.set(t, (tf.get(t) || 0) + 1));
      const vec = new Map();
      let normSq = 0;
      tf.forEach((count, term) => {
        const w = (1 + Math.log(count)) * idf(term);
        vec.set(term, w);
        normSq += w * w;
      });
      return { vec, norm: Math.sqrt(normSq) || 1 };
    };

    const qTokens = tokenize(query);
    const qVec = toVec(qTokens);

    const scored = chunks.map((chunk) => {
      const cVec = toVec(chunk.tokens);
      let dot = 0;
      qVec.vec.forEach((qw, term) => {
        if (cVec.vec.has(term)) dot += qw * cVec.vec.get(term);
      });
      const score = Math.min(1, dot / (qVec.norm * cVec.norm));
      return { ...chunk, score };
    });

    scored.sort((a, b) => b.score - a.score);
    return {
      ranked: scored.slice(0, topK),
      vocabSize: df.size,
      queryTerms: Array.from(new Set(qTokens))
    };
  }

  function highlightTerms(text, terms) {
    let safe = escapeHtml(text);
    const filtered = terms.filter((t) => t.length >= 2).sort((a, b) => b.length - a.length);
    if (!filtered.length) return safe;
    const escaped = filtered.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    const regex = new RegExp(`\\b(${escaped.join("|")})\\b`, "gi");
    return safe.replace(regex, '<mark class="hl">$1</mark>');
  }

  function synthesizeExtractiveAnswer(ranked, queryTerms) {
    const active = ranked.filter((r) => r.score > 0.01);
    if (!active.length) {
      return {
        html: "No strongly matching passage was found for that query in the current document. Try asking with domain keywords from the indexed corpus or switch the knowledge base preset.",
        citations: 0
      };
    }

    const sentences = [];
    active.forEach((chunk) => {
      chunk.text
        .split(/(?<=[.!?])\s+|\n+/)
        .map((s) => s.trim())
        .filter((s) => s.length > 24)
        .forEach((s) => {
          const sTokens = tokenize(s);
          const hits = queryTerms.filter((t) => sTokens.includes(t)).length;
          if (hits > 0) {
            sentences.push({ text: s, hits, score: chunk.score, chunkId: chunk.id });
          }
        });
    });

    sentences.sort((a, b) => b.hits - a.hits || b.score - a.score);
    const seen = new Set();
    const picked = [];
    for (const s of sentences) {
      const key = s.text.slice(0, 48).toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        picked.push(s);
      }
      if (picked.length >= 3) break;
    }

    if (!picked.length) {
      const top = active[0];
      return {
        html: `${highlightTerms(top.text, queryTerms)} <span class="cite-pill">[${top.id}]</span>`,
        citations: 1
      };
    }

    const html = picked
      .map((s) => `${highlightTerms(s.text, queryTerms)} <span class="cite-pill">[${s.chunkId}]</span>`)
      .join(" ");
    return {
      html,
      citations: new Set(picked.map((p) => p.chunkId)).size
    };
  }

  async function runRagPipeline() {
    const t0 = performance.now();
    const text = docContentEl.value;
    const size = Number(chunkSizeEl.value);
    const overlap = Number(chunkOverlapEl.value);
    const topK = Number(topKEl.value);
    const query = ragQueryEl.value.trim();

    chunkSizeVal.textContent = String(size);
    chunkOverlapVal.textContent = String(overlap);
    topKVal.textContent = String(topK);
    docCharCountEl.textContent = `${text.length.toLocaleString()} chars`;

    currentHash = await computeSha256(text);
    shaEl.textContent = currentHash;

    const chunks = chunkText(text, size, overlap);
    const { ranked, vocabSize, queryTerms } = computeTfIdfAndRetrieve(chunks, query, topK);
    const synth = synthesizeExtractiveAnswer(ranked, queryTerms);
    const latency = Math.max(0.1, performance.now() - t0).toFixed(1);

    statChunksEl.textContent = String(chunks.length);
    statVocabEl.textContent = String(vocabSize);
    statLatencyEl.textContent = latency;
    answerMetaEl.textContent = `${synth.citations} citation${synth.citations === 1 ? "" : "s"} · ${latency} ms`;
    ragAnswerTextEl.innerHTML = synth.html;

    ragChunksListEl.innerHTML = ranked.length
      ? ranked
          .map((chunk) => {
            const pct = Math.round(chunk.score * 100);
            return `
              <div class="chunk-card">
                <div class="chunk-top">
                  <span class="chunk-id">${chunk.id}</span>
                  <div class="score-wrap">
                    <div class="score-bar"><div class="score-fill" style="width:${Math.max(4, pct)}%"></div></div>
                    <span class="score-num">${chunk.score.toFixed(2)}</span>
                  </div>
                </div>
                <p class="chunk-text">${highlightTerms(chunk.text, queryTerms)}</p>
              </div>
            `;
          })
          .join("")
      : `<p class="muted-sm">Enter text into the document corpus to create searchable vector chunks.</p>`;

    const apiPayload = {
      endpoint: "POST /api/v1/rag/query",
      request: {
        document_sha256: currentHash.slice(0, 16) + "...",
        chunk_size: size,
        chunk_overlap: overlap,
        top_k: topK,
        query
      },
      response: {
        status: "200 OK",
        latency_ms: Number(latency),
        indexed_chunks: chunks.length,
        retrieved_ids: ranked.map((r) => ({ id: r.id, cosine_similarity: Number(r.score.toFixed(3)) })),
        backend_target: "FastAPI + PostgreSQL (pgvector) + LLM"
      }
    };
    ragApiJsonEl.textContent = JSON.stringify(apiPayload, null, 2);
  }

  function loadCorpusPreset(key) {
    const preset = RAG_CORPORA[key];
    if (!preset) return;
    docContentEl.value = preset.text;
    fileStatusEl.textContent = `Built-in: ${preset.label}`;
    ragQueryEl.value = preset.prompts[0];
    samplePromptsEl.innerHTML = preset.prompts
      .map((p) => `<button type="button" class="prompt-chip" data-prompt="${escapeHtml(p)}">${escapeHtml(p)}</button>`)
      .join("");
    runRagPipeline();
  }

  samplePromptsEl.addEventListener("click", (e) => {
    const chip = e.target.closest("[data-prompt]");
    if (!chip) return;
    ragQueryEl.value = chip.getAttribute("data-prompt");
    runRagPipeline();
  });

  docPresetEl.addEventListener("change", () => {
    if (docPresetEl.value === "custom") {
      fileStatusEl.textContent = "Custom editing mode";
      return;
    }
    loadCorpusPreset(docPresetEl.value);
  });

  docFileInput.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      docContentEl.value = String(reader.result || "").slice(0, 20000);
      docPresetEl.value = "custom";
      fileStatusEl.textContent = `Loaded: ${file.name}`;
      runRagPipeline();
      showToast(`Indexed ${file.name} with SHA-256 hash`);
    };
    reader.readAsText(file);
  });

  [docContentEl, chunkSizeEl, chunkOverlapEl, topKEl].forEach((el) => {
    el.addEventListener("input", runRagPipeline);
  });

  ragQueryForm.addEventListener("submit", (e) => {
    e.preventDefault();
    runRagPipeline();
  });

  // Initialize default corpus
  loadCorpusPreset("resume");

  /* ------------------------------------------------------------------------
     6. Adaptive Quiz & YouTube Learning Recommender
     ------------------------------------------------------------------------ */
  const quizQuestionsEl = document.getElementById("quiz-questions");
  const quizProgressLabel = document.getElementById("quiz-progress-label");
  const quizScoreBadge = document.getElementById("quiz-score-badge");
  const quizMasteryChart = document.getElementById("quiz-mastery-chart");
  const quizRecommendations = document.getElementById("quiz-recommendations");
  const quizEvaluateBtn = document.getElementById("quiz-evaluate-btn");
  const quizResetBtn = document.getElementById("quiz-reset-btn");

  function renderQuiz() {
    quizQuestionsEl.innerHTML = QUIZ_QUESTIONS.map(
      (q, i) => `
      <fieldset class="quiz-item" data-qid="${q.id}">
        <div class="quiz-item-top">
          <span class="badge">${escapeHtml(q.topic)}</span>
          <span class="mono muted-xs">Q${i + 1} / ${QUIZ_QUESTIONS.length}</span>
        </div>
        <legend class="quiz-q">${escapeHtml(q.question)}</legend>
        <div class="quiz-options">
          ${q.options
            .map(
              (opt, idx) => `
            <label class="quiz-option" data-opt="${idx}">
              <input type="radio" name="${q.id}" value="${idx}" />
              <span>${escapeHtml(opt)}</span>
            </label>
          `
            )
            .join("")}
        </div>
      </fieldset>
    `
    ).join("");

    quizMasteryChart.innerHTML = QUIZ_QUESTIONS.map(
      (q) => `
      <div class="mastery-row">
        <span>${escapeHtml(q.topic)}</span>
        <div class="mastery-track"><div class="mastery-fill" style="width:0%; background: var(--accent);"></div></div>
        <span class="mono muted-xs">—</span>
      </div>
    `
    ).join("");

    quizScoreBadge.textContent = "Awaiting submission";
    quizScoreBadge.className = "badge";
    quizProgressLabel.textContent = `0 / ${QUIZ_QUESTIONS.length} answered`;
    quizRecommendations.innerHTML = `<p class="muted-sm">Complete the diagnostic quiz and click <strong>Analyze Performance</strong> to generate topic-specific study links.</p>`;
  }

  quizQuestionsEl.addEventListener("change", () => {
    const answered = QUIZ_QUESTIONS.filter(
      (q) => quizQuestionsEl.querySelector(`input[name="${q.id}"]:checked`)
    ).length;
    quizProgressLabel.textContent = `${answered} / ${QUIZ_QUESTIONS.length} answered`;
  });

  quizEvaluateBtn.addEventListener("click", () => {
    let correctCount = 0;
    const weakTopics = [];

    quizMasteryChart.innerHTML = QUIZ_QUESTIONS.map((q) => {
      const fieldset = quizQuestionsEl.querySelector(`[data-qid="${q.id}"]`);
      const checked = fieldset.querySelector(`input[name="${q.id}"]:checked`);
      const selected = checked ? Number(checked.value) : -1;
      const isCorrect = selected === q.correct;

      fieldset.querySelectorAll(".quiz-option").forEach((lbl) => {
        lbl.classList.remove("opt-correct", "opt-wrong");
        const optIdx = Number(lbl.getAttribute("data-opt"));
        if (optIdx === q.correct) lbl.classList.add("opt-correct");
        else if (optIdx === selected && !isCorrect) lbl.classList.add("opt-wrong");
      });

      if (isCorrect) correctCount++;
      else weakTopics.push(q);

      const pct = isCorrect ? 100 : selected === -1 ? 0 : 25;
      const color = isCorrect ? "#10b981" : "#f59e0b";
      return `
        <div class="mastery-row">
          <span>${escapeHtml(q.topic)}</span>
          <div class="mastery-track"><div class="mastery-fill" style="width:${pct}%; background:${color};"></div></div>
          <span class="mono">${isCorrect ? "100%" : "Needs review"}</span>
        </div>
      `;
    }).join("");

    const total = QUIZ_QUESTIONS.length;
    quizScoreBadge.textContent = `Score: ${correctCount} / ${total}`;
    quizScoreBadge.className = correctCount >= 4 ? "badge badge-emerald" : "badge badge-amber";

    if (!weakTopics.length) {
      quizRecommendations.innerHTML = `
        <div class="rec-card">
          <strong>Excellent mastery across all 5 domains!</strong>
          <p>Ready for advanced system design: hybrid dense + BM25 RAG retrieval and production FastAPI scaling.</p>
          <a class="rec-link" href="https://www.youtube.com/results?search_query=advanced+hybrid+RAG+architecture+tutorial" target="_blank" rel="noopener noreferrer">
            Explore Advanced Hybrid RAG on YouTube ↗
          </a>
        </div>
      `;
    } else {
      quizRecommendations.innerHTML = weakTopics
        .map(
          (t) => `
        <div class="rec-card">
          <strong>Focus Area: ${escapeHtml(t.topic)}</strong>
          <p>Targeted video lessons recommended based on your missed diagnostic question.</p>
          <a class="rec-link" href="https://www.youtube.com/results?search_query=${encodeURIComponent(t.videoQuery)}" target="_blank" rel="noopener noreferrer">
            Watch "${escapeHtml(t.videoQuery)}" on YouTube ↗
          </a>
        </div>
      `
        )
        .join("");
    }
  });

  quizResetBtn.addEventListener("click", renderQuiz);
  renderQuiz();

  /* ------------------------------------------------------------------------
     7. ML Model Comparison Workbench (Dynamic SVG Chart)
     ------------------------------------------------------------------------ */
  const mlDatasetEl = document.getElementById("ml-dataset");
  const mlMetricEl = document.getElementById("ml-metric");
  const mlExplainerEl = document.getElementById("ml-explainer");
  const mlTableBody = document.getElementById("ml-table-body");
  const mlChartTitle = document.getElementById("ml-chart-title");
  const mlBestBadge = document.getElementById("ml-best-badge");
  const mlSvgChart = document.getElementById("ml-svg-chart");
  const mlTakeaway = document.getElementById("ml-takeaway");

  function renderMlView() {
    const scenario = ML_SCENARIOS[mlDatasetEl.value];
    const metric = mlMetricEl.value;
    const metricLabel = mlMetricEl.options[mlMetricEl.selectedIndex].text;

    mlExplainerEl.innerHTML = METRIC_INFO[metric];
    mlChartTitle.textContent = `${metricLabel} — ${scenario.title}`;
    mlTakeaway.textContent = scenario.takeaway;

    const maxVal = Math.max(...scenario.models.map((m) => m[metric]));
    const best = scenario.models.find((m) => m[metric] === maxVal);
    mlBestBadge.textContent = `Top: ${best.name} (${best[metric].toFixed(2)})`;

    mlTableBody.innerHTML = scenario.models
      .map((m) => {
        const isBest = m.name === best.name;
        return `
          <tr class="${isBest ? "row-best" : ""}">
            <td><strong>${escapeHtml(m.name)}</strong></td>
            <td class="num">${m.accuracy.toFixed(2)}</td>
            <td class="num">${m.precision.toFixed(2)}</td>
            <td class="num">${m.recall.toFixed(2)}</td>
            <td class="num">${m.f1.toFixed(2)}</td>
          </tr>
        `;
      })
      .join("");

    // Render crisp responsive SVG horizontal bar chart
    const isDark = root.getAttribute("data-theme") === "dark";
    const textCol = isDark ? "#f3eefe" : "#140d24";
    const mutedCol = isDark ? "#9d8cbd" : "#695c84";
    const trackCol = isDark ? "#2b1d4d" : "#e3dcf2";
    const barDefault = isDark ? "#8b5cf6" : "#6d28d9";
    const barBest = isDark ? "#34d399" : "#059669";

    const width = 460;
    const rowH = 44;
    const height = scenario.models.length * rowH + 26;
    const barX = 148;
    const barMaxW = 250;

    const bars = scenario.models
      .map((m, idx) => {
        const y = idx * rowH + 14;
        const val = m[metric];
        const w = Math.max(8, val * barMaxW);
        const fill = m.name === best.name ? barBest : barDefault;
        return `
          <g>
            <text x="0" y="${y + 18}" fill="${textCol}" font-size="12.5" font-weight="600" font-family="Inter, sans-serif">${escapeHtml(m.name)}</text>
            <rect x="${barX}" y="${y + 4}" width="${barMaxW}" height="18" rx="5" fill="${trackCol}" />
            <rect x="${barX}" y="${y + 4}" width="${w.toFixed(1)}" height="18" rx="5" fill="${fill}" />
            <text x="${barX + barMaxW + 10}" y="${y + 18}" fill="${mutedCol}" font-size="12" font-weight="600" font-family="JetBrains Mono, monospace">${val.toFixed(2)}</text>
          </g>
        `;
      })
      .join("");

    mlSvgChart.innerHTML = `
      <svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="${escapeHtml(metricLabel)} bar chart">
        ${bars}
      </svg>
    `;
  }

  mlDatasetEl.addEventListener("change", renderMlView);
  mlMetricEl.addEventListener("change", renderMlView);
  renderMlView();

  /* ------------------------------------------------------------------------
     8. Projects Grid, Filter Pills & Architecture Modal
     ------------------------------------------------------------------------ */
  const projectsGrid = document.getElementById("projects-grid");
  const filterPills = Array.from(document.querySelectorAll(".filter-pill"));
  const modalBackdrop = document.getElementById("project-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalCategory = document.getElementById("modal-category");
  const modalBody = document.getElementById("modal-body");
  const modalClose = document.getElementById("modal-close");

  function renderProjects(filter = "all") {
    const list =
      filter === "all"
        ? PROJECTS
        : PROJECTS.filter((p) => p.categories.includes(filter));

    projectsGrid.innerHTML = list
      .map(
        (p) => `
      <article class="project-card ${p.featured ? "featured" : ""}">
        <div class="project-card-top">
          <span class="badge ${p.badgeClass}">${escapeHtml(p.badge)}</span>
          <span class="mono muted-xs">${escapeHtml(p.status)}</span>
        </div>
        <h3>${escapeHtml(p.title)}</h3>
        <p class="project-desc">${escapeHtml(p.summary)}</p>
        <ul class="project-bullets">
          ${p.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
        </ul>
        <div class="tag-cloud">
          ${p.stack.map((t, i) => `<span class="tag ${i < 3 ? "tag-strong" : ""}">${escapeHtml(t)}</span>`).join("")}
        </div>
        <div class="project-card-footer">
          <button type="button" class="btn btn-sm btn-outline" data-open-project="${p.id}">
            Architecture Breakdown
          </button>
          ${
            p.actionHref
              ? `<a href="${p.actionHref}" class="btn btn-sm btn-primary">${escapeHtml(p.actionLabel)}</a>`
              : `<span class="mono muted-xs">Verified on Resume</span>`
          }
        </div>
      </article>
    `
      )
      .join("");
  }

  filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      filterPills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      renderProjects(pill.getAttribute("data-filter"));
    });
  });

  function openProjectModal(projectId) {
    const p = PROJECTS.find((item) => item.id === projectId);
    if (!p) return;
    modalCategory.textContent = p.badge;
    modalCategory.className = `badge ${p.badgeClass}`;
    modalTitle.textContent = p.title;

    modalBody.innerHTML = `
      <p style="font-size:14.5px; color: var(--ink-secondary);">${escapeHtml(p.details)}</p>
      <div>
        <h4 style="font-size:14px; margin-bottom:10px;">System Architecture Flow</h4>
        <div class="arch-flow">
          ${p.architecture
            .map(
              (a) => `
            <div class="arch-step">
              <span>STEP ${a.step}</span>
              <strong>${escapeHtml(a.title)}</strong>
              <small>${escapeHtml(a.desc)}</small>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
      <div>
        <h4 style="font-size:14px; margin-bottom:8px;">Key Engineering Deliverables</h4>
        <ul class="project-bullets">
          ${p.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
        </ul>
      </div>
      <div>
        <h4 style="font-size:14px; margin-bottom:8px;">Technology Stack</h4>
        <div class="tag-cloud">
          ${p.stack.map((t) => `<span class="tag tag-strong">${escapeHtml(t)}</span>`).join("")}
        </div>
      </div>
    `;
    modalBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
    modalClose.focus();
  }

  function closeProjectModal() {
    modalBackdrop.hidden = true;
    document.body.style.overflow = "";
  }

  projectsGrid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-open-project]");
    if (!btn) return;
    openProjectModal(btn.getAttribute("data-open-project"));
  });

  modalClose.addEventListener("click", closeProjectModal);
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeProjectModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modalBackdrop.hidden) closeProjectModal();
  });

  renderProjects("all");

  /* ------------------------------------------------------------------------
     9. Verified Certificates Vault
     ------------------------------------------------------------------------ */
  const certsGrid = document.getElementById("certs-grid");
  certsGrid.innerHTML = CERTIFICATES.map(
    (c) => `
    <article class="cert-card reveal" style="--cert-accent:${c.accent};">
      <div class="cert-top">
        <span class="issuer-mark">${escapeHtml(c.issuerShort)}</span>
        <span class="badge badge-emerald">✓ Verified</span>
      </div>
      <div>
        <h3>${escapeHtml(c.title)}</h3>
        <p class="cert-issuer-line">${escapeHtml(c.issuerFull)}</p>
      </div>
      <div class="tag-cloud">
        ${c.skills.map((s) => `<span class="tag">${escapeHtml(s)}</span>`).join("")}
      </div>
      <div class="cert-meta-box">
        <div class="cert-meta-row">
          <span>Issued</span>
          <code>${escapeHtml(c.date)}</code>
        </div>
        <div class="cert-meta-row">
          <span>Credential ID</span>
          <code>${escapeHtml(c.credentialId)}</code>
        </div>
        <div class="cert-meta-row">
          <span>Instructor / Signatory</span>
          <span style="text-align:right; font-size:11.5px; color: var(--ink-secondary); max-width: 170px;">${escapeHtml(c.signatory)}</span>
        </div>
      </div>
      <div class="cert-footer">
        <button type="button" class="copy-btn" data-copy="${escapeHtml(c.credentialId)}">Copy ID</button>
        <a href="${c.verifyUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-primary">
          <span>Verify on Coursera ↗</span>
        </a>
      </div>
    </article>
  `
  ).join("");

  certsGrid.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));
})();

