import { useReducedMotion } from '../motion';
import { useState, useRef } from 'react';
import { RiDiscFill } from 'react-icons/ri';
import { useMediaQuery } from 'react-responsive';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const DiscChannel = () => {
  const [showTooltip, setShowTooltip] = useState(false);
  const [hoverTimeout, setHoverTimeout] = useState(null);
  const frameRef = useRef();

  const isMdOrLarger = useMediaQuery({ minWidth: 768 });
  const isTallerThan800 = useMediaQuery({ minHeight: 800 });

  const handleMouseEnter = () => {
    const timeoutId = setTimeout(() => {
      setShowTooltip(true);
    }, 250);
    setHoverTimeout(timeoutId);
  };

  const handleMouseLeave = () => {
    clearTimeout(hoverTimeout);
    setShowTooltip(false);
  };

  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion) return;
      if (!frameRef.current) return;

      gsap.to(frameRef.current, {
        rotation: 360,
        repeat: -1,
        duration: 2,
        ease: 'linear',
        transformOrigin: '50% 50%',
      });
    },
    { dependencies: [reducedMotion], revertOnUpdate: true },
  );

  return (
    <>
      <div
        className="relative z-10 bg-orange-200 rounded-xl transparent-border hover:border-[#00c4ff] transition-border channel-height mt-1 flex flex-col items-center justify-center"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {/* Coloco el ícono del disco dentro del contenedor y detrás del fondo naranja */}
        <RiDiscFill
          size={isMdOrLarger ? '7.6vw' : '150'}
          className={`text-gray-400 absolute z-0 animate-spin ${
            isMdOrLarger
              ? 'md:ml-[-18.5vw] md:mt-[0.2vw]'
              : 'top-[-50px] left-auto'
          }`}
          style={{ zIndex: 1 }} // Asegurar que esté detrás del contenido
        />

        {/* Fondo naranja */}
        <div className="absolute inset-0 bg-orange-200 rounded-xl z-10"></div>

        <div className="flex flex-col z-20 items-center overflow-hidden">
          {/* Marco giratorio */}
          {!isTallerThan800 && (
            <div
              ref={frameRef}
              className={`absolute md:w-[7.3vw] md:h-[7.3vw] w-24 h-24
                        rounded-full border-t-4 border-orange-600 flex justify-center items-center`}
            >
              {' '}
            </div>
          )}
          <span className="relative z-30 grid aspect-square w-20 place-items-center rounded-full bg-orange-100 font-bold text-orange-950 shadow-lg md:w-[6.5vw]">
            About
          </span>

          {/* Show the name on taller displays. */}
          {isTallerThan800 && (
            <p className="font-serif font-bold md:text-base lg:text-base xl:text-xl text-lg text-center items-center justify-center mt-4 bg-white md:px-[3vw] px-5 rounded-full shadow-md z-30">
              Your Name
            </p>
          )}
        </div>

        {/* Tooltip */}
        {showTooltip && (
          <div className="font-console absolute z-20 top-full mt-2 left-1/2 transform -translate-x-1/2 px-24 py-2 bg-white text-black rounded-full text-xl border-2 border-gray-300 shadow-xl whitespace-nowrap">
            <p>About Me</p>
          </div>
        )}
      </div>
    </>
  );
};

export default DiscChannel;
