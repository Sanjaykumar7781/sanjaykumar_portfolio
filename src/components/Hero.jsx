import { PROFILE, EDUCATION } from '../data/portfolioData'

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

export function Hero() {
  const mca = EDUCATION[0]

  return (
    <section id="overview" className="space-y-6">
      {/* Main editorial overview card */}
      <div className="card-paper rounded-lg p-7 sm:p-9">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent)] font-medium">
          Portfolio &amp; Engineering Profile
        </p>

        <h1 className="mt-2.5 text-[28px] sm:text-[34px] font-bold tracking-[-0.025em] leading-[1.18] text-[var(--ink)]">
          {PROFILE.tagline}
        </h1>

        <p className="mt-4 text-[15.5px] leading-[1.72] text-[var(--ink-secondary)] max-w-[68ch]">
          {PROFILE.summary}
        </p>

        <div className="mt-5 rounded-md border border-[var(--border)] bg-[var(--surface-soft)] px-4 py-3 text-[13.5px] text-[var(--ink-secondary)]">
          <span className="font-semibold text-[var(--ink)]">Currently:</span>{' '}
          {mca.degree} at {mca.institution} ({mca.period}, {mca.score}). {mca.note}
        </div>

        <div className="no-print mt-6 flex flex-wrap items-center gap-3">
          <a
            href="#featured-work"
            className="btn-primary inline-flex items-center rounded-md px-4 py-2 text-[13.5px] font-medium"
          >
            Explore Featured Projects
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="btn-secondary inline-flex items-center rounded-md px-4 py-2 text-[13.5px] font-medium"
          >
            GitHub ({PROFILE.githubHandle})
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="btn-secondary inline-flex items-center rounded-md px-4 py-2 text-[13.5px] font-medium"
          >
            Send an Email
          </a>
        </div>

        {/* Structured metrics strip */}
        <dl className="mt-8 grid grid-cols-2 sm:grid-cols-4 border-t border-[var(--border)] pt-6 gap-y-5 gap-x-6">
          {PROFILE.stats.map((stat) => (
            <div key={stat.label}>
              <dd className="text-[26px] font-bold tracking-tight text-[var(--ink)] tabular-nums leading-none">
                {stat.value}
              </dd>
              <dt className="mt-1.5 text-[12px] text-[var(--ink-muted)] leading-snug">
                {stat.label}
              </dt>
            </div>
          ))}
        </dl>
      </div>

      {/* Core focus pillars derived strictly from portfolio projects */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {FOCUS_AREAS.map((area) => (
          <div key={area.title} className="card-paper rounded-lg p-5 flex flex-col">
            <h2 className="text-[14.5px] font-semibold text-[var(--ink)] tracking-tight">
              {area.title}
            </h2>
            <p className="mt-2 text-[13.5px] leading-[1.6] text-[var(--ink-secondary)]">
              {area.description}
            </p>
            <p className="mt-auto pt-4 border-t border-[var(--border)] text-[12px] text-[var(--ink-muted)]">
              <span className="font-medium text-[var(--ink-secondary)]">Applied in:</span>{' '}
              {area.examples}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
