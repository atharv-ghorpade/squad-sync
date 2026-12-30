import React, { useState, useEffect } from 'react';
import { matchmakerApi } from '../../api/matchmakerApi';
import StepIndicator from './StepIndicator';
import Step1GamerDNA from './Step1GamerDNA';
import Step2SelectGame from './Step2SelectGame';
import Step3AIDraft from './Step3AIDraft';

export default function MatchmakerDashboard({ onNavigateTab, onOpenChat }) {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedGame, setSelectedGame] = useState('VALORANT');
  const [isDnaSaved, setIsDnaSaved] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    // If the user already saved DNA, start at Step 2
    matchmakerApi.getDNA()
      .then(() => {
        setIsDnaSaved(true);
        setCurrentStep((step) => Math.max(step, 2));
      })
      .catch(() => {})
      .finally(() => setChecking(false));
  }, []);

  const handleDnaComplete = (profile) => {
    setIsDnaSaved(true);
    setCurrentStep(2);
  };

  const handleGameSelected = (gameId) => {
    setSelectedGame(gameId);
  };

  const handleGameConfirmed = () => {
    setCurrentStep(3);
  };

  if (checking) return null;

  return (
    <div style={{ width: '100%', maxWidth: '1200px', margin: '0 auto' }}>
      {/* STEP PROGRESS BAR */}
      <StepIndicator
        currentStep={currentStep}
        setStep={setCurrentStep}
        isDnaSaved={isDnaSaved}
      />

      {/* STEP 1: GAMER DNA */}
      {currentStep === 1 && (
        <Step1GamerDNA
          onComplete={handleDnaComplete}
        />
      )}

      {/* STEP 2: SELECT GAME */}
      {currentStep === 2 && (
        <Step2SelectGame
          selectedGame={selectedGame}
          onSelectGame={handleGameSelected}
          onContinue={handleGameConfirmed}
        />
      )}

      {/* STEP 3: DRAFT AND INVITE */}
      {currentStep === 3 && (
        <Step3AIDraft
          selectedGame={selectedGame}
          onNavigateTab={onNavigateTab}
          onOpenChat={onOpenChat}
        />
      )}
    </div>
  );
}
