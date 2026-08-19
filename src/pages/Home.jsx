import Hero from '../components/Hero'
import About from '../components/About'
import Skills from '../components/Skills'
import Projects from '../components/Projects'
import ProjectGallery from '../components/ProjectGallery'
import Achievements from '../components/Achievements'
import Certifications from '../components/Certifications'
import Contact from '../components/Contact'

export default function Home() {
  return (
    <>
      <Hero />
      <div className="section-divider" />
      <About />
      <div className="section-divider" />
      <Skills />
      <div className="section-divider" />
      <Projects />
      <div className="section-divider" />
      <ProjectGallery />
      <Achievements />
      <div className="section-divider" />
      <Certifications />
      <Contact />
    </>
  )
}
