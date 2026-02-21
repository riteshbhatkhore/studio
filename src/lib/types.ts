
export interface Student {
  id: string;
  name: string;
  email: string;
  branch: string;
  cgpa: number;
  backlogs: number;
  skills: string[];
  internshipExperience?: string;
  role: 'student' | 'admin';
}

export interface Company {
  id: string;
  companyName: string;
  minCGPA: number;
  allowedBranches: string[];
  maxBacklogs: number;
  requiredSkills: string[];
  description?: string;
  logoUrl?: string;
}

export interface EligibilityResult {
  isEligible: boolean;
  reasons: string[];
}
