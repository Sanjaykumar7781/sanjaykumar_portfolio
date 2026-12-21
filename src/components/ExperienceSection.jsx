import { EXPERIENCE, EDUCATION, CERTIFICATIONS } from '../data/portfolioData'

export function ExperienceSection() {
  return (
    <div className="space-y-12">
      {/* Experience Timeline */}
      <section id="experience">
        <div className="mb-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            Work History
          </p>
          <h2 className="mt-1 text-[22px] font-bold tracking-[-0.02em] text-[var(--ink)]">
            Internship Experience
          </h2>
        </div>

        <div className="relative pl-6 space-y-5 before:absolute before:left-[7px] before:top-3 before:bottom-3 before:w-px before:bg-[var(--border-strong)]">
          {EXPERIENCE.map((exp) => (
            <article key={`${exp.company}-${exp.period}`} className="relative card-paper rounded-lg p-6">
              <span
                aria-hidden="true"
                className="absolute -left-[21px] top-7 h-2.5 w-2.5 rounded-full border-2 border-[var(--page-bg)]"
                style={{ backgroundColor: 'var(--accent)' }}
              />

              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 pb-3.5 border-b border-[var(--border)]">
                <div>
                  <h3 className="text-[18px] font-bold tracking-[-0.015em] text-[var(--ink)]">
                    {exp.role}
                  </h3>
                  <p className="mt-0.5 text-[14px]">
                    <span className="font-semibold" style={{ color: 'var(--accent)' }}>
                      {exp.company}
                    </span>
                    <span className="text-[var(--ink-muted)]"> &middot; {exp.mode} Internship</span>
                  </p>
                </div>

                <span className="shrink-0 self-start rounded border border-[var(--border)] bg-[var(--surface-soft)] px-2.5 py-1 font-mono text-[11.5px] text-[var(--ink-secondary)] tabular-nums">
                  {exp.period}
                </span>
              </div>

              <ul className="mt-4 space-y-2 pl-4 list-disc marker:text-[var(--accent)] text-[14px] leading-[1.65] text-[var(--ink-secondary)]">
                {exp.bullets.map((bullet, idx) => (
                  <li key={idx}>{bullet}</li>
                ))}
              </ul>

              <div className="mt-4 pt-3.5 border-t border-[var(--border)] flex flex-wrap gap-1.5">
                {exp.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded border border-[var(--border)] bg-[var(--surface-soft)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Education & Certifications */}
      <section id="education" className="space-y-6">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            Academic Background
          </p>
          <h2 className="mt-1 text-[22px] font-bold tracking-[-0.02em] text-[var(--ink)]">
            Education &amp; Certifications
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {EDUCATION.map((edu) => (
            <article key={edu.degree} className="card-paper rounded-lg p-6 flex flex-col">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--border)]">
                <span className="font-mono text-[11.5px] text-[var(--ink-muted)] tabular-nums">
                  {edu.period}
                </span>
                <span className="rounded px-2 py-0.5 font-mono text-[11px] font-medium accent-badge tabular-nums">
                  {edu.score}
                </span>
              </div>

              <h3 className="mt-4 text-[17px] font-bold tracking-[-0.015em] text-[var(--ink)] leading-snug">
                {edu.degree}
              </h3>
              <p className="mt-1 text-[14px] font-medium text-[var(--ink-secondary)]">
                {edu.institution}
              </p>
              <p className="mt-3 text-[13.5px] leading-[1.6] text-[var(--ink-muted)]">
                {edu.note}
              </p>
            </article>
          ))}
        </div>

        <div className="card-paper rounded-lg overflow-hidden">
          <div className="border-b border-[var(--border)] bg-[var(--surface-muted)] px-6 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
            Certifications &amp; Credentials
          </div>
          <ul className="divide-y divide-[var(--border)]">
            {CERTIFICATIONS.map((cert) => (
              <li
                key={cert.title}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 px-6 py-4"
              >
                <div>
                  <div className="text-[14.5px] font-semibold text-[var(--ink)]">
                    {cert.title}
                  </div>
                  <div className="text-[13px] text-[var(--ink-muted)]">
                    Issued by {cert.issuer}
                  </div>
                </div>
                <span className="shrink-0 font-mono text-[11.5px] text-[var(--ink-secondary)] tabular-nums">
                  {cert.date}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  )
}
