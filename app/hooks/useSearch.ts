
"use client";

import { useState, useCallback } from "react";
import { Candidate, SearchFilters } from "../types";
import { mockCandidates } from "../data/mockCandidates";

export function useSearch() {
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<Candidate[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  const search = useCallback(async (filters: SearchFilters) => {
    setIsLoading(true);
    setHasSearched(true);

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Filter mock candidates based on criteria
    const filteredCandidates = mockCandidates.filter(candidate => {
      // Check skills match
      const skillsMatch = filters.skills.length === 0 || 
        filters.skills.some(skill => 
          candidate.skills.some(candidateSkill => 
            candidateSkill.toLowerCase().includes(skill.toLowerCase())
          )
        );

      // Check industry match
      const industryMatch = filters.industries.length === 0 ||
        filters.industries.some(industry =>
          candidate.industryExperience.some(candidateIndustry =>
            candidateIndustry.toLowerCase().includes(industry.toLowerCase())
          )
        );

      return skillsMatch && industryMatch;
    });

    setResults(filteredCandidates);
    setIsLoading(false);
  }, []);

  const clearSearch = useCallback(() => {
    setResults([]);
    setHasSearched(false);
  }, []);

  return {
    search,
    clearSearch,
    results,
    isLoading,
    hasSearched
  };
}
