import React, { useEffect, useState } from 'react';
import { LuArrowUp } from 'react-icons/lu';
import { navLinks, profile, socials } from '../data/portfolio';
import './Footer.css';

const TIME_ZONE = 'Asia/Kolkata';
const timeFormat = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: TIME_ZONE });

/** Current time, refreshed on each minute boundary. */
function useMinuteClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    let interval;
    const tick = () => setNow(new Date());
    const timeout = setTimeout(() => {
      tick();
      interval = setInterval(tick, 60_000);
    }, 60_000 - (Date.now() % 60_000));
    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, []);
  return now;
}

function LocalTime() {
  const now = useMinuteClock();
  return (
    <span className="footer-clock">
      <span className="live-dot" aria-hidden="true" />
      <span>
        <time dateTime={now.toISOString()}>{timeFormat.format(now)}</time> IST · my local time in India
      </span>
    </span>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <span className="nav-logo-mark" aria-hidden="true">
              {profile.initials}
            </span>
            <div>
              <strong>{profile.fullName}</strong>
              <span>
                {profile.title} · {profile.location}
              </span>
            </div>
          </div>

          <nav className="footer-links" aria-label="Footer">
            {navLinks.map((l) => (
              <a key={l.id} href={`#${l.id}`}>
                {l.label}
              </a>
            ))}
          </nav>

          <div className="footer-socials">
            {socials.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                className="icon-btn"
                aria-label={label}
                title={label}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {year} {profile.fullName}. Designed &amp; built with React.
          </span>
          <LocalTime />
          <a href="#home" className="footer-back">
            Back to top <LuArrowUp aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="footer-wordmark" aria-hidden="true">
        {profile.firstName}
      </div>
    </footer>
  );
}
