
"use client";

import { useState } from 'react';
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Sparkles, Loader2, ChevronRight, BookOpen } from "lucide-react";
import { Student, Company } from '@/lib/types';
import { studentSkillGapRecommendation, StudentSkillGapRecommendationOutput } from '@/ai/flows/student-skill-gap-recommendation';
import { Badge } from "@/components/ui/badge";

interface SkillGapModalProps {
  student: Student;
  company: Company;
}

export function SkillGapModal({ student, company }: SkillGapModalProps) {
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<StudentSkillGapRecommendationOutput | null>(null);

  const getAnalysis = async () => {
    setLoading(true);
    try {
      const result = await studentSkillGapRecommendation({
        studentName: student.name,
        studentBranch: student.branch,
        studentCGPA: student.cgpa,
        studentBacklogs: student.backlogs,
        studentSkills: student.skills,
        internshipExperience: student.internshipExperience,
        companies: [{
          companyName: company.companyName,
          minCGPA: company.minCGPA,
          allowedBranches: company.allowedBranches,
          maxBacklogs: company.maxBacklogs,
          requiredSkills: company.requiredSkills
        }]
      });
      setRecommendations(result);
    } catch (error) {
      console.error("AI Recommendation failed", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog onOpenChange={(open) => { if (open && !recommendations) getAnalysis(); }}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2 border-primary text-primary hover:bg-primary/5">
          <Sparkles className="h-4 w-4" />
          Analyze Skill Gap
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="h-5 w-5 text-primary" />
            <DialogTitle className="font-headline text-2xl">AI Skill Gap Analysis</DialogTitle>
          </div>
          <DialogDescription>
            Personalized recommendations to make you eligible for <span className="font-bold text-foreground">{company.companyName}</span>
          </DialogDescription>
        </DialogHeader>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-12 space-y-4">
            <Loader2 className="h-10 w-10 text-primary animate-spin" />
            <p className="text-muted-foreground animate-pulse">Our AI is analyzing your profile against {company.companyName}'s requirements...</p>
          </div>
        ) : recommendations ? (
          <div className="space-y-6 pt-4">
            <div className="space-y-3">
              <h4 className="font-bold text-lg flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-accent" />
                Recommended Skills
              </h4>
              <div className="flex flex-wrap gap-2">
                {recommendations.recommendedSkills.map(skill => (
                  <Badge key={skill} className="bg-accent/10 text-accent border-accent/20 px-3 py-1.5 text-sm">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="bg-secondary/30 p-6 rounded-2xl border space-y-2">
              <h4 className="font-bold">Detailed Explanation</h4>
              <div className="text-muted-foreground text-sm leading-relaxed whitespace-pre-wrap">
                {recommendations.explanation}
              </div>
            </div>

            <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex items-start gap-3">
              <div className="bg-blue-600 p-1.5 rounded-lg text-white mt-1">
                <ChevronRight className="h-4 w-4" />
              </div>
              <p className="text-sm text-blue-800">
                <strong>Pro-tip:</strong> Focus on these skills over the next 3 months to significantly increase your interview chances with {company.companyName}.
              </p>
            </div>
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
