import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Tentang from './components/Tentang'
import Keahlian from './components/Keahlian'
import Proyek from './components/Proyek'
import Timeline from './components/Timeline'
import Organisasi from './components/Organisasi'
import Kontak from './components/Kontak'
import Footer from './components/Footer'

export default function App() {
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem('theme')
    if (saved) return saved === 'dark'
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  return (
    <>
      <Navbar dark={dark} toggleDark={() => setDark((d) => !d)} />
      <main>
        <Hero />
        <Tentang />
        <Keahlian />
        <Proyek />
        <Timeline />
        <Organisasi />
        <Kontak />
      </main>
      <Footer />
    </>
  )
}
