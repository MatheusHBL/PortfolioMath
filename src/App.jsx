import Background from './components/Background'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Divider from './components/Divider'

export default function App() {
  return (
    <div className="bg-[#080f1a] min-h-screen text-[#f1f5f9] overflow-x-hidden">
      <Background />
      <Navbar />
      <main className="max-w-7xl mx-auto px-6">
      <Hero />
      <Divider />
      <About />
      <Divider />
      <Skills />
      <Divider />
      <Projects />
      <Divider />
      <Contact />
      </main>
      <Footer />
    </div>
  )
}
