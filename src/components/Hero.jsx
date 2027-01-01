import { profile } from '../data/profile'

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center section-padding pt-24 bg-ink-50 dark:bg-ink-950"
    >
      <div className="container-max w-full">
        <div className="flex flex-col-reverse md:flex-row items-center gap-10 md:gap-16">

          {/* Text */}
          <div className="flex-1 animate-fade-up">
            <p className="text-cobalt-500 font-mono text-xs tracking-wide mb-4">
              Fresh Graduate · Teknik Informatika
            </p>
            <h1 className="text-4xl sm:text-5xl font-medium text-ink-800 dark:text-[#eef0f5] leading-tight mb-3">
              {profile.name}
            </h1>
            <h2 className="text-lg sm:text-xl font-normal text-ink-500 dark:text-ink-300 mb-6">
              {profile.role}
            </h2>
            <p className="text-ink-600 dark:text-ink-300 leading-relaxed max-w-lg mb-8 text-sm">
              {profile.summary}
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={profile.cv}
                download
                className="inline-flex items-center gap-2 px-5 py-3 bg-cobalt-500 hover:bg-cobalt-600 text-white font-medium text-sm rounded-lg transition-colors duration-150 shadow-[0_1px_2px_rgba(0,0,0,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-500"
              >
                <DownloadIcon />
                Unduh CV
              </a>
              <button
                onClick={() => document.querySelector('#kontak')?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center gap-2 px-5 py-3 border border-ink-200 dark:border-ink-700 text-ink-700 dark:text-[#eef0f5] hover:bg-ink-100 dark:hover:bg-ink-800 font-medium text-sm rounded-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-500"
              >
                Hubungi Saya
              </button>
            </div>
          </div>

          {/* Photo */}
          <div className="flex-shrink-0 animate-fade-in">
            <div className="w-44 h-44 sm:w-52 sm:h-52 rounded-2xl overflow-hidden border border-ink-200 dark:border-ink-700 shadow-[0_8px_24px_rgba(0,0,0,0.07)] dark:shadow-none">
              <img
                src={profile.photo}
                alt={`Foto profil ${profile.name}`}
                className="w-full h-full object-cover object-top"
                onError={(e) => {
                  e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(profile.name)}&background=2563eb&color=fff&size=256`
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function DownloadIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M12 4v12m0 0l-4-4m4 4l4-4" />
    </svg>
  )
}
