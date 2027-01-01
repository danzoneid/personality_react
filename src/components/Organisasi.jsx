import { organizations } from '../data/profile'

export default function Organisasi() {
  return (
    <section id="organisasi" className="section-padding bg-white dark:bg-ink-900">
      <div className="container-max">
        <h2 className="text-2xl font-medium text-ink-800 dark:text-[#eef0f5] mb-2">Organisasi</h2>
        <div className="section-accent" aria-hidden="true" />

        <div className="grid sm:grid-cols-2 gap-5">
          {organizations.map((org, i) => (
            <article key={i} className="card p-5">
              <p className="meta mb-1">{org.period}</p>
              <h3 className="text-sm font-medium text-ink-800 dark:text-[#eef0f5]">{org.title}</h3>
              <p className="text-xs text-ink-400 dark:text-ink-300 mb-3">{org.org}</p>
              <ul className="space-y-1.5">
                {org.points.map((pt, j) => (
                  <li key={j} className="text-xs text-ink-600 dark:text-ink-300 flex gap-2">
                    <span className="mt-1.5 flex-shrink-0 w-1 h-1 rounded-full bg-cobalt-500" aria-hidden="true" />
                    {pt}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
