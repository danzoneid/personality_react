import { useState } from 'react'
import { projects } from '../data/profile'

const filters = ['Semua', 'Web', 'ML', 'Data']

const tagColors = {
  ML:   'bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300',
  Data: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
  Web:  'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
}

function LinkIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
    </svg>
  )
}
function GithubIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  )
}

export default function Proyek() {
  const [active, setActive] = useState('Semua')

  const filtered = active === 'Semua'
    ? projects
    : projects.filter((p) => p.tag === active)

  return (
    <section id="proyek" className="section-padding bg-white dark:bg-slate-900">
      <div className="container-max">
        <h2 className="text-3xl font-bold text-primary-800 dark:text-white mb-2">Proyek</h2>
        <div className="w-12 h-1 bg-accent-500 rounded mb-8" aria-hidden="true" />

        {/* Filter */}
        <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label="Filter proyek">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              aria-pressed={active === f}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 ${
                active === f
                  ? 'bg-primary-700 text-white border-primary-700'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-primary-700'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {filtered.map((p) => (
            <article key={p.id} className="card p-6 flex flex-col gap-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className={`inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full mb-2 ${tagColors[p.tag]}`}>
                    {p.tag}
                  </span>
                  <h3 className="font-bold text-primary-800 dark:text-white text-base leading-snug">{p.title}</h3>
                  <p className="text-xs text-slate-400 mt-0.5">{p.subtitle}</p>
                </div>
              </div>

              <dl className="text-sm text-slate-600 dark:text-slate-300 space-y-2">
                <div>
                  <dt className="font-semibold text-slate-700 dark:text-slate-200 inline">Masalah: </dt>
                  <dd className="inline">{p.problem}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-slate-700 dark:text-slate-200 inline">Metode: </dt>
                  <dd className="inline">{p.method}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-slate-700 dark:text-slate-200 inline">Hasil: </dt>
                  <dd className="inline">{p.result}</dd>
                </div>
              </dl>

              <div className="flex flex-wrap gap-1.5 mt-auto pt-2 border-t border-slate-100 dark:border-slate-700">
                {p.tools.map((t) => (
                  <span key={t} className="text-xs px-2 py-0.5 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded">
                    {t}
                  </span>
                ))}
              </div>

              {(p.github || p.demo) && (
                <div className="flex gap-3 pt-1">
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-primary-700 dark:hover:text-accent-400 transition-colors">
                      <GithubIcon /> GitHub
                    </a>
                  )}
                  {p.demo && (
                    <a href={p.demo} target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-primary-700 dark:hover:text-accent-400 transition-colors">
                      <LinkIcon /> Demo
                    </a>
                  )}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
