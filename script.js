const PROFILE = {
  name: 'Sanjaykumar U',
  initials: 'SU',
  role: 'AI/ML Engineer & Full-Stack Developer',
  tagline: 'Building real-time computer vision pipelines, predictive ML models, and AI-powered MERN applications.',
  location: 'Coimbatore, Tamil Nadu',
  availability: 'Open to Internships & Full-Time Roles',
  email: 'Kumarsanjay60363@gmail.com',
  phone: '+91-9344767148',
  phoneHref: 'tel:+919344767148',
  github: 'https://github.com/Sanjaykumar7781',
  githubHandle: '@Sanjaykumar7781',
  linkedin: '', // Add public https://www.linkedin.com/in/<your-slug> URL here
  summary:
    'Motivated MCA candidate at Bharathiar University with a strong foundation in Python, Java, JavaScript, SQL, Machine Learning, and Full-Stack Web Development. Experienced in building end-to-end systems—from real-time hand sign recognition reaching 98.81% accuracy to live cryptocurrency intelligence platforms powered by Socket.IO and LLMs.',
  stats: [
    { label: 'Public GitHub Repos', value: '7' },
    { label: 'Top Model Accuracy', value: '98.81%' },
    { label: 'Internships Completed', value: '2' },
    { label: 'MCA CGPA', value: '7.9' },
  ],
}

const NAV_ITEMS = [
  { href: '#overview', label: 'Overview', showMobile: true },
  { href: '#featured-work', label: 'Featured Work', showMobile: true },
  { href: '#project-index', label: 'Project Index', showMobile: false },
  { href: '#more-projects', label: 'Additional Projects', showMobile: true },
  { href: '#experience', label: 'Experience', showMobile: true },
  { href: '#education', label: 'Education & Certs', showMobile: true },
  { href: '#skills', label: 'Technical Skills', showMobile: true },
  { href: '#contact', label: 'Contact', showMobile: true },
]

const FOCUS_AREAS = [
  {
    title: 'Computer Vision & NLP',
    description:
      'Real-time MediaPipe hand landmark extraction, sequence modeling (LSTM & Transformer), NLTK stemming, cosine similarity retrieval, and LLM grammar assistance.',
    examples: 'AI Hand Sign Translator, Movie Recommendation System',
  },
  {
    title: 'Full-Stack Web Engineering',
    description:
      'End-to-end MERN and FastAPI applications featuring JWT/bcrypt authentication, Socket.IO real-time updates, SQLite/MongoDB persistence, and interactive dashboards.',
    examples: 'Crypto Market Intelligence (Live on Vercel), FastAPI + Streamlit APIs',
  },
  {
    title: 'Predictive ML & Data Science',
    description:
      'Time-series forecasting, class-imbalance handling with SMOTE, ensemble classification, regression pipelines, and rigorous backtest evaluation (MAE, MAPE, R², ROC-AUC).',
    examples: 'Stock Forecast Dashboard, Credit Card Fraud Detection, House Price Prediction',
  },
]

const PROJECT_PIPELINES = {
  'ai-hand-sign-translator': [
    { stage: 'Input', detail: 'Live webcam, single image, or video stream' },
    { stage: 'Features', detail: '21 MediaPipe hand landmarks (42 x/y values)' },
    { stage: 'Models', detail: 'Random Forest (98.81%), LSTM & Transformer (30 frames)' },
    { stage: 'Backend', detail: 'FastAPI (12 routes) with SQLite / SQLAlchemy storage' },
    { stage: 'Output', detail: 'Streamlit UI, pyttsx3 TTS, SRT subtitles & Gemini AI grammar' },
  ],
  'crypto-market-intelligence': [
    { stage: 'Data Feeds', detail: 'CoinGecko, CoinMarketCap & Crypto News APIs' },
    { stage: 'Backend', detail: 'Node.js, Express.js, MongoDB & Socket.IO live updates' },
    { stage: 'Security', detail: 'JWT + bcrypt authentication & DOMPurify sanitization' },
    { stage: 'AI Suite', detail: 'Groq LLM (llama-3.3-70b-versatile) advisor, signals & chat' },
    { stage: 'Frontend', detail: 'React 19, Vite, Recharts & jsPDF exports (Live on Vercel)' },
  ],
  'stock-predictor': [
    { stage: 'Ingestion', detail: 'Yahoo Finance (yfinance) with local caching & auto-refresh' },
    { stage: 'Windowing', detail: '60-day rolling closing-price input sequence' },
    { stage: 'Model', detail: 'Trained TensorFlow / Keras LSTM (stock_model.h5)' },
    { stage: 'Forecast', detail: 'Iterative next-day up to 10 trading-day predictions' },
    { stage: 'Evaluation', detail: 'Streamlit + Plotly charts with MAE & MAPE backtest panel' },
  ],
}

