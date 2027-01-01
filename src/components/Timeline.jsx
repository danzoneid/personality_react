import { experiences } from '../data/profile'

export default function Timeline() {
  const exps = experiences.filter((e) => e.type === 'experience')
  const edus = experiences.filter((e) => e.type === 'education')

  return (
    <section id="pengalaman" className="section-padding bg-ink-50 dark:bg-ink-950">
      <div className="container-max">
        <h2 className="text-2xl font-medium text-ink-800 dark:text-[#eef0f5] mb-2">Pengalaman & Pendidikan</h2>
        <div className="section-accent" aria-hidden="true" />

        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <h3 className="text-sm font-medium text-ink-500 dark:text-ink-300 mb-6">Pengalaman</h3>
            <TimelineList items={exps} />
          </div>
          <div>
            <h3 className="text-sm font-medium text-ink-500 dark:text-ink-300 mb-6">Pendidikan</h3>
            <TimelineList items={edus} />
          </div>
        </div>
      </div>
    </section>
  )
}

function TimelineList({ items }) {
  return (
    <ol className="relative border-l border-ink-200 dark:border-ink-700 space-y-8">
      {items.map((item, i) => (
        <li key={i} className="relative pl-6">
          <span
            className="absolute left-[-5px] top-[6px] w-2.5 h-2.5 rounded-full bg-cobalt-500 ring-2 ring-ink-50 dark:ring-ink-950"
            aria-hidden="true"
          />
          <p className="meta mb-1">{item.period}</p>
          <h4 className="text-sm font-medium text-ink-800 dark:text-[#eef0f5]">{item.title}</h4>
          <p className="text-xs text-ink-400 dark:text-ink-300 mb-2">{item.org}</p>
          <ul className="space-y-1">
            {item.points.map((pt, j) => (
              <li key={j} className="text-xs text-ink-600 dark:text-ink-300 flex gap-2">
                <span className="mt-1.5 flex-shrink-0 w-1 h-1 rounded-full bg-ink-300 dark:bg-ink-500" aria-hidden="true" />
                {pt}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  )
}
