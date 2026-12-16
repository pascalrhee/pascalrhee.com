import { useReducedMotion } from '../motion';
import { useRef } from 'react';
import { useMediaQuery } from 'react-responsive';
import ViewFooter from './ViewFooter';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const AboutMe = () => {
  const avatarRef = useRef();
  const frameRef = useRef();
  const textRef = useRef();
  const startRef = useRef();

  const isTallerThan700 = useMediaQuery({ minHeight: 700 });
  const isTallerThan600 = useMediaQuery({ minHeight: 700 });

  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion) return;
      gsap.from(avatarRef.current, {
        opacity: 0,
        scale: 0,
        duration: 1,
        ease: 'elastic.out(1, 0.5)',
      });

      gsap.to(frameRef.current, {
        rotation: 360,
        repeat: -1,
        duration: 2,
        ease: 'linear',
        transformOrigin: '50% 50%',
      });

      gsap.from(textRef.current, {
        opacity: 0,
        y: 50,
        duration: 1,
        delay: 0.5,
        stagger: 0.3,
        ease: 'power2.out',
      });

      gsap.from(startRef.current, {
        opacity: 0.2,
        scale: 1.5,
        duration: 0.2,
        repeat: -1,
        yoyo: true,
        ease: 'power.out',
        delay: 0.8,
      });
    },
    { dependencies: [reducedMotion], revertOnUpdate: true },
  );

  return (
    <div className="flex flex-col h-screen w-full bg-orange-200">
      <h1 className="sr-only">About</h1>
      <div
        className={`flex flex-col flex-grow justify-center items-center p-4 sm:p-6 md:p-8 lg:p-12 bg-gradient-to-r from-orange-100 to-orange-200 rounded-lg shadow-lg h-full pb-20 sm:pb-36 ${isTallerThan600 ? 'md:pb-48 lg:pb-64' : 'md:pb-[30vh] lg:pb-[30vh]'}`}
      >
        {/* Marco giratorio y avatar */}
        <div className="relative mb-4 sm:mb-8 flex justify-center items-center">
          {/* Marco giratorio */}
          <div
            ref={frameRef}
            className={`absolute w-24 h-24 sm:w-32 sm:h-32 ${
              isTallerThan700
                ? 'md:w-[16vw] md:h-[16vw]'
                : 'md:w-[23vh] md:h-[23vh]'
            } rounded-full border-t-4 border-orange-600 flex justify-center items-center`}
          >
            {' '}
          </div>
          {/* Imagen estática dentro del marco */}
          <div
            className={[
              isTallerThan700 ? 'md:w-[14vw]' : 'md:w-[20vh]',
              'grid aspect-square w-16 place-items-center rounded-full bg-orange-50 font-bold text-orange-900 shadow-lg sm:w-24',
            ].join(' ')}
            ref={avatarRef}
          >
            Photo
          </div>
        </div>

        {/* Texto de presentación */}
        <div
          className="text-center font-serif font-semibold text-gray-700 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32"
          ref={textRef}
        >
          <p className="text-lg sm:text-xl md:text-[2vw] mb-2 sm:mb-4 md:mb-6 leading-relaxed">
            Hi! My name is{' '}
            <span className="text-orange-600 animate-pulse">[Your Name]</span>,
            and I’m based in [Location].
          </p>
          <p className="text-base sm:text-lg md:text-[1.5vw] mb-2 sm:mb-4 md:mb-6 leading-relaxed">
            My background is in{' '}
            <span className="text-blue-600">[Education or Field]</span>, and my
            current role is [Role].
          </p>
          <p className="text-base sm:text-lg md:text-[1.5vw] mb-2 sm:mb-4 md:mb-6 leading-relaxed">
            My work focuses on{' '}
            <span className="text-blue-600">[Skill or Specialty]</span> and{' '}
            <span className="text-blue-600">[Area of Interest]</span>.
          </p>
          <p className="text-base sm:text-lg md:text-[1.5vw] mb-2 sm:mb-4 md:mb-6 leading-relaxed">
            [Short personal introduction]
          </p>
          <p className="text-lg sm:text-xl md:text-[2vw] pt-3">
            <span
              className="text-slate-600 sm:text-2xl md:text-[2.8vw] font-console font-bold animate-pulse"
              ref={startRef}
            >
              Open Résumé for the placeholder.
            </span>{' '}
          </p>
        </div>
      </div>

      <div className="mt-auto">
        <ViewFooter />
      </div>
    </div>
  );
};

export default AboutMe;
