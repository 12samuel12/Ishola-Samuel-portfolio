import { ArrowUpRight, MessageSquare, Sparkles } from 'lucide-react'
import './Hero.css'

const Hero = () => {
  return (
    <div className="hero-section">
      <div className="hero-bg-glow hero-bg-glow-1" aria-hidden="true" />
      <div className="hero-bg-glow hero-bg-glow-2" aria-hidden="true" />

      <div className="hero">
        <div className="hero-left">
          <p className="hero-eyebrow">
            <span className="hero-eyebrow-dot" aria-hidden="true" />
            Web developer &amp; designer
          </p>
          <h2>
            Hi, I’m Ishola Samuel, <span className="hero-name-accent">Teejay</span>
          </h2>
          <p className="hero-lead">
            I build fast, clean websites that help businesses grow and succeed online.
          </p>
          <p className="hero-subtext">
            Helping small businesses stand out with modern, responsive web solutions that turn visitors into customers.
          </p>
          <div className="hero-actions">
            <a className="hero-btn hero-btn-primary" href="#work">
              <span>View My Work</span>
              <ArrowUpRight className="hero-btn-icon" size={18} aria-hidden="true" />
            </a>
            <a className="hero-btn hero-btn-secondary" href="#contact">
              <MessageSquare className="hero-btn-icon-msg" size={17} aria-hidden="true" />
              <span>Start a Project</span>
            </a>
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-image-aura" aria-hidden="true" />
          <div className="hero-image-frame">
            <img src="/hero.png" alt="Ishola Samuel, Teejay, web developer and designer" />
          </div>
          <div className="hero-badge hero-badge-top" aria-hidden="true">
            <Sparkles size={15} />
            <span>Clean UI &amp; UX</span>
          </div>
          <div className="hero-badge hero-badge-bottom" aria-hidden="true">
            <span className="hero-badge-dot" />
            <span>Responsive &amp; Fast</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero
