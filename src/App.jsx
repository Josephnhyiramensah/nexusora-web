import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Motion from './components/Motion.jsx'
import PageMeta from './components/PageMeta.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Leadership from './pages/Leadership.jsx'
import Services from './pages/Services.jsx'
import ProductsIndex from './pages/ProductsIndex.jsx'
import ProductDetail from './pages/ProductDetail.jsx'
import Contact from './pages/Contact.jsx'
import Clients from './pages/Clients.jsx'
import LegalPage from './pages/LegalPage.jsx'
import { legal } from './data/legal.js'
import NotFound from './pages/NotFound.jsx'

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) { el.scrollIntoView({ behavior: 'smooth' }); return }
    }
    window.scrollTo({ top: 0 })
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <PageMeta />
      <a href="#main" className="skiplink">Skip to content</a>
      <Motion />
      <Navbar />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<ProductsIndex />} />
          <Route path="/products/:slug" element={<ProductDetail />} />
          <Route path="/services" element={<Services />} />
          <Route path="/company/about" element={<About />} />
          <Route path="/company/leadership" element={<Leadership />} />
          <Route path="/clients" element={<Clients />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<LegalPage page={legal.privacy} />} />
          <Route path="/terms" element={<LegalPage page={legal.terms} />} />
          <Route path="/refunds" element={<LegalPage page={legal.refunds} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
