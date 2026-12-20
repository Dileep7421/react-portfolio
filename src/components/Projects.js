import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { LuArrowLeft, LuArrowRight, LuArrowUpRight, LuCircleCheck, LuStar, LuX, LuZap } from 'react-icons/lu';
import { profile, projects } from '../data/portfolio';
import ArchitectureDiagram, { FLOWS, flowHandlers } from './ArchitectureDiagram';
import SectionHeading from './SectionHeading';
import SystemDiagram from './SystemDiagram';
import './Projects.css';

const pad = (n) => String(n).padStart(2, '0');

const slugify = (name) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const TECH_SHOWN = 5;

const featuredIndex = projects.findIndex((p) => p.featured);
const featured = projects[featuredIndex];
const others = projects.map((p, i) => ({ p, i })).filter(({ i }) => i !== featuredIndex);

function FeaturedProject({ project, index, onOpen }) {
  const Icon = project.icon;
  const hasDiagram = project.diagram === 'kraftflix';
  const [hovered, setHovered] = useState(null);
  const [pinned, setPinned] = useState(null);
  const active = hovered ?? pinned;
  const flowOf = (name) => (hasDiagram ? FLOWS.find((f) => f.label === name)?.id : undefined);

  return (
    <article
      className="card spotlight featured reveal"
      style={{ '--tint': project.color }}
      aria-labelledby="featured-title"
    >
      <div className="featured-copy">
        <div className="featured-top">
          <span className="featured-badge">
            <LuStar aria-hidden="true" /> Featured case study
          </span>
          <span className="featured-cat">{project.category}</span>
        </div>

        <div className="featured-head">
          <span className="featured-icon" aria-hidden="true">
            <Icon />
          </span>
          <div>
            <h3 id="featured-title" className="featured-name">
              {project.name}
            </h3>
            <p className="featured-tagline">{project.tagline}</p>
          </div>
        </div>

        <p className="featured-summary">{project.summary}</p>

        {project.modules && (
          <ul className="featured-modules">
            {project.modules.map((m, i) => {
              const flow = flowOf(m.name);
              const state = flow && active ? (active === flow ? 'is-active' : 'is-dim') : '';
              return (
                <li
                  key={m.name}
                  className={flow ? `flow-${flow} ${state}` : undefined}
                  {...(flow ? flowHandlers(flow, setHovered) : {})}
                >
                  <span className="featured-module-index" aria-hidden="true">
                    {pad(i + 1)}
                  </span>
                  <span>
                    <strong>{m.name}</strong>
                    <span>{m.short}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        )}

        {project.stats && (
          <dl className="featured-stats">
            {project.stats.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
        )}

        <div className="featured-actions">
          <button type="button" className="btn btn-primary" onClick={(e) => onOpen(index, e)} aria-haspopup="dialog">
            Read the {project.name} case study <LuArrowUpRight aria-hidden="true" />
          </button>
          <span className="featured-where">Built at {profile.company}</span>
        </div>
      </div>

      {hasDiagram && (
        <div className="featured-visual">
          <figure className="featured-window">
            <div className="featured-window-bar" aria-hidden="true">
              <span className="featured-dots">
                <i />
                <i />
                <i />
              </span>
              <span className="featured-path">kraftflix / system-overview</span>
              <span className="featured-live">
                <span className="live-dot" /> live
              </span>
            </div>
            <ArchitectureDiagram active={active} pinned={pinned} onHover={setHovered} onPin={setPinned} />
          </figure>
        </div>
      )}
    </article>
  );
}

/** A case-study card: the story on one side, an animated system map on the other. Alternate cards swap sides. */
function CaseStudy({ project, index, flipped, onOpen }) {
  const Icon = project.icon;
  const slug = slugify(project.name);
  const titleId = `case-${slug}-title`;
  const extraTech = project.tech.length - TECH_SHOWN;

  return (
    <article
      className={`card spotlight case reveal ${flipped ? 'is-flipped' : ''}`}
      style={{ '--tint': project.color }}
      aria-labelledby={titleId}
    >
      <div className="case-copy">
        <div className="case-top">
          <span className="case-index">{pad(index + 1)}</span>
          <span className="case-rule" aria-hidden="true" />
          <span className="case-cat">{project.category}</span>
        </div>

        <div className="case-head">
          <span className="case-icon" aria-hidden="true">
            <Icon />
          </span>
          <div>
            <h3 id={titleId} className="case-name">
              {project.name}
            </h3>
            <p className="case-tagline">{project.tagline}</p>
          </div>
        </div>

        <p className="case-summary">{project.summary}</p>

        {project.highlights && (
          <ul className="case-highlights">
            {project.highlights.map((h) => (
              <li key={h}>
                <LuCircleCheck aria-hidden="true" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        )}

        {project.stats && (
          <dl className="case-stats">
            {project.stats.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
        )}

        <ul className="case-tech" aria-label="Key technologies">
          {project.tech.slice(0, TECH_SHOWN).map((t) => (
            <li key={t} className="pill pill-mono">
              {t}
            </li>
          ))}
          {extraTech > 0 && (
            <li className="pill pill-mono case-more" aria-label={`and ${extraTech} more`}>
              +{extraTech}
            </li>
          )}
        </ul>

        <div className="case-actions">
          <button type="button" className="btn btn-ghost" onClick={(e) => onOpen(index, e)} aria-haspopup="dialog">
            Read the {project.name} case study <LuArrowUpRight aria-hidden="true" />
          </button>
        </div>
      </div>

      {project.system && (
        <div className="case-visual">
          <figure className="featured-window case-window">
            <div className="featured-window-bar" aria-hidden="true">
              <span className="featured-dots">
                <i />
                <i />
                <i />
              </span>
              <span className="featured-path">{slug} / system-overview</span>
              <span className="case-flow-tag">
                <i /> <span>request flow</span>
              </span>
            </div>
            <SystemDiagram id={slug} name={project.name} system={project.system} />
          </figure>
        </div>
      )}
    </article>
  );
}

function ProjectDrawer({ index, onNavigate, onClose }) {
  const project = projects[index];
  const Icon = project.icon;
  const [entered, setEntered] = useState(false);
  const panelRef = useRef(null);
  const closeRef = useRef(null);

  const requestClose = useCallback(() => {
    setEntered(false);
    setTimeout(onClose, 380);
  }, [onClose]);

  // Enter animation, scroll lock, initial focus
  useEffect(() => {
    const t = setTimeout(() => setEntered(true), 16);
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    document.body.style.paddingRight = scrollbar ? `${scrollbar}px` : '';
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      clearTimeout(t);
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
    };
  }, []);

  // Escape to close, arrow keys to navigate, keep Tab focus inside the dialog
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') requestClose();
      else if (e.key === 'ArrowRight') onNavigate(1);
      else if (e.key === 'ArrowLeft') onNavigate(-1);
      else if (e.key === 'Tab' && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])');
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [requestClose, onNavigate]);

  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return createPortal(
    <div className={`drawer-root ${entered ? 'is-open' : ''}`}>
      <div className="drawer-backdrop" onClick={requestClose} aria-hidden="true" />
      <aside
        className="drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
        ref={panelRef}
        style={{ '--tint': project.color }}
      >
        <header className="drawer-head">
          <span className="drawer-count">
            {pad(index + 1)} <span>/ {pad(projects.length)}</span>
          </span>
          <button type="button" className="icon-btn" onClick={requestClose} ref={closeRef} aria-label="Close project details">
            <LuX />
          </button>
        </header>

        <div className="drawer-body" key={index}>
          <div className="drawer-hero">
            <span className="drawer-icon" aria-hidden="true">
              <Icon />
            </span>
            <div>
              <span className="card-label">{project.category}</span>
              <h2 id="drawer-title" className="drawer-title">
                {project.name}
              </h2>
              <p className="drawer-tagline">{project.tagline}</p>
            </div>
          </div>

          <p className="drawer-metric">
            <LuZap aria-hidden="true" /> {project.metric}
          </p>

          <section className="drawer-section">
            <h3 className="card-label">Overview</h3>
            <p className="drawer-summary">{project.summary}</p>
          </section>

          {project.modules && (
            <section className="drawer-section">
              <h3 className="card-label">The platform</h3>
              <ul className="drawer-modules">
                {project.modules.map((m) => (
                  <li key={m.name}>
                    <strong>{m.name}</strong>
                    <span>{m.desc}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {project.architecture && (
            <section className="drawer-section">
              <h3 className="card-label">Architecture</h3>
              <ol className="drawer-arch" aria-label="Request flow">
                {project.architecture.map((step, i) => (
                  <li key={step}>
                    <span className="drawer-arch-step">{step}</span>
                    {i < project.architecture.length - 1 && <LuArrowRight className="drawer-arch-arrow" aria-hidden="true" />}
                  </li>
                ))}
              </ol>
              {project.architectureNote && <p className="drawer-arch-note">{project.architectureNote}</p>}
            </section>
          )}

          <section className="drawer-section">
            <h3 className="card-label">What I built</h3>
            <ul className="drawer-list">
              {project.details.map((d) => (
                <li key={d}>
                  <LuCircleCheck aria-hidden="true" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="drawer-section">
            <h3 className="card-label">Impact</h3>
            <ul className="drawer-impact">
              {project.impact.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </section>

          <section className="drawer-section">
            <h3 className="card-label">Tech stack</h3>
            <ul className="drawer-tech">
              {project.tech.map((t) => (
                <li key={t} className="pill pill-mono">
                  {t}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <footer className="drawer-foot">
          <button type="button" className="drawer-nav" onClick={() => onNavigate(-1)}>
            <LuArrowLeft aria-hidden="true" />
            <span>
              <small>Previous</small>
              {prev.name}
            </span>
          </button>
          <button type="button" className="drawer-nav is-next" onClick={() => onNavigate(1)}>
            <span>
              <small>Next</small>
              {next.name}
            </span>
            <LuArrowRight aria-hidden="true" />
          </button>
        </footer>
      </aside>
    </div>,
    document.body
  );
}

export default function Projects() {
  const [selected, setSelected] = useState(null);
  const triggerRef = useRef(null);

  const open = (i, e) => {
    triggerRef.current = e.currentTarget;
    setSelected(i);
  };

  const navigate = useCallback((dir) => {
    setSelected((i) => (i === null ? i : (i + dir + projects.length) % projects.length));
  }, []);

  const close = useCallback(() => {
    setSelected(null);
    triggerRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <section id="projects" className="section projects" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeading
          index="04"
          label="Projects"
          id="projects-title"
          title={
            <>
              Selected work &amp; <em>case studies</em>.
            </>
          }
          lede="Production platforms, freelance builds and full-stack projects, each mapped as a working system. Open any case study for the full story: what I built and the impact it had."
        />

        {featured && <FeaturedProject project={featured} index={featuredIndex} onOpen={open} />}

        {featured && (
          <div className="projects-subhead reveal">
            <span className="card-label">More case studies</span>
            <span className="projects-subhead-line" aria-hidden="true" />
            <span className="projects-subhead-count">{pad(others.length)} projects</span>
          </div>
        )}

        <div className="cases">
          {others.map(({ p, i }, j) => (
            <CaseStudy key={p.name} project={p} index={i} flipped={j % 2 === 1} onOpen={open} />
          ))}
        </div>
      </div>

      {selected !== null && <ProjectDrawer index={selected} onNavigate={navigate} onClose={close} />}
    </section>
  );
}
