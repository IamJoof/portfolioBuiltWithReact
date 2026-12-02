import { useState } from 'react';
import type { FormEvent } from 'react';
import { profile } from '../data';

const Contact = () => {
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard access can be blocked; the address is still on screen to select.
    }
  };

  // There is no backend, so the form hands the message to the visitor's own email app.
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const body = name ? `${message}\n\n${name}` : message;
    window.location.href =
      `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <footer className="contact" id="contact" aria-labelledby="contact-title">
      <div className="wrap contact__grid">
        <div data-reveal>
          <h2 className="contact__title" id="contact-title">Have a project or a role in mind? Write to me.</h2>
          <p className="contact__email-row">
            <a className="contact__email" href={`mailto:${profile.email}`}>{profile.email}</a>
            <button type="button" className="contact__copy" onClick={copyEmail}>
              <span role="status">{copied ? 'Email copied' : 'Copy email'}</span>
            </button>
          </p>
          <ul className="contact__details">
            <li><a href={profile.phoneHref}>{profile.phone}</a></li>
            <li>{profile.location}</li>
            <li><a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
            <li><a href={profile.facebook} target="_blank" rel="noopener noreferrer">Facebook</a></li>
          </ul>
        </div>

        <form className="contact__form" onSubmit={handleSubmit} data-reveal>
          <label>
            Your name
            <input
              type="text"
              name="name"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </label>
          <label>
            Subject
            <input
              type="text"
              name="subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              required
            />
          </label>
          <label>
            Message
            <textarea
              name="message"
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />
          </label>
          <button type="submit" className="button button--accent" aria-describedby="contact-hint">
            Open in email app
          </button>
          <p className="contact__hint" id="contact-hint">
            This opens your email app with the message filled in, ready to send.
          </p>
        </form>
      </div>
      <div className="wrap contact__foot">
        <p>© {new Date().getFullYear()} {profile.firstName} {profile.lastName}</p>
        <a href="#top">Back to top</a>
      </div>
    </footer>
  );
};

export default Contact;
