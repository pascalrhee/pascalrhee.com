import React from 'react';
import { experience } from '../portfolio.ts';

// Adapts Tobias Echenique's WorkExperienceView.jsx under the MIT license.
// The date, timeline node, and experience card follow the upstream layout.
export default function WorkExperienceView() {
  return (
    <section className="reading experience" id="experience" tabIndex={-1}>
      <h2>Experience</h2>
      <ol className="entries">
        {experience.map((exp) => (
          <li className="entry" key={exp.title}>
            <p className="period">{exp.period}</p>
            <span className="timeline-node" aria-hidden="true"></span>
            <div className="experience-card">
              <h3>{exp.title}</h3>
              <p className="position">{exp.position}</p>
              <p>{exp.summary}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
