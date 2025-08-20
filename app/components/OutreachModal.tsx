
"use client";

import { useState } from "react";
import { Candidate } from "../types";
import { X, Send } from "lucide-react";

interface OutreachModalProps {
  candidate: Candidate;
  isOpen: boolean;
  onClose: () => void;
  onSend: (message: string) => void;
}

export function OutreachModal({ candidate, isOpen, onClose, onSend }: OutreachModalProps) {
  const [message, setMessage] = useState(
    `Hi ${candidate.name},\n\nI came across your profile and was impressed by your experience with ${candidate.skills.slice(0, 3).join(', ')}. We have an exciting opportunity that might be a great fit for your background in ${candidate.industryExperience[0]}.\n\nWould you be open to a brief conversation about this role?\n\nBest regards`
  );

  if (!isOpen) return null;

  const handleSend = () => {
    onSend(message);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-lg p-6 w-full max-w-md animate-slide-up">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-heading text-text-primary">Send Outreach to {candidate.name}</h3>
          <button
            onClick={onClose}
            className="text-text-secondary hover:text-text-primary transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="mb-4">
          <label className="block text-caption text-text-secondary mb-2">
            Message Template
          </label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={8}
            className="w-full input-field resize-none"
            placeholder="Enter your outreach message..."
          />
        </div>

        <div className="flex gap-2">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 border border-white/20 rounded-md text-text-secondary hover:text-text-primary transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSend}
            className="flex-1 btn-accent flex items-center justify-center gap-2"
          >
            <Send size={16} />
            Send Message
          </button>
        </div>
      </div>
    </div>
  );
}
