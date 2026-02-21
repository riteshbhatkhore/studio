
import { Student, Company } from './types';

export const mockCompanies: Company[] = [
  {
    id: '1',
    companyName: 'TechGiant Corp',
    minCGPA: 7.5,
    allowedBranches: ['Computer Science', 'Information Technology', 'Electronics'],
    maxBacklogs: 0,
    requiredSkills: ['React', 'Node.js', 'SQL', 'TypeScript'],
    description: 'A global leader in enterprise software solutions.'
  },
  {
    id: '2',
    companyName: 'Innovation Systems',
    minCGPA: 7.0,
    allowedBranches: ['Computer Science', 'Software Engineering'],
    maxBacklogs: 2,
    requiredSkills: ['Python', 'Machine Learning', 'Data Science'],
    description: 'Cutting-edge R&D firm focusing on AI and automation.'
  },
  {
    id: '3',
    companyName: 'CloudScale Labs',
    minCGPA: 8.0,
    allowedBranches: ['Computer Science', 'Information Technology'],
    maxBacklogs: 0,
    requiredSkills: ['AWS', 'Docker', 'Kubernetes', 'Go'],
    description: 'Next-generation cloud infrastructure provider.'
  }
];

export const mockStudent: Student = {
  id: 's1',
  name: 'Alex Johnson',
  email: 'alex@university.edu',
  branch: 'Computer Science',
  cgpa: 7.8,
  backlogs: 0,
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
