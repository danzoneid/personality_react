import { experiences } from '../data/profile'

export default function Timeline() {
  const exps = experiences.filter((e) => e.type === 'experience')
  const edus = experiences.filter((e) => e.type === 'education')

  return (
    <section id="pengalaman" className="section-padding bg-slate-50 dark:bg-slate-950">
      <div className="container-max">
        <h2 className="text-3xl font-bold text-primary-800 dark:text-white mb-2">Pengalaman & Pendidikan</h2>
        <div className="w-12 h-1 bg-accent-500 rounded mb-10" aria-hidden="true" />

        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <h3 className="font-bold text-lg text-accent-500 mb-6 flex items-center gap-2">
              <span aria-hidden="true">💼</span> Pengalaman
            </h3>
            <TimelineList items={exps} />
          </div>
          <div>
            <h3 className="font-bold text-lg text-accent-500 mb-6 flex items-center gap-2">
              <span aria-hidden="true">🎓</span> Pendidikan
            </h3>
            <TimelineList items={edus} />
          </div>
        </div>
      </div>
    </section>
  )
}

function TimelineList({ items }) {
  return (
    <ol className="relative border-l-2 border-slate-200 dark:border-slate-700 pl-6 space-y-8">
      {items.map((item, i) => (
        <li key={i} className="relative">
          <span className="absolute -left-[29px] top-1 w-3.5 h-3.5 rounded-full bg-accent-500 ring-4 ring-slate-50 dark:ring-slate-950" aria-hidden="true" />
          <p className="text-xs font-semibold text-accent-500 uppercase tracking-wider mb-1">{item.period}</p>
          <h4 className="font-bold text-slate-800 dark:text-white text-sm">{item.title}</h4>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">{item.org}</p>
          <ul className="space-y-1">
            {item.points.map((pt, j) => (
              <li key={j} className="text-sm text-slate-600 dark:text-slate-300 flex gap-2">
                <span className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-600" aria-hidden="true" />
                {pt}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  )
}
