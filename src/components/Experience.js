import React, { useState } from 'react';
import { LuChevronDown, LuCircleCheck, LuMapPin } from 'react-icons/lu';
import { experience } from '../data/portfolio';
import SectionHeading from './SectionHeading';
import './Experience.css';

const PREVIEW_COUNT = 4;

function Job({ job, index }) {
  const [expanded, setExpanded] = useState(false);
  const listId = `xp-highlights-${index}`;
  const hasMore = job.highlights.length > PREVIEW_COUNT;
  const visible = expanded ? job.highlights : job.highlights.slice(0, PREVIEW_COUNT);

  return (
    <li className={`xp reveal ${job.current ? 'is-current' : ''}`}>
      <div className="xp-side">
        <span className="xp-period">{job.period}</span>
        <h3 className="xp-company">{job.shortCompany}</h3>
        <span className="xp-loc">
          <LuMapPin aria-hidden="true" /> {job.location}
        </span>
        {job.current && <span className="xp-badge">Current role</span>}
      </div>

      <div className="xp-node" aria-hidden="true" />

      <article className="card spotlight xp-card">
        <header className="xp-card-head">
          <h4 className="xp-role">{job.role}</h4>
          <span className="xp-company-full">{job.company}</span>
        </header>

        <p className="xp-summary">{job.summary}</p>

        {job.metrics && (
          <div className="xp-metrics">
            <dl className="xp-metrics-grid">
              {job.metrics.items.map((m) => (
                <div key={m.label} className="xp-metric">
                  <dt>{m.label}</dt>
                  <dd>{m.value}</dd>
                </div>
              ))}
            </dl>
            {job.metrics.caption && <span className="xp-metrics-caption">{job.metrics.caption}</span>}
          </div>
        )}

        <ul className="xp-highlights" id={listId}>
          {visible.map((item) => (
            <li key={item}>
              <LuCircleCheck aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {hasMore && (
          <button
            type="button"
            className={`xp-toggle ${expanded ? 'is-open' : ''}`}
            onClick={() => setExpanded((e) => !e)}
            aria-expanded={expanded}
            aria-controls={listId}
          >
            {expanded ? 'Show less' : `Show all ${job.highlights.length} highlights`}
            <LuChevronDown aria-hidden="true" />
          </button>
        )}

        <ul className="xp-tech" aria-label="Technologies used">
          {job.tech.map((t) => (
            <li key={t} className="pill pill-mono">
              {t}
            </li>
          ))}
        </ul>
      </article>
    </li>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="section experience" aria-labelledby="experience-title">
      <div className="container">
        <SectionHeading
          index="03"
          label="Experience"
          id="experience-title"
          title={
            <>
              Where I’ve been <em>building</em>.
            </>
          }
          lede="Shipping AI, healthcare and enterprise web platforms — owning features end to end, from database and API design to polished UI."
        />

        <ol className="xp-list">
          {experience.map((job, i) => (
            <Job key={job.company} job={job} index={i} />
          ))}
        </ol>
      </div>
    </section>
  );
}
