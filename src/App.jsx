import React, { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import WhatsAppFloat from './components/WhatsAppFloat'
import MobileActionBar from './components/MobileActionBar'
import Home from './pages/Home'
import About from './pages/About'
import Programs from './pages/Programs'
import Specializations from './pages/Specializations'
import Contact from './pages/Contact'
import Events from './pages/Events'
import Satvam from './pages/Satvam'
import Blog from './pages/Blog'
import BlogPost from './pages/BlogPost'
import Gallery from './pages/Gallery'
import FAQ from './pages/FAQ'
import Terms from './pages/Terms'
import PrivacyPolicy from './pages/PrivacyPolicy'
import RefundPolicy from './pages/RefundPolicy'
import Admin from './pages/Admin'
import { useRouteSeo } from './seo'

function Layout() {
  const loc = useLocation()
  const isAdmin = loc.pathname.startsWith('/admin')
  useRouteSeo(loc.pathname)

  // Mobile bar ki height jitna body padding (sirf public pages par)
  useEffect(() => {
    document.body.classList.toggle('has-mobile-bar', !isAdmin)
    return () => document.body.classList.remove('has-mobile-bar')
  }, [isAdmin])

  return (
    <>
      {!isAdmin && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/programs" element={<Programs />} />
        <Route path="/specializations" element={<Specializations />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/events" element={<Events />} />
        <Route path="/satvam" element={<Satvam />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/terms-and-conditions" element={<Terms />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/refund-policy" element={<RefundPolicy />} />
        <Route path="/admin/*" element={<Admin />} />
      </Routes>
      {!isAdmin && <Footer />}
      {!isAdmin && <WhatsAppFloat />}
      {!isAdmin && <MobileActionBar />}
    </>
  )
}

export default function App() {
  return (
    <Router>
      <Layout />
    </Router>
  )
}
