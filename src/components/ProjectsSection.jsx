import { PROJECTS, PROFILE } from '../data/portfolioData'

// Concise, factual architecture flows derived directly from each project's highlights in portfolioData.js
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

export function ProjectsSection() {
  const featured = PROJECTS.filter((p) => p.featured)
  const additional = PROJECTS.filter((p) => !p.featured)

  return (
    <div className="space-y-12">
      {/* Featured Case Studies */}
      <section id="featured-work">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
              Selected Projects
            </p>
            <h2 className="mt-1 text-[24px] font-bold tracking-[-0.02em] text-[var(--ink)]">
              Featured Engineering Work
            </h2>
          </div>
          <p className="text-[13.5px] text-[var(--ink-muted)]">
            {featured.length} flagship projects with full architecture details
          </p>
        </div>

        <div className="space-y-6">
          {featured.map((project, idx) => {
            const pipeline = PROJECT_PIPELINES[project.id] || []
            return (
              <article key={project.id} className="card-paper rounded-lg overflow-hidden">
                {/* Tinted dossier header */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--surface-muted)] px-6 py-3">
                  <div className="flex flex-wrap items-center gap-2.5 text-[12px]">
                    <span className="font-mono font-medium text-[var(--ink)] tabular-nums">
                      Project {idx + 1}
                    </span>
                    <span className="text-[var(--border-strong)]">|</span>
                    <span className="rounded px-2 py-0.5 text-[11px] font-medium accent-badge">
                      {project.badge}
                    </span>
                    <span className="font-mono text-[11.5px] text-[var(--ink-muted)]">
                      {project.primaryLanguage}
                    </span>
                  </div>
                  <span className="font-mono text-[11.5px] text-[var(--ink-muted)] tabular-nums">
                    {project.date}
                  </span>
                </div>

                {/* Dossier body */}
                <div className="p-6 sm:p-7">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div>
                      <h3 className="text-[22px] font-bold tracking-[-0.02em] text-[var(--ink)]">
                        {project.title}
                      </h3>
                      <p className="mt-0.5 font-mono text-[12px] text-[var(--ink-muted)]">
                        {PROFILE.githubHandle.replace('@', '')}/{project.repoName}
                      </p>
                    </div>

                    <div className="no-print flex flex-wrap items-center gap-2 shrink-0">
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-secondary inline-flex items-center rounded-md px-3.5 py-1.5 text-[12.5px] font-medium"
                      >
                        View Source Code
                      </a>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-primary inline-flex items-center rounded-md px-3.5 py-1.5 text-[12.5px] font-medium"
                        >
                          Live Demo
                        </a>
                      )}
                    </div>
                  </div>

                  <p className="mt-4 text-[15px] leading-[1.68] text-[var(--ink-secondary)]">
                    {project.summary}
                  </p>

                  {/* 4-column structured metrics */}
                  <dl className="mt-6 grid grid-cols-2 sm:grid-cols-4 border border-[var(--border)] rounded-md divide-y sm:divide-y-0 sm:divide-x divide-[var(--border)] bg-[var(--surface-soft)]">
                    {project.metrics.map((m) => (
                      <div key={m.label} className="px-4 py-3">
                        <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                          {m.label}
                        </dt>
                        <dd className="mt-1 text-[14px] font-semibold text-[var(--ink)] tabular-nums">
                          {m.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  {/* Two-column System Pipeline + Implementation Details */}
                  <div className="mt-7 grid grid-cols-1 xl:grid-cols-12 gap-7">
                    <div className="xl:col-span-5">
                      <h4 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)] pb-2 border-b border-[var(--border)]">
                        System Pipeline
                      </h4>
                      <ol className="mt-3 space-y-2">
                        {pipeline.map((step, sIdx) => (
                          <li
                            key={step.stage}
                            className="rounded border border-[var(--border)] bg-[var(--surface-soft)] px-3.5 py-2.5 text-[12.5px] leading-snug"
                          >
                            <div className="flex items-center gap-2">
                              <span
                                className="font-mono text-[10.5px] font-medium tabular-nums"
                                style={{ color: 'var(--accent)' }}
                              >
                                {sIdx + 1}.
                              </span>
                              <span className="font-semibold text-[var(--ink)]">{step.stage}</span>
                            </div>
                            <div className="mt-0.5 pl-4 text-[var(--ink-secondary)]">
                              {step.detail}
                            </div>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div className="xl:col-span-7">
                      <h4 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)] pb-2 border-b border-[var(--border)]">
                        Implementation Highlights
                      </h4>
                      <ul className="mt-3 space-y-3 pl-4 list-disc marker:text-[var(--accent)] text-[14px] leading-[1.65] text-[var(--ink-secondary)]">
                        {project.highlights.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Stack footer */}
                <div className="border-t border-[var(--border)] bg-[var(--surface-soft)] px-6 py-3.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[10.5px] uppercase tracking-wider text-[var(--ink-muted)] mr-1">
                      Tech Stack:
                    </span>
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      {/* Complete 7-Repository Overview Table */}
      <section id="project-index">
        <div className="mb-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            At a Glance
          </p>
          <h2 className="mt-1 text-[22px] font-bold tracking-[-0.02em] text-[var(--ink)]">
            Complete Repository Index ({PROJECTS.length} Projects)
          </h2>
        </div>

        <div className="card-paper rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left text-[13.5px]">
              <thead>
                <tr className="border-b border-[var(--border)] bg-[var(--surface-muted)] font-mono text-[10.5px] uppercase tracking-[0.1em] text-[var(--ink-muted)]">
                  <th className="py-3 pl-5 pr-3 font-medium w-10">#</th>
                  <th className="py-3 pr-4 font-medium">Project</th>
                  <th className="py-3 pr-4 font-medium">Domain</th>
                  <th className="py-3 pr-4 font-medium">Language</th>
                  <th className="py-3 pr-4 font-medium">Key Result</th>
                  <th className="py-3 pr-4 font-medium">Date</th>
                  <th className="py-3 pr-5 text-right font-medium">Links</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {PROJECTS.map((project, idx) => (
                  <tr key={project.id} className="hover:bg-[var(--surface-soft)]">
                    <td className="py-3.5 pl-5 pr-3 font-mono text-[12px] text-[var(--ink-muted)] tabular-nums align-top">
                      {idx + 1}
                    </td>
                    <td className="py-3.5 pr-4 align-top">
                      <div className="font-semibold text-[var(--ink)]">{project.title}</div>
                      <div className="font-mono text-[11px] text-[var(--ink-muted)]">
                        {project.repoName}
                      </div>
                    </td>
                    <td className="py-3.5 pr-4 align-top text-[12.5px] text-[var(--ink-secondary)]">
                      {project.categories.join(', ')}
                    </td>
                    <td className="py-3.5 pr-4 align-top font-mono text-[12px] text-[var(--ink-secondary)]">
                      {project.primaryLanguage}
                    </td>
                    <td className="py-3.5 pr-4 align-top">
                      <div className="font-semibold text-[var(--ink)] tabular-nums">
                        {project.headlineMetric.value}
                      </div>
                      <div className="text-[11.5px] text-[var(--ink-muted)]">
                        {project.headlineMetric.label}
                      </div>
                    </td>
                    <td className="py-3.5 pr-4 align-top font-mono text-[12px] text-[var(--ink-muted)] whitespace-nowrap tabular-nums">
                      {project.date}
                    </td>
                    <td className="py-3.5 pr-5 align-top text-right whitespace-nowrap space-x-3 text-[12.5px]">
                      <a href={project.repoUrl} target="_blank" rel="noreferrer" className="text-link">
                        GitHub
                      </a>
                      {project.liveUrl && (
                        <a href={project.liveUrl} target="_blank" rel="noreferrer" className="text-link font-medium">
                          Live
                        </a>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Additional 4 GitHub Repositories — Detailed Cards */}
      <section id="more-projects">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
              GitHub Archive
            </p>
            <h2 className="mt-1 text-[22px] font-bold tracking-[-0.02em] text-[var(--ink)]">
              Additional ML &amp; Data Science Projects
            </h2>
          </div>
          <p className="text-[13.5px] text-[var(--ink-muted)]">
            {additional.length} additional repositories
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {additional.map((project) => (
            <article key={project.id} className="card-paper rounded-lg flex flex-col overflow-hidden">
              <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--surface-muted)] px-5 py-2.5 text-[11.5px]">
                <span className="font-mono text-[var(--ink-secondary)]">
                  {project.primaryLanguage}
                </span>
                <span className="font-mono text-[var(--ink-muted)] tabular-nums">
                  {project.date}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-[18px] font-bold tracking-[-0.015em] text-[var(--ink)]">
                      {project.title}
                    </h3>
                    <p className="font-mono text-[11.5px] text-[var(--ink-muted)]">
                      {project.repoName}
                    </p>
                  </div>
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="no-print text-link shrink-0 text-[12.5px] font-medium pt-0.5"
                  >
                    GitHub
                  </a>
                </div>

                <p className="mt-3 text-[13.5px] leading-[1.65] text-[var(--ink-secondary)]">
                  {project.summary}
                </p>

                {/* Compact 2x2 metrics grid */}
                <dl className="mt-4 grid grid-cols-2 border border-[var(--border)] rounded bg-[var(--surface-soft)] divide-x divide-y divide-[var(--border)]">
                  {project.metrics.map((m) => (
                    <div key={m.label} className="px-3 py-2">
                      <dt className="font-mono text-[9.5px] uppercase tracking-wider text-[var(--ink-muted)]">
                        {m.label}
                      </dt>
                      <dd className="text-[12.5px] font-semibold text-[var(--ink)] tabular-nums">
                        {m.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <ul className="mt-4 space-y-2 pl-4 list-disc marker:text-[var(--accent)] text-[13px] leading-[1.58] text-[var(--ink-secondary)]">
                  {project.highlights.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-[var(--border)] bg-[var(--surface-soft)] px-5 py-3 flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[10.5px] text-[var(--ink-secondary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
