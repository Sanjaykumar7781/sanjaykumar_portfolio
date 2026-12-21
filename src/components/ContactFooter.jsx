import { PROFILE } from '../data/portfolioData'

export function ContactFooter() {
  return (
    <footer id="contact" className="space-y-6 pb-8">
      <div className="card-paper rounded-lg overflow-hidden">
        <div className="border-b border-[var(--border)] bg-[var(--surface-muted)] px-6 py-3 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
          Contact Information
        </div>

        <div className="p-6 sm:p-7 grid grid-cols-1 md:grid-cols-12 gap-7 items-start">
          <div className="md:col-span-5">
            <h2 className="text-[22px] font-bold tracking-[-0.02em] text-[var(--ink)]">
              Get in Touch
            </h2>
            <p className="mt-2.5 text-[14px] leading-[1.65] text-[var(--ink-secondary)]">
              {PROFILE.availability} across AI/ML, Data Science, and Full-Stack Development. You can reach me directly through email, phone, or GitHub.
            </p>
            <div className="no-print mt-5 flex flex-wrap gap-2.5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="btn-primary inline-flex items-center rounded-md px-4 py-2 text-[13px] font-medium"
              >
                Email Directly
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary inline-flex items-center rounded-md px-4 py-2 text-[13px] font-medium"
              >
                GitHub Profile
              </a>
            </div>
          </div>

          <dl className="md:col-span-7 divide-y divide-[var(--border)] border border-[var(--border)] rounded-md bg-[var(--surface-soft)] text-[13.5px]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 px-4 py-3">
              <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                Email
              </dt>
              <dd>
                <a href={`mailto:${PROFILE.email}`} className="text-link font-mono text-[12.5px]">
                  {PROFILE.email}
                </a>
              </dd>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 px-4 py-3">
              <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                Phone
              </dt>
              <dd>
                <a href={PROFILE.phoneHref} className="text-[var(--ink)] hover:text-[var(--accent)] font-mono text-[12.5px] tabular-nums">
                  {PROFILE.phone}
                </a>
              </dd>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 px-4 py-3">
              <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                GitHub
              </dt>
              <dd>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-link font-mono text-[12.5px]"
                >
                  github.com/Sanjaykumar7781
                </a>
              </dd>
            </div>

            {PROFILE.linkedin && (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 px-4 py-3">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                  LinkedIn
                </dt>
                <dd>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="text-link font-mono text-[12.5px]"
                  >
                    {PROFILE.linkedin}
                  </a>
                </dd>
              </div>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 px-4 py-3">
              <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                Location
              </dt>
              <dd className="text-[var(--ink)] text-[13px]">{PROFILE.location}</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1 text-[12.5px] text-[var(--ink-muted)]">
        <span>
          &copy; 2026 {PROFILE.name} &middot; {PROFILE.location}
        </span>
        <a href="#top" className="no-print text-link self-start sm:self-auto">
          Back to top
        </a>
      </div>
    </footer>
  )
}
