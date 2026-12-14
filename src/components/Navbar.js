import React, { useEffect, useState } from 'react';
import { LuDownload, LuMenu, LuMoon, LuSun, LuX, LuArrowUpRight } from 'react-icons/lu';
import { navLinks, profile, socials } from '../data/portfolio';
import './Navbar.css';

export default function Navbar({ active, theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const onResize = () => window.innerWidth > 900 && setOpen(false);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="nav-bar">
        <a href="#home" className="nav-logo" onClick={close} aria-label={`${profile.fullName} — back to top`}>
          <span className="nav-logo-mark">{profile.initials}</span>
          <span className="nav-logo-name">
            {profile.firstName}
            <span className="nav-logo-dot">.</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={active === link.id ? 'is-active' : ''}
              aria-current={active === link.id ? 'true' : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="icon-btn theme-toggle"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          >
            {theme === 'dark' ? <LuSun /> : <LuMoon />}
          </button>
          <a className="btn btn-primary btn-sm nav-resume" href={profile.resume} download={profile.resumeFileName}>
            Resume <LuDownload className="icon-slide-y" />
          </a>
          <button
            type="button"
            className="icon-btn nav-burger"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <LuX /> : <LuMenu />}
          </button>
        </div>
      </div>

      <div id="mobile-menu" className="mobile-menu" aria-hidden={!open}>
        <nav aria-label="Mobile">
          <ol className="mobile-links">
            {navLinks.map((link, i) => (
              <li key={link.id} style={{ '--i': i }}>
                <a href={`#${link.id}`} onClick={close} tabIndex={open ? 0 : -1}>
                  <span className="mobile-link-index">0{i + 1}</span>
                  {link.label}
                  <LuArrowUpRight className="mobile-link-arrow" />
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="mobile-menu-footer">
          <a
            className="btn btn-primary"
            href={profile.resume}
            download={profile.resumeFileName}
            tabIndex={open ? 0 : -1}
          >
            Download resume <LuDownload />
          </a>
          <div className="mobile-socials">
            {socials.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                className="icon-btn"
                aria-label={label}
                tabIndex={open ? 0 : -1}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
