
"use client";

import { useState, useCallback } from "react";
import { Candidate } from "../types";

export function useOutreach() {
  const [outreachStatus, setOutreachStatus] = useState<Record<string, 'sending' | 'sent' | 'error'>>({});

  const sendOutreach = useCallback(async (candidate: Candidate, message: string) => {
    setOutreachStatus(prev => ({
      ...prev,
      [candidate.candidateId]: 'sending'
    }));

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // In a real app, this would call the Farcaster messaging API
      console.log(`Sending outreach to ${candidate.name}:`, message);
      
      setOutreachStatus(prev => ({
        ...prev,
        [candidate.candidateId]: 'sent'
      }));

      return { success: true };
    } catch (error) {
      setOutreachStatus(prev => ({
        ...prev,
        [candidate.candidateId]: 'error'
      }));
      
      return { success: false, error };
    }
  }, []);

  return {
    sendOutreach,
    outreachStatus
  };
}
