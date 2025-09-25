'use client';

import { useState } from 'react';
import { useTheme } from '../components/ThemeProvider';
import { FrameContainer } from '../components/FrameContainer';
import { ResultCard } from '../components/ResultCard';
import { PredictionButton } from '../components/PredictionButton';

const themes = [
  { id: 'default', name: 'Default (Warm Social)', description: 'Dark teal with coral accents' },
  { id: 'celo', name: 'Celo', description: 'Black with yellow accents' },
  { id: 'solana', name: 'Solana', description: 'Dark purple with magenta accents' },
  { id: 'base', name: 'Base', description: 'Dark blue with Base blue accents' },
  { id: 'coinbase', name: 'Coinbase', description: 'Dark navy with Coinbase blue accents' },
] as const;

export default function ThemePreview() {
  const { theme, setTheme } = useTheme();
  const [betAmount, setBetAmount] = useState(10);

  const handlePlaceBet = async (prediction: 'yes' | 'no', amount: number) => {
    console.log(`Placed ${prediction} bet for ${amount} x402 tokens`);
  };

  return (
    <FrameContainer>
      <div className="space-y-6">
        {/* Theme Selector */}
        <div className="glass-card p-4">
          <h2 className="text-xl font-bold text-fg mb-4">Theme Preview</h2>
          <div className="grid grid-cols-1 gap-2">
            {themes.map((t) => (
              <button
                key={t.id}
                onClick={() => setTheme(t.id as any)}
                className={`
                  p-3 text-left rounded-theme-md transition-all duration-200
                  ${theme === t.id 
                    ? 'bg-primary text-white' 
                    : 'bg-surface text-fg hover:bg-opacity-80'
                  }
                `}
              >
                <div className="font-medium">{t.name}</div>
                <div className="text-sm opacity-75">{t.description}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Preview Components */}
        <ResultCard
          variant="live"
          currentPrice={3175.50}
          targetPrice={3000}
          totalYesVotes={156}
          totalNoVotes={89}
          totalStaked={2450}
          timeRemaining={Date.now() + (24 * 60 * 60 * 1000)}
        />

        <div className="grid grid-cols-1 gap-4">
          <PredictionButton
            variant="yes"
            onClick={handlePlaceBet}
          />
          <PredictionButton
            variant="no"
            onClick={handlePlaceBet}
          />
        </div>

        {/* Color Palette Display */}
        <div className="glass-card p-4">
          <h3 className="text-lg font-semibold text-fg mb-3">Color Palette</h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <div className="w-full h-8 bg-bg rounded border border-border"></div>
              <div className="text-xs text-muted">Background</div>
            </div>
            <div className="space-y-2">
              <div className="w-full h-8 bg-surface rounded border border-border"></div>
              <div className="text-xs text-muted">Surface</div>
            </div>
            <div className="space-y-2">
              <div className="w-full h-8 bg-primary rounded"></div>
              <div className="text-xs text-muted">Primary</div>
            </div>
            <div className="space-y-2">
              <div className="w-full h-8 bg-accent rounded"></div>
              <div className="text-xs text-muted">Accent</div>
            </div>
          </div>
        </div>
      </div>
    </FrameContainer>
  );
}
