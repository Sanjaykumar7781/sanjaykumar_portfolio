import { PROFILE, EDUCATION } from '../data/portfolioData'

const NAV_ITEMS = [
  { href: '#overview', label: 'Overview' },
  { href: '#featured-work', label: 'Featured Work' },
  { href: '#project-index', label: 'Project Index' },
  { href: '#more-projects', label: 'Additional Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#education', label: 'Education & Certs' },
  { href: '#skills', label: 'Technical Skills' },
  { href: '#contact', label: 'Contact' },
]

export function Navbar() {
  const currentProgram = EDUCATION[0]

  return (
    <aside className="sidebar-col w-full lg:w-[276px] lg:shrink-0 lg:sticky lg:top-8 lg:self-start">
      <div className="card-paper rounded-lg overflow-hidden">
        {/* Identity header */}
        <div className="p-6 border-b border-[var(--border)]">
          <div className="flex items-center gap-3.5">
            <div
              aria-hidden="true"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-[15px] font-bold tracking-wider"
              style={{ backgroundColor: 'var(--accent)', color: '#f6f5f1' }}
            >
              {PROFILE.initials}
            </div>
            <div className="min-w-0">
              <div className="text-[17px] font-bold tracking-tight text-[var(--ink)] leading-snug">
                {PROFILE.name}
              </div>
              <div className="text-[12.5px] text-[var(--ink-muted)] leading-snug">
                {PROFILE.location}
              </div>
            </div>
          </div>

          <p className="mt-4 text-[13.5px] font-medium text-[var(--ink-secondary)] leading-snug">
            {PROFILE.role}
          </p>

          <p className="mt-2.5 inline-flex items-center gap-2 rounded px-2.5 py-1 text-[11.5px] font-medium accent-badge">
            <span
              className="h-1.5 w-1.5 rounded-full shrink-0"
              style={{ backgroundColor: 'var(--accent)' }}
            />
            {PROFILE.availability}
          </p>
        </div>

        {/* Navigation links */}
        <nav aria-label="Portfolio sections" className="no-print hidden lg:block px-3 py-3 border-b border-[var(--border)]">
          <div className="px-3 pb-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
            Contents
          </div>
          <ul className="space-y-0.5">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="block rounded px-3 py-1.5 text-[13.5px] text-[var(--ink-secondary)] border-l-2 border-transparent hover:border-[var(--accent)] hover:bg-[var(--surface-soft)] hover:text-[var(--accent)]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Compact mobile horizontal nav */}
        <nav aria-label="Portfolio sections" className="no-print lg:hidden px-5 py-3 border-b border-[var(--border)] flex flex-wrap gap-x-4 gap-y-1.5 text-[13px]">
          {NAV_ITEMS.filter((i) => i.href !== '#project-index').map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[var(--ink-secondary)] hover:text-[var(--accent)] hover:underline underline-offset-3"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Snapshot facts */}
        <div className="px-6 py-4 border-b border-[var(--border)] bg-[var(--surface-soft)]">
          <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)] mb-2.5">
            Academic &amp; Key Facts
          </div>
          <dl className="space-y-2 text-[12.5px]">
            <div className="flex justify-between gap-2">
              <dt className="text-[var(--ink-muted)]">Current Degree</dt>
              <dd className="font-medium text-[var(--ink)] text-right">MCA ({currentProgram.period})</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-[var(--ink-muted)]">University</dt>
              <dd className="font-medium text-[var(--ink)] text-right">Bharathiar Univ.</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-[var(--ink-muted)]">Public Repos</dt>
              <dd className="font-mono font-medium text-[var(--ink)] tabular-nums">7</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-[var(--ink-muted)]">Internships</dt>
              <dd className="font-mono font-medium text-[var(--ink)] tabular-nums">2 completed</dd>
            </div>
          </dl>
        </div>

        {/* Direct contact links */}
        <div className="px-6 py-4 space-y-2 text-[12.5px]">
          <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)] mb-2">
            Direct Contact
          </div>
          <div className="truncate">
            <a href={`mailto:${PROFILE.email}`} className="text-link font-mono text-[11.5px]">
              {PROFILE.email}
            </a>
          </div>
          <div>
            <a href={PROFILE.phoneHref} className="text-[var(--ink-secondary)] hover:text-[var(--accent)] font-mono text-[11.5px] tabular-nums">
              {PROFILE.phone}
            </a>
          </div>
          <div>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="text-link font-mono text-[11.5px]"
            >
              github.com/Sanjaykumar7781
            </a>
          </div>
          {PROFILE.linkedin && (
            <div>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-link font-mono text-[11.5px]"
              >
                LinkedIn Profile
              </a>
            </div>
          )}
        </div>
      </div>
    </aside>
  )
}
