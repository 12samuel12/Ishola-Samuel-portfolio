import { ArrowUpRight, Code2, Globe, LayoutTemplate, MessageSquare, Smartphone, Sparkles } from 'lucide-react'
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
            <div className="hero-showcase" aria-hidden="true">
              <div className="showcase-topbar">
                <div className="showcase-dots">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="showcase-url">
                  <Globe size={12} />
                  <span>teejay.technology</span>
                </div>
              </div>

              <div className="showcase-body">
                <div className="showcase-banner">
                  <div className="showcase-banner-tag">
                    <span className="showcase-live-dot" />
                    <span>Modern Web Experience</span>
                  </div>
                  <div className="showcase-bar showcase-bar-lg" />
                  <div className="showcase-bar showcase-bar-md" />
                </div>

                <div className="showcase-cards">
                  <div className="showcase-mini-card">
                    <span className="showcase-mini-icon">
                      <LayoutTemplate size={16} />
                    </span>
                    <strong>Clear UI</strong>
                    <span>Built to convert</span>
                  </div>
                  <div className="showcase-mini-card">
                    <span className="showcase-mini-icon">
                      <Smartphone size={16} />
                    </span>
                    <strong>Mobile Ready</strong>
                    <span>Every screen size</span>
                  </div>
                </div>

                <div className="showcase-code">
                  <div className="showcase-code-head">
                    <Code2 size={14} />
                    <span>build.config.js</span>
                  </div>
                  <code>
                    <span className="code-key">responsive:</span>{' '}
                    <span className="code-val">true</span>
                    {', '}
                    <span className="code-key">speed:</span>{' '}
                    <span className="code-str">&quot;fast&quot;</span>
                  </code>
                </div>
              </div>
            </div>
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
