
import { Candidate } from '../types';

export const mockCandidates: Candidate[] = [
  {
    candidateId: '1',
    name: 'Alice Chen',
    githubProfileUrl: 'https://github.com/alicechen',
    linkedInProfileUrl: 'https://linkedin.com/in/alicechen',
    skills: ['Rust', 'Solana', 'Smart Contracts', 'Web3', 'TypeScript'],
    industryExperience: ['FinTech', 'DeFi'],
    enrichedProfileData: {
      githubStats: {
        repos: 45,
        stars: 1200,
        languages: ['Rust', 'TypeScript', 'JavaScript']
      },
      projects: ['Solana DEX Protocol', 'Cross-chain Bridge'],
      experience: '5+ years in blockchain development'
    },
    location: 'San Francisco, CA',
    yearsExperience: 6
  },
  {
    candidateId: '2',
    name: 'Marcus Johnson',
    githubProfileUrl: 'https://github.com/marcusj',
    linkedInProfileUrl: 'https://linkedin.com/in/marcusj',
    skills: ['Python', 'Django', 'AWS', 'Machine Learning', 'PostgreSQL'],
    industryExperience: ['E-commerce', 'HealthTech'],
    enrichedProfileData: {
      githubStats: {
        repos: 32,
        stars: 890,
        languages: ['Python', 'JavaScript', 'Go']
      },
      projects: ['Healthcare Analytics Platform', 'E-commerce Recommendation Engine'],
      experience: '4+ years in full-stack development'
    },
    location: 'Austin, TX',
    yearsExperience: 5
  },
  {
    candidateId: '3',
    name: 'Sarah Kim',
    githubProfileUrl: 'https://github.com/sarahk',
    linkedInProfileUrl: 'https://linkedin.com/in/sarahkim',
    skills: ['React', 'Next.js', 'Node.js', 'GraphQL', 'MongoDB'],
    industryExperience: ['Gaming', 'EdTech'],
    enrichedProfileData: {
      githubStats: {
        repos: 67,
        stars: 2100,
        languages: ['JavaScript', 'TypeScript', 'Solidity']
      },
      projects: ['Gaming Metaverse Platform', 'Educational VR App'],
      experience: '7+ years in frontend development'
    },
    location: 'Seattle, WA',
    yearsExperience: 8
  },
  {
    candidateId: '4',
    name: 'David Rodriguez',
    githubProfileUrl: 'https://github.com/davidr',
    linkedInProfileUrl: 'https://linkedin.com/in/davidrodriguez',
    skills: ['Kotlin', 'Android', 'Firebase', 'REST APIs', 'GraphQL'],
    industryExperience: ['FinTech', 'E-commerce'],
    enrichedProfileData: {
      githubStats: {
        repos: 28,
        stars: 650,
        languages: ['Kotlin', 'Java', 'Swift']
      },
      projects: ['Mobile Banking App', 'Crypto Trading Platform'],
      experience: '6+ years in mobile development'
    },
    location: 'New York, NY',
    yearsExperience: 7
  },
  {
    candidateId: '5',
    name: 'Emily Watson',
    githubProfileUrl: 'https://github.com/emilyw',
    linkedInProfileUrl: 'https://linkedin.com/in/emilywatson',
    skills: ['Go', 'Kubernetes', 'Docker', 'Microservices', 'AWS'],
    industryExperience: ['HealthTech', 'FinTech'],
    enrichedProfileData: {
      githubStats: {
        repos: 41,
        stars: 980,
        languages: ['Go', 'Python', 'Shell']
      },
      projects: ['Healthcare Data Pipeline', 'Payment Processing System'],
      experience: '5+ years in backend/infrastructure'
    },
    location: 'Denver, CO',
    yearsExperience: 6
  }
];

export const skillOptions = [
  'Rust', 'Solana', 'Smart Contracts', 'Web3', 'TypeScript', 'JavaScript',
  'Python', 'Django', 'AWS', 'Machine Learning', 'PostgreSQL',
  'React', 'Next.js', 'Node.js', 'GraphQL', 'MongoDB',
  'Kotlin', 'Android', 'Firebase', 'REST APIs',
  'Go', 'Kubernetes', 'Docker', 'Microservices'
];

export const industryOptions = [
  'FinTech', 'DeFi', 'E-commerce', 'HealthTech', 'Gaming', 'EdTech'
];
