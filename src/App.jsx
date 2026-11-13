import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Leadership from './pages/Leadership.jsx'
import Services from './pages/Services.jsx'
import ProductsIndex from './pages/ProductsIndex.jsx'
import ProductDetail from './pages/ProductDetail.jsx'
import Contact from './pages/Contact.jsx'
import Simple from './pages/Simple.jsx'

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
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<ProductsIndex />} />
          <Route path="/products/:slug" element={<ProductDetail />} />
          <Route path="/services" element={<Services />} />
          <Route path="/company/about" element={<About />} />
          <Route path="/company/leadership" element={<Leadership />} />
          <Route path="/company/partners" element={<Simple title="Partners" kicker="Company" lead="The organisations we build and grow alongside." />} />
          <Route path="/company/news" element={<Simple title="Newsroom" kicker="Company" lead="Announcements, releases and milestones from Nexusora." />} />
          <Route path="/company/careers" element={<Simple title="Careers" kicker="Company" lead="Build the technology Ghana runs on. Open roles will appear here." />} />
          <Route path="/resources/blog" element={<Simple title="Blog" kicker="Resources" lead="Practical writing on software, data and running a modern business." />} />
          <Route path="/resources/case-studies" element={<Simple title="Case studies" kicker="Resources" lead="How organisations put Nexusora platforms and services to work." />} />
          <Route path="/resources/docs" element={<Simple title="Documentation" kicker="Resources" lead="Guides and references for Nexusora products." />} />
          <Route path="/resources/support" element={<Simple title="Help centre" kicker="Resources" lead="Answers, guides and a direct line to our team." />} />
          <Route path="/pricing" element={<Simple title="Pricing" kicker="Products" lead="Simple plans that scale with your organisation. Detailed pricing coming soon." />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Simple title="Page not found" kicker="404" lead="That page doesn’t exist yet — let’s get you back on track." />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
