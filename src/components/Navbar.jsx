import { useState, useEffect } from 'react'
import { profile } from '../data/profile'

const navLinks = [
  { label: 'Beranda',     href: '#hero' },
  { label: 'Tentang',     href: '#tentang' },
  { label: 'Keahlian',   href: '#keahlian' },
  { label: 'Proyek',     href: '#proyek' },
  { label: 'Pengalaman', href: '#pengalaman' },
  { label: 'Organisasi', href: '#organisasi' },
  { label: 'Kontak',     href: '#kontak' },
]

export default function Navbar({ dark, toggleDark }) {
  const [open, setOpen]       = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (href) => {
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-150 ${
        scrolled
          ? 'bg-ink-50/95 dark:bg-ink-950/95 backdrop-blur border-b border-ink-200 dark:border-ink-800'
          : 'bg-transparent'
      }`}
    >
      <nav
        className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-14"
        aria-label="Navigasi utama"
      >
        {/* Logo */}
        <a
          href="#hero"
          className="font-medium text-ink-800 dark:text-[#eef0f5] text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-500 rounded"
        >
          {profile.name.split(' ')[0]}
          <span className="text-cobalt-500">.</span>
        </a>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-5">
          {navLinks.map((l) => (
            <li key={l.href}>
              <button
                onClick={() => handleNav(l.href)}
                className="text-sm text-ink-500 hover:text-ink-800 dark:text-ink-300 dark:hover:text-[#eef0f5] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-500 rounded px-1"
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1">
          <button
            onClick={toggleDark}
            aria-label={dark ? 'Mode terang' : 'Mode gelap'}
            className="p-2 rounded-lg text-ink-400 hover:text-ink-700 dark:text-ink-300 dark:hover:text-[#eef0f5] hover:bg-ink-100 dark:hover:bg-ink-800 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-500"
          >
            {dark ? <SunIcon /> : <MoonIcon />}
          </button>
          <button
            className="md:hidden p-2 rounded-lg text-ink-400 hover:bg-ink-100 dark:hover:bg-ink-800 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-500"
            onClick={() => setOpen(!open)}
            aria-label="Buka menu"
            aria-expanded={open}
          >
            {open ? <XIcon /> : <MenuIcon />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-ink-50 dark:bg-ink-950 border-t border-ink-200 dark:border-ink-800">
          <ul className="flex flex-col py-2 px-4 gap-0.5">
            {navLinks.map((l) => (
              <li key={l.href}>
                <button
                  onClick={() => handleNav(l.href)}
                  className="w-full text-left px-3 py-2.5 rounded-lg text-sm text-ink-700 dark:text-ink-200 hover:bg-ink-100 dark:hover:bg-ink-800 transition-colors duration-150"
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}

function SunIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-[18px] w-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M17.657 17.657l-.707-.707M6.343 6.343l-.707-.707M12 7a5 5 0 100 10A5 5 0 0012 7z" />
    </svg>
  )
}
function MoonIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-[18px] w-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.79A9 9 0 1111.21 3a7 7 0 009.79 9.79z" />
    </svg>
  )
}
function MenuIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  )
}
function XIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  )
}
