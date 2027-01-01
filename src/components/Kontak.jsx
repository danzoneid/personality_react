import { profile } from '../data/profile'

export default function Kontak() {
  return (
    <section id="kontak" className="section-padding bg-slate-50 dark:bg-slate-950">
      <div className="container-max">
        <h2 className="text-3xl font-bold text-primary-800 dark:text-white mb-2">Kontak</h2>
        <div className="w-12 h-1 bg-accent-500 rounded mb-10" aria-hidden="true" />

        <div className="max-w-xl">
          <p className="text-slate-600 dark:text-slate-300 mb-8 leading-relaxed">
            Saya terbuka untuk peluang kerja sebagai Web Developer, Machine Learning Developer, Data Analyst, atau IT &amp; Network Support. Jangan ragu menghubungi saya melalui email atau LinkedIn.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary-700 hover:bg-primary-800 text-white font-semibold rounded-xl transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Kirim Email
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-primary-700 text-primary-700 dark:text-accent-400 dark:border-accent-500 hover:bg-primary-700 hover:text-white dark:hover:bg-accent-500 dark:hover:text-white font-semibold rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              LinkedIn
            </a>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800 text-sm text-slate-500 dark:text-slate-400 space-y-1">
            <p>📧 {profile.email}</p>
            <p>📍 {profile.location}</p>
            {profile.github && (
              <p>
                🐙{' '}
                <a href={`https://github.com/${profile.github.replace('https://github.com/', '')}`} target="_blank" rel="noopener noreferrer" className="hover:text-accent-500 transition-colors">
                  {profile.github}
                </a>
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
