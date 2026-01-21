import { useState, useEffect } from 'react';
import Navbar from './components/Layout/Navbar';
import Footer from './components/Layout/Footer';
import CRTOverlay from './components/Layout/CRTOverlay';
import Hero from './components/Sections/Hero';
import About from './components/Sections/About';
import Experience from './components/Sections/Experience';
import Projects from './components/Sections/Projects';
import Contact from './components/Sections/Contact';
import ParticleBackground from './components/Effects/ParticleBackground';
import CursorTrail from './components/Effects/CursorTrail';
import ClickBurst from './components/Effects/ClickBurst';
import GameModal from './components/UI/GameModal';
import Snake from './components/Games/Snake';
import MemoryMatch from './components/Games/MemoryMatch';
import TypingGame from './components/Games/TypingGame';
import { useKonamiCode } from './hooks/useKonamiCode';
import './styles/global.css';

export default function App() {
  const [activeGame, setActiveGame] = useState(null);
  const [arcadeUnlocked, setArcadeUnlocked] = useState(false);
  const [showArcadeMenu, setShowArcadeMenu] = useState(false);

  const { isActivated: konamiActivated } = useKonamiCode(() => {
    setArcadeUnlocked(true);
    console.log('%c KONAMI CODE ACTIVATED! ', 'background: #00ff00; color: #0f0f23; font-size: 20px; font-weight: bold;');
    console.log('%c Arcade Mode Unlocked! ', 'background: #ffe66d; color: #0f0f23; font-size: 14px;');
  });

  useEffect(() => {
    // Console easter egg
    console.log(`
%c    ____  _          __   _       __     __       _ __
%c   / __ \\(_)  _____ / /  | |     / /__  / /_     (_) /____
%c  / /_/ / / / ___/ / /   | | /| / / _ \\/ __ \\   / / __/ _ \\
%c / ____/ / (__  ) / /    | |/ |/ /  __/ /_/ /  / / /_/  __/
%c/_/   /_/ /____/ /_/     |__/|__/\\___/_.___/  /_/\\__/\\___/
    `,
    'color: #00ff00',
    'color: #4ecdc4',
    'color: #ffe66d',
    'color: #ff6b6b',
    'color: #6b9eff'
    );
    console.log('%c Welcome, curious developer! ', 'background: #0f0f23; color: #00ff00; font-size: 14px; padding: 5px;');
    console.log('%c Try the Konami Code for a surprise... ', 'color: #888888; font-style: italic;');
  }, []);

  const games = [
    { id: 'snake', title: 'SNAKE', component: Snake },
    { id: 'memory', title: 'MEMORY MATCH', component: MemoryMatch },
    { id: 'typing', title: 'TYPING SPEED', component: TypingGame },
  ];

  const closeGame = () => setActiveGame(null);

  const handleArcadeClick = () => {
    setShowArcadeMenu(true);
  };

  const ActiveGameComponent = activeGame ? games.find(g => g.id === activeGame)?.component : null;

  return (
    <div className="app">
      <ParticleBackground />
      <CursorTrail />
      <ClickBurst />
      <CRTOverlay />

      <Navbar
        onArcadeClick={handleArcadeClick}
        arcadeUnlocked={arcadeUnlocked}
      />

      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Contact />
      </main>

      <Footer />

      {/* Arcade Menu Modal */}
      <GameModal
        isOpen={showArcadeMenu}
        onClose={() => setShowArcadeMenu(false)}
        title="ARCADE MODE"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {games.map((game) => (
            <button
              key={game.id}
              onClick={() => {
                setActiveGame(game.id);
                setShowArcadeMenu(false);
              }}
              style={{
                fontFamily: 'var(--font-pixel)',
                fontSize: '0.625rem',
                color: 'var(--color-primary)',
                background: 'transparent',
                border: '2px solid var(--color-primary)',
                padding: '12px 24px',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
              onMouseOver={(e) => {
                e.target.style.background = 'var(--color-primary)';
                e.target.style.color = 'var(--color-bg)';
              }}
              onMouseOut={(e) => {
                e.target.style.background = 'transparent';
                e.target.style.color = 'var(--color-primary)';
              }}
            >
              {game.title}
            </button>
          ))}
        </div>
      </GameModal>

      {/* Active Game Modal */}
      {activeGame && ActiveGameComponent && (
        <GameModal
          isOpen={true}
          onClose={closeGame}
          title={games.find(g => g.id === activeGame)?.title}
        >
          <ActiveGameComponent />
        </GameModal>
      )}
    </div>
  );
}
