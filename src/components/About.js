import React from 'react';
import { about } from '../data/portfolio';
import { useCountUp } from '../hooks';
import SectionHeading from './SectionHeading';
import './About.css';

function Stat({ value, prefix, suffix, label }) {
  const [ref, current] = useCountUp(value);
  return (
    <div className="stat" ref={ref}>
      <span className="stat-value">
        {prefix && <span className="stat-suffix">{prefix}</span>}
        {current}
        {suffix && <span className="stat-suffix">{suffix}</span>}
      </span>
      <span className="stat-label">{label}</span>
    </div>
  );
}

export default function About() {
  const { paragraphs, stats, current, capabilities } = about;

  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container">
        <SectionHeading
          index="01"
          label="About"
          id="about-title"
          title={
            <>
              A developer who cares about the <em>details</em>.
            </>
          }
        />

        <div className="about-grid">
          <article className="card spotlight about-bio reveal">
            <span className="card-label">Who I am</span>
            <div className="about-bio-text">
              {paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <ul className="about-focus">
              {about.focus.map((f) => (
                <li key={f} className="pill">
                  {f}
                </li>
              ))}
            </ul>
          </article>

          <article className="card spotlight about-now reveal" style={{ '--delay': '80ms' }}>
            <span className="card-label">
              <span className="live-dot" aria-hidden="true" /> Currently
            </span>
            <h3 className="about-now-title">
              {current.role} <span>at</span> {current.company}
            </h3>
            <p className="about-now-desc">{current.description}</p>
            <div className="about-now-products">
              {current.products.map((p) => (
                <span key={p} className="pill pill-mono">
                  {p}
                </span>
              ))}
            </div>
          </article>

          <article className="card about-stats reveal" style={{ '--delay': '140ms' }}>
            {stats.map((s) => (
              <Stat key={s.label} {...s} />
            ))}
          </article>

          <article className="card about-values reveal">
            <span className="card-label">What I do</span>
            <ul className="values-grid">
              {capabilities.map(({ title, desc, tags, icon: Icon }, i) => (
                <li key={title} className="value">
                  <div className="value-head">
                    <span className="value-icon" aria-hidden="true">
                      <Icon />
                    </span>
                    <span className="value-index" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h4>{title}</h4>
                  <p>{desc}</p>
                  {tags?.length > 0 && (
                    <ul className="value-tags" aria-label={`${title} tools`}>
                      {tags.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
