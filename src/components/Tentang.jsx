import { profile } from '../data/profile'

export default function Tentang() {
  return (
    <section id="tentang" className="section-padding bg-white dark:bg-slate-900">
      <div className="container-max">
        <h2 className="text-3xl font-bold text-primary-800 dark:text-white mb-2">Tentang Saya</h2>
        <div className="w-12 h-1 bg-accent-500 rounded mb-10" aria-hidden="true" />

        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
              Saya fresh graduate S1 Teknik Informatika dari Universitas Islam Sultan Agung (UNISSULA) Semarang dengan IPK 3,62, berlatar belakang SMK Teknik Komputer dan Jaringan (TKJ).
            </p>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
              Kompetensi utama saya mencakup pengembangan web, machine learning (model klasifikasi end-to-end), analitik data (SQL, EDA, dashboard), serta IT support dan jaringan. Saya juga memiliki pengalaman berorganisasi sebagai Ketua Umum dan Wakil Ketua SEMA, yang mengasah kemampuan kepemimpinan dan komunikasi saya.
            </p>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              Saya teliti, disiplin, fast learner, dan terbiasa bekerja dengan target dan tenggat waktu.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <InfoCard label="Domisili" value={profile.location} />
            <InfoCard label="Email" value={profile.email} isEmail />
            <InfoCard label="Pendidikan" value="S1 Teknik Informatika, UNISSULA" />
            <InfoCard label="IPK" value="3,62" />
            <InfoCard label="SIM" value={profile.sim.join(', ')} />
            <InfoCard label="Status" value="Siap bekerja" />
          </div>
        </div>
      </div>
    </section>
  )
}

function InfoCard({ label, value, isEmail }) {
  return (
    <div className="card p-4">
      <p className="text-xs font-semibold text-accent-500 uppercase tracking-wider mb-1">{label}</p>
      {isEmail ? (
        <a href={`mailto:${value}`} className="text-sm text-slate-700 dark:text-slate-200 font-medium break-all hover:text-accent-500 transition-colors">
          {value}
        </a>
      ) : (
        <p className="text-sm text-slate-700 dark:text-slate-200 font-medium">{value}</p>
      )}
    </div>
  )
}
