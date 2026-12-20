import React from 'react';
import { skills, toolbox } from '../data/portfolio';
import SectionHeading from './SectionHeading';
import './Stack.css';

export default function Stack() {
  return (
    <section id="stack" className="section stack" aria-labelledby="stack-title">
      <div className="container">
        <SectionHeading
          index="02"
          label="Tech Stack"
          id="stack-title"
          title={
            <>
              The stack behind my <em>production</em> work.
            </>
          }
          lede="The core stack I build with every day, and where I’ve used each piece in production. The full toolbox is underneath."
        />

        <ul className="skills-grid">
          {skills.map(({ name, icon: Icon, color, note, usedIn }, i) => (
            <li key={name} className="skill-cell reveal" style={{ '--brand': color, '--delay': `${(i % 4) * 70}ms` }}>
              <div className="card spotlight skill">
                <div className="skill-top">
                  <span className="skill-icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <span className="skill-index" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="skill-name">{name}</h3>
                <p className="skill-note">{note}</p>
                <div className="skill-used">
                  <span className="skill-used-label">Used in</span>
                  <ul aria-label={`${name} used in`}>
                    {usedIn.map((place) => (
                      <li key={place}>{place}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="card toolbox reveal">
          {toolbox.map((group) => (
            <div className="toolbox-group" key={group.category}>
              <h4 className="card-label">{group.category}</h4>
              <ul className="toolbox-items">
                {group.items.map((item) => (
                  <li key={item} className="pill">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
