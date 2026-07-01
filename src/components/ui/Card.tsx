import React from 'react';
import { cn } from './Button';

export const Card = ({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) => {
  return (
    <div className={cn("bg-white rounded-2xl border-2 border-gray-200 shadow-button p-4", className)} {...props}>
      {children}
    </div>
  );
}
