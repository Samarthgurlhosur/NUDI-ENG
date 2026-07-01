import React from 'react';
import { cn } from './Button';

interface ProgressBarProps {
  progress: number;
  className?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ progress, className }) => {
  return (
    <div className={cn("h-4 w-full bg-gray-200 rounded-full overflow-hidden", className)}>
      <div 
        className="h-full bg-[var(--color-primary)] transition-all duration-500 ease-out rounded-full relative"
        style={{ width: `${Math.max(0, Math.min(100, progress))}%` }}
      >
        <div className="absolute top-1 left-2 right-2 h-1 bg-white/30 rounded-full" />
      </div>
    </div>
  );
};
