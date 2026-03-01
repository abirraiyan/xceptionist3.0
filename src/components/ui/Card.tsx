import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
}

export default function Card({ children, className = '' }: CardProps) {
  return (
    <div className={`glass-panel p-8 rounded-3xl relative overflow-hidden ${className}`}>
      {children}
    </div>
  );
}
