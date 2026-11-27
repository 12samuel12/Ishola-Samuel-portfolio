import { LayoutTemplate, Smartphone, RefreshCw } from 'lucide-react'
import './Services.css'

const services = [
  {
    number: '01',
    icon: LayoutTemplate,
    title: 'Website design',
    description: 'Clear page structure and visual design shaped around your business and the people you want to reach.',
  },
  {
    number: '02',
    icon: Smartphone,
    title: 'Responsive development',
    description: 'A polished website experience that adapts to phones, tablets, and desktop screens.',
  },
  {
    number: '03',
    icon: RefreshCw,
    title: 'Website refresh',
    description: 'Improve an existing website with a clearer layout, updated design, and a better mobile experience.',
  },
]

const Services = () => {
  return (
    <section className="services-section" id="service" aria-labelledby="services-title">
      <div className="services-content">
        <div className="services-heading">
          <div data-reveal="" style={{ '--reveal-delay': '0ms' }}>
            <p className="services-eyebrow">Services</p>
            <h2 id="services-title">A stronger online presence starts here.</h2>
          </div>
          <p className="services-intro" data-reveal="" style={{ '--reveal-delay': '120ms' }}>
            Practical design and development for small businesses that want to reach more customers online.
          </p>
        </div>

        <div className="services-grid">
          {services.map(({ number, icon: Icon, title, description }, index) => (
            <article
              className="service-item"
              key={number}
              data-reveal=""
              style={{ '--reveal-delay': `${index * 120}ms` }}
            >
              <div className="service-topline">
                <span className="service-number">{number}</span>
                <span className="service-icon">
                  <Icon size={22} aria-hidden="true" />
                </span>
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services