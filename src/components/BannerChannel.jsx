import { useState } from 'react';
import PropTypes from 'prop-types';

const BannerChannel = ({
  label,
  legend,
  backgroundColor,
  image,
  animation = '',
}) => {
  const [showTooltip, setShowTooltip] = useState(false);
  const [hoverTimeout, setHoverTimeout] = useState(null);

  const handleMouseEnter = () => {
    const timeoutId = setTimeout(() => {
      setShowTooltip(true);
    }, 250); // Esperar 250ms antes de mostrar el tooltip
    setHoverTimeout(timeoutId);
  };

  const handleMouseLeave = () => {
    clearTimeout(hoverTimeout);
    setShowTooltip(false);
  };

  return (
    <div
      className="relative transparent-border hover:border-[#00c4ff] rounded-xl transition-border"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className={`${backgroundColor} rounded-lg w-full h-full overflow-hidden channel-height flex justify-center items-center`}
      >
        {image ? (
          <img
            src={image}
            alt={label}
            className={[
              'object-cover md:w-[5vw] w-24 motion-reduce:animate-none',
              animation,
            ].join(' ')}
          />
        ) : (
          <span className="text-center text-xl md:text-[2vw] font-bold px-2 text-white">
            {label}
          </span>
        )}
      </div>

      {/* Tooltip */}
      {showTooltip && (
        <div
          aria-hidden="true"
          className="font-console absolute z-10 left-1/2 transform -translate-x-1/2 mt-2 px-24 py-2 bg-white text-black rounded-full text-xl border-2 border-gray-300 shadow-xl whitespace-nowrap"
        >
          {legend}
        </div>
      )}
    </div>
  );
};
BannerChannel.propTypes = {
  label: PropTypes.string.isRequired,
  backgroundColor: PropTypes.string.isRequired,
  legend: PropTypes.string.isRequired,
  image: PropTypes.string,
  animation: PropTypes.string,
};

export default BannerChannel;
