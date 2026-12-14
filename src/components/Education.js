import React from 'react';
import { LuGraduationCap, LuMapPin } from 'react-icons/lu';
import { education } from '../data/portfolio';
import SectionHeading from './SectionHeading';
import './Education.css';

export default function Education() {
  return (
    <section id="education" className="section education" aria-labelledby="education-title">
      <div className="container">
        <SectionHeading
          index="05"
          label="Education"
          id="education-title"
          title={
            <>
              The academic <em>foundation</em>.
            </>
          }
        />

        <ol className={`edu-list ${education.length === 1 ? 'is-single' : ''}`}>
          {education.map((e, i) => (
            <li key={e.degree} className={`edu reveal ${i === 0 ? 'is-latest' : ''}`} style={{ '--delay': `${i * 90}ms` }}>
              <span className="edu-dot" aria-hidden="true" />
              <article className="card spotlight edu-card">
                <div className="edu-top">
                  <span className="edu-icon" aria-hidden="true">
                    <LuGraduationCap />
                  </span>
                  <span className="edu-period">{e.period}</span>
                </div>
                <h3 className="edu-degree">{e.degree}</h3>
                <p className="edu-school">{e.school}</p>
                <div className="edu-foot">
                  <span className="edu-loc">
                    <LuMapPin aria-hidden="true" /> {e.location}
                  </span>
                  <span className="edu-score">
                    <small>GPA</small> {e.score}
                  </span>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