const PROJECTS = [
  {
    id: 'ai-hand-sign-translator',
    title: 'AI Hand Sign Translator',
    shortTitle: 'Hand Sign Translator',
    repoName: 'AI-HAND-SIGN-TRANSLATOR',
    repoUrl: 'https://github.com/Sanjaykumar7781/AI-HAND-SIGN-TRANSLATOR',
    liveUrl: null,
    featured: true,
    onResume: true,
    date: 'Jun 2026',
    badge: 'MCA Flagship',
    categories: ['AI & ML', 'Full-Stack'],
    primaryLanguage: 'Python',
    headlineMetric: { value: '98.81%', label: 'Random Forest Accuracy' },
    summary:
      'Real-time sign language recognition and translation system converting webcam, image, and video hand gestures into text, speech, and SRT subtitles using MediaPipe, Random Forest, LSTM, Transformer, FastAPI, and Gemini AI.',
    highlights: [
      'Extracts 21 MediaPipe hand landmarks (42 x/y features per frame) across live webcam, single image, and video inputs with stability-based word and sentence building.',
      'Trained and compared three distinct architectures — Random Forest (98.81% accuracy), LSTM, and Transformer (30-frame temporal sequences).',
      'Built a modular FastAPI backend (/predict-image, /predict-live, /predict-video, /speech, /history, /analytics, /ai/correct, /ai/grammar, /ai/complete) with SQLite/SQLAlchemy persistence.',
      'Shipped a multi-page Streamlit dashboard, pyttsx3 text-to-speech, SRT subtitle export, Gemini-powered grammar correction, and pytest test suite.',
    ],
    metrics: [
      { label: 'RF Accuracy', value: '98.81%' },
      { label: 'Landmarks', value: '21 pts / 42 feat' },
      { label: 'Seq Window', value: '30 frames' },
      { label: 'API Routes', value: '12 endpoints' },
    ],
    stack: ['Python', 'OpenCV', 'MediaPipe', 'TensorFlow/Keras', 'Scikit-learn', 'FastAPI', 'Streamlit', 'SQLite', 'Gemini AI'],
  },
  {
    id: 'crypto-market-intelligence',
    title: 'Crypto Market Intelligence',
    shortTitle: 'Crypto Intelligence',
    repoName: 'Crypto_Market_intelligence',
    repoUrl: 'https://github.com/Sanjaykumar7781/Crypto_Market_intelligence',
    liveUrl: 'https://cryptomarketintelligencee.vercel.app/',
    featured: true,
    onResume: true,
    date: 'Jun – Aug 2026',
    badge: 'Live on Vercel',
    categories: ['Full-Stack', 'AI & ML'],
    primaryLanguage: 'JavaScript',
    headlineMetric: { value: 'Live', label: 'Deployed MERN + LLM' },
    summary:
      'Production-style full-stack MERN cryptocurrency analytics and portfolio management platform with real-time Socket.IO market updates, interactive Recharts views, PDF exports, and Groq LLM portfolio intelligence.',
    highlights: [
      'Engineered live market overviews, searchable/filterable coin listings, detailed coin charts, watchlists, and full portfolio tracking with holdings, P&L, and allocation views.',
      'Integrated CoinGecko, CoinMarketCap, and Crypto News APIs alongside Socket.IO live updates, JWT + bcrypt authentication, DOMPurify sanitization, and jsPDF report exports.',
      'Built an AI intelligence suite powered by Groq LLM (llama-3.3-70b-versatile): portfolio health advisor, allocation matrix, trade signals, predictive forecasts, and a market assistant chatbot.',
      'Responsive UI crafted with React 19, Vite, Tailwind CSS, Recharts, and Framer Motion, with the frontend deployed live on Vercel.',
    ],
    metrics: [
      { label: 'Stack', value: 'MERN + Socket.IO' },
      { label: 'LLM Model', value: 'Llama 3.3 70B' },
      { label: 'Data Feeds', value: 'CoinGecko + CMC' },
      { label: 'Deployment', value: 'Vercel Live' },
    ],
    stack: ['React 19', 'Vite', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'Groq LLM', 'Recharts', 'Framer Motion'],
  },
  {
    id: 'stock-predictor',
    title: 'Stock Forecast Dashboard',
    shortTitle: 'Stock Predictor',
    repoName: 'STOCK-PREDICTOR',
    repoUrl: 'https://github.com/Sanjaykumar7781/STOCK-PREDICTOR',
    liveUrl: null,
    featured: true,
    onResume: true,
    date: 'Mar 2026',
    badge: 'Deep Learning',
    categories: ['AI & ML', 'Data Science'],
    primaryLanguage: 'Python',
    headlineMetric: { value: '60 → 10d', label: 'Iterative LSTM Horizon' },
    summary:
      'Interactive LSTM time-series forecasting dashboard pulling live market data from Yahoo Finance to predict next-day and up to 10-day closing prices iteratively, complete with backtest MAE and MAPE validation.',
    highlights: [
      'Loads historical market prices dynamically from Yahoo Finance (yfinance) with local caching and auto-refresh support.',
      'Uses a trained TensorFlow/Keras LSTM model (stock_model.h5) with a 60-day rolling closing-price input window to forecast day-by-day up to 10 trading days ahead.',
      'Interactive Streamlit + Plotly dashboard presenting historical vs predicted curves, date-wise forecast tables, and a Model Validation backtest panel reporting MAE and MAPE.',
    ],
    metrics: [
      { label: 'Lookback', value: '60 closing days' },
      { label: 'Forecast', value: '1–10 trading days' },
      { label: 'Validation', value: 'MAE & MAPE' },
      { label: 'Charts', value: 'Plotly + Streamlit' },
    ],
    stack: ['Python', 'TensorFlow (LSTM)', 'yfinance', 'Scikit-learn', 'Streamlit', 'Plotly', 'Pandas', 'NumPy'],
  },
  {
    id: 'credit-card-fraud-detection',
    title: 'Credit Card Fraud Detection',
    shortTitle: 'Fraud Detection',
    repoName: 'credit_card_fraud_detection',
    repoUrl: 'https://github.com/Sanjaykumar7781/credit_card_fraud_detection',
    liveUrl: null,
    featured: false,
    onResume: false,
    date: 'May – Jun 2026',
    badge: 'GitHub Project',
    categories: ['AI & ML', 'Data Science'],
    primaryLanguage: 'Jupyter Notebook',
    headlineMetric: { value: 'SMOTE', label: 'RF + XGBoost Ensemble' },
    summary:
      'Anomaly detection and binary classification system that flags fraudulent credit card transactions using SMOTE balancing, Random Forest & XGBoost models, and a Streamlit prediction web app.',
    highlights: [
      'Addresses severe class imbalance across transaction records (Time, PCA features V1–V28, Amount) using SMOTE oversampling and random undersampling.',
      'Trains and benchmarks both Random Forest and XGBoost classifiers using Accuracy, Precision, Recall, F1 Score, ROC-AUC, and confusion matrices.',
      'Generates diagnostic plots (class distribution, correlation heatmap, ROC curve, feature importance) and deploys the Random Forest model in a live Streamlit UI outputting fraud probability.',
    ],
    metrics: [
      { label: 'Models', value: 'RF & XGBoost' },
      { label: 'Features', value: 'Time, V1–V28, Amt' },
      { label: 'Balancing', value: 'SMOTE' },
      { label: 'Interface', value: 'Streamlit App' },
    ],
    stack: ['Python', 'Scikit-learn', 'XGBoost', 'imbalanced-learn', 'Streamlit', 'Pandas', 'Matplotlib', 'Seaborn'],
  },
  {
    id: 'movie-recommendation-system',
    title: 'Movie Recommendation System',
    shortTitle: 'Movie Recommender',
    repoName: 'Movie_Recommendation_System',
    repoUrl: 'https://github.com/Sanjaykumar7781/Movie_Recommendation_System',
    liveUrl: null,
    featured: false,
    onResume: false,
    date: 'May 2026',
    badge: 'GitHub Project',
    categories: ['AI & ML', 'Data Science'],
    primaryLanguage: 'Jupyter Notebook',
    headlineMetric: { value: '4,803', label: 'TMDB Movies Indexed' },
    summary:
      'Content-based MovieFlix-style recommendation engine built on the TMDB 5000 dataset using NLTK stemming, CountVectorizer, and cosine similarity with live OMDb posters and IMDb links.',
    highlights: [
      'Merges tmdb_5000_movies and tmdb_5000_credits (4,803 records) and engineers combined text tags from plot overview, genres, keywords, top-3 cast, and director.',
      'Applies NLTK PorterStemmer and bag-of-words CountVectorizer to compute a full pairwise cosine similarity matrix saved for instant app startup.',
      'Delivers a Streamlit recommendation interface returning the top 5 similar titles enriched with live poster images and IMDb links via the OMDb API.',
    ],
    metrics: [
      { label: 'Catalog', value: '4,803 movies' },
      { label: 'Algorithm', value: 'Cosine Similarity' },
      { label: 'NLP', value: 'PorterStemmer' },
      { label: 'Enrichment', value: 'OMDb API' },
    ],
    stack: ['Python', 'Scikit-learn', 'NLTK', 'Streamlit', 'OMDb API', 'Pandas', 'NumPy'],
  },
  {
    id: 'house-price-prediction',
    title: 'House Price Prediction',
    shortTitle: 'House Price ML',
    repoName: 'House_Price_Prediction',
    repoUrl: 'https://github.com/Sanjaykumar7781/House_Price_Prediction',
    liveUrl: null,
    featured: false,
    onResume: false,
    date: 'May – Jun 2026',
    badge: 'GitHub Project',
    categories: ['AI & ML', 'Data Science'],
    primaryLanguage: 'Jupyter Notebook',
    headlineMetric: { value: '0.72 R²', label: 'Test Score (0.80 Train)' },
    summary:
      'End-to-end regression pipeline estimating residential property prices using engineered housing features, log-transformed target modeling, and scikit-learn Linear Regression exported with joblib.',
    highlights: [
      'Downloads Kaggle housing data via kagglehub, removes invalid prices and outliers, and engineers domain features: renovated, total_sqft, and bed_bath_ratio.',
      'Applies one-hot encoding for city/state fields, correlation-based feature selection, and StandardScaler normalization across 81 model coefficients.',
      'Trains LinearRegression on log-transformed prices (np.exp inversion), achieving Train R² 0.8036, Test R² 0.7213, and RMSE 120,951.24 with residual diagnostics.',
    ],
    metrics: [
      { label: 'Train R²', value: '0.8036' },
      { label: 'Test R²', value: '0.7213' },
      { label: 'RMSE', value: '120,951.24' },
      { label: 'Coefficients', value: '81 features' },
    ],
    stack: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'joblib', 'kagglehub'],
  },
  {
    id: 'flower-prediction',
    title: 'Flower Species Classification',
    shortTitle: 'Iris Classifier',
    repoName: 'Flower_prediction',
    repoUrl: 'https://github.com/Sanjaykumar7781/Flower_prediction',
    liveUrl: null,
    featured: false,
    onResume: false,
    date: 'May 2026',
    badge: 'GitHub Project',
    categories: ['AI & ML', 'Data Science'],
    primaryLanguage: 'Jupyter Notebook',
    headlineMetric: { value: '95%', label: 'Model Accuracy' },
    summary:
      'Supervised classification notebook identifying Iris species (Setosa, Versicolor, Virginica) from sepal and petal measurements with comparative model evaluation and visualization.',
    highlights: [
      'Explores botanical measurement relationships across the Iris dataset using Seaborn pair plots and Matplotlib statistical visualizations.',
      'Trains and compares Logistic Regression and Decision Tree classifiers with accuracy benchmarking and confusion matrices reaching 95% accuracy.',
      'Includes an interactive prediction workflow taking user-supplied sepal/petal length and width measurements to classify species.',
    ],
    metrics: [
      { label: 'Accuracy', value: '95%' },
      { label: 'Classes', value: '3 Iris species' },
      { label: 'Models', value: 'LogReg & Tree' },
      { label: 'Dataset', value: 'Iris (sklearn)' },
    ],
    stack: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Jupyter'],
  },
]

