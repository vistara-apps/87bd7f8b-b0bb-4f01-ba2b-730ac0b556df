'use client';

import { useState } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface PredictionButtonProps {
  variant: 'yes' | 'no';
  disabled?: boolean;
  onClick: (prediction: 'yes' | 'no', amount: number) => void;
  className?: string;
}

export function PredictionButton({ 
  variant, 
  disabled = false, 
  onClick,
  className = '' 
}: PredictionButtonProps) {
  const [amount, setAmount] = useState(10);
  const [isLoading, setIsLoading] = useState(false);

  const handleClick = async () => {
    if (disabled || isLoading) return;
    
    setIsLoading(true);
    try {
      await onClick(variant, amount);
    } finally {
      setIsLoading(false);
    }
  };

  const isYes = variant === 'yes';
  const buttonClass = isYes 
    ? 'bg-primary hover:bg-opacity-90' 
    : 'bg-accent hover:bg-opacity-90';

  return (
    <div className={`space-y-3 ${className}`}>
      <div className="glass-card p-4">
        <label className="block text-sm font-medium text-muted mb-2">
          Bet Amount (x402 tokens)
        </label>
        <input
          type="number"
          min="1"
          max="1000"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          className="w-full px-3 py-2 bg-surface border border-border rounded-theme-md text-fg focus:outline-none focus:ring-2 focus:ring-primary"
          disabled={disabled || isLoading}
        />
      </div>
      
      <button
        onClick={handleClick}
        disabled={disabled || isLoading}
        className={`
          w-full px-6 py-4 text-white font-semibold rounded-theme-lg
          transition-all duration-200 shadow-lg hover:shadow-xl
          disabled:opacity-50 disabled:cursor-not-allowed
          flex items-center justify-center gap-2
          ${buttonClass}
        `}
      >
        {isLoading ? (
          <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" />
        ) : (
          <>
            {isYes ? <TrendingUp size={20} /> : <TrendingDown size={20} />}
            {isYes ? 'Yes' : 'No'} - {amount} x402
          </>
        )}
      </button>
    </div>
  );
}
