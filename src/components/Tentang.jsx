import { profile } from '../data/profile'

export default function Tentang() {
  return (
    <section id="tentang" className="section-padding bg-white dark:bg-ink-900">
      <div className="container-max">
        <h2 className="text-2xl font-medium text-ink-800 dark:text-[#eef0f5] mb-2">Tentang Saya</h2>
        <div className="section-accent" aria-hidden="true" />

        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div className="space-y-4">
            <p className="text-sm text-ink-600 dark:text-ink-300 leading-relaxed">
              Fresh graduate S1 Teknik Informatika dari Universitas Islam Sultan Agung (UNISSULA) Semarang, IPK 3,62, berlatar belakang SMK Teknik Komputer dan Jaringan.
            </p>
            <p className="text-sm text-ink-600 dark:text-ink-300 leading-relaxed">
              Kompetensi utama meliputi pengembangan web, machine learning (klasifikasi end-to-end), analitik data (SQL, EDA, dashboard), serta IT support dan jaringan. Pengalaman organisasi sebagai Ketua Umum dan Wakil Ketua SEMA mengasah kepemimpinan dan komunikasi.
            </p>
            <p className="text-sm text-ink-600 dark:text-ink-300 leading-relaxed">
              Teliti, disiplin, fast learner, dan terbiasa bekerja dengan target dan tenggat waktu.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <InfoCard label="Domisili"  value={profile.location} />
            <InfoCard label="Email"     value={profile.email} isEmail />
            <InfoCard label="Pendidikan" value="S1 Teknik Informatika, UNISSULA" />
            <InfoCard label="IPK"       value="3,62" />
            <InfoCard label="SIM"       value={profile.sim.join(', ')} />
            <InfoCard label="Status"    value="Siap bekerja" />
          </div>
        </div>
      </div>
    </section>
  )
}

function InfoCard({ label, value, isEmail }) {
  return (
    <div className="card p-4">
      <p className="text-xs text-ink-400 dark:text-ink-300 mb-1">{label}</p>
      {isEmail ? (
        <a
          href={`mailto:${value}`}
          className="text-sm text-ink-700 dark:text-[#eef0f5] font-medium break-all hover:text-cobalt-500 transition-colors duration-150"
        >
          {value}
        </a>
      ) : (
        <p className="text-sm text-ink-700 dark:text-[#eef0f5] font-medium">{value}</p>
      )}
    </div>
  )
}
