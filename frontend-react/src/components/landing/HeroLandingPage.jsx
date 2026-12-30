import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Dna, Shield, Users, ArrowRight, Crosshair } from 'lucide-react';
import logoImg from '../../assets/logo.png';

const GAMES = [
  { id: 'VALORANT', name: 'VALORANT', logo: '/assets/game-logo/VALO.png', tag: 'Tactical 5v5' },
  { id: 'Apex Legends', name: 'Apex Legends', logo: '/assets/game-logo/APEX Legends.png', tag: 'Battle royale' },
  { id: 'CS2', name: 'Counter-Strike 2', logo: '/assets/game-logo/CS2.png', tag: 'Tactical 5v5' },
  { id: 'Rainbow Six Siege', name: 'Rainbow Six Siege', logo: '/assets/game-logo/Rainbow Six.png', tag: 'Tactical 5v5' },
  { id: 'Call of Duty', name: 'Call of Duty', logo: '/assets/game-logo/COD.png', tag: 'FPS and Warzone' },
];

const STEPS = [
  { title: 'Answer 5 questions', desc: 'Your answers become your Gamer DNA: how you lead, communicate and play.' },
  { title: 'Pick your game', desc: 'See players of that game, each with a match score.' },
  { title: 'Draft and invite', desc: 'Pick up to four teammates. They join once they accept.' },
];

const FEATURES = [
  {
    icon: <Dna size={24} color="#22d3ee" />,
    title: 'Gamer DNA™',
    desc: 'A short survey scores your leadership, aggression, communication and game sense, and suggests a role that fits you.',
  },
  {
    icon: <Users size={24} color="#8b5cf6" />,
    title: 'Squads with chat',
    desc: 'Build a squad of up to five, see how well you fit together, and plan your next game in squad chat.',
  },
  {
    icon: <Shield size={24} color="#10b981" />,
    title: 'You choose who you play with',
    desc: 'Nobody is added to a squad without accepting, and you can report players who behave badly.',
  },
];


