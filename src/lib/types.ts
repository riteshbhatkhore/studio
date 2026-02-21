
export interface Student {
  id: string;
  name: string;
  email: string;
  branch: string;
  cgpa: number;
  backlogs: number;
  tenthPercentage: number;
  twelfthPercentage: number;
  gapYears: number;
  skills: string[];
  internshipExperience?: string;
  role: 'student' | 'admin';
}

export interface Company {
  id: string;
  companyName: string;
  minCGPA: number;
  min10thPercentage: number;
  min12thPercentage: number;
  maxGapYears: number;
  allowedBranches: string[];
  maxBacklogs: number;
  requiredSkills: string[];
  description?: string;
  logoUrl?: string;
  salaryPackage?: string;
}

export interface EligibilityResult {
  isEligible: boolean;
  reasons: string[];
}