const EXPERIENCE = [
  {
    role: 'Machine Learning Intern',
    company: 'SYNTEXCHUB',
    mode: 'Virtual',
    period: 'Apr 2026 – May 2026',
    bullets: [
      'Developed data-driven solutions by applying Python-based tools and machine learning techniques to practical real-world datasets.',
    ],
    tags: ['Python', 'Scikit-learn', 'Machine Learning', 'Data Science'],
  },
  {
    role: 'GenAI Analytics Intern',
    company: 'TCS',
    mode: 'Virtual',
    period: 'Dec 2025 – Jan 2026',
    bullets: [
      'Performed data cleaning, preprocessing, and transformation on structured datasets to prepare reliable analytical pipelines.',
      'Leveraged AI and Generative AI tools to uncover patterns and extract actionable insights from structured data.',
    ],
    tags: ['Generative AI', 'Data Analytics', 'Preprocessing', 'Structured Data'],
  },
]

const EDUCATION = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Bharathiar University, Coimbatore',
    period: '2025 – 2027',
    score: 'CGPA: 7.9',
    note: 'Focus on Machine Learning, Computer Vision, Full-Stack Systems & AI Engineering.',
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Arulmigu Palaniandavar College, Palani',
    period: '2022 – 2025',
    score: 'CGPA: 7.4',
    note: 'Built strong core fundamentals in Python, Java, SQL, DBMS, and Web Technologies.',
  },
]

