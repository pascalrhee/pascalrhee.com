import { useEffect, useRef } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import MainMenu from './components/MainMenu';
import WarningMenu from './components/WarningMenu';
import AboutMe from './components/AboutMe';
import TechnologiesView from './components/TechnologiesView';
import WorkExperienceView from './components/WorkExperienceView';

function App() {
  const { pathname } = useLocation();
  const previousPath = useRef(pathname);

  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    document.getElementById('main').focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <Routes>
      <Route path="/main-menu" element={<MainMenu />} />
      <Route path="/" element={<WarningMenu />} />
      <Route path="/about-me" element={<AboutMe />} />
      <Route path="/technologies-view" element={<TechnologiesView />} />
      <Route path="/work-experience" element={<WorkExperienceView />} />
    </Routes>
  );
}

export default App;
