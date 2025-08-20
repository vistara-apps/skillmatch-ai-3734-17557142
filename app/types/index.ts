
export interface Recruiter {
  recruiterId: string;
  farcasterId: string;
  name: string;
  email: string;
  subscriptionTier: 'Free' | 'Pro' | 'Business';
}

export interface Candidate {
  candidateId: string;
  name: string;
  linkedInProfileUrl?: string;
  githubProfileUrl?: string;
  skills: string[];
  industryExperience: string[];
  enrichedProfileData?: {
    githubStats?: {
      repos: number;
      stars: number;
      languages: string[];
    };
    projects?: string[];
    experience?: string;
  };
  location?: string;
  yearsExperience?: number;
}

export interface SearchQuery {
  queryId: string;
  recruiterId: string;
  timestamp: Date;
  skillsFilter: string[];
  industryFilter: string[];
  resultsCandidateIds: string[];
}

export interface OutreachSequence {
  sequenceId: string;
  recruiterId: string;
  candidateId: string;
  messageTemplate: string;
  status: 'sent' | 'responded' | 'pending';
  timestamp: Date;
}

export interface SearchFilters {
  skills: string[];
  industries: string[];
  experience?: string;
  location?: string;
}
