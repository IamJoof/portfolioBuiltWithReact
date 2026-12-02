import { useEffect } from 'react'
import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import Projects from './components/Projects'
import About from './components/About'
import TechStack from './components/TechStack'
import Education from './components/Education'
import Contact from './components/Contact'

function App() {
  // Anything marked data-reveal fades up the first time it scrolls into view.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px 0px -10% 0px' }
    )
    document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <a className="skip-link" href="#projects">Skip to content</a>
      <Header />
      <main>
        <Hero />
        <Projects />
        <About />
        <TechStack />
        <Education />
      </main>
      <Contact />
    </>
  )
}

export default App
