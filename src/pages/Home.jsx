import Navbar from '../component/navbar'
import Hero from '../component/Hero'
import Work from '../component/Work'
import About from '../component/About'
import Services from '../component/Services'
import Process from '../component/process'
import Faq from '../component/Faq'
import Contact from '../component/contact'
import { useScrollReveal } from '../utils/useScrollReveal'

const Home = () => {
  useScrollReveal()

  return (
    <div>
      <Navbar />
      <Hero />
      <section id="About">
        <About />
      </section>
      <section id="work">
        <Work />
      </section>
      <Services />
      <section id="process">
        <Process />
      </section>
      <section id="faq">
        <Faq />
      </section>
      <section id="contact">
        <Contact />
      </section>
    </div>
  )
}

export default Home
