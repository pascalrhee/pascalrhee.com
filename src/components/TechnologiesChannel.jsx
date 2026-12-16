import { useState, useEffect } from 'react';

const TechnologiesChannel = () => {
  const [showTooltip, setShowTooltip] = useState(false);
  const [hoverTimeout, setHoverTimeout] = useState(null);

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

  const skills = ['Skill 1', 'Skill 2', 'Skill 3', 'Skill 4', 'Skill 5'];
  const [currentSkillIndex, setCurrentSkillIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSkillIndex((prevIndex) => (prevIndex + 1) % skills.length);
    }, 1000); // Cambia de icono cada 2 segundos

    return () => clearInterval(interval); // Limpia el intervalo cuando el componente se desmonte
  }, [skills.length]);

  return (
    <div
      className="relative transparent-border hover:border-[#00c4ff] rounded-xl transition-border"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="bg-gray-200 flex items-center justify-center font-mono rounded-lg w-full h-full overflow-hidden channel-height">
        <span
          className="text-xl md:text-[2vw] font-bold text-gray-800"
          aria-hidden="true"
        >
          {skills[currentSkillIndex]}
        </span>
      </div>

      {/* Tooltip */}
      {showTooltip && (
        <div className="font-console absolute z-10 left-1/2 transform -translate-x-1/2 mt-2 px-24 py-2 bg-white text-black rounded-full text-xl border-2 border-gray-300 shadow-xl whitespace-nowrap">
          <p>Skills placeholder</p>
        </div>
      )}
    </div>
  );
};

export default TechnologiesChannel;
