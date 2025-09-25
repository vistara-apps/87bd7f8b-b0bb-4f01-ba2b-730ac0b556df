'use client';

import { formatCurrency, formatTokenAmount, formatTimeRemaining } from '@/lib/utils';
import { Clock, Users, DollarSign, TrendingUp } from 'lucide-react';

interface ResultCardProps {
  variant: 'live' | 'final';
  currentPrice: number;
  targetPrice: number;
  totalYesVotes: number;
  totalNoVotes: number;
  totalStaked: number;
  timeRemaining?: number;
  winningOutcome?: 'yes' | 'no';
  className?: string;
}

export function ResultCard({
  variant,
  currentPrice,
  targetPrice,
  totalYesVotes,
  totalNoVotes,
  totalStaked,
  timeRemaining,
  winningOutcome,
  className = ''
}: ResultCardProps) {
  const totalVotes = totalYesVotes + totalNoVotes;
  const yesPercentage = totalVotes > 0 ? (totalYesVotes / totalVotes) * 100 : 0;
  const noPercentage = totalVotes > 0 ? (totalNoVotes / totalVotes) * 100 : 0;
  
  const isLive = variant === 'live';
  const priceAboveTarget = currentPrice > targetPrice;

  return (
    <div className={`glass-card p-6 space-y-6 ${className}`}>
      {/* Header */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-fg mb-2">
          ETH Prediction
        </h2>
        <p className="text-muted">
          Will ETH be above {formatCurrency(targetPrice)} tomorrow?
        </p>
      </div>

      {/* Current Price */}
      <div className="text-center">
        <div className="text-4xl font-bold text-fg mb-1">
          {formatCurrency(currentPrice)}
        </div>
        <div className={`flex items-center justify-center gap-1 text-sm ${
          priceAboveTarget ? 'text-primary' : 'text-accent'
        }`}>
          <TrendingUp size={16} />
          {isLive ? 'Live Price' : 'Final Price'}
        </div>
      </div>

      {/* Time Remaining */}
      {isLive && timeRemaining && (
        <div className="flex items-center justify-center gap-2 text-muted">
          <Clock size={16} />
          <span>{formatTimeRemaining(timeRemaining)}</span>
        </div>
      )}

      {/* Vote Distribution */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium text-muted">Vote Distribution</span>
          <span className="text-sm text-muted">{totalVotes} votes</span>
        </div>
        
        {/* Yes Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-primary font-medium">Yes</span>
            <span className="text-fg">{yesPercentage.toFixed(1)}%</span>
          </div>
          <div className="w-full bg-surface rounded-full h-3">
            <div 
              className="bg-primary h-3 rounded-full transition-all duration-300"
              style={{ width: `${yesPercentage}%` }}
            />
          </div>
        </div>

        {/* No Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-accent font-medium">No</span>
            <span className="text-fg">{noPercentage.toFixed(1)}%</span>
          </div>
          <div className="w-full bg-surface rounded-full h-3">
            <div 
              className="bg-accent h-3 rounded-full transition-all duration-300"
              style={{ width: `${noPercentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="text-center">
          <div className="flex items-center justify-center gap-1 text-muted mb-1">
            <Users size={16} />
            <span className="text-sm">Participants</span>
          </div>
          <div className="text-xl font-bold text-fg">{totalVotes}</div>
        </div>
        
        <div className="text-center">
          <div className="flex items-center justify-center gap-1 text-muted mb-1">
            <DollarSign size={16} />
            <span className="text-sm">Prize Pool</span>
          </div>
          <div className="text-xl font-bold text-fg">
            {formatTokenAmount(totalStaked)}
          </div>
        </div>
      </div>

      {/* Final Result */}
      {!isLive && winningOutcome && (
        <div className="text-center p-4 bg-surface rounded-theme-lg border border-border">
          <div className="text-lg font-semibold text-fg mb-1">
            Final Result
          </div>
          <div className={`text-2xl font-bold ${
            winningOutcome === 'yes' ? 'text-primary' : 'text-accent'
          }`}>
            {winningOutcome === 'yes' ? 'YES' : 'NO'} wins!
          </div>
        </div>
      )}
    </div>
  );
}
