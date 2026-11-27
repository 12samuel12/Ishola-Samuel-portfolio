import { ArrowUpRight } from 'lucide-react'
import './Work.css'

const Work = () => {
  return (
    <div className="work-section">
      <div className="work-content">
        <div className="work-intro">
          <div data-reveal="" style={{ '--reveal-delay': '0ms' }}>
            <p className="work-eyebrow">Featured project <span>01</span></p>
            <h2>PoultryPlus</h2>
          </div>
          <div className="work-summary" data-reveal="" style={{ '--reveal-delay': '120ms' }}>
            <p>A farm management platform that brings flock records, egg production, health, sales, and expenses into one clear workspace.</p>
            <a
              className="work-visit"
              href="https://poultrypluserailway-production.up.railway.app/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit live project <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
        </div>

        <a
          className="work-preview"
          href="https://poultrypluserailway-production.up.railway.app/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open the PoultryPlus live project in a new tab"
          data-reveal="scale"
          style={{ '--reveal-delay': '180ms' }}
        >
          <img src="/project.png" alt="PoultryPlus farm management dashboard landing page" />
        </a>

        <div className="work-details" data-reveal="" style={{ '--reveal-delay': '100ms' }}>
          <p>Live project <span>·</span> Farm management</p>
          <ul aria-label="Project capabilities">
            <li>Flock records</li>
            <li>Egg production</li>
            <li>Farm operations</li>
          </ul>
        </div>

        <figure className="work-testimonial" data-reveal="" style={{ '--reveal-delay': '180ms' }}>
          <figcaption className="work-testimonial-label">
            <span>Draft testimonial</span>
            <span>Pending client approval</span>
          </figcaption>
          <blockquote>
            “Teejay turned our farm-management needs into a clear, easy-to-use platform. PoultryPlus helps us keep important farm records and daily operations together.”
          </blockquote>
        </figure>
      </div>
    </div>
  )
}

export default Work
