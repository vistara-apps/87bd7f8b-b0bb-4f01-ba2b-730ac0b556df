'use client';

import { useState } from 'react';
import { Coins } from 'lucide-react';

interface TokenInputProps {
  variant: 'x402';
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  disabled?: boolean;
  className?: string;
}

export function TokenInput({
  variant,
  value,
  onChange,
  min = 1,
  max = 1000,
  disabled = false,
  className = ''
}: TokenInputProps) {
  const [focused, setFocused] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = Number(e.target.value);
    if (newValue >= min && newValue <= max) {
      onChange(newValue);
    }
  };

  const quickAmounts = [10, 25, 50, 100];

  return (
    <div className={`space-y-3 ${className}`}>
      <label className="block text-sm font-medium text-muted">
        Bet Amount ({variant} tokens)
      </label>
      
      <div className={`
        relative glass-card p-4 transition-all duration-200
        ${focused ? 'ring-2 ring-primary' : ''}
      `}>
        <div className="flex items-center gap-3">
          <Coins className="text-primary" size={20} />
          <input
            type="number"
            min={min}
            max={max}
            value={value}
            onChange={handleChange}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            disabled={disabled}
            className="flex-1 bg-transparent text-fg text-xl font-semibold focus:outline-none disabled:opacity-50"
            placeholder="Enter amount"
          />
          <span className="text-muted text-sm font-medium">
            {variant.toUpperCase()}
          </span>
        </div>
        
        <div className="flex items-center justify-between mt-3 text-xs text-muted">
          <span>Min: {min}</span>
          <span>Max: {max}</span>
        </div>
      </div>

      {/* Quick Amount Buttons */}
      <div className="grid grid-cols-4 gap-2">
        {quickAmounts.map((amount) => (
          <button
            key={amount}
            onClick={() => onChange(amount)}
            disabled={disabled}
            className={`
              px-3 py-2 text-sm font-medium rounded-theme-md transition-all duration-200
              ${value === amount 
                ? 'bg-primary text-white' 
                : 'bg-surface text-muted hover:bg-opacity-80'
              }
              disabled:opacity-50 disabled:cursor-not-allowed
            `}
          >
            {amount}
          </button>
        ))}
      </div>
    </div>
  );
}
