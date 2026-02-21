
import { Student, Company, EligibilityResult } from './types';

export function checkEligibility(student: Student, company: Company): EligibilityResult {
  const reasons: string[] = [];
  let isEligible = true;

  if (student.cgpa < company.minCGPA) {
    isEligible = false;
    reasons.push(`Minimum CGPA required is ${company.minCGPA}, but yours is ${student.cgpa}.`);
  }

  if (student.backlogs > company.maxBacklogs) {
    isEligible = false;
    reasons.push(`Maximum backlogs allowed is ${company.maxBacklogs}, but you have ${student.backlogs}.`);
  }

  if (!company.allowedBranches.includes(student.branch)) {
    isEligible = false;
    reasons.push(`Branch '${student.branch}' is not in the allowed list for this company.`);
  }

  // Skills are usually not "hard" constraints in many eligibility engines unless specified,
  // but we provide them for recommendation logic.
  
  return { isEligible, reasons };
}
