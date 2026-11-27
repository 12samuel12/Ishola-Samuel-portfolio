import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import './Faq.css'

const faqs = [
  {
    question: 'What kind of websites do you build?',
    answer:
      'I design and build modern, responsive websites for small businesses—including brand landing pages, service websites, and practical web platforms like PoultryPlus.',
  },
  {
    question: 'Will my website work well on mobile phones?',
    answer:
      'Yes. Every website is built with a responsive layout so it reads clearly and functions smoothly across phones, tablets, and desktop screens.',
  },
  {
    question: 'Can you redesign an existing website?',
    answer:
      'Yes. Through my Website Refresh service, I take existing sites and improve their layout clarity, visual design, and mobile usability without losing what already works.',
  },
  {
    question: 'How do we get started on a project?',
    answer:
      'Send a short note through the contact form below or message me directly on WhatsApp. I reply within one business day so we can discuss your goals and plan the next steps.',
  },
]

const Faq = () => {
  const [openIndex, setOpenIndex] = useState(0)

  const toggleItem = (index) => {
    setOpenIndex((current) => (current === index ? -1 : index))
  }

  return (
    <div className="faq-section">
      <div className="faq-content">
        <div className="faq-heading" data-reveal="" style={{ '--reveal-delay': '0ms' }}>
          <p className="faq-eyebrow">FAQ</p>
          <h2 id="faq-title">Common questions before starting.</h2>
          <p className="faq-intro">
            Quick answers on how I work, what is included, and how to kick off your website project.
          </p>
        </div>

        <div className="faq-list">
          {faqs.map(({ question, answer }, index) => {
            const isOpen = openIndex === index
            const panelId = `faq-panel-${index}`
            const buttonId = `faq-button-${index}`

            return (
              <div
                className={`faq-item${isOpen ? ' is-open' : ''}`}
                key={question}
                data-reveal=""
                style={{ '--reveal-delay': `${index * 90}ms` }}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(index)}
                  >
                    <span>{question}</span>
                    <ChevronDown className="faq-chevron" size={20} aria-hidden="true" />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="faq-panel"
                  hidden={!isOpen}
                >
                  <p>{answer}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default Faq