const CERTIFICATIONS = [
  {
    title: 'MERN Stack, JavaScript & SQL',
    issuer: 'Coursera',
    date: 'Dec 2025',
  },
  {
    title: 'Hackathon Certification',
    issuer: 'KGiSL College',
    date: 'Verified',
  },
]

const SKILL_GROUPS = [
  {
    title: 'Languages',
    items: ['Python', 'Java', 'JavaScript', 'SQL'],
  },
  {
    title: 'AI, ML & Computer Vision',
    items: ['TensorFlow / Keras', 'Scikit-learn', 'XGBoost', 'OpenCV', 'MediaPipe', 'NLTK', 'Groq LLM', 'Gemini AI', 'SMOTE'],
  },
  {
    title: 'Web, APIs & Realtime',
    items: ['React.js', 'Vite', 'Tailwind CSS', 'Node.js', 'Express.js', 'FastAPI', 'REST APIs', 'Socket.IO', 'Streamlit', 'HTML / CSS'],
  },
  {
    title: 'Data Science & Viz',
    items: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Plotly', 'Recharts', 'yfinance'],
  },
  {
    title: 'Databases',
    items: ['MongoDB', 'Mongoose', 'SQLite', 'SQLAlchemy', 'SQL'],
  },
  {
    title: 'Core Concepts & Tools',
    items: ['Deep Learning', 'LSTM', 'Transformers', 'Random Forest', 'NLP', 'GenAI', 'Git & GitHub', 'VS Code', 'Jupyter / Colab', 'GSAP'],
  },
]

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

