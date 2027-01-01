import { profile } from '../data/profile'

export default function Footer() {
  return (
    <footer className="bg-ink-900 dark:bg-ink-950 text-[#eef0f5] py-8 px-4">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ink-300">
        <p className="font-medium text-[#eef0f5]">
          {profile.name}
          <span className="text-cobalt-500 mx-1.5">·</span>
          {profile.role}
        </p>
        <p>
          © {new Date().getFullYear()} — Dibuat dengan React &amp; Tailwind CSS
        </p>
      </div>
    </footer>
  )
}
