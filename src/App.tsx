import { useEffect, useState } from 'react';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/layout/Hero';
import { Marquee } from './components/layout/Marquee';
import { Navbar } from './components/layout/Navbar';
import { RoomCompanion } from './components/layout/RoomCompanion';
import { AboutSection } from './components/sections/AboutSection';
import { BusStopSection } from './components/sections/BusStopSection';
import { CafeSection } from './components/sections/CafeSection';
import { CloudLabSection } from './components/sections/CloudLabSection';
import { ContactSection } from './components/sections/ContactSection';
import { EducationSection } from './components/sections/EducationSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { PlaySection } from './components/sections/PlaySection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { TravelSection } from './components/sections/TravelSection';
import { Sky3D } from './components/three/Sky3D';
import { ClickRipple } from './components/ui/ClickRipple';
import { CursorTrail } from './components/ui/CursorTrail';
import { useAmbientAudio } from './hooks/useAmbientAudio';

export function App() {
  const [night, setNight] = useState(() => localStorage.getItem('theme') === 'night');
  const { enabled: audioEnabled, toggle: toggleAudio, playChime } = useAmbientAudio();

  useEffect(() => {
    document.documentElement.dataset.theme = night ? 'night' : 'day';
    localStorage.setItem('theme', night ? 'night' : 'day');
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', night ? '#141438' : '#cfe6f7');
    }
  }, [night]);

  return (
    <>
      <Sky3D night={night} />
      <div className="grain" aria-hidden="true" />
      <CursorTrail />
      <ClickRipple />

      <Navbar
        night={night}
        onToggleTheme={() => {
          playChime(night ? 2 : 0);
          setNight((v) => !v);
        }}
        audioEnabled={audioEnabled}
        onToggleAudio={toggleAudio}
      />

      <main className="relative z-10">
        <Hero />
        <Marquee />
        <CafeSection />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <CloudLabSection />
        <PlaySection night={night} onScoreChime={() => playChime()} />
        <TravelSection />
        <EducationSection />
        <BusStopSection />
        <ContactSection />
      </main>

      <Footer />
      <RoomCompanion night={night} onToggleTheme={() => setNight((v) => !v)} />
    </>
  );
}

export default App;