function renderSidebar() {
  const currentProgram = EDUCATION[0]
  const desktopLinks = NAV_ITEMS.map(
    (item) => `<li><a class="sidebar-nav-link" href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a></li>`,
  ).join('')

  const mobileLinks = NAV_ITEMS.filter((item) => item.showMobile)
    .map((item) => `<a href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a>`)
    .join('')

  const linkedinHtml = PROFILE.linkedin
    ? `<div><a class="text-link sidebar-contact-link" href="${escapeHtml(PROFILE.linkedin)}" target="_blank" rel="noreferrer">LinkedIn Profile</a></div>`
    : ''

  document.getElementById('sidebar').innerHTML = `
    <div class="card-paper card-clipped">
      <div class="sidebar-section">
        <div class="sidebar-identity">
          <div class="monogram" aria-hidden="true">${escapeHtml(PROFILE.initials)}</div>
          <div>
            <div class="sidebar-name">${escapeHtml(PROFILE.name)}</div>
            <div class="sidebar-location">${escapeHtml(PROFILE.location)}</div>
          </div>
        </div>
        <p class="sidebar-role">${escapeHtml(PROFILE.role)}</p>
        <p class="availability-pill accent-badge">
          <span class="availability-dot" aria-hidden="true"></span>
          ${escapeHtml(PROFILE.availability)}
        </p>
      </div>

      <nav class="sidebar-nav-desktop no-print" aria-label="Portfolio sections">
        <div class="subpanel-label sidebar-nav-heading">Contents</div>
        <ul class="sidebar-nav-list">${desktopLinks}</ul>
      </nav>

      <nav class="sidebar-nav-mobile no-print" aria-label="Portfolio sections">
        ${mobileLinks}
      </nav>

      <div class="sidebar-section-compact sidebar-section-soft">
        <div class="subpanel-label">Academic &amp; Key Facts</div>
        <dl class="facts-list">
          <div class="facts-row">
            <dt>Current Degree</dt>
            <dd>MCA (${escapeHtml(currentProgram.period)})</dd>
          </div>
          <div class="facts-row">
            <dt>University</dt>
            <dd>Bharathiar Univ.</dd>
          </div>
          <div class="facts-row">
            <dt>Public Repos</dt>
            <dd class="mono tabular-nums">${PROJECTS.length}</dd>
          </div>
          <div class="facts-row">
            <dt>Internships</dt>
            <dd class="mono tabular-nums">${EXPERIENCE.length} completed</dd>
          </div>
        </dl>
      </div>

      <div class="sidebar-contact">
        <div class="subpanel-label sidebar-contact-label">Direct Contact</div>
        <div><a class="text-link sidebar-contact-link" href="mailto:${escapeHtml(PROFILE.email)}">${escapeHtml(PROFILE.email)}</a></div>
        <div><a class="sidebar-phone tabular-nums" href="${escapeHtml(PROFILE.phoneHref)}">${escapeHtml(PROFILE.phone)}</a></div>
        <div><a class="text-link sidebar-contact-link" href="${escapeHtml(PROFILE.github)}" target="_blank" rel="noreferrer">github.com/Sanjaykumar7781</a></div>
        ${linkedinHtml}
      </div>
    </div>
  `
}

function renderOverview() {
  const mca = EDUCATION[0]

  const statsHtml = PROFILE.stats
    .map(
      (stat) => `
        <div>
          <dd class="stat-value tabular-nums">${escapeHtml(stat.value)}</dd>
          <dt class="stat-label">${escapeHtml(stat.label)}</dt>
        </div>
      `,
    )
    .join('')

  const focusHtml = FOCUS_AREAS.map(
    (area) => `
      <div class="card-paper focus-card">
        <h2 class="focus-title">${escapeHtml(area.title)}</h2>
        <p class="focus-desc">${escapeHtml(area.description)}</p>
        <p class="focus-examples"><strong>Applied in:</strong> ${escapeHtml(area.examples)}</p>
      </div>
    `,
  ).join('')

  document.getElementById('overview').innerHTML = `
    <div class="card-paper hero-card">
      <p class="eyebrow eyebrow-accent">Portfolio &amp; Engineering Profile</p>
      <h1 class="hero-headline">${escapeHtml(PROFILE.tagline)}</h1>
      <p class="hero-summary">${escapeHtml(PROFILE.summary)}</p>
      <div class="current-note">
        <strong>Currently:</strong> ${escapeHtml(mca.degree)} at ${escapeHtml(mca.institution)} (${escapeHtml(mca.period)}, ${escapeHtml(mca.score)}). ${escapeHtml(mca.note)}
      </div>
      <div class="hero-actions no-print">
        <a class="btn btn-md btn-primary" href="#featured-work">Explore Featured Projects</a>
        <a class="btn btn-md btn-secondary" href="${escapeHtml(PROFILE.github)}" target="_blank" rel="noreferrer">GitHub (${escapeHtml(PROFILE.githubHandle)})</a>
        <a class="btn btn-md btn-secondary" href="mailto:${escapeHtml(PROFILE.email)}">Send an Email</a>
      </div>
      <dl class="stats-strip">${statsHtml}</dl>
    </div>
    <div class="focus-grid">${focusHtml}</div>
  `
}

