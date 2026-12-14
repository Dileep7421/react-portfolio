import React, { useRef, useState } from 'react';
import { LuArrowUpRight, LuCheck, LuCircleAlert, LuCopy, LuLoader, LuSend } from 'react-icons/lu';
import { contactChannels, contactForm, profile } from '../data/portfolio';
import './Contact.css';

const emptyForm = { name: '', email: '', subject: '', message: '' };
const WEB3FORMS_URL = 'https://api.web3forms.com/submit';

export default function Contact() {
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error | mailto
  const [error, setError] = useState('');
  const [sentTo, setSentTo] = useState('');
  const [copied, setCopied] = useState(false);
  const honeypotRef = useRef(null);

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  // Fallback when no Web3Forms key is configured: open the visitor's email app, pre-filled.
  const openMailApp = () => {
    const subject = form.subject || `Hello from ${form.name}`;
    const body = `${form.message}\n\n— ${form.name}\n${form.email}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus('mailto');
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;

    // Bots tick the hidden checkbox; pretend success and send nothing.
    if (honeypotRef.current?.checked) {
      setStatus('sent');
      return;
    }

    const key = contactForm.web3formsKey.trim();
    if (!key) {
      openMailApp();
      return;
    }

    setStatus('sending');
    setError('');
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);

    try {
      const res = await fetch(WEB3FORMS_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: key,
          subject: `Portfolio message: ${form.subject || `from ${form.name}`}`,
          from_name: `${form.name} (via portfolio)`,
          name: form.name,
          email: form.email,
          topic: form.subject || '—',
          message: form.message,
        }),
        signal: controller.signal,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) {
        throw new Error(data.message || `Request failed with status ${res.status}`);
      }
      setSentTo(form.name.split(' ')[0]);
      setForm(emptyForm);
      setStatus('sent');
    } catch (err) {
      setError(err.name === 'AbortError' ? 'The request timed out.' : err.message);
      setStatus('error');
    } finally {
      clearTimeout(timer);
    }
  };

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="card contact-panel reveal">
          <div className="contact-glow" aria-hidden="true" />

          <div className="contact-intro">
            <span className="eyebrow">
              <span className="eyebrow-index">06</span> Contact
            </span>
            <h2 className="contact-title" id="contact-title">
              Let’s build something <em>remarkable</em> together.
            </h2>
            <p className="contact-lede">
              Have a project in mind, an opportunity, or just want to say hello? My inbox is always open — I’ll get
              back to you as soon as I can.
            </p>

            <div className="contact-email">
              <a href={`mailto:${profile.email}`} className="contact-email-link">
                {profile.email}
              </a>
              <button
                type="button"
                className="icon-btn"
                onClick={copyEmail}
                aria-label={copied ? 'Email copied' : 'Copy email address'}
                title={copied ? 'Copied!' : 'Copy'}
              >
                {copied ? <LuCheck /> : <LuCopy />}
              </button>
              <span className="sr-only" aria-live="polite">
                {copied ? 'Email address copied to clipboard' : ''}
              </span>
            </div>

            <ul className="contact-channels">
              {contactChannels.map(({ label, value, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="contact-channel"
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                  >
                    <span className="contact-channel-icon" aria-hidden="true">
                      <Icon />
                    </span>
                    <span className="contact-channel-text">
                      <small>{label}</small>
                      {value}
                    </span>
                    <LuArrowUpRight className="contact-channel-arrow" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {status === 'sent' ? (
            <div className="contact-form form-success" role="status">
              <span className="form-success-icon" aria-hidden="true">
                <LuCheck />
              </span>
              <h3 className="contact-form-title">Message sent!</h3>
              <p>
                Thanks{sentTo ? `, ${sentTo}` : ''} — your message is in my inbox. I’ll get back to you as soon as I
                can.
              </p>
              <button type="button" className="btn btn-ghost" onClick={() => setStatus('idle')}>
                Send another message
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={onSubmit} aria-busy={status === 'sending'}>
              <h3 className="contact-form-title">Send a message</h3>
              <input
                type="checkbox"
                name="botcheck"
                ref={honeypotRef}
                className="hp-field"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />
              <div className="field-row">
                <div className="field">
                  <label htmlFor="cf-name">Name</label>
                  <input id="cf-name" name="name" value={form.name} onChange={update} required autoComplete="name" placeholder="Your name" />
                </div>
                <div className="field">
                  <label htmlFor="cf-email">Email</label>
                  <input
                    id="cf-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={update}
                    required
                    autoComplete="email"
                    placeholder="you@company.com"
                  />
                </div>
              </div>
              <div className="field">
                <label htmlFor="cf-subject">Subject</label>
                <input id="cf-subject" name="subject" value={form.subject} onChange={update} placeholder="Project, role or just hello" />
              </div>
              <div className="field">
                <label htmlFor="cf-message">Message</label>
                <textarea
                  id="cf-message"
                  name="message"
                  rows="5"
                  value={form.message}
                  onChange={update}
                  required
                  placeholder="Tell me a little about what you have in mind…"
                />
              </div>
              <button type="submit" className="btn btn-primary contact-submit" disabled={status === 'sending'}>
                {status === 'sending' ? (
                  <>
                    Sending… <LuLoader className="spin" aria-hidden="true" />
                  </>
                ) : (
                  <>
                    Send message <LuSend className="icon-slide-up" aria-hidden="true" />
                  </>
                )}
              </button>
  
              {status === 'error' && (
                <div className="form-error" role="alert">
                  <LuCircleAlert aria-hidden="true" />
                  <p>
                    Sorry, your message couldn’t be sent ({error}). Please try again, or email me directly at{' '}
                    <a href={`mailto:${profile.email}`}>{profile.email}</a>.
                  </p>
                </div>
              )}
  
              <p className="form-note" aria-live="polite">
                {status === 'mailto'
                  ? 'Opening your email app with the message ready to send…'
                  : contactForm.web3formsKey.trim()
                  ? 'Your message goes straight to my inbox.'
                  : 'Opens your email app with everything pre-filled.'}
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
