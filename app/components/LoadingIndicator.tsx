
"use client";

interface LoadingIndicatorProps {
  variant?: 'spinner';
  text?: string;
}

export function LoadingIndicator({ variant = 'spinner', text = 'Searching for talent...' }: LoadingIndicatorProps) {
  return (
    <div className="flex flex-col items-center justify-center py-8">
      <div className="w-8 h-8 border-2 border-accent/30 border-t-accent rounded-full animate-spin mb-3"></div>
      <div className="text-caption text-text-secondary">{text}</div>
    </div>
  );
}