function renderProjects() {
  const featured = PROJECTS.filter((p) => p.featured)
  const additional = PROJECTS.filter((p) => !p.featured)
  const handle = PROFILE.githubHandle.replace('@', '')

  const dossiersHtml = featured
    .map((project, idx) => {
      const pipeline = PROJECT_PIPELINES[project.id] || []

      const metricsHtml = project.metrics
        .map(
          (m) => `
            <div class="metrics-cell">
              <dt class="metric-label">${escapeHtml(m.label)}</dt>
              <dd class="metric-value tabular-nums">${escapeHtml(m.value)}</dd>
            </div>
          `,
        )
        .join('')

      const pipelineHtml = pipeline
        .map(
          (step, sIdx) => `
            <li class="pipeline-item">
              <div class="pipeline-stage">
                <span class="pipeline-num tabular-nums">${sIdx + 1}.</span>
                <span class="pipeline-stage-name">${escapeHtml(step.stage)}</span>
              </div>
              <div class="pipeline-detail">${escapeHtml(step.detail)}</div>
            </li>
          `,
        )
        .join('')

      const highlightsHtml = project.highlights
        .map((item) => `<li>${escapeHtml(item)}</li>`)
        .join('')

      const stackHtml = project.stack
        .map((tech) => `<span class="chip">${escapeHtml(tech)}</span>`)
        .join('')

      const liveBtn = project.liveUrl
        ? `<a class="btn btn-sm btn-primary" href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noreferrer">Live Demo</a>`
        : ''

      return `
        <article class="card-paper card-clipped">
          <div class="dossier-topbar">
            <div class="dossier-meta-group">
              <span class="mono tabular-nums" style="font-weight:500;">Project ${idx + 1}</span>
              <span class="dossier-divider">|</span>
              <span class="dossier-badge accent-badge">${escapeHtml(project.badge)}</span>
              <span class="dossier-lang">${escapeHtml(project.primaryLanguage)}</span>
            </div>
            <span class="dossier-date tabular-nums">${escapeHtml(project.date)}</span>
          </div>

          <div class="dossier-body">
            <div class="dossier-head">
              <div>
                <h3 class="dossier-title">${escapeHtml(project.title)}</h3>
                <p class="dossier-repo">${escapeHtml(handle)}/${escapeHtml(project.repoName)}</p>
              </div>
              <div class="dossier-actions no-print">
                <a class="btn btn-sm btn-secondary" href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noreferrer">View Source Code</a>
                ${liveBtn}
              </div>
            </div>

            <p class="dossier-summary">${escapeHtml(project.summary)}</p>
            <dl class="metrics-grid-4">${metricsHtml}</dl>

            <div class="dossier-columns">
              <div>
                <h4 class="column-heading">System Pipeline</h4>
                <ol class="pipeline-list">${pipelineHtml}</ol>
              </div>
              <div>
                <h4 class="column-heading">Implementation Highlights</h4>
                <ul class="bullet-list">${highlightsHtml}</ul>
              </div>
            </div>
          </div>

          <div class="dossier-footer">
            <span class="stack-label">Tech Stack:</span>
            ${stackHtml}
          </div>
        </article>
      `
    })
    .join('')

  const tableRowsHtml = PROJECTS.map((project, idx) => {
    const liveLink = project.liveUrl
      ? `<a class="text-link" style="font-weight:500;" href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noreferrer">Live</a>`
      : ''

    return `
      <tr>
        <td class="tabular-nums">${idx + 1}</td>
        <td>
          <div class="table-project-name">${escapeHtml(project.title)}</div>
          <div class="table-repo-name">${escapeHtml(project.repoName)}</div>
        </td>
        <td class="table-domain">${escapeHtml(project.categories.join(', '))}</td>
        <td class="table-lang">${escapeHtml(project.primaryLanguage)}</td>
        <td>
          <div class="table-result-value tabular-nums">${escapeHtml(project.headlineMetric.value)}</div>
          <div class="table-result-label">${escapeHtml(project.headlineMetric.label)}</div>
        </td>
        <td class="table-date tabular-nums">${escapeHtml(project.date)}</td>
        <td>
          <span class="table-links">
            <a class="text-link" href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noreferrer">GitHub</a>
            ${liveLink}
          </span>
        </td>
      </tr>
    `
  }).join('')

  const additionalHtml = additional
    .map((project) => {
      const metricsHtml = project.metrics
        .map(
          (m) => `
            <div class="mini-metrics-cell">
              <dt class="mini-metric-label">${escapeHtml(m.label)}</dt>
              <dd class="mini-metric-value tabular-nums">${escapeHtml(m.value)}</dd>
            </div>
          `,
        )
        .join('')

      const highlightsHtml = project.highlights
        .map((item) => `<li>${escapeHtml(item)}</li>`)
        .join('')

      const stackHtml = project.stack
        .map((tech) => `<span class="chip chip-xs">${escapeHtml(tech)}</span>`)
        .join('')

      return `
        <article class="card-paper card-clipped mini-project-card">
          <div class="mini-project-topbar">
            <span>${escapeHtml(project.primaryLanguage)}</span>
            <span class="tabular-nums" style="color:var(--ink-muted);">${escapeHtml(project.date)}</span>
          </div>
          <div class="mini-project-body">
            <div class="mini-project-head">
              <div>
                <h3 class="mini-project-title">${escapeHtml(project.title)}</h3>
                <p class="mini-project-repo">${escapeHtml(project.repoName)}</p>
              </div>
              <a class="text-link mini-project-link no-print" href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noreferrer">GitHub</a>
            </div>
            <p class="mini-project-summary">${escapeHtml(project.summary)}</p>
            <dl class="mini-metrics-grid">${metricsHtml}</dl>
            <ul class="bullet-list bullet-list-sm">${highlightsHtml}</ul>
          </div>
          <div class="mini-project-footer">${stackHtml}</div>
        </article>
      `
    })
    .join('')

  document.getElementById('projects-root').innerHTML = `
    <div id="featured-work">
      <div class="section-header">
        <div>
          <p class="eyebrow">Selected Projects</p>
          <h2 class="section-title">Featured Engineering Work</h2>
        </div>
        <p class="section-meta">${featured.length} flagship projects with full architecture details</p>
      </div>
      <div class="dossier-list">${dossiersHtml}</div>
    </div>

    <div id="project-index">
      <div class="section-header">
        <div>
          <p class="eyebrow">At a Glance</p>
          <h2 class="section-title section-title-sm">Complete Repository Index (${PROJECTS.length} Projects)</h2>
        </div>
      </div>
      <div class="card-paper card-clipped">
        <div class="table-scroll">
          <table class="repo-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Project</th>
                <th>Domain</th>
                <th>Language</th>
                <th>Key Result</th>
                <th>Date</th>
                <th>Links</th>
              </tr>
            </thead>
            <tbody>${tableRowsHtml}</tbody>
          </table>
        </div>
      </div>
    </div>

    <div id="more-projects">
      <div class="section-header">
        <div>
          <p class="eyebrow">GitHub Archive</p>
          <h2 class="section-title section-title-sm">Additional ML &amp; Data Science Projects</h2>
        </div>
        <p class="section-meta">${additional.length} additional repositories</p>
      </div>
      <div class="two-col-grid">${additionalHtml}</div>
    </div>
  `
}

