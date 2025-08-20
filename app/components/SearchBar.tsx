
"use client";

import { useState } from "react";
import { Search, X } from "lucide-react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  onClear?: () => void;
}

export function SearchBar({ value, onChange, placeholder = "Enter skills (e.g., Rust, Solana, Smart Contracts)", onClear }: SearchBarProps) {
  return (
    <div className="relative">
      <div className="flex items-center gap-2 input-field">
        <Search size={18} className="text-text-secondary" />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="flex-1 bg-transparent border-none outline-none text-text-primary placeholder:text-text-secondary"
        />
        {value && onClear && (
          <button
            onClick={onClear}
            className="text-text-secondary hover:text-text-primary transition-colors"
          >
            <X size={16} />
          </button>
        )}
      </div>
    </div>
  );
}
