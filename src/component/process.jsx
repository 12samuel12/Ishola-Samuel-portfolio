import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, CheckCircle2, Code2, PenTool, Rocket, Search, X } from 'lucide-react'
import './process.css'

const steps = [
  {
    number: '01',
    icon: Search,
    title: 'Discovery',
    description:
      'We start by understanding your business, your audience, and the main goal your website needs to achieve.',
    details:
      'Before writing any code or sketching layouts, I take time to learn how your business works and what your ideal customers are looking for. This keeps the entire website focused on real results rather than guesswork.',
    highlights: [
      'Clarify your business goals, target audience, and key services',
      'Review your existing website or competitor examples for opportunities',
      'Define the pages, sections, and main call-to-action visitors should take',
    ],
    deliverable: 'Clear project scope, page plan, and content checklist',
  },
  {
    number: '02',
    icon: PenTool,
    title: 'Design',
    description:
      'I map out a clear page structure and visual design tailored to your brand so visitors quickly trust what you offer.',
    details:
      'With the plan in place, I shape the layout, typography, colors, and section flow so your message is easy to scan. Every section is designed to build credibility and guide visitors naturally toward contacting you.',
    highlights: [
      'Structure each page for clarity, readability, and strong visual hierarchy',
      'Align colors, typography, and imagery with your brand identity',
      'Design layouts that feel balanced on both desktop and mobile screens',
    ],
    deliverable: 'Cohesive visual layout ready for build and review',
  },
  {
    number: '03',
    icon: Code2,
    title: 'Development',
    description:
      'I build the site with clean, responsive code so it loads fast and works smoothly across phones, tablets, and desktops.',
    details:
      'I turn the approved design into a fast, accessible, and responsive website. Forms, navigation, interactive components, and animations are carefully built and tested so everything feels reliable on every device.',
    highlights: [
      'Clean, maintainable frontend code with fast page performance',
      'Responsive styling tested across mobile, tablet, and desktop viewports',
      'Accessible navigation, contact forms, and smooth subtle animations',
    ],
    deliverable: 'Fully functional, responsive website ready for final checks',
  },
  {
    number: '04',
    icon: Rocket,
    title: 'Launch & Support',
    description:
      'After testing across devices, your website goes live—with ongoing support to keep everything running smoothly.',
    details:
      'Once everything is reviewed and approved, I handle the final launch checks—making sure links, forms, metadata, and mobile views work properly—and stay available afterward for updates and improvements.',
    highlights: [
      'Final cross-device testing of links, forms, images, and page speed',
      'Search-friendly page titles, descriptions, and social preview setup',
      'Post-launch support for content updates, tweaks, and future growth',
    ],
    deliverable: 'Live, tested website with ongoing support options',
  },
]

const Process = () => {
  const [activeIndex, setActiveIndex] = useState(null)
  const activeStep = activeIndex !== null ? steps[activeIndex] : null

  useEffect(() => {
    if (activeIndex === null) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveIndex(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [activeIndex])

  const closeModal = () => setActiveIndex(null)

  return (
    <div className="process-section">
      <div className="process-content">
        <div className="process-heading">
          <div data-reveal="" style={{ '--reveal-delay': '0ms' }}>
            <p className="process-eyebrow">How I work</p>
            <h2 id="process-title">A clear process from idea to launch.</h2>
          </div>
          <p className="process-intro" data-reveal="" style={{ '--reveal-delay': '120ms' }}>
            Four focused steps so you always know what is happening, what comes next, and when your
            website goes live.
          </p>
        </div>

        <ol className="process-grid">
          {steps.map(({ number, icon: Icon, title, description }, index) => (
            <li
              className="process-card"
              key={number}
              data-reveal=""
              style={{ '--reveal-delay': `${index * 110}ms` }}
            >
              <div className="process-topline">
                <span className="process-number">{number}</span>
                <span className="process-icon" aria-hidden="true">
                  <Icon size={20} />
                </span>
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
              <button
                type="button"
                className="process-learn-more"
                onClick={() => setActiveIndex(index)}
                aria-label={`Learn more about ${title}`}
              >
                <span>Learn more</span>
                <ArrowRight className="process-learn-icon" size={16} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ol>
      </div>

      {activeStep && (
        <div className="process-modal-overlay" onClick={closeModal}>
          <div
            className="process-modal-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="process-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="process-modal-header">
              <div className="process-modal-badge">
                <span className="process-modal-icon" aria-hidden="true">
                  <activeStep.icon size={20} />
                </span>
                <span className="process-modal-step">Step {activeStep.number}</span>
              </div>
              <button
                type="button"
                className="process-modal-close"
                onClick={closeModal}
                aria-label="Close step details"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <h3 id="process-modal-title">{activeStep.title}</h3>
            <p className="process-modal-details">{activeStep.details}</p>

            <div className="process-modal-section">
              <h4>What happens in this phase</h4>
              <ul className="process-modal-list">
                {activeStep.highlights.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={17} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="process-modal-deliverable">
              <span>Outcome</span>
              <strong>{activeStep.deliverable}</strong>
            </div>

            <div className="process-modal-footer">
              <div className="process-modal-nav">
                <button
                  type="button"
                  className="process-nav-btn"
                  disabled={activeIndex === 0}
                  onClick={() => setActiveIndex((idx) => Math.max(0, idx - 1))}
                >
                  <ArrowLeft size={16} aria-hidden="true" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  className="process-nav-btn"
                  disabled={activeIndex === steps.length - 1}
                  onClick={() => setActiveIndex((idx) => Math.min(steps.length - 1, idx + 1))}
                >
                  <span>Next</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>

              <a className="process-modal-cta" href="#contact" onClick={closeModal}>
                <span>Start a project</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Process
