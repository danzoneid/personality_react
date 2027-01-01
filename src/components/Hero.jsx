import { profile } from '../data/profile'

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center section-padding pt-24 bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800"
    >
      <div className="container-max w-full">
        <div className="flex flex-col-reverse md:flex-row items-center gap-10 md:gap-16">
          {/* Text */}
          <div className="flex-1 animate-slide-up">
            <p className="text-accent-500 font-semibold text-sm uppercase tracking-widest mb-3">
              Halo, saya
            </p>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-primary-800 dark:text-white leading-tight mb-3">
              {profile.name}
            </h1>
            <h2 className="text-xl sm:text-2xl font-semibold text-accent-500 mb-5">
              {profile.role}
            </h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed max-w-lg mb-8 text-base">
              {profile.summary}
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={profile.cv}
                download
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary-700 hover:bg-primary-800 text-white font-semibold rounded-xl transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1M12 12v6m0 0l-3-3m3 3l3-3M12 3v9" /></svg>
                Unduh CV
              </a>
              <button
                onClick={() => document.querySelector('#kontak')?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center gap-2 px-5 py-2.5 border-2 border-primary-700 text-primary-700 dark:text-accent-400 dark:border-accent-500 hover:bg-primary-700 hover:text-white dark:hover:bg-accent-500 dark:hover:text-white font-semibold rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500"
              >
                Hubungi Saya
              </button>
            </div>
          </div>

          {/* Photo */}
          <div className="flex-shrink-0 animate-fade-in">
            <div className="relative w-44 h-44 sm:w-56 sm:h-56 rounded-3xl overflow-hidden ring-4 ring-accent-400/30 shadow-xl">
              <img
                src={profile.photo}
                alt={`Foto profil ${profile.name}`}
                className="w-full h-full object-cover object-top"
                onError={(e) => {
                  e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(profile.name)}&background=1d4ed8&color=fff&size=256`
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
