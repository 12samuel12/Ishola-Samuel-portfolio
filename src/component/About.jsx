import { ArrowUpRight } from 'lucide-react'
import './About.css'

const About = () => {
  return (
    <div className="about-section">
      <div className="about-content">
        <div className="about-copy">
          <p className="about-eyebrow" data-reveal="" style={{ '--reveal-delay': '0ms' }}>
            A little about me
          </p>
          <h2 id="about-title" data-reveal="" style={{ '--reveal-delay': '90ms' }}>
            Thoughtful websites, built for real people.
          </h2>
          <p className="about-intro" data-reveal="" style={{ '--reveal-delay': '170ms' }}>
            I’m Teejay, a web developer and designer focused on helping small businesses grow online.
          </p>
          <p className="about-description" data-reveal="" style={{ '--reveal-delay': '250ms' }}>
            I create modern, responsive websites with clear layouts and practical functionality, helping visitors understand what a business offers and take the next step.
          </p>

          <div className="about-focus" data-reveal="" style={{ '--reveal-delay': '330ms' }}>
            <h3>What I focus on</h3>
            <ul>
              <li data-reveal="" style={{ '--reveal-delay': '380ms' }}><span>01</span> Responsive web design</li>
              <li data-reveal="" style={{ '--reveal-delay': '460ms' }}><span>02</span> Clear, user-friendly layouts</li>
              <li data-reveal="" style={{ '--reveal-delay': '540ms' }}><span>03</span> Websites for small businesses</li>
            </ul>
          </div>

          <a className="about-link" href="#work" data-reveal="" style={{ '--reveal-delay': '580ms' }}>
            See my work <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>

        <figure className="about-portrait" data-reveal="right" style={{ '--reveal-delay': '180ms' }}>
          <div className="about-visual" aria-hidden="true">
            <div className="about-visual-ring">
              <img src="/logo.svg" alt="" className="about-visual-logo" />
            </div>
            <p className="about-visual-tagline">Design · Code · Launch</p>
            <div className="about-visual-tags">
              <span>Responsive UI</span>
              <span>React &amp; Vite</span>
              <span>Fast &amp; Clean</span>
            </div>
          </div>
          <figcaption>Teejay <span>Web developer &amp; designer</span></figcaption>
        </figure>
      </div>
    </div>
  )
}

export default About
