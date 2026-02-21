import { Student, Company } from './types';

export const mockCompanies: Company[] = [
  {
    id: '1',
    companyName: 'TechGiant',
    minCGPA: 7.5,
    min10thPercentage: 70,
    min12thPercentage: 70,
    maxGapYears: 1,
    allowedBranches: ['Computer Science', 'IT'],
    maxBacklogs: 0,
    requiredSkills: ['React', 'Node.js'],
    description: 'Leading global technology services provider.',
    salaryPackage: '12 LPA'
  },
  {
    id: '2',
    companyName: 'Innovate AI',
    minCGPA: 7.0,
    min10thPercentage: 60,
    min12thPercentage: 60,
    maxGapYears: 2,
    allowedBranches: ['Computer Science', 'IT', 'Electronics'],
    maxBacklogs: 2,
    requiredSkills: ['Python', 'Data Science'],
    description: 'Specializing in AI-driven enterprise solutions.',
    salaryPackage: '10 LPA'
  },
  {
    id: '3',
    companyName: 'FinFlow Systems',
    minCGPA: 8.0,
    min10thPercentage: 80,
    min12thPercentage: 80,
    maxGapYears: 0,
    allowedBranches: ['Computer Science', 'IT'],
    maxBacklogs: 0,
    requiredSkills: ['Java', 'Spring Boot', 'SQL'],
    description: 'High-frequency trading and financial infrastructure.',
    salaryPackage: '18 LPA'
  }
];

export const mockStudent: Student = {
  id: 's1',
  name: 'Alex Johnson',
  email: 'alex@uni.edu',
  branch: 'Computer Science',
  cgpa: 7.8,
  backlogs: 0,
  tenthPercentage: 85,
  twelfthPercentage: 82,
  gapYears: 0,
  skills: ['JavaScript', 'HTML', 'CSS'],
  internshipExperience: 'Web development intern at a local startup.',
  role: 'student'
};

export const branchesList = [
  'Computer Science',
  'IT',
  'Electronics',
  'Mechanical',
  'Civil'
];
