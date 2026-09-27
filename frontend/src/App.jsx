import { Routes, Route } from 'react-router-dom'
import Header from './components/layout/Header.jsx'
import Footer from './components/layout/Footer.jsx'
import WhatsAppFloatButton from './components/layout/WhatsAppFloatButton.jsx'
import Home from './pages/Home.jsx'
import Services from './pages/Services.jsx'
import UtilitariosSunat from './pages/UtilitariosSunat.jsx'
import About from './pages/About.jsx'
import Blog from './pages/Blog.jsx'
import BlogPost from './pages/BlogPost.jsx'
import Contact from './pages/Contact.jsx'

function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-600">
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
        </Routes>
      </main>
      <Footer />
      <WhatsAppFloatButton />
    </div>
  )
}

export default App
