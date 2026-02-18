import { useMemo, useState } from 'react'

type FormState = {
  name: string
  email: string
  phone: string
  interest: 'General' | 'Projects' | 'Investments' | 'Press'
  message: string
}

function isEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
}

export function Contact() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    interest: 'General',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const errors = useMemo(() => {
    const next: Partial<Record<keyof FormState, string>> = {}
    if (!form.name.trim()) next.name = 'Please enter your name.'
    if (!form.email.trim()) next.email = 'Please enter your email.'
    else if (!isEmail(form.email)) next.email = 'Please enter a valid email.'
    if (!form.message.trim()) next.message = 'Tell us what you’re looking for.'
    return next
  }, [form])

  const canSubmit = Object.keys(errors).length === 0

  return (
    <div className="page page--contact">
      <section className="pageHero">
        {/* <div className="container">
          <h1 className="pageHero__title">Get in touch.</h1>
          <p className="pageHero__sub">Join us in the pursuit of smarter living.</p>
        </div> */}
      </section>

      <section className="section">
        <div className="container split split--contact">
          <div className="split__left">
            <div className="card card--form">
              <div className="card__title">Send a message</div>
              <p className="muted">Short form, fast reply.</p>

              {submitted ? (
                <div className="notice notice--success" role="status">
                  <div className="notice__title">Message sent</div>
                  <div className="muted">
                    Thanks — a TRK advisor will reach out shortly. If it’s urgent, call +1 (555) 012-TRK.
                  </div>
                  <button
                    type="button"
                    className="btn btn--ghost btn--sm"
                    onClick={() => setSubmitted(false)}
                  >
                    Send another
                  </button>
                </div>
              ) : (
                <form
                  className="form"
                  onSubmit={(e) => {
                    e.preventDefault()
                    if (!canSubmit) return
                    // no backend wired; this is a UX-friendly stub
                    setSubmitted(true)
                    setForm((f) => ({ ...f, message: '' }))
                  }}
                >
                  <div className="form__row">
                    <label className="field">
                      <span className="field__label">Name</span>
                      <input
                        value={form.name}
                        onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                        placeholder="Your full name"
                        autoComplete="name"
                      />
                      {errors.name ? <span className="field__error">{errors.name}</span> : null}
                    </label>

                    <label className="field">
                      <span className="field__label">Email</span>
                      <input
                        value={form.email}
                        onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                        placeholder="you@company.com"
                        autoComplete="email"
                        inputMode="email"
                      />
                      {errors.email ? <span className="field__error">{errors.email}</span> : null}
                    </label>
                  </div>

                  <div className="form__row">
                    <label className="field">
                      <span className="field__label">Phone (optional)</span>
                      <input
                        value={form.phone}
                        onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                        placeholder="+1 (555) 000-0000"
                        autoComplete="tel"
                        inputMode="tel"
                      />
                    </label>

                    <label className="field">
                      <span className="field__label">Interest</span>
                      <select
                        value={form.interest}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, interest: e.target.value as FormState['interest'] }))
                        }
                      >
                        <option>General</option>
                        <option>Projects</option>
                        <option>Investments</option>
                        <option>Press</option>
                      </select>
                    </label>
                  </div>

                  <label className="field">
                    <span className="field__label">Message</span>
                    <textarea
                      value={form.message}
                      onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                      placeholder="Tell us your preferred location, budget range, and timeline…"
                      rows={6}
                    />
                    {errors.message ? <span className="field__error">{errors.message}</span> : null}
                  </label>

                  <div className="form__actions">
                    <button className="btn btn--primary" type="submit" disabled={!canSubmit}>
                      Send message
                    </button>
                    <div className="muted form__hint">We’ll respond within 1 business day.</div>
                  </div>
                </form>
              )}
            </div>
          </div>

          <div className="split__right">
            <div className="contactMeta">
              <div className="contactMeta__block">
                <div className="contactMeta__label">General enquiries</div>
                <div className="contactMeta__value">sales@trk.com.au</div>
              </div>
              <div className="contactMeta__block">
                <div className="contactMeta__label">Office</div>
                <div className="contactMeta__value">
                  Level 13, 145 Eagle Street
                  <br />
                  Brisbane QLD 4000
                </div>
              </div>
              <div className="contactMeta__block">
                <div className="contactMeta__label">Phone</div>
                <div className="contactMeta__value">(07) 3012 6361</div>
              </div>
              <div className="contactMeta__block">
                <div className="contactMeta__label">Email</div>
                <div className="contactMeta__value">sales@trk.com.au</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