function renderExperienceAndEducation() {
  const experienceHtml = EXPERIENCE.map((exp) => {
    const bulletsHtml = exp.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')
    const tagsHtml = exp.tags.map((t) => `<span class="chip chip-soft">${escapeHtml(t)}</span>`).join('')

    return `
      <article class="card-paper timeline-card">
        <span class="timeline-dot" aria-hidden="true"></span>
        <div class="timeline-head">
          <div>
            <h3 class="timeline-role">${escapeHtml(exp.role)}</h3>
            <p class="timeline-company-line">
              <span class="timeline-company">${escapeHtml(exp.company)}</span>
              <span class="timeline-mode"> &middot; ${escapeHtml(exp.mode)} Internship</span>
            </p>
          </div>
          <span class="period-tag tabular-nums">${escapeHtml(exp.period)}</span>
        </div>
        <ul class="bullet-list">${bulletsHtml}</ul>
        <div class="tag-row">${tagsHtml}</div>
      </article>
    `
  }).join('')

  const educationHtml = EDUCATION.map(
    (edu) => `
      <article class="card-paper edu-card">
        <div class="edu-top">
          <span class="edu-period tabular-nums">${escapeHtml(edu.period)}</span>
          <span class="edu-score accent-badge tabular-nums">${escapeHtml(edu.score)}</span>
        </div>
        <h3 class="edu-degree">${escapeHtml(edu.degree)}</h3>
        <p class="edu-school">${escapeHtml(edu.institution)}</p>
        <p class="edu-note">${escapeHtml(edu.note)}</p>
      </article>
    `,
  ).join('')

  const certHtml = CERTIFICATIONS.map(
    (cert) => `
      <li>
        <div>
          <div class="cert-title">${escapeHtml(cert.title)}</div>
          <div class="cert-issuer">Issued by ${escapeHtml(cert.issuer)}</div>
        </div>
        <span class="cert-date tabular-nums">${escapeHtml(cert.date)}</span>
      </li>
    `,
  ).join('')

  document.getElementById('experience-root').innerHTML = `
    <div id="experience">
      <div class="section-header">
        <div>
          <p class="eyebrow">Work History</p>
          <h2 class="section-title section-title-sm">Internship Experience</h2>
        </div>
      </div>
      <div class="timeline">${experienceHtml}</div>
    </div>

    <div id="education" class="education-block">
      <div class="section-header" style="margin-bottom:0;">
        <div>
          <p class="eyebrow">Academic Background</p>
          <h2 class="section-title section-title-sm">Education &amp; Certifications</h2>
        </div>
      </div>
      <div class="two-col-grid">${educationHtml}</div>
      <div class="card-paper card-clipped">
        <div class="cert-header">Certifications &amp; Credentials</div>
        <ul class="cert-list">${certHtml}</ul>
      </div>
    </div>
  `
}

