import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Home from './pages/Home'
import ServicesPage from './pages/ServicesPage'
import RecruitersPage from './pages/RecruitersPage'
import SeoPage from './pages/SeoPage'
import AiPage from './pages/AiPage'

function ScrollToTop() {
  const location = useLocation()
  useEffect(() => {
    if (!location.state?.scrollTo) {
      window.scrollTo(0, 0)
    }
  }, [location.pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services/" element={<ServicesPage />} />
        <Route path="/services" element={<Navigate to="/services/" replace />} />
        <Route path="/recruiters/" element={<RecruitersPage />} />
        <Route path="/recruiters" element={<Navigate to="/recruiters/" replace />} />
        <Route path="/seo/" element={<SeoPage />} />
        <Route path="/seo" element={<Navigate to="/seo/" replace />} />
        <Route path="/ai/" element={<AiPage />} />
        <Route path="/ai" element={<Navigate to="/ai/" replace />} />
      </Routes>
      <Footer />
    </>
  )
}
