import { useState } from 'react';
import GlassButton from './GlassButton';

export default function ContactSection({ id = 'contact', isPage = false }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    service: 'websites',
    details: '',
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(form),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.message || 'Unable to submit inquiry right now.');
      }

      setStatus({
        type: 'success',
        message:
          data.message ||
          `Thanks, ${form.name.trim()}. Your project brief has been saved — Spacestack will reply within 1 business day.`,
      });
      setForm({ name: '', email: '', service: 'websites', details: '' });
    } catch (err) {
      setStatus({
        type: 'error',
        message:
          err.message === 'Failed to fetch'
            ? 'Backend API is offline right now. Email us directly at hello@spacestack.dev or start Laravel (`php artisan serve`).'
            : err.message,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="section cosmic-section cosmic-section--contact" id={id}>
      <div className="container">
        {!isPage && (
          <div className="section-head section-head--compact">
            <h2 className="section-title">Start a project</h2>
            <p className="section-lead">
              Websites, management systems, bots, graphic design — or your custom idea.
            </p>
          </div>
        )}

        <div className="grid-2 contact-layout">
          <form className="form-panel cosmic-card" onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="field">
                <label htmlFor={`${id}-name`}>Your name</label>
                <input
                  id={`${id}-name`}
                  name="name"
                  type="text"
                  placeholder="Alex Rivera"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>
              <div className="field">
                <label htmlFor={`${id}-email`}>Work email</label>
                <input
                  id={`${id}-email`}
                  name="email"
                  type="email"
                  placeholder="alex@company.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor={`${id}-service`}>What do you need help with?</label>
              <select
                id={`${id}-service`}
                name="service"
                value={form.service}
                onChange={(e) => setForm({ ...form, service: e.target.value })}
              >
                <option value="websites">Website</option>
                <option value="systems">Management System</option>
                <option value="bots">Telegram Bot</option>
                <option value="design">Graphic Design / Posters</option>
                <option value="academic">Report / Academic Service</option>
                <option value="idea">Build My Project Idea</option>
              </select>
            </div>

            <div className="field">
              <label htmlFor={`${id}-details`}>Project brief</label>
              <textarea
                id={`${id}-details`}
                name="details"
                placeholder="Tell us about your goals, timeline, and what you want to launch..."
                value={form.details}
                onChange={(e) => setForm({ ...form, details: e.target.value })}
                required
              />
            </div>

            <GlassButton
              className="form-glass-btn"
              type="submit"
              variant="primary"
              disabled={submitting}
            >
              {submitting ? 'Sending...' : 'Send project brief'}
            </GlassButton>

            {status.message && (
              <div
                className={`form-status ${status.type === 'error' ? 'form-status--error' : ''}`}
                role="status"
                aria-live="polite"
              >
                {status.message}
              </div>
            )}
          </form>

          <div className="contact-info-stack">
            <div className="card cosmic-card">
              <span className="contact-kicker">Direct Email</span>
              <h3>hello@spacestack.dev</h3>
              <p>Reach our engineering and creative leads directly—no automated sales gates.</p>
            </div>
            <div className="card cosmic-card">
              <span className="contact-kicker">Fast Turnaround</span>
              <h3>Proposal in 48 hours</h3>
              <p>
                Clear scope, timeline, and architecture plan before writing a single line of code.
              </p>
            </div>
            <div className="card cosmic-card">
              <span className="contact-kicker">Bring Your Idea</span>
              <h3>From Idea to Reality</h3>
              <p>
                Have a project idea? Share your concept and we design, engineer, and launch it for
                you end-to-end.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
