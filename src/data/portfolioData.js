export const PROFILE = {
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

export const PROJECTS = [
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
    visual: 'sign',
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
    visual: 'crypto',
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
    visual: 'stock',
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
    visual: 'fraud',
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
    visual: 'movie',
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
    visual: 'house',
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
    visual: 'flower',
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
  }
]

export const EXPERIENCE = [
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

export const EDUCATION = [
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

export const CERTIFICATIONS = [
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

export const SKILL_GROUPS = [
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

export const CATEGORIES = ['All', 'AI & ML', 'Full-Stack', 'Data Science']

