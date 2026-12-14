import React from 'react';

/**
 * Consistent heading block for each section.
 * `title` may contain an <em> for the serif accent word.
 */
export default function SectionHeading({ index, label, title, lede, id }) {
  return (
    <div className="section-head reveal">
      <span className="eyebrow">
        <span className="eyebrow-index">{index}</span> {label}
      </span>
      <h2 className="section-title" id={id}>
        {title}
      </h2>
      {lede && <p className="section-lede">{lede}</p>}
    </div>
  );
}
