import React, { useState } from 'react';
import { matchmakerApi } from '../../api/matchmakerApi';
import { useAuth } from '../../context/AuthContext';
import { ArrowRight, ShieldCheck, Zap, MessageSquare, Compass } from 'lucide-react';

const QUESTIONS = [
  {
    id: 1,
    title: '1. The enemy team rushes your site. What do you do?',
    options: [
      { text: 'Rotate & Trade Information', role: 'Initiator', lead: 70, agg: 60, comm: 85, sense: 90 },
      { text: 'Swing Immediately for Entry Kill', role: 'Duelist', lead: 50, agg: 95, comm: 60, sense: 70 },
      { text: 'Smoke Chokepoint & Stall', role: 'Controller', lead: 80, agg: 40, comm: 90, sense: 95 },
      { text: 'Anchor Site & Set Defensive Traps', role: 'Sentinel', lead: 75, agg: 30, comm: 75, sense: 98 },
    ],
  },
  {
    id: 2,
    title: '2. How do you communicate in tense rounds?',
    options: [
      { text: 'IGL / Strategic Directing & Callouts', lead: 95, agg: 65, comm: 95, sense: 90, role: null },
      { text: 'Short, Precise Info Only', lead: 60, agg: 70, comm: 80, sense: 85, role: null },
      { text: 'High Energy & Team Hype', lead: 80, agg: 85, comm: 95, sense: 75, role: null },
    ],
  },
  {
    id: 3,
    title: '3. How do you spend your money?',
    options: [
      { text: 'Buy loadout for teammate before own weapon', lead: 85, agg: 50, comm: 90, sense: 88, role: null },
      { text: 'Coordinate mutual eco-buy with entire squad', lead: 90, agg: 60, comm: 92, sense: 92, role: null },
      { text: 'Prioritize max loadout for personal impact', lead: 65, agg: 90, comm: 70, sense: 78, role: null },
    ],
  },
  {
    id: 4,
    title: '4. You are the last one alive, 1v3. What now?',
    options: [
      { text: 'Thrive under pressure & play to win duels', lead: 75, agg: 95, comm: 80, sense: 85, role: null },
      { text: 'Fundamentals first, play methodical angles', lead: 80, agg: 60, comm: 85, sense: 96, role: null },
      { text: 'Save equipment / reset for next round', lead: 85, agg: 40, comm: 80, sense: 90, role: null },
    ],
  },
  {
    id: 5,
    title: '5. When do you usually play?',
    options: [
      { text: 'Evening Squad Grind (6 PM - 10 PM)', lead: 80, agg: 75, comm: 88, sense: 88, role: null },
      { text: 'Late Night Ranked Grind (10 PM - 3 AM)', lead: 70, agg: 85, comm: 85, sense: 90, role: null },
      { text: 'Weekend Tournaments & Scrims', lead: 85, agg: 80, comm: 90, sense: 92, role: null },
    ],
  },
];

export default function Step1GamerDNA({ onComplete }) {
  const { user } = useAuth();
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState(null);

  const chosen = QUESTIONS.filter((q) => q.id in selectedAnswers).map((q) => q.options[selectedAnswers[q.id]]);
  const isComplete = chosen.length === QUESTIONS.length;
  const average = (key) => (chosen.length ? Math.round(chosen.reduce((sum, opt) => sum + opt[key], 0) / chosen.length) : null);

  const role = chosen.find((opt) => opt.role)?.role;
  const traits = [
    { label: 'Leadership', value: average('lead'), icon: Compass, color: 'var(--cyan)' },
    { label: 'Aggression', value: average('agg'), icon: Zap, color: 'var(--rose)' },
    { label: 'Communication', value: average('comm'), icon: MessageSquare, color: 'var(--violet)' },
    { label: 'Game sense', value: average('sense'), icon: ShieldCheck, color: 'var(--emerald)' },
  ];

  const handleContinue = async () => {
    setSaving(true);
    setSaveError(null);

    const payload = {
      leadership: average('lead'),
      aggression: average('agg'),
      communication: average('comm'),
      game_sense: average('sense'),
      preferred_role: role,
    };

    try {
      await matchmakerApi.generateDNA(payload);
      onComplete(payload);
    } catch (err) {
      setSaveError(err.message || 'Could not save your Gamer DNA. Please try again.');
      setSaving(false);
    }
  };

  return (
    <div style={{ textAlign: 'left' }}>
      <div style={{ textAlign: 'center', marginBottom: '28px' }}>
        <h2 className="pageTitle">Your Gamer DNA™</h2>
        <p style={{ fontSize: '15px' }}>Five quick questions. We use your answers to find teammates who fit you.</p>
      </div>

      <div className="surveyLayout">
        <div className="glassCard" style={{ padding: '24px' }}>
          {QUESTIONS.map((q) => (
            <div key={q.id} role="group" aria-labelledby={`question-${q.id}`} style={{ marginBottom: '28px' }}>
              <h3 id={`question-${q.id}`} style={{ fontSize: '16px', fontWeight: 600, marginBottom: '12px' }}>{q.title}</h3>
              <div className="quizOptions">
                {q.options.map((opt, optIdx) => {
                  const isSelected = selectedAnswers[q.id] === optIdx;
                  return (
                    <button
                      key={opt.text}
                      type="button"
                      className={`quizBtn ${isSelected ? 'active' : ''}`}
                      aria-pressed={isSelected}
                      onClick={() => setSelectedAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                    >
                      <span>{opt.text}</span>
                      {opt.role && <span className="matchBadge">{opt.role}</span>}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          <button
            type="button"
            className="primaryBtn largeBtn fullWidth"
            onClick={handleContinue}
            disabled={saving || !isComplete}
          >
            <span>{saving ? 'Saving...' : isComplete ? 'Save and choose game' : `${chosen.length} of ${QUESTIONS.length} answered`}</span>
            {isComplete && <ArrowRight size={18} />}
          </button>
          {saveError && (
            <p role="alert" style={{ color: 'var(--rose)', fontSize: '14px', margin: '10px 0 0' }}>
              Not saved: {saveError}
            </p>
          )}
        </div>

        {/* LIVE PREVIEW */}
        <div className="glassCard surveyPreview" style={{ padding: '28px 24px' }}>
          <h3 style={{ fontSize: '20px', overflowWrap: 'anywhere' }}>{user?.gamer_tag || user?.username || 'Gamer'}</h3>
          <p style={{ fontSize: '14px', marginBottom: '22px' }}>
            {role ? `Suggested role: ${role}` : 'Your result builds up as you answer.'}
          </p>

          <div style={{ display: 'grid', gap: '16px' }}>
            {traits.map(({ label, value, icon: Icon, color }) => (
              <div key={label}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '14px', color: 'var(--text2)' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                    <Icon size={15} color={color} /> {label}
                  </span>
                  <strong style={{ color: 'var(--text)' }}>{value === null ? '—' : `${value}%`}</strong>
                </div>
                <div style={{ height: '6px', background: 'rgba(255, 255, 255, 0.08)', borderRadius: '3px', overflow: 'hidden' }}>
                  <div style={{ width: `${value ?? 0}%`, height: '100%', borderRadius: '3px', background: color, transition: 'width 0.3s ease' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
