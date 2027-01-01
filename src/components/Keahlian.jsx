import { skills } from '../data/profile'

// Category gets a small cobalt dot as the only color signal
export default function Keahlian() {
  return (
    <section id="keahlian" className="section-padding bg-ink-50 dark:bg-ink-950">
      <div className="container-max">
        <h2 className="text-2xl font-medium text-ink-800 dark:text-[#eef0f5] mb-2">Keahlian</h2>
        <div className="section-accent" aria-hidden="true" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.map((cat) => (
            <article key={cat.category} className="card p-5">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-cobalt-500 flex-shrink-0" aria-hidden="true" />
                <h3 className="text-sm font-medium text-ink-700 dark:text-[#eef0f5]">
                  {cat.category}
                </h3>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {cat.items.map((item) => (
                  <span
                    key={item}
                    className="text-xs px-2.5 py-1 rounded-md bg-ink-100 dark:bg-ink-700 text-ink-600 dark:text-ink-200 border border-ink-800/[.06] dark:border-[#eef0f5]/[.06]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
