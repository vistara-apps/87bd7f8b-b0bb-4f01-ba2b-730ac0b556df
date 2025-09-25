'use client';

import { useState, useEffect } from 'react';
import { ResultCard } from './ResultCard';
import { PredictionButton } from './PredictionButton';
import { MOCK_POLL_DATA, MOCK_USER_STATS } from '@/lib/constants';
import { formatTokenAmount } from '@/lib/utils';
import { Trophy, Target, Zap } from 'lucide-react';

export function Dashboard() {
  const [pollData, setPollData] = useState(MOCK_POLL_DATA);
  const [userStats, setUserStats] = useState(MOCK_USER_STATS);
  const [userBet, setUserBet] = useState<{ prediction: 'yes' | 'no'; amount: number } | null>(null);

  const handlePlaceBet = async (prediction: 'yes' | 'no', amount: number) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setUserBet({ prediction, amount });
    
    // Update poll data
    setPollData(prev => ({
      ...prev,
      totalYesVotes: prev.totalYesVotes + (prediction === 'yes' ? 1 : 0),
      totalNoVotes: prev.totalNoVotes + (prediction === 'no' ? 1 : 0),
      totalStaked: prev.totalStaked + amount,
    }));

    // Update user stats
    setUserStats(prev => ({
      ...prev,
      totalBetsPlaced: prev.totalBetsPlaced + 1,
    }));
  };

  const timeRemaining = pollData.predictionCutoffTimestamp - Date.now();
  const hasActiveBet = userBet !== null;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-fg">ETH Predictor</h1>
        <p className="text-muted">Bet on ETH price tomorrow, win with the crowd</p>
      </div>

      {/* User Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="metric-card text-center">
          <div className="flex items-center justify-center gap-1 text-muted mb-1">
            <Target size={16} />
          </div>
          <div className="text-lg font-bold text-fg">{userStats.totalBetsPlaced}</div>
          <div className="text-xs text-muted">Bets</div>
        </div>
        
        <div className="metric-card text-center">
          <div className="flex items-center justify-center gap-1 text-muted mb-1">
            <Trophy size={16} />
          </div>
          <div className="text-lg font-bold text-fg">{userStats.winRate}%</div>
          <div className="text-xs text-muted">Win Rate</div>
        </div>
        
        <div className="metric-card text-center">
          <div className="flex items-center justify-center gap-1 text-muted mb-1">
            <Zap size={16} />
          </div>
          <div className="text-lg font-bold text-fg">{userStats.currentStreak}</div>
          <div className="text-xs text-muted">Streak</div>
        </div>
      </div>

      {/* Main Result Card */}
      <ResultCard
        variant="live"
        currentPrice={pollData.currentPrice || 0}
        targetPrice={pollData.targetPrice}
        totalYesVotes={pollData.totalYesVotes}
        totalNoVotes={pollData.totalNoVotes}
        totalStaked={pollData.totalStaked}
        timeRemaining={timeRemaining}
      />

      {/* Current Bet Display */}
      {hasActiveBet && (
        <div className="glass-card p-4 border-l-4 border-l-primary">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-muted">Your Prediction</div>
              <div className="text-lg font-semibold text-fg">
                {userBet.prediction.toUpperCase()} - {formatTokenAmount(userBet.amount)} x402
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm text-muted">Potential Payout</div>
              <div className="text-lg font-semibold text-primary">
                {formatTokenAmount(userBet.amount * 1.8)} x402
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Prediction Buttons */}
      {!hasActiveBet && timeRemaining > 0 && (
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
      )}

      {/* Betting Closed Message */}
      {timeRemaining <= 0 && (
        <div className="glass-card p-6 text-center">
          <h3 className="text-xl font-semibold text-fg mb-2">Betting Closed</h3>
          <p className="text-muted">
            The prediction period has ended. Results will be available shortly.
          </p>
        </div>
      )}
    </div>
  );
}
