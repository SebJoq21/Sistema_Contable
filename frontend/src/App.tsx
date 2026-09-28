import { Routes, Route } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import ScrollToTop from './components/layout/ScrollToTop'
import WhatsAppFloatButton from './components/layout/WhatsAppFloatButton'
import Home from './pages/Home'
import Services from './pages/Services'
import UtilitariosSunat from './pages/UtilitariosSunat'
import About from './pages/About'
import Blog from './pages/Blog'
import BlogPost from './pages/BlogPost'
import Contact from './pages/Contact'
import Legal from './pages/Legal'

function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-600">
      <MotionConfig reducedMotion="user">
      <ScrollToTop />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/servicios" element={<Services />} />
          <Route path="/utilitarios-sunat" element={<UtilitariosSunat />} />
          <Route path="/nosotros" element={<About />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/contacto" element={<Contact />} />
          <Route path="/legal/:slug" element={<Legal />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppFloatButton />
      </MotionConfig>
    </div>
  )
}

export default App