export default function HeroLandingPage({ onGetStarted }) {
  const { isAuthenticated, openRegisterModal } = useAuth();
  const glowRef = useRef(null);

  // Interactive Draggable Controller State
  const [controllerDrag, setControllerDrag] = useState({ x: 0, y: 0 });
  const [isDraggingController, setIsDraggingController] = useState(false);
  const dragOriginRef = useRef({ startX: 0, startY: 0, initX: 0, initY: 0 });

  const handleControllerMouseDown = (e) => {
    if (e.button !== 0) return; // left click only
    setIsDraggingController(true);
    dragOriginRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      initX: controllerDrag.x,
      initY: controllerDrag.y,
    };
    e.preventDefault();
  };

  const handleControllerTouchStart = (e) => {
    if (e.touches.length !== 1) return;
    const touch = e.touches[0];
    setIsDraggingController(true);
    dragOriginRef.current = {
      startX: touch.clientX,
      startY: touch.clientY,
      initX: controllerDrag.x,
      initY: controllerDrag.y,
    };
  };

  useEffect(() => {
    if (!isDraggingController) return;

    const handleMouseMove = (e) => {
      const dx = e.clientX - dragOriginRef.current.startX;
      const dy = e.clientY - dragOriginRef.current.startY;
      setControllerDrag({
        x: dragOriginRef.current.initX + dx,
        y: dragOriginRef.current.initY + dy,
      });
    };

    const handleTouchMove = (e) => {
      if (e.touches.length !== 1) return;
      const touch = e.touches[0];
      const dx = touch.clientX - dragOriginRef.current.startX;
      const dy = touch.clientY - dragOriginRef.current.startY;
      setControllerDrag({
        x: dragOriginRef.current.initX + dx,
        y: dragOriginRef.current.initY + dy,
      });
    };

    const handleMouseUp = () => {
      setIsDraggingController(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('touchmove', handleTouchMove, { passive: false });
    window.addEventListener('touchend', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDraggingController]);

  // Ambient cursor glow tracker
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!glowRef.current) return;
      glowRef.current.style.left = `${e.clientX}px`;
      glowRef.current.style.top = `${e.clientY}px`;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleActionClick = () => {
    if (isAuthenticated) {
      if (onGetStarted) onGetStarted();
    } else {
      openRegisterModal();
    }
  };

  const scrollToGames = () => {
    const el = document.getElementById('games');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div style={{ position: 'relative', width: '100%', overflowX: 'hidden' }}>
      {/* CURSOR GLOW */}
      <div
        className="cursorGlow"
        ref={glowRef}
        style={{ left: '-200px', top: '-200px' }}
      />

      {/* =========================================
          HERO SECTION
      ========================================= */}
      <section id="hero" className="hero">
        <div className="heroInner">
          {/* HERO LEFT COLUMN */}
          <div className="heroContent">
            {/* MAIN HEADLINE */}
            <h1>
              DOMINATE<br />
              EVERY LOBBY.<br />
              <span>FIND YOUR SQUAD.</span>
            </h1>

            {/* HERO BODY TEXT */}
            <p className="heroText">
              SquadSync matches you with teammates who fit the way you play. Answer five questions, pick your game, and invite the players you like.
            </p>

            {/* HERO BUTTONS */}
            <div className="heroButtons">
              <button
                type="button"
                className="primaryBtn largeBtn"
                id="heroGetStartedBtn"
                onClick={handleActionClick}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}
              >
                <span>{isAuthenticated ? 'Find teammates' : 'Create free account'}</span>
                <ArrowRight size={18} />
              </button>

              <button
                type="button"
                className="glassBtn largeBtn"
                onClick={scrollToGames}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
              >
                <Crosshair size={16} color="var(--cyan)" />
                <span>See supported games</span>
              </button>
            </div>

          </div>

          {/* HERO RIGHT (FLOATING CONTROLLER & HOW IT WORKS CARD) */}
          <div className="heroRight">
            {/* FLOATING & DRAGGABLE CONTROLLER */}
            <div 
              className="controllerFloat"
              onMouseDown={handleControllerMouseDown}
              onTouchStart={handleControllerTouchStart}
              style={{
                transform: `translate(${controllerDrag.x}px, ${controllerDrag.y}px) ${isDraggingController ? 'scale(1.08) rotate(3deg)' : ''}`,
                cursor: isDraggingController ? 'grabbing' : 'grab',
                animation: isDraggingController || controllerDrag.x !== 0 || controllerDrag.y !== 0 ? 'none' : undefined,
                pointerEvents: 'auto',
                userSelect: 'none',
                zIndex: 100,
                transition: isDraggingController ? 'none' : 'transform 0.15s ease-out',
              }}
              title="Click & drag the controller anywhere!"
            >
              <img 
                src="/assets/Controller.png" 
                alt="Squad Sync Controller" 
                draggable={false}
                style={{ userSelect: 'none', pointerEvents: 'none', width: '100%', height: 'auto', display: 'block' }}
              />
            </div>

            {/* HOW IT WORKS */}
            <div className="previewCard glassCard">
              <h2 style={{ fontSize: '20px', margin: '0 0 18px' }}>How it works</h2>
              <ol style={{ listStyle: 'none', display: 'grid', gap: '18px' }}>
                {STEPS.map((step, idx) => (
                  <li key={step.title} style={{ display: 'flex', gap: '14px' }}>
                    <span style={{
                      flexShrink: 0,
                      width: '30px',
                      height: '30px',
                      borderRadius: '10px',
                      display: 'grid',
                      placeItems: 'center',
                      background: 'rgba(34, 211, 238, 0.12)',
                      color: 'var(--cyan)',
                      fontFamily: 'var(--font-heading)',
                      fontWeight: 700,
                    }}>
                      {idx + 1}
                    </span>
                    <div>
                      <strong style={{ display: 'block', fontSize: '15px' }}>{step.title}</strong>
                      <span style={{ fontSize: '14px', color: 'var(--text2)' }}>{step.desc}</span>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          SUPPORTED GAMES SECTION
      ========================================= */}
      <section id="games" style={{ maxWidth: '1400px', margin: '0 auto', padding: '60px 24px', textAlign: 'center' }}>
        <h2 className="sectionTitle">Supported games</h2>
        <p className="sectionSubtitle">Find teammates for the games you already play.</p>

        <div className="gameScroller">
          {GAMES.map((game) => (
            <button
              key={game.id}
              type="button"
              className="game glassCard"
              onClick={handleActionClick}
            >
              <div className="gameIcon">
                <img src={game.logo} alt="" />
              </div>
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontSize: '16px', fontWeight: 700, color: '#fff' }}>{game.name}</div>
                <div style={{ fontSize: '12px', color: 'var(--cyan)', fontWeight: 500 }}>{game.tag}</div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* =========================================
          FEATURES SECTION (WHY SQUAD SYNC?)
      ========================================= */}
      <section id="features" style={{ maxWidth: '1400px', margin: '0 auto', padding: '60px 24px' }}>
        <h2 className="sectionTitle">Why SquadSync?</h2>
        <p className="sectionSubtitle">For players who are tired of random teammates.</p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
          gap: '24px',
          marginTop: '36px',
        }}>
          {FEATURES.map((feat, idx) => (
            <div 
              key={idx}
              className="glassCard"
              style={{
                padding: '32px 28px',
                borderRadius: '20px',
                background: 'rgba(13, 19, 33, 0.85)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
                textAlign: 'left',
              }}
            >
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '14px',
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                {feat.icon}
              </div>
              <h3 style={{ fontSize: '20px', color: '#ffffff', margin: 0, fontFamily: "'Space Grotesk', sans-serif" }}>
                {feat.title}
              </h3>
              <p style={{ fontSize: '14px', color: '#94a3b8', lineHeight: 1.7, margin: 0 }}>
                {feat.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================
          CALL TO ACTION (CTA)
      ========================================= */}
      <section className="cta" style={{ maxWidth: '1400px', margin: '0 auto', padding: '60px 24px' }}>
        <div className="glassCard ctaBox" style={{ textAlign: 'center', padding: '60px 32px', borderRadius: '24px' }}>
          <h2 style={{ fontSize: '38px', marginBottom: '14px', color: '#fff', fontFamily: "'Space Grotesk', sans-serif" }}>
            Ready to build your squad?
          </h2>
          <p style={{ maxWidth: '600px', margin: '0 auto 28px', color: '#94a3b8', fontSize: '16px' }}>
            Create a free account and answer five quick questions to start.
          </p>
          <button
            type="button"
            className="primaryBtn largeBtn"
            onClick={handleActionClick}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', padding: '16px 36px' }}
          >
            <span>{isAuthenticated ? 'Find teammates' : 'Create free account'}</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </section>

      {/* =========================================
          FOOTER
      ========================================= */}
      <footer>
        <div className="footerLogo" style={{ display: 'inline-flex', alignItems: 'center', gap: '12px' }}>
          <img 
            src={logoImg} 
            alt="SquadSync Logo" 
            style={{ 
              height: '36px', 
              width: 'auto', 
              objectFit: 'contain',
              filter: 'drop-shadow(0 0 14px rgba(34, 211, 238, 0.45))' 
            }} 
          />
          <span style={{ fontSize: '20px', fontWeight: 700, fontFamily: "'Space Grotesk', sans-serif" }}>
            Squad<span style={{ color: 'var(--cyan)' }}>Sync</span>
          </span>
        </div>
        <div className="footerLinks">
          <a href="#hero">Overview</a>
          <a href="#games">Games</a>
          <a href="#features">Features</a>
        </div>
        <p>© 2026 SquadSync</p>
      </footer>
    </div>
  );
}
