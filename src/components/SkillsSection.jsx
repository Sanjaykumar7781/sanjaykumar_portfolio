import { SKILL_GROUPS } from '../data/portfolioData'

export function SkillsSection() {
  return (
    <section id="skills">
      <div className="mb-5">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
          Stack &amp; Tooling
        </p>
        <h2 className="mt-1 text-[22px] font-bold tracking-[-0.02em] text-[var(--ink)]">
          Technical Skills
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {SKILL_GROUPS.map((group) => (
          <div key={group.title} className="card-paper rounded-lg p-5">
            <div className="flex items-baseline justify-between gap-2 pb-3 mb-3.5 border-b border-[var(--border)]">
              <h3 className="text-[15px] font-semibold text-[var(--ink)]">
                {group.title}
              </h3>
              <span className="font-mono text-[11px] text-[var(--ink-muted)] tabular-nums">
                {group.items.length} listed
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded border border-[var(--border)] bg-[var(--surface-soft)] px-2.5 py-1 font-mono text-[11.5px] text-[var(--ink-secondary)]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
