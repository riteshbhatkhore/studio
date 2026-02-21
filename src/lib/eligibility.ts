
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

  if (student.tenthPercentage < (company.min10thPercentage || 0)) {
    isEligible = false;
    reasons.push(`Minimum 10th percentage required is ${company.min10thPercentage}%, but yours is ${student.tenthPercentage}%.`);
  }

  if (student.twelfthPercentage < (company.min12thPercentage || 0)) {
    isEligible = false;
    reasons.push(`Minimum 12th percentage required is ${company.min12thPercentage}%, but yours is ${student.twelfthPercentage}%.`);
  }

  if (student.gapYears > (company.maxGapYears ?? 10)) {
    isEligible = false;
    reasons.push(`Maximum gap years allowed is ${company.maxGapYears}, but you have ${student.gapYears}.`);
  }

  return { isEligible, reasons };
}
