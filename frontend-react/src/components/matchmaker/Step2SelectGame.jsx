import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { playSquadSelectSound } from '../../utils/audio';

const GAMES = [
  { id: 'VALORANT', name: 'VALORANT', logo: '/assets/game-logo/VALO.png', tag: 'Tactical 5v5 FPS' },
  { id: 'Apex Legends', name: 'Apex Legends', logo: '/assets/game-logo/APEX Legends.png', tag: 'Battle Royale Trios' },
  { id: 'CS2', name: 'CS2', logo: '/assets/game-logo/CS2.png', tag: 'Defuse 5v5' },
  { id: 'Rainbow Six Siege', name: 'Rainbow Six', logo: '/assets/game-logo/Rainbow Six.png', tag: 'Siege & Breach' },
  { id: 'Call of Duty', name: 'Call of Duty', logo: '/assets/game-logo/COD.png', tag: 'Warzone & Resurgence' },
];

export default function Step2SelectGame({ selectedGame, onSelectGame, onContinue }) {
  return (
    <div className="onboardingStep">
      <div style={{ textAlign: 'center', marginBottom: '32px' }}>
        <h2 className="sectionTitle" style={{ marginBottom: '8px' }}>
          Choose your game
        </h2>
        <p className="sectionSubtitle">
          We will show you players of this game.
        </p>
      </div>

      <div className="gameSelectGrid" style={{ maxWidth: '1100px', margin: '0 auto' }}>
        {GAMES.map((game) => {
          const isSelected = selectedGame === game.id;
          return (
            <button
              key={game.id}
              type="button"
              aria-pressed={isSelected}
              className={`gameCardSelect ${isSelected ? 'selected' : ''}`}
              onClick={() => onSelectGame(game.id)}
            >
              <img src={game.logo} alt="" />
              <h3>{game.name}</h3>
              <span style={{
                color: isSelected ? 'var(--cyan)' : 'var(--text-muted)',
                fontSize: '12px',
                marginTop: '6px',
                fontWeight: 500,
              }}>
                {game.tag}
              </span>
              {isSelected && (
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  color: 'var(--cyan)',
                  fontSize: '12px',
                  fontWeight: 700,
                  marginTop: '12px',
                }}>
                  <CheckCircle2 size={14} /> Selected
                </div>
              )}
            </button>
          );
        })}
      </div>

      <div style={{ textAlign: 'center', marginTop: '40px' }}>
        <button
          type="button"
          className="primaryBtn largeBtn"
          onClick={() => {
            playSquadSelectSound();
            onContinue();
          }}
          style={{ padding: '14px 36px', fontSize: '15px' }}
        >
          Continue with {selectedGame} <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}
