import React from 'react';
import { channels, copy } from '../portfolio.ts';
import { Channel, EmptyChannel } from './Channel.tsx';
import MmFooter from './MmFooter.tsx';

// Adapted from Tobias Echenique’s MainMenu, with the MIT notice in public/licenses.
export default function MainMenu() {
  const entries = Object.entries(channels);

  return (
    <>
      <section className="dashboard wrap" aria-label="Portfolio dashboard">
        <nav aria-label="Portfolio channels">
          <ul className="channels" data-channel-grid>
            {entries.map(([name, channel]) => (
              <Channel key={name} name={name} channel={channel} />
            ))}
            {Array.from({ length: 12 - entries.length }, (_, index) => (
              <EmptyChannel key={index} />
            ))}
          </ul>
        </nav>
        <span
          className="console-hand"
          data-console-hand
          aria-hidden="true"
          hidden
        ></span>
        <MmFooter />
      </section>
      <section className="reading blog-preview" id="blog-preview" tabIndex={-1}>
        <h2>Blog</h2>
        <p>{copy.blog}</p>
        <a href="/#blog-channel">Back to channels</a>
      </section>
    </>
  );
}
