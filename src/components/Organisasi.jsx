import { organizations } from '../data/profile'

export default function Organisasi() {
  return (
    <section id="organisasi" className="section-padding bg-white dark:bg-slate-900">
      <div className="container-max">
        <h2 className="text-3xl font-bold text-primary-800 dark:text-white mb-2">Organisasi</h2>
        <div className="w-12 h-1 bg-accent-500 rounded mb-10" aria-hidden="true" />

        <div className="grid sm:grid-cols-2 gap-6">
          {organizations.map((org, i) => (
            <article key={i} className="card p-6">
              <p className="text-xs font-semibold text-accent-500 uppercase tracking-wider mb-1">{org.period}</p>
              <h3 className="font-bold text-primary-800 dark:text-white text-base">{org.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-3">{org.org}</p>
              <ul className="space-y-1.5">
                {org.points.map((pt, j) => (
                  <li key={j} className="text-sm text-slate-600 dark:text-slate-300 flex gap-2">
                    <span className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-accent-400" aria-hidden="true" />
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
