import React, { useEffect, useRef } from 'react';
import { LuArrowRight, LuBriefcase, LuDownload, LuMapPin } from 'react-icons/lu';
import { marquee, profile, socials } from '../data/portfolio';
import { useTypewriter } from '../hooks';
import HeroBackdrop from './HeroBackdrop';
import './Hero.css';

export default function Hero() {
  const typed = useTypewriter(profile.roles);
  const heroRef = useRef(null);

  // Pause the background animations while the hero is scrolled out of view
  useEffect(() => {
    const el = heroRef.current;
    if (!el || !('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver(([entry]) => el.classList.toggle('is-paused', !entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const onPointerMove = (e) => {
    if (e.pointerType !== 'mouse' || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    heroRef.current.style.setProperty('--cx', `${e.clientX - rect.left}px`);
    heroRef.current.style.setProperty('--cy', `${e.clientY - rect.top}px`);
    heroRef.current.classList.add('has-pointer');
  };

  const onPointerLeave = () => heroRef.current?.classList.remove('has-pointer');

  return (
    <>
      <section
        id="home"
        className="hero"
        ref={heroRef}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        aria-label="Introduction"
      >
        <HeroBackdrop />

        <div className="container hero-inner">
          <div className="hero-copy">
            {profile.available && (
              <a href="#contact" className="status-badge intro">
                <span className="status-dot" aria-hidden="true" />
                Available for new opportunities
                <LuArrowRight className="status-arrow" aria-hidden="true" />
              </a>
            )}

            <p className="hero-kicker intro" style={{ '--delay': '80ms' }}>
              Hi, I’m <strong>{profile.fullName}</strong>{' '}
              <span className="wave" aria-hidden="true">
                👋
              </span>
            </p>

            <h1 className="hero-title intro" style={{ '--delay': '140ms' }}>
              Crafting <em>reliable</em> software,{' '}
              <span className="hero-title-muted">from backend to pixel.</span>
            </h1>

            <p className="hero-role intro" style={{ '--delay': '200ms' }} aria-label={profile.roles.join(', ')}>
              <span className="hero-prompt" aria-hidden="true">
                ~/{profile.firstName.toLowerCase()}
              </span>
              <span className="hero-prompt-sym" aria-hidden="true">
                $
              </span>
              <span className="hero-typed" aria-hidden="true">
                {typed}
              </span>
              <span className="caret" aria-hidden="true" />
            </p>

            <p className="hero-intro intro" style={{ '--delay': '260ms' }}>
              {profile.intro}
            </p>

            <div className="hero-ctas intro" style={{ '--delay': '320ms' }}>
              <a className="btn btn-primary" href={profile.resume} download={profile.resumeFileName}>
                Download resume <LuDownload className="icon-slide-y" />
              </a>
              <a className="btn btn-ghost" href="#projects">
                View my work <LuArrowRight className="icon-slide-x" />
              </a>
            </div>

            <div className="hero-meta intro" style={{ '--delay': '380ms' }}>
              <div className="hero-socials">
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
              <span className="hero-meta-divider" aria-hidden="true" />
              <span className="hero-meta-item">
                <LuMapPin aria-hidden="true" /> Based in {profile.location}
              </span>
            </div>
          </div>

          <div className="hero-visual intro" style={{ '--delay': '200ms' }}>
            <div className="portrait">
              <div className="portrait-frame">
                <img src={profile.image} alt={`Portrait of ${profile.fullName}`} width="420" height="525" />
                <div className="portrait-shade" aria-hidden="true" />
              </div>

              <div className="float-chip chip-exp">
                <strong>{profile.yearsExperience}</strong>
                <span>
                  years of
                  <br />
                  experience
                </span>
              </div>

              <div className="float-chip chip-role">
                <span className="chip-icon" aria-hidden="true">
                  <LuBriefcase />
                </span>
                <span className="chip-role-text">
                  <small>Currently</small>
                  <b>
                    {profile.title} @ {profile.company.split(' ')[0]}
                  </b>
                </span>
              </div>

              <div className="float-chip chip-code" aria-hidden="true">
                <span className="code-tag">&lt;</span>
                Java
                <span className="code-dot">·</span>
                Angular
                <span className="code-tag">/&gt;</span>
              </div>
            </div>
          </div>
        </div>

        <a href="#about" className="scroll-cue" aria-label="Scroll to About section">
          <span className="scroll-cue-track">
            <span className="scroll-cue-thumb" />
          </span>
          <span className="scroll-cue-label">Scroll</span>
        </a>
      </section>

      <div className="marquee" aria-label="Technologies I work with">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <ul className="marquee-list" key={copy} aria-hidden={copy === 1}>
              {marquee.map(({ name, icon: Icon }) => (
                <li key={name} className="marquee-item">
                  <Icon aria-hidden="true" />
                  <span>{name}</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </>
  );
}
