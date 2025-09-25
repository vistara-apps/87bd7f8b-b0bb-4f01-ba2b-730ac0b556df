'use client';

import { ReactNode } from 'react';

interface FrameContainerProps {
  variant?: 'default';
  children: ReactNode;
  className?: string;
}

export function FrameContainer({ 
  variant = 'default', 
  children, 
  className = '' 
}: FrameContainerProps) {
  return (
    <div className={`
      min-h-screen bg-bg text-fg
      ${className}
    `}>
      <div className="container mx-auto px-4 py-6 max-w-md">
        {children}
      </div>
    </div>
  );
}
