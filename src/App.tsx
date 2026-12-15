import React from 'react';
import MainMenu from './components/MainMenu.tsx';
import { SoundSwitch } from './components/MmFooter.tsx';
import WorkExperienceView from './components/WorkExperienceView.tsx';
import { channels, copy, projects } from './portfolio.ts';

export type Page = 'home' | 'career' | 'projects';

function ChannelView({ page }: { page: Exclude<Page, 'home'> }) {
  const channel = channels[page];
  const career = page === 'career';
  return (
    <>
      <header className="channel-cover" data-channel={page}>
        {channel.image && (
          <img
            className="channel-image"
            src={channel.image.src}
            alt={channel.image.alt}
          />
        )}
        <div className="wrap cover-content">
          <h1>{channel.title}</h1>
          <p>{copy[page]}</p>
          <a
            className="cover-link"
            href={career ? '#experience' : '#project-list'}
          >
            {career ? 'View experience' : 'View sample projects'}
          </a>
        </div>
      </header>
      {career ? (
        <>
          <WorkExperienceView />
          <section className="reading interests" id="beyond-work" tabIndex={-1}>
            <h2>Hobbies</h2>
            <p>{copy.hobbies}</p>
          </section>
        </>
      ) : (
        <section className="reading" id="project-list" tabIndex={-1}>
          {[
            'personal-site',
            'edge-counter',
            'personal-assistant',
            'simulation-games',
          ].map((id) => (
            <div id={id} key={id} aria-hidden="true" />
          ))}
          <h2>Sample projects</h2>
          {projects.map((project) => (
            <article className="entry project-entry" key={project.title}>
              <div
                className="project-image"
                data-channel="projects"
                aria-hidden={project.image ? undefined : true}
              >
                {project.image && (
                  <img
                    className="channel-image"
                    src={project.image.src}
                    alt={project.image.alt}
                    loading="lazy"
                  />
                )}
              </div>
              <div>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
              </div>
            </article>
          ))}
        </section>
      )}
    </>
  );
}

export default function App({ page }: { page: Page }) {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="site-header wrap">
        {page === 'home' ? (
          <h1>Portfolio</h1>
        ) : (
          <a className="home-link" href="/">
            Home
          </a>
        )}
        <div className="header-meta">
          <span>Sample content</span>
          {page !== 'home' && <SoundSwitch />}
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        {page === 'home' ? <MainMenu /> : <ChannelView page={page} />}
      </main>
    </>
  );
}
