import EmptyChannel from './EmptyChannel';
import DiscChannel from './DiscChannel';
import BannerChannel from './BannerChannel';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import CodeChannel from './CodeChannel';
import TechnologiesChannel from './TechnologiesChannel';
import MmFooter from './MmFooter';
import MmFooterMobile from './MmFooterMobile';
import { useMediaQuery } from 'react-responsive';
import WorkExperienceChannel from './WorkExperienceChannel';
import SoundSwitch from './SoundSwitch';
import githubLogo from '../assets/svgs/github.svg';
import linkedInLogo from '../assets/svgs/linkedin.svg';
import { profileLinks } from '../profileLinks';
import { playCue } from '../sound';

function playTileHover(event) {
  const tile = event.target.closest('a[href]');
  const fromInsideTile =
    event.relatedTarget instanceof Node && tile?.contains(event.relatedTarget);
  if (event.pointerType === 'mouse' && tile && !fromInsideTile)
    playCue('focus', false);
}

function playTileFocus(event) {
  if (event.target.matches('a:focus-visible')) playCue('focus', false);
}

function playTileSelection(event) {
  if (
    !event.defaultPrevented &&
    event.button === 0 &&
    event.target.closest('a[href]')
  ) {
    playCue('open');
  }
}

export default function MainMenu() {
  const [fadeIn, setFadeIn] = useState(false);
  const isMdOrLarger = useMediaQuery({ minWidth: 768 });

  useEffect(() => {
    setFadeIn(true);
  }, []);

  return (
    <div
      className={`mm-striped-bg bg-gray-100 min-h-screen flex flex-col ${
        fadeIn ? 'fade-in' : ''
      }`}
    >
      <h1 className="sr-only">Portfolio menu</h1>
      <div className="flex-grow md:h-[100vh] md:overflow-auto md:pb-0 pb-20">
        <div
          className="md:flex flex-wrap xl:px-32 md:pt-4 p-3 pt-14 justify-center md:pb-24"
          onPointerOver={playTileHover}
          onFocus={playTileFocus}
          onClickCapture={playTileSelection}
        >
          <Link
            to={'/about-me'}
            aria-label="About"
            className="md:w-1/4 md:p-[0.4vh]"
          >
            <DiscChannel />
          </Link>
          <Link to={'/work-experience'} className="md:w-1/4 md:p-[0.4vh]">
            <WorkExperienceChannel />
          </Link>
          <Link
            to={'/technologies-view'}
            aria-label="Skills"
            className="md:w-1/4 md:p-[0.4vh]"
          >
            <TechnologiesChannel />
          </Link>
          <Link
            to={profileLinks.linkedIn}
            target="_blank"
            rel="noopener noreferrer"
            className="md:w-1/4 md:p-[0.4vh]"
          >
            <BannerChannel
              label="LinkedIn"
              legend="LinkedIn profile"
              backgroundColor="bg-[#0077b5]"
              image={linkedInLogo}
              animation="animate-pulse"
            />
          </Link>
          <Link
            to={profileLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="md:w-1/4 md:p-[0.4vh]"
          >
            <BannerChannel
              label="GitHub"
              legend="GitHub profile"
              backgroundColor="bg-[#24292e]"
              image={githubLogo}
              animation="animate-bounce"
            />
          </Link>
          <Link
            to="/links.txt"
            target="_blank"
            rel="noopener noreferrer"
            className="md:w-1/4 md:p-[0.4vh]"
          >
            <BannerChannel
              label="Project Link"
              legend="Featured project placeholder"
              backgroundColor="bg-blue-800"
            />
          </Link>
          <Link
            to="/links.txt"
            target="_blank"
            rel="noopener noreferrer"
            className="md:w-1/4 md:p-[0.4vh]"
          >
            <CodeChannel />
          </Link>
          {isMdOrLarger && (
            <>
              <div className="md:w-1/4 md:p-[0.4vh]">
                <EmptyChannel />
              </div>
              <div className="md:w-1/4 md:p-[0.4vh]">
                <EmptyChannel />
              </div>
              <div className="md:w-1/4 md:p-[0.4vh]">
                <EmptyChannel />
              </div>
              <div className="md:w-1/4 md:p-[0.4vh]">
                <EmptyChannel />
              </div>
              <div className="md:w-1/4 md:p-[0.4vh]">
                <EmptyChannel />
              </div>
            </>
          )}
        </div>
      </div>
      <div className="mt-auto">
        {isMdOrLarger ? <MmFooter /> : <MmFooterMobile />}
        <SoundSwitch />
      </div>
    </div>
  );
}
