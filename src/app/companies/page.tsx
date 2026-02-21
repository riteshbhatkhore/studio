
"use client";

import { useState } from 'react';
import { DashboardNav } from '@/components/layout/DashboardNav';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { mockCompanies, mockStudent } from '@/lib/mock-data';
import { checkEligibility } from '@/lib/eligibility';
import { Building2, Search, CheckCircle2, XCircle, Info, Filter, GraduationCap } from "lucide-react";
import { SkillGapModal } from '@/components/company/SkillGapModal';

export default function CompaniesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const student = mockStudent; // In a real app, from context/auth

  const filteredCompanies = mockCompanies.filter(comp => 
    comp.companyName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-secondary/20">
      <DashboardNav />
      
      <main className="container mx-auto px-4 py-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold font-headline">Placement Directory</h1>
            <p className="text-muted-foreground">Discover opportunities and check your eligibility status.</p>
          </div>
          
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search companies..." 
              className="pl-10 h-11"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCompanies.map(company => {
            const { isEligible, reasons } = checkEligibility(student, company);
            
            return (
              <Card key={company.id} className="flex flex-col hover:shadow-lg transition-shadow border-none shadow-md overflow-hidden">
                <CardHeader className="bg-white pb-4">
                  <div className="flex items-start justify-between mb-2">
                    <div className="w-14 h-14 bg-secondary/30 rounded-2xl flex items-center justify-center border shadow-inner">
                      <Building2 className="text-primary h-7 w-7" />
                    </div>
                    {isEligible ? (
                      <Badge className="bg-accent text-white border-none px-3 py-1">Eligible</Badge>
                    ) : (
                      <Badge variant="destructive" className="px-3 py-1">Ineligible</Badge>
                    )}
                  </div>
                  <CardTitle className="font-headline text-xl">{company.companyName}</CardTitle>
                  <CardDescription className="line-clamp-2">{company.description}</CardDescription>
                </CardHeader>
                
                <CardContent className="flex-1 space-y-4 pt-4">
                  <div className="grid grid-cols-2 gap-y-3 gap-x-2 text-sm">
                    <div className="text-muted-foreground flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5" /> CGPA: {company.minCGPA}+
                    </div>
                    <div className="text-muted-foreground flex items-center gap-1.5">
                      <XCircle className="h-3.5 w-3.5" /> Max Backlogs: {company.maxBacklogs}
                    </div>
                    <div className="text-muted-foreground flex items-center gap-1.5">
                      <GraduationCap className="h-3.5 w-3.5" /> 10th: {company.min10thPercentage}%+
                    </div>
                    <div className="text-muted-foreground flex items-center gap-1.5">
                      <GraduationCap className="h-3.5 w-3.5" /> 12th: {company.min12thPercentage}%+
                    </div>
                    <div className="col-span-2 text-muted-foreground flex items-start gap-1.5">
                      <Filter className="h-3.5 w-3.5 mt-1 shrink-0" /> 
                      <span>Branches: {company.allowedBranches.slice(0, 2).join(', ')}{company.allowedBranches.length > 2 ? '...' : ''}</span>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Required Skills</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {company.requiredSkills.map(skill => (
                        <Badge key={skill} variant="secondary" className="text-[10px] font-medium py-0 h-5">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {!isEligible && (
                    <div className="p-3 bg-destructive/10 rounded-xl border border-destructive/20 mt-4">
                      <h4 className="text-xs font-bold text-destructive flex items-center gap-1.5 mb-1">
                        <Info className="h-3.5 w-3.5" /> Why I'm not eligible?
                      </h4>
                      <ul className="text-[11px] text-destructive-foreground/80 space-y-0.5">
                        {reasons.map((reason, idx) => (
                          <li key={idx} className="flex gap-1">
                            <span>•</span> {reason}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </CardContent>

                <CardFooter className="pt-2 border-t mt-auto">
                  <div className="w-full flex justify-between items-center gap-2">
                    <SkillGapModal student={student} company={company} />
                    <Button variant="ghost" size="sm">Details</Button>
                  </div>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </main>
    </div>
  );
}
