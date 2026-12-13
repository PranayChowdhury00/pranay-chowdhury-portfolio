import { LazyMotion, MotionConfig, domAnimation, m } from 'framer-motion'
import { ToastProvider } from './components/Toast.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Experience from './components/Experience.jsx'
import Achievements from './components/Achievements.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Workflow from './components/Workflow.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation}>
        <ToastProvider>
          <a href="#main" className="skip-link">
            Skip to main content
          </a>
          <Navbar />
          <m.main id="main" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
            <Hero />
            <About />
            <Experience />
            <Achievements />
            <Skills />
            <Projects />
            <Workflow />
            <Contact />
          </m.main>
          <Footer />
          <ScrollToTop />
        </ToastProvider>
      </LazyMotion>
    </MotionConfig>
  )
}
