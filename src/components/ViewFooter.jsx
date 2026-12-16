import { Link } from 'react-router-dom';
import { useMediaQuery } from 'react-responsive';
import buttonFace from '../assets/svgs/start-button.svg';
import { playCue } from '../sound';

const ViewFooter = () => {
  const isMdOrLarger = useMediaQuery({ minHeight: 600 });
  const buttonClass = [
    'grid aspect-[560/162] w-48 max-w-[calc(50vw-0.75rem)] place-items-center rounded-full border-2 border-[#00C4FF] bg-contain bg-center bg-no-repeat font-console text-lg font-bold text-slate-700 md:text-2xl',
    isMdOrLarger ? 'md:w-96' : 'md:w-[50vh]',
  ].join(' ');
  const buttonStyle = { backgroundImage: 'url(' + buttonFace + ')' };

  return (
    <footer
      className={[
        'sticky bottom-0 z-30 mt-auto w-full flex justify-center items-center ec-striped-bg bg-gray-100 border-t-2 border-gray-700',
        isMdOrLarger ? 'md:py-[3.3vw]' : 'md:py-[4vh]',
        'py-8 md:gap-36 gap-2',
      ].join(' ')}
    >
      <Link
        to="/main-menu"
        className={buttonClass}
        style={buttonStyle}
        onClick={() => playCue('home')}
      >
        Menu
      </Link>
      <a
        href="/resume.txt"
        target="_blank"
        rel="noopener noreferrer"
        className={buttonClass}
        style={buttonStyle}
      >
        Résumé
      </a>
    </footer>
  );
};

export default ViewFooter;
