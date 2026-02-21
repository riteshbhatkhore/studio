"use client";

import { useState } from 'react';
import { DashboardNav } from '@/components/layout/DashboardNav';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { mockCompanies, mockStudent } from '@/lib/mock-data';
import { checkEligibility } from '@/lib/eligibility';
import { Building2, Search, CheckCircle2, XCircle, Info } from "lucide-react";
import { SkillGapModal } from '@/components/company/SkillGapModal';

export default function CompaniesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const student = mockStudent;

  const filteredCompanies = mockCompanies.filter(comp => 
    comp.companyName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-secondary/20">
      <DashboardNav role="student" />
      <main className="container mx-auto px-4 py-8 space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-end gap-4">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold font-headline">Placement Directory</h1>
            <p className="text-muted-foreground">Discover roles and check eligibility.</p>
          </div>
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search firms..." 
              className="pl-10"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCompanies.map(company => {
            const { isEligible, reasons } = checkEligibility(student, company);
            return (
              <Card key={company.id} className="border-none shadow-md overflow-hidden flex flex-col">
                <CardHeader className="bg-white">
                  <div className="flex justify-between items-start mb-2">
                    <div className="w-12 h-12 bg-secondary/30 rounded-xl flex items-center justify-center border">
                      <Building2 className="text-primary h-6 w-6" />
                    </div>
                    <Badge variant={isEligible ? "default" : "destructive"}>
                      {isEligible ? "Eligible" : "Ineligible"}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl">{company.companyName}</CardTitle>
                  <CardDescription className="line-clamp-2">{company.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-1 space-y-4 pt-4">
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                      <CheckCircle2 className="h-3.5 w-3.5" /> CGPA: {company.minCGPA}+
                    </div>
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                      <XCircle className="h-3.5 w-3.5" /> Backlogs: {company.maxBacklogs}
                    </div>
                  </div>
                  {!isEligible && (
                    <div className="p-3 bg-destructive/10 rounded-lg text-[11px] text-destructive-foreground">
                      <p className="font-bold flex items-center gap-1 mb-1"><Info className="h-3 w-3" /> Requirements not met:</p>
                      <ul className="list-disc pl-4 space-y-0.5">
                        {reasons.map((r, i) => <li key={i}>{r}</li>)}
                      </ul>
                    </div>
                  )}
                </CardContent>
                <CardFooter className="border-t pt-4 mt-auto">
                  <div className="w-full flex justify-between items-center">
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
