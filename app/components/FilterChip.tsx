
"use client";

interface FilterChipProps {
  label: string;
  selected?: boolean;
  onClick?: () => void;
  variant?: 'default' | 'selected';
}

export function FilterChip({ label, selected = false, onClick, variant }: FilterChipProps) {
  const isSelected = selected || variant === 'selected';
  
  return (
    <button
      onClick={onClick}
      className={`filter-chip ${isSelected ? 'filter-chip-selected' : ''} animate-fade-in`}
    >
      {label}
    </button>
  );
}
