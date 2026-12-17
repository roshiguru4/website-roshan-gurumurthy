// Single source of truth for site content.

export const profile = {
  name: "Roshan Gurumurthy",
  email: "g.roshan@wustl.edu",
  github: "https://github.com/roshiguru4",
  linkedin: "https://linkedin.com/in/roshan-gurumurthy",
};

// URLs for the inline links in the home-page intro. Edit these in one place.
// A few are best guesses — swap in the real URLs when you have them.
export const links = {
  developer: "/work",
  researcher: "/research",
  washu: "https://wustl.edu",
  schaeffler: "https://www.schaeffler.com",
  holab: "https://chienjuho.com",
};

export type Project = {
  slug: string;
  name: string;
  /** One or more paragraphs of description. */
  description: string[];
  /** Tech line, dot-separated, shown under the description. */
  tech: string;
  /** Optional source/live link for the detail page. */
  link?: string;
  linkLabel?: string;
};

export const projects: Project[] = [
  {
    slug: "genie-search",
    name: "Genie Search",
    description: [
      "Schaeffler's internal RAG search platform. I rebuilt the document ingestion pipeline behind it — swapping the parser for a self-hosted MinerU service on a 32-core Azure VM that parses 1,250+ engineering project folders at a 97.2% success rate, so engineers can actually search past project documentation instead of hunting through folders.",
      "I also hardened the two Python microservices behind it — document parsing and image augmentation — on Kubernetes (AKS), shipping fixes through GitHub Actions and Azure DevOps and adding failure alerting and structured logging so broken runs surface instead of failing silently.",
    ],
    tech: "MinerU · Azure (AKS, Blob) · Kubernetes · Docker · Python",
  },
  {
    slug: "embcache",
    name: "embcache",
    description: [
      "A drop-in caching layer for text embeddings, now published on PyPI (pip install embcache). Wrap any embedding function and identical inputs come back instantly instead of hitting the API again. Model-aware keys keep different models from colliding, vectors are packed as float32 to keep storage tight, and it tracks every call, token, and dollar it saves across runs.",
      "On a ~1,500-chunk benchmark with lots of repeats, it cut API calls from 1,500 to 260, tokens from ~375K to ~65K, and per-run cost from $0.0075 to $0.0013 — about 148 seconds saved each run. Backed by SQLite out of the box or Redis, with 74 tests behind it.",
    ],
    tech: "Python · SQLite · Redis",
    link: "https://github.com/roshiguru4/embcache",
    linkLabel: "Source",
  },
  {
    slug: "nephly",
    name: "Nephly",
    description: [
      "Built with my brother for the KidneyX EMPOWER Challenge. It's a navigator for people exploring living kidney donation — intake, eligibility screening, and a warm handoff to a nephrologist if they qualify. I built the RAG pipeline over 400+ physician-reviewed entries; the hard part was structuring the knowledge base to handle the range of situations people come in with.",
    ],
    tech: "React · Node.js · Azure OpenAI · LangChain",
  },
  {
    slug: "fairground-park",
    name: "Fairground Park trash map",
    description: [
      "A full-stack web map of trash can coverage across Fairground Park, built pro bono through Taylor Consulting at WashU. React and Leaflet on the frontend, FastAPI and PostgreSQL on the back, loading City of St. Louis waste data. I used it to pinpoint high-traffic gaps and recommend placements for 31 units — 25 trash cans and 6 pet stations — within $24.5K of the budget, giving the nonprofit a concrete plan to reverse a 30% drop in park attendance.",
    ],
    tech: "React · Leaflet · FastAPI · PostgreSQL · Vercel",
  },
  {
    slug: "sp500-classifier",
    name: "S&P 500 risk classifier",
    description: [
      "A buy/hold/sell classifier trained on engineered features across S&P 500 equities — Sharpe ratio, beta, rolling volatility. I benchmarked a random forest against a TensorFlow net to see where ensembles pull ahead. The random forest won on accuracy and interpretability.",
    ],
    tech: "Scikit-learn · TensorFlow · Pandas · yfinance",
    link: "https://github.com/roshiguru4",
    linkLabel: "Source",
  },
  {
    slug: "dance-practice-tool",
    name: "Dance practice tool",
    description: [
      "A web app for looping and annotating dance audio that my team actually uses. Dancers upload tracks, set loop points for the tricky sections, and leave timestamped notes per song — so a team stops passing audio files around in group chats. JWT auth for multi-user access, with the audio-metadata schema modeled in SQLAlchemy.",
    ],
    tech: "Flask · SQLAlchemy · Bootstrap · JWT",
    link: "https://github.com/roshiguru4",
    linkLabel: "Source",
  },
];

export type Research = {
  title: string;
  /** Lab + term, e.g. "Ho Lab · Fall 2025". */
  term: string;
  description: string;
  /** Link to the poster, if one exists yet. */
  link?: string;
  linkLabel?: string;
};

export const research: Research[] = [
  {
    title: "Do brain-connectome graphs carry signal that propagation kernels can use?",
    term: "Independent study, Prof. Marion Neumann · Spring 2027",
    description:
      "A CSE independent study starting in January. The question: in brain connectome graphs — which regions are wired to which — does the wiring itself carry signal that graph propagation kernels can exploit beyond the raw node features, and do kernels use it more than GNNs do? I'll benchmark propagation, Weisfeiler-Lehman, and shortest-path kernels against GCN and GIN on NeuroGraph's HCP connectome datasets, using edge-threshold and edge-shuffle ablations to separate wiring from features.",
  },
  {
    title: "Deep learning vs. hand-picked features for OCT cancer screening",
    term: "Zhu Lab (BME), Prof. Quing Zhu · Spring 2027",
    description:
      "Joining Prof. Quing Zhu's biomedical optics lab. Her group built an endometrial \u201coptical biopsy\u201d — a catheter captures a full 3D OCT scan of the uterine lining in under three minutes — and currently classifies tissue with a logistic-regression model over 26 hand-engineered features. I'll test whether deep learning on the full 3D scans can match or beat those features: rebuilding the 26-feature baseline, then comparing it against a frozen pretrained OCT model and a patch-based model under the same cross-validation, and reporting honestly which one wins.",
  },
  {
    title: "Does Role Framing Shape Cognitive Engagement in AI-Assisted Decisions?",
    term: "Ho Lab · Spring 2026",
    description:
      "With Tory Farmer. A between-subjects priming experiment on AI-assisted credit decisions: does framing someone as the decision-maker versus a reviewer of the AI change how critically they engage with it? We measure decision time, how often people inspect the AI's reasoning, and how often they just accept its answer.",
    link: "https://canva.link/x235l9bkags1iqx",
    linkLabel: "Poster",
  },
  {
    title: "Judging LLM Debates: How Judge Experience and Evidence Styles Affect Accuracy",
    term: "Ho Lab · Fall 2025",
    description:
      "With Andrew Tian. We test whether giving human judges verifiable evidence — runnable code they can actually execute and check — helps them more accurately referee debates between LLMs, and whether novice judges gain more from that evidence than experts do.",
    link: "https://canva.link/jp919xbjzsn1vf7",
    linkLabel: "Poster",
  },
];
