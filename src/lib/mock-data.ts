
import { Student, Company } from './types';

export const mockCompanies: Company[] = [
  {
    id: '1',
    companyName: 'TechGiant Corp',
    minCGPA: 7.5,
    min10thPercentage: 70,
    min12thPercentage: 70,
    maxGapYears: 1,
    allowedBranches: ['Computer Science', 'Information Technology', 'Electronics'],
    maxBacklogs: 0,
    requiredSkills: ['React', 'Node.js', 'SQL', 'TypeScript'],
    description: 'A global leader in enterprise software solutions.',
    salaryPackage: '12 LPA'
  },
  {
    id: '2',
    companyName: 'Innovation Systems',
    minCGPA: 7.0,
    min10thPercentage: 60,
    min12thPercentage: 60,
    maxGapYears: 2,
    allowedBranches: ['Computer Science', 'Software Engineering'],
    maxBacklogs: 2,
    requiredSkills: ['Python', 'Machine Learning', 'Data Science'],
    description: 'Cutting-edge R&D firm focusing on AI and automation.',
    salaryPackage: '10 LPA'
  },
  {
    id: '3',
    companyName: 'CloudScale Labs',
    minCGPA: 8.0,
    min10thPercentage: 80,
    min12thPercentage: 80,
    maxGapYears: 0,
    allowedBranches: ['Computer Science', 'Information Technology'],
    maxBacklogs: 0,
    requiredSkills: ['AWS', 'Docker', 'Kubernetes', 'Go'],
    description: 'Next-generation cloud infrastructure provider.',
    salaryPackage: '18 LPA'
  }
];

export const mockStudent: Student = {
  id: 's1',
  name: 'Alex Johnson',
  email: 'alex@university.edu',
  branch: 'Computer Science',
  cgpa: 7.8,
  backlogs: 0,
  tenthPercentage: 85,
  twelfthPercentage: 82,
  gapYears: 0,
  skills: ['React', 'JavaScript', 'HTML', 'CSS'],
  internshipExperience: 'Summer intern at Web Dev Studio building internal tools.',
  role: 'student'
};

export const branchesList = [
  'Computer Science',
  'Information Technology',
  'Software Engineering',
  'Electronics',
  'Electrical',
  'Mechanical',
  'Civil'
];