function renderSkills() {
  const skillsHtml = SKILL_GROUPS.map((group) => {
    const itemsHtml = group.items
      .map((item) => `<span class="chip chip-skill">${escapeHtml(item)}</span>`)
      .join('')

    return `
      <div class="card-paper skill-card">
        <div class="skill-card-head">
          <h3 class="skill-card-title">${escapeHtml(group.title)}</h3>
          <span class="skill-count tabular-nums">${group.items.length} listed</span>
        </div>
        <div class="skill-wrap">${itemsHtml}</div>
      </div>
    `
  }).join('')

  document.getElementById('skills').innerHTML = `
    <div class="section-header">
      <div>
        <p class="eyebrow">Stack &amp; Tooling</p>
        <h2 class="section-title section-title-sm">Technical Skills</h2>
      </div>
    </div>
    <div class="two-col-grid two-col-grid-tight">${skillsHtml}</div>
  `
}

function renderContact() {
  const linkedinRow = PROFILE.linkedin
    ? `
      <div class="contact-row">
        <dt>LinkedIn</dt>
        <dd><a class="text-link contact-mono" href="${escapeHtml(PROFILE.linkedin)}" target="_blank" rel="noreferrer">${escapeHtml(PROFILE.linkedin)}</a></dd>
      </div>
    `
    : ''

  document.getElementById('contact').innerHTML = `
    <div class="card-paper card-clipped">
      <div class="contact-header">Contact Information</div>
      <div class="contact-body">
        <div>
          <h2 class="contact-title">Get in Touch</h2>
          <p class="contact-desc">
            ${escapeHtml(PROFILE.availability)} across AI/ML, Data Science, and Full-Stack Development. You can reach me directly through email, phone, or GitHub.
          </p>
          <div class="contact-actions no-print">
            <a class="btn btn-md btn-primary" href="mailto:${escapeHtml(PROFILE.email)}">Email Directly</a>
            <a class="btn btn-md btn-secondary" href="${escapeHtml(PROFILE.github)}" target="_blank" rel="noreferrer">GitHub Profile</a>
          </div>
        </div>

        <dl class="contact-list">
          <div class="contact-row">
            <dt>Email</dt>
            <dd><a class="text-link contact-mono" href="mailto:${escapeHtml(PROFILE.email)}">${escapeHtml(PROFILE.email)}</a></dd>
          </div>
          <div class="contact-row">
            <dt>Phone</dt>
            <dd><a class="contact-mono contact-phone tabular-nums" href="${escapeHtml(PROFILE.phoneHref)}">${escapeHtml(PROFILE.phone)}</a></dd>
          </div>
          <div class="contact-row">
            <dt>GitHub</dt>
            <dd><a class="text-link contact-mono" href="${escapeHtml(PROFILE.github)}" target="_blank" rel="noreferrer">github.com/Sanjaykumar7781</a></dd>
          </div>
          ${linkedinRow}
          <div class="contact-row">
            <dt>Location</dt>
            <dd>${escapeHtml(PROFILE.location)}</dd>
          </div>
        </dl>
      </div>
    </div>

    <div class="footer-bottom">
      <span>&copy; 2026 ${escapeHtml(PROFILE.name)} &middot; ${escapeHtml(PROFILE.location)}</span>
      <a class="text-link no-print" href="#top">Back to top</a>
    </div>
  `
}

renderSidebar()
renderOverview()
renderProjects()
renderExperienceAndEducation()
renderSkills()
renderContact()
