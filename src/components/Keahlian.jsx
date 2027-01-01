import { skills } from '../data/profile'

const categoryColors = {
  'Web Development':  'bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 border-blue-200 dark:border-blue-700',
  'Machine Learning': 'bg-violet-50 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300 border-violet-200 dark:border-violet-700',
  'Data & Analitik':  'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300 border-emerald-200 dark:border-emerald-700',
  'IT & Jaringan':    'bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300 border-amber-200 dark:border-amber-700',
  'Soft Skill':       'bg-rose-50 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300 border-rose-200 dark:border-rose-700',
}

const headerColors = {
  'Web Development':  'text-blue-700 dark:text-blue-300',
  'Machine Learning': 'text-violet-700 dark:text-violet-300',
  'Data & Analitik':  'text-emerald-700 dark:text-emerald-300',
  'IT & Jaringan':    'text-amber-700 dark:text-amber-300',
  'Soft Skill':       'text-rose-700 dark:text-rose-300',
}

export default function Keahlian() {
  return (
    <section id="keahlian" className="section-padding bg-slate-50 dark:bg-slate-950">
      <div className="container-max">
        <h2 className="text-3xl font-bold text-primary-800 dark:text-white mb-2">Keahlian</h2>
        <div className="w-12 h-1 bg-accent-500 rounded mb-10" aria-hidden="true" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((cat) => (
            <article key={cat.category} className="card p-6">
              <h3 className={`font-bold text-base mb-4 ${headerColors[cat.category] ?? 'text-primary-700'}`}>
                {cat.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <span
                    key={item}
                    className={`text-xs font-medium px-2.5 py-1 rounded-full border ${categoryColors[cat.category] ?? 'bg-slate-100 text-slate-700 border-slate-200'}`}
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
