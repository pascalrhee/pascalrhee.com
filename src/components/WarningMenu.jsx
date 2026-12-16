import { useReducedMotion } from '../motion';
import { useState, useRef } from 'react';
import { IoWarningSharp } from 'react-icons/io5';
import { PiMouseLeftClickFill } from 'react-icons/pi';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { profileLinks } from '../profileLinks';
import { playCue } from '../sound';

const WarningMenu = () => {
  const [fadeOutBackground, setFadeOutBackground] = useState(false);
  const [starting, setStarting] = useState(false);
  const contentRef = useRef();
  const { contextSafe } = useGSAP({ scope: contentRef });
  const navigate = useNavigate();
  const reducedMotion = useReducedMotion();

  const handleClick = contextSafe(() => {
    setStarting(true);
    playCue('open');
    if (reducedMotion) {
      navigate('/main-menu');
      return;
    }
    gsap
      .timeline()
      .to(contentRef.current, { opacity: 0, duration: 0.5 })
      .call(
        () => {
          setFadeOutBackground(true);
          navigate('/main-menu');
        },
        [],
        '+=1',
      );
  });

  return (
    <div
      className={`flex min-h-screen w-full bg-black py-6 md:py-0 ${
        fadeOutBackground ? 'fade-out' : ''
      }`}
    >
      <div
        className="flex flex-col items-center justify-center w-full text-center"
        ref={contentRef}
      >
        <div className="flex items-center">
          <div className="text-6xl pl-2 md:pl-0 md:text-8xl text-yellow-400">
            <IoWarningSharp />
          </div>
          <h1 className="font-console font-black text-3xl md:text-5xl text-white md:ml-4">
            PORTFOLIO PREVIEW
          </h1>
        </div>
        <div className="flex items-center mt-24">
          <div className="font-console font-black text-xl md:text-3xl text-center text-white md:ml-4">
            [YOUR NAME] · [YOUR ROLE]
          </div>
        </div>
        <div className="flex items-center mt-4">
          <div className="font-console font-black text-xl md:text-3xl text-center text-white md:ml-4">
            [SHORT INTRODUCTION]
          </div>
        </div>
        <div className="flex items-center mt-24">
          <div className="font-console font-black text-xl md:text-3xl text-center text-white md:ml-4">
            [PORTFOLIO SUMMARY]
          </div>
        </div>
        <div className="flex items-center mt-4">
          <div className="font-console font-black text-xl md:text-3xl text-center text-white md:ml-4">
            FOR THE BEST EXPERIENCE, VIEW IT ON A DESKTOP.
          </div>
        </div>

        <div className="flex items-center mt-16">
          <div className="font-console font-black text-xl md:text-3xl text-center text-white md:ml-4">
            Profile link
          </div>
        </div>
        <div className="font-console font-black text-xl md:text-3xl text-center text-white md:ml-4">
          <a
            href={profileLinks.linkedIn}
            target="_blank"
            rel="noopener noreferrer"
            className="font-console font-black text-2xl text-blue-300 ml-4 hover:underline"
          >
            View LinkedIn profile
          </a>
        </div>

        <div className="flex items-center mt-16">
          <div className="font-console font-black text-xl md:text-3xl text-center text-white md:ml-4 animate-blink hover:underline focus-within:animate-none">
            <button type="button" disabled={starting} onClick={handleClick}>
              Click Here{' '}
              <span className="inline-flex items-center">
                <PiMouseLeftClickFill />
              </span>{' '}
              to continue
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WarningMenu;
