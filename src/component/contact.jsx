import { useState } from 'react'
import { ArrowUpRight, Check, CheckCircle2, Copy, Mail, MessageSquare, Send } from 'lucide-react'
import './contact.css'

const EMAIL_ADDRESS = 'sishola181@gmail.com'
const WHATSAPP_URL = 'https://wa.me/2349060191060'

const INITIAL_FORM = {
  name: '',
  email: '',
  service: 'Website design',
  message: '',
}

const Contact = () => {
  const [formData, setFormData] = useState(INITIAL_FORM)
  const [submitted, setSubmitted] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard API may be unavailable in non-secure contexts
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const subject = encodeURIComponent(`Project Inquiry: ${formData.service} — ${formData.name}`)
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nService: ${formData.service}\n\nProject details:\n${formData.message}`
    )

    window.location.href = `mailto:${EMAIL_ADDRESS}?subject=${subject}&body=${body}`
    setSubmitted(true)
  }

  const handleReset = () => {
    setFormData(INITIAL_FORM)
    setSubmitted(false)
  }

  return (
    <div className="contact-section">
      <div className="contact-content">
        <div className="contact-grid">
          <div className="contact-info">
            <div className="contact-availability" data-reveal="" style={{ '--reveal-delay': '0ms' }}>
              <span className="availability-dot" aria-hidden="true" />
              <span>Available for new projects</span>
            </div>

            <p className="contact-eyebrow" data-reveal="" style={{ '--reveal-delay': '80ms' }}>
              Get in touch
            </p>
            <h2 id="contact-title" data-reveal="" style={{ '--reveal-delay': '150ms' }}>
              Let’s build something clear and effective.
            </h2>
            <p className="contact-intro" data-reveal="" style={{ '--reveal-delay': '220ms' }}>
              Have a project in mind or need a refresh for your current website? Share a few details
              and I’ll get back to you within one business day.
            </p>

            <div className="contact-channels">
              <div
                className="contact-channel-card"
                data-reveal=""
                style={{ '--reveal-delay': '290ms' }}
              >
                <div className="channel-icon" aria-hidden="true">
                  <Mail size={20} />
                </div>
                <div className="channel-details">
                  <span className="channel-label">Email</span>
                  <a className="channel-value" href={`mailto:${EMAIL_ADDRESS}`}>
                    {EMAIL_ADDRESS}
                  </a>
                </div>
                <button
                  type="button"
                  className="copy-email-btn"
                  onClick={handleCopyEmail}
                  aria-label={copied ? 'Email address copied' : 'Copy email address'}
                >
                  {copied ? (
                    <>
                      <Check size={15} aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={15} aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <a
                className="contact-channel-card contact-channel-link"
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-reveal=""
                style={{ '--reveal-delay': '370ms' }}
              >
                <div className="channel-icon" aria-hidden="true">
                  <MessageSquare size={20} />
                </div>
                <div className="channel-details">
                  <span className="channel-label">WhatsApp</span>
                  <span className="channel-value">Start a direct chat</span>
                </div>
                <span className="channel-arrow" aria-hidden="true">
                  <ArrowUpRight size={18} />
                </span>
              </a>
            </div>
          </div>

          <div className="contact-form-card" data-reveal="right" style={{ '--reveal-delay': '180ms' }}>
            {submitted ? (
              <div className="contact-success" role="status" aria-live="polite">
                <div className="success-icon" aria-hidden="true">
                  <CheckCircle2 size={28} />
                </div>
                <h3>Your message is ready to send</h3>
                <p>
                  Your default email app should open with your inquiry pre-filled. If it didn’t, you
                  can reach me directly at{' '}
                  <a href={`mailto:${EMAIL_ADDRESS}`}>{EMAIL_ADDRESS}</a> or on{' '}
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                    WhatsApp
                  </a>
                  .
                </p>
                <button type="button" className="contact-reset-btn" onClick={handleReset}>
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-header">
                  <h3>Send a project inquiry</h3>
                  <p>Tell me about your goals, timeline, or questions.</p>
                </div>

                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor="contact-name">Name</label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Your full name"
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-email">Email</label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="you@company.com"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="contact-service">What do you need help with?</label>
                  <select
                    id="contact-service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                  >
                    <option value="Website design">Website design</option>
                    <option value="Responsive development">Responsive development</option>
                    <option value="Website refresh">Website refresh</option>
                    <option value="General inquiry">General inquiry</option>
                  </select>
                </div>

                <div className="form-field">
                  <label htmlFor="contact-message">Project details</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    placeholder="Briefly describe your business, what you'd like to build, and your ideal timeline..."
                    value={formData.message}
                    onChange={handleChange}
                  />
                </div>

                <button type="submit" className="contact-submit-btn">
                  <span>Send inquiry</span>
                  <Send size={17} aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </div>

        <footer className="contact-footer" data-reveal="" style={{ '--reveal-delay': '120ms' }}>
          <p className="footer-brand">
            <strong>Teejay Technology</strong> <span>·</span> Web design &amp; development
          </p>
          <p className="footer-copy">
            © {new Date().getFullYear()} Ishola Samuel. All rights reserved.
          </p>
        </footer>
      </div>
    </div>
  )
}

export default Contact
