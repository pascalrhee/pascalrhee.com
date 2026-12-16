import { useReducedMotion } from '../motion';
import { useState, useEffect } from 'react';
import { useMediaQuery } from 'react-responsive';
import ViewFooter from './ViewFooter';

const TechnologiesView = () => {
  const [animatedStep, setCurrentStep] = useState(0);
  const reducedMotion = useReducedMotion();
  const totalSteps = 21;
  const currentStep = reducedMotion ? totalSteps : animatedStep;

  // Verificar si la altura es menor a 715px
  const isShortScreen = useMediaQuery({ maxHeight: 750 });

  useEffect(() => {
    if (reducedMotion) return;
    const interval = 300;
    const displayTime = 1000;

    const intervalId = setInterval(
      () => {
        setCurrentStep((prevStep) => {
          if (prevStep < totalSteps) {
            return prevStep + 1;
          } else {
            return 0; // Reinicia la animación después del displayTime
          }
        });
      },
      currentStep === 0 ? displayTime : interval,
    ); // Reiniciar después del displayTime

    return () => clearInterval(intervalId);
  }, [currentStep, reducedMotion]);

  return (
    <div
      className={`flex min-h-screen w-full flex-col bg-blue-950 ${
        isShortScreen ? 'pt-2' : 'pt-10'
      }`}
    >
      <h1 className="sr-only">Skills</h1>
      <div
        className={`flex flex-col font-mono text-white ${
          isShortScreen ? 'md:text-[3vh] text-sm' : 'md:text-[2.1vw] text-xl'
        } gap-4 justify-center items-center`}
      >
        {/* Programing Languages and Tools */}
        <h2
          className={`text-center transition-opacity duration-700 ${
            currentStep >= 1 ? 'opacity-100' : 'opacity-0'
          }`}
        >
          Programming Languages and Tools:
        </h2>
        <div className="flex space-x-2">
          <span
            className={`${
              isShortScreen ? 'md:w-[8vh] w-8' : 'md:w-[4.5vw] w-10'
            } grid aspect-square shrink-0 place-content-center text-center text-[9px] leading-tight sm:text-xs transition-opacity duration-700 ${
              currentStep >= 2 ? 'opacity-100' : 'opacity-0'
            }`}
          >
            Lang. 1
          </span>
          <span
            className={`${
              isShortScreen ? 'md:w-[8vh] w-8' : 'md:w-[4.5vw] w-10'
            } grid aspect-square shrink-0 place-content-center text-center text-[9px] leading-tight sm:text-xs transition-opacity duration-700 ${
              currentStep >= 3 ? 'opacity-100' : 'opacity-0'
            }`}
          >
            Lang. 2
          </span>
          <span
            className={`${
              isShortScreen ? 'md:w-[8vh] w-8' : 'md:w-[4.5vw] w-10'
            } grid aspect-square shrink-0 place-content-center text-center text-[9px] leading-tight sm:text-xs transition-opacity duration-700 ${
              currentStep >= 4 ? 'opacity-100' : 'opacity-0'
            }`}
          >
            Lang. 3
          </span>
          <span
            className={`${
              isShortScreen ? 'md:w-[8vh] w-8' : 'md:w-[4.5vw] w-10'
            } grid aspect-square shrink-0 place-content-center text-center text-[9px] leading-tight sm:text-xs transition-opacity duration-700 ${
              currentStep >= 5 ? 'opacity-100' : 'opacity-0'
            }`}
          >
            Lang. 4
          </span>
          <span
            className={`${
              isShortScreen ? 'md:w-[8vh] w-8' : 'md:w-[4.5vw] w-10'
            } grid aspect-square shrink-0 place-content-center text-center text-[9px] leading-tight sm:text-xs transition-opacity duration-700 ${
              currentStep >= 6 ? 'opacity-100' : 'opacity-0'
            }`}
          >
            Lang. 5
          </span>
        </div>

        {/* Frameworks and Libraries */}
        <h2
          className={`text-center transition-opacity duration-700 ${
            currentStep >= 7 ? 'opacity-100' : 'opacity-0'
          }`}
        >
          Frameworks and Libraries:
        </h2>
        <div className="flex space-x-2">
          <span
            className={`${
              isShortScreen ? 'md:w-[8vh] w-8' : 'md:w-[4.5vw] w-10'
            } grid aspect-square shrink-0 place-content-center text-center text-[9px] leading-tight sm:text-xs transition-opacity duration-700 ${
              currentStep >= 8 ? 'opacity-100' : 'opacity-0'
            }`}
          >
            Lib. 1
          </span>
          <span
            className={`${
              isShortScreen ? 'md:w-[8vh] w-8' : 'md:w-[4.5vw] w-10'
            } grid aspect-square shrink-0 place-content-center text-center text-[9px] leading-tight sm:text-xs transition-opacity duration-700 ${
              currentStep >= 9 ? 'opacity-100' : 'opacity-0'
            }`}
          >
            Lib. 2
          </span>
          <span
            className={`${
              isShortScreen ? 'md:w-[8vh] w-8' : 'md:w-[4.5vw] w-10'
            } grid aspect-square shrink-0 place-content-center text-center text-[9px] leading-tight sm:text-xs transition-opacity duration-700 ${
              currentStep >= 10 ? 'opacity-100' : 'opacity-0'
            }`}
          >
            Lib. 3
          </span>
        </div>

        {/* Database Management Systems */}
        <h2
          className={`text-center transition-opacity duration-700 ${
            currentStep >= 11 ? 'opacity-100' : 'opacity-0'
          }`}
        >
          Database Management Systems:
        </h2>
        <div className="flex space-x-2">
          <span
            className={`${
              isShortScreen ? 'md:w-[8vh] w-8' : 'md:w-[4.5vw] w-10'
            } grid aspect-square shrink-0 place-content-center text-center text-[9px] leading-tight sm:text-xs transition-opacity duration-700 ${
              currentStep >= 12 ? 'opacity-100' : 'opacity-0'
            }`}
          >
            DB 1
          </span>
          <span
            className={`${
              isShortScreen ? 'md:w-[8vh] w-8' : 'md:w-[4.5vw] w-10'
            } grid aspect-square shrink-0 place-content-center text-center text-[9px] leading-tight sm:text-xs transition-opacity duration-700 ${
              currentStep >= 13 ? 'opacity-100' : 'opacity-0'
            }`}
          >
            DB 2
          </span>
        </div>

        {/* Other Tools */}
        <h2
          className={`text-center transition-opacity duration-700 ${
            currentStep >= 14 ? 'opacity-100' : 'opacity-0'
          }`}
        >
          Other Tools:
        </h2>
        <div className="flex space-x-2">
          <span
            className={`${
              isShortScreen ? 'md:w-[8vh] w-8' : 'md:w-[4.5vw] w-10'
            } grid aspect-square shrink-0 place-content-center text-center text-[9px] leading-tight sm:text-xs transition-opacity duration-700 ${
              currentStep >= 15 ? 'opacity-100' : 'opacity-0'
            }`}
          >
            Tool 1
          </span>
          <span
            className={`${
              isShortScreen ? 'md:w-[8vh] w-8' : 'md:w-[4.5vw] w-10'
            } grid aspect-square shrink-0 place-content-center text-center text-[9px] leading-tight sm:text-xs transition-opacity duration-700 ${
              currentStep >= 16 ? 'opacity-100' : 'opacity-0'
            }`}
          >
            Tool 2
          </span>
          <span
            className={`${
              isShortScreen ? 'md:w-[8vh] w-8' : 'md:w-[4.5vw] w-10'
            } grid aspect-square shrink-0 place-content-center text-center text-[9px] leading-tight sm:text-xs transition-opacity duration-700 ${
              currentStep >= 17 ? 'opacity-100' : 'opacity-0'
            }`}
          >
            Tool 3
          </span>
          <span
            className={`${
              isShortScreen ? 'md:w-[8vh] w-8' : 'md:w-[4.5vw] w-10'
            } grid aspect-square shrink-0 place-content-center text-center text-[9px] leading-tight sm:text-xs transition-opacity duration-700 ${
              currentStep >= 18 ? 'opacity-100' : 'opacity-0'
            }`}
          >
            Tool 4
          </span>
          <span
            className={`${
              isShortScreen ? 'md:w-[8vh] w-8' : 'md:w-[4.5vw] w-10'
            } grid aspect-square shrink-0 place-content-center text-center text-[9px] leading-tight sm:text-xs transition-opacity duration-700 ${
              currentStep >= 19 ? 'opacity-100' : 'opacity-0'
            }`}
          >
            Tool 5
          </span>
        </div>
      </div>
      <ViewFooter />
    </div>
  );
};

export default TechnologiesView;
