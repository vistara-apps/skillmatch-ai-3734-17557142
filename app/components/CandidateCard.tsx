
"use client";

import { Candidate } from "../types";
import { Github, Linkedin, MapPin, Star, GitBranch } from "lucide-react";

interface CandidateCardProps {
  candidate: Candidate;
  onOutreach?: (candidate: Candidate) => void;
}

export function CandidateCard({ candidate, onOutreach }: CandidateCardProps) {
  return (
    <div className="card animate-slide-up">
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="text-heading text-text-primary">{candidate.name}</h3>
          {candidate.location && (
            <div className="flex items-center gap-1 text-caption text-text-secondary mt-1">
              <MapPin size={12} />
              {candidate.location}
            </div>
          )}
        </div>
        <div className="flex gap-2">
          {candidate.githubProfileUrl && (
            <a
              href={candidate.githubProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1 text-text-secondary hover:text-accent transition-colors"
            >
              <Github size={16} />
            </a>
          )}
          {candidate.linkedInProfileUrl && (
            <a
              href={candidate.linkedInProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1 text-text-secondary hover:text-accent transition-colors"
            >
              <Linkedin size={16} />
            </a>
          )}
        </div>
      </div>

      <div className="mb-3">
        <div className="text-caption text-text-secondary mb-2">Skills</div>
        <div className="flex flex-wrap gap-1">
          {candidate.skills.slice(0, 4).map((skill) => (
            <span
              key={skill}
              className="px-2 py-1 bg-primary/20 text-primary text-xs rounded-sm"
            >
              {skill}
            </span>
          ))}
          {candidate.skills.length > 4 && (
            <span className="px-2 py-1 bg-surface text-text-secondary text-xs rounded-sm">
              +{candidate.skills.length - 4} more
            </span>
          )}
        </div>
      </div>

      <div className="mb-3">
        <div className="text-caption text-text-secondary mb-2">Industry Experience</div>
        <div className="flex flex-wrap gap-1">
          {candidate.industryExperience.map((industry) => (
            <span
              key={industry}
              className="px-2 py-1 bg-accent/20 text-accent text-xs rounded-sm"
            >
              {industry}
            </span>
          ))}
        </div>
      </div>

      {candidate.enrichedProfileData?.githubStats && (
        <div className="mb-3 pb-3 border-b border-white/10">
          <div className="text-caption text-text-secondary mb-2">GitHub Activity</div>
          <div className="flex gap-4 text-xs text-text-secondary">
            <div className="flex items-center gap-1">
              <GitBranch size={12} />
              {candidate.enrichedProfileData.githubStats.repos} repos
            </div>
            <div className="flex items-center gap-1">
              <Star size={12} />
              {candidate.enrichedProfileData.githubStats.stars} stars
            </div>
          </div>
        </div>
      )}

      {onOutreach && (
        <button
          onClick={() => onOutreach(candidate)}
          className="w-full btn-accent text-sm"
        >
          Send Outreach
        </button>
      )}
    </div>
  );
}
