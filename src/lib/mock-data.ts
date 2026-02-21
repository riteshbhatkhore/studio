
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
    description: 'A global leader in enterprise software solutions and cloud services.',
    salaryPackage: '12 LPA'
  },
  {
    id: '2',
    companyName: 'Innovation Systems',
    minCGPA: 7.0,
    min10thPercentage: 60,
    min12thPercentage: 60,
    maxGapYears: 2,
    allowedBranches: ['Computer Science', 'Software Engineering', 'Information Technology'],
    maxBacklogs: 2,
    requiredSkills: ['Python', 'Machine Learning', 'Data Science'],
    description: 'Cutting-edge R&D firm focusing on AI, automation, and predictive analytics.',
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
    description: 'Next-generation cloud infrastructure provider specializing in serverless computing.',
    salaryPackage: '18 LPA'
  },
  {
    id: '4',
    companyName: 'FinTech Solutions',
    minCGPA: 7.2,
    min10thPercentage: 75,
    min12thPercentage: 75,
    maxGapYears: 1,
    allowedBranches: ['Computer Science', 'Information Technology', 'Electronics', 'Electrical'],
    maxBacklogs: 1,
    requiredSkills: ['Java', 'Spring Boot', 'Microservices', 'PostgreSQL'],
    description: 'Leading financial technology firm building high-frequency trading platforms.',
    salaryPackage: '14 LPA'
  },
  {
    id: '5',
    companyName: 'GameDev Studio',
    minCGPA: 6.5,
    min10thPercentage: 60,
    min12thPercentage: 60,
    maxGapYears: 2,
    allowedBranches: ['Computer Science', 'Software Engineering', 'Electronics'],
    maxBacklogs: 3,
    requiredSkills: ['C++', 'Unity', 'Unreal Engine', 'Graphics Programming'],
    description: 'Award-winning AAA game development studio focusing on immersive RPGs.',
    salaryPackage: '9 LPA'
  },
  {
    id: '6',
    companyName: 'AutoDrive AI',
    minCGPA: 8.5,
    min10thPercentage: 85,
    min12thPercentage: 85,
    maxGapYears: 0,
    allowedBranches: ['Computer Science', 'Electronics', 'Mechanical', 'Electrical'],
    maxBacklogs: 0,
    requiredSkills: ['Python', 'Computer Vision', 'PyTorch', 'C++'],
    description: 'Pioneering autonomous vehicle technology for a sustainable future.',
    salaryPackage: '22 LPA'
  },
  {
    id: '7',
    companyName: 'SecureNet Systems',
    minCGPA: 7.4,
    min10thPercentage: 70,
    min12thPercentage: 70,
    maxGapYears: 1,
    allowedBranches: ['Computer Science', 'Information Technology', 'Software Engineering'],
    maxBacklogs: 0,
    requiredSkills: ['Cybersecurity', 'Network Security', 'Linux', 'Ethical Hacking'],
    description: 'Specializing in enterprise-grade security protocols and threat detection.',
    salaryPackage: '13 LPA'
  },
  {
    id: '8',
    companyName: 'BioTech Dynamics',
    minCGPA: 7.0,
    min10thPercentage: 65,
    min12thPercentage: 65,
    maxGapYears: 1,
    allowedBranches: ['Computer Science', 'Information Technology', 'Civil', 'Mechanical'],
    maxBacklogs: 2,
    requiredSkills: ['Data Analysis', 'Python', 'R', 'SQL'],
    description: 'Using data science to accelerate drug discovery and genetic research.',
    salaryPackage: '11 LPA'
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
  internshipExperience: 'Summer intern at Web Dev Studio building internal tools and optimizing UI components.',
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
