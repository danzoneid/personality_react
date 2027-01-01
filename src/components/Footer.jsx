import { profile } from '../data/profile'

export default function Footer() {
  return (
    <footer className="bg-primary-800 dark:bg-slate-950 text-white py-8 px-4">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
        <p className="font-semibold">
          {profile.name}
          <span className="text-accent-400"> · </span>
          {profile.role}
        </p>
        <p className="text-slate-300">
          © {new Date().getFullYear()} — Dibuat dengan React &amp; Tailwind CSS
        </p>
      </div>
    </footer>
  )
}
