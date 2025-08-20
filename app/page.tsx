"use client";

import { useMiniKit, useAddFrame, useOpenUrl } from "@coinbase/onchainkit/minikit";
import { useEffect, useState, useCallback, useMemo } from "react";
import { FrameHeader } from "./components/FrameHeader";
import { SearchBar } from "./components/SearchBar";
import { FilterChip } from "./components/FilterChip";
import { CandidateCard } from "./components/CandidateCard";
import { LoadingIndicator } from "./components/LoadingIndicator";

// Mock data for candidates
const mockCandidates = [
  {
    id: "1",
    name: "Alex Chen",
    skills: ["React", "TypeScript", "Node.js", "GraphQL"],
    industry: "FinTech",
    experience: "5 years",
    githubUrl: "https://github.com/alexchen",
    linkedinUrl: "https://linkedin.com/in/alexchen",
    summary: "Full-stack developer with expertise in financial applications"
  },
  {
    id: "2",
    name: "Sarah Johnson",
    skills: ["Python", "Django", "AWS", "PostgreSQL"],
    industry: "HealthTech",
    experience: "7 years",
    githubUrl: "https://github.com/sarahjohnson",
    linkedinUrl: "https://linkedin.com/in/sarahjohnson",
    summary: "Backend engineer specializing in healthcare data systems"
  },
  {
    id: "3",
    name: "Marcus Rodriguez",
    skills: ["Rust", "Solana", "Web3", "Smart Contracts"],
    industry: "Blockchain",
    experience: "4 years",
    githubUrl: "https://github.com/marcusrodriguez",
    linkedinUrl: "https://linkedin.com/in/marcusrodriguez",
    summary: "Blockchain developer with focus on DeFi protocols"
  }
];

const industries = ["FinTech", "HealthTech", "E-commerce", "Gaming", "Blockchain", "AI/ML"];

export default function App() {
  const { setFrameReady, isFrameReady, context } = useMiniKit();
  const [frameAdded, setFrameAdded] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState("");
  const [candidates, setCandidates] = useState(mockCandidates);
  const [isLoading, setIsLoading] = useState(false);
  const [contactedCandidates, setContactedCandidates] = useState<Set<string>>(new Set());

  const addFrame = useAddFrame();
  const openUrl = useOpenUrl();

  useEffect(() => {
    if (!isFrameReady) {
      setFrameReady();
    }
  }, [setFrameReady, isFrameReady]);

  const handleAddFrame = useCallback(async () => {
    try {
      const frameAdded = await addFrame();
      setFrameAdded(Boolean(frameAdded));
    } catch (error) {
      console.error("Failed to add frame:", error);
    }
  }, [addFrame]);

  const handleSearch = useCallback(async () => {
    setIsLoading(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Filter candidates based on search criteria
    const filtered = mockCandidates.filter(candidate => {
      const matchesSkills = !searchQuery || 
        candidate.skills.some(skill => 
          skill.toLowerCase().includes(searchQuery.toLowerCase())
        );
      const matchesIndustry = !selectedIndustry || 
        candidate.industry === selectedIndustry;
      
      return matchesSkills && matchesIndustry;
    });
    
    setCandidates(filtered);
    setIsLoading(false);
  }, [searchQuery, selectedIndustry]);

  const handleOutreach = useCallback((candidateId: string) => {
    setContactedCandidates(prev => new Set([...prev, candidateId]));
    // In a real app, this would send a message via Farcaster
    console.log(`Outreach sent to candidate ${candidateId}`);
  }, []);

  const saveFrameButton = useMemo(() => {
    if (context && !context.client?.added) {
      return (
        <button
          onClick={handleAddFrame}
          className="text-accent text-sm font-medium px-3 py-1 rounded-md border border-accent/20 hover:bg-accent/10 transition-colors"
        >
          + Save Frame
        </button>
      );
    }

    if (frameAdded) {
      return (
        <div className="flex items-center space-x-1 text-sm font-medium text-accent">
          <span>✓</span>
          <span>Saved</span>
        </div>
      );
    }

    return null;
  }, [context, frameAdded, handleAddFrame]);

  return (
    <div className="flex flex-col min-h-screen bg-bg text-text-primary">
      <div className="w-full max-w-full mx-auto px-4 py-3">
        <div className="flex justify-between items-center mb-6">
          <FrameHeader />
          {saveFrameButton}
        </div>

        <main className="space-y-6">
          {/* Search Section */}
          <div className="space-y-4">
            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              onSearch={handleSearch}
              placeholder="Search for skills (e.g., React, Python, Rust)"
            />
            
            {/* Industry Filters */}
            <div className="space-y-2">
              <h3 className="text-sm font-medium text-text-secondary">Filter by Industry</h3>
              <div className="flex flex-wrap gap-2">
                <FilterChip
                  label="All"
                  selected={selectedIndustry === ""}
                  onClick={() => setSelectedIndustry("")}
                />
                {industries.map((industry) => (
                  <FilterChip
                    key={industry}
                    label={industry}
                    selected={selectedIndustry === industry}
                    onClick={() => setSelectedIndustry(industry)}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Results Section */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold">
                {isLoading ? "Searching..." : `${candidates.length} Candidates Found`}
              </h2>
            </div>

            {isLoading ? (
              <div className="flex justify-center py-8">
                <LoadingIndicator />
              </div>
            ) : (
              <div className="space-y-3">
                {candidates.map((candidate) => (
                  <CandidateCard
                    key={candidate.id}
                    candidate={candidate}
                    onOutreach={handleOutreach}
                    isContacted={contactedCandidates.has(candidate.id)}
                  />
                ))}
                
                {candidates.length === 0 && !isLoading && (
                  <div className="text-center py-8 text-text-secondary">
                    <p>No candidates found matching your criteria.</p>
                    <p className="text-sm mt-2">Try adjusting your search terms or filters.</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </main>

        <footer className="mt-8 pt-4 flex justify-center border-t border-white/10">
          <button
            onClick={() => openUrl("https://base.org/builders/minikit")}
            className="text-text-secondary text-xs hover:text-text-primary transition-colors"
          >
            Built on Base with MiniKit
          </button>
        </footer>
      </div>
    </div>
  );
}
