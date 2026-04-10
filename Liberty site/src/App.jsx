import { useState, useEffect } from 'react'
import Hero from './components/Hero'
import About from './components/About'
import Location from './components/Location'
import Footer from './components/Footer'
import CatalogModal from './components/CatalogModal'
import AdminModal from './components/AdminModal'

export default function App() {
  const [catalogOpen, setCatalogOpen] = useState(false)
  const [adminOpen, setAdminOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = catalogOpen ? 'hidden' : 'auto'
  }, [catalogOpen])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('active')),
      { threshold: 0.1 }
    )
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="antialiased relative">
      <Hero onOpenCatalog={() => setCatalogOpen(true)} />
      <About />
      <Location />
      <Footer />

      <CatalogModal
        open={catalogOpen}
        onClose={() => setCatalogOpen(false)}
        onOpenAdmin={() => setAdminOpen(true)}
      />

      <AdminModal
        open={adminOpen}
        onClose={() => setAdminOpen(false)}
      />
    </div>
  )
}
