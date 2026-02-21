"use client";

import { useState } from 'react';
import { DashboardNav } from '@/components/layout/DashboardNav';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { mockStudent, mockCompanies } from '@/lib/mock-data';
import { checkEligibility } from '@/lib/eligibility';
import { Building2, CheckCircle2, TrendingUp, BookOpen, Briefcase, ExternalLink } from "lucide-react";
import Link from 'next/link';

export default function DashboardPage() {
  const [student] = useState(mockStudent);
  const eligibleCompanies = mockCompanies.filter(comp => checkEligibility(student, comp).isEligible);

  return (
    <div className="min-h-screen bg-secondary/20">
      <DashboardNav role="student" />
      
      <main className="container mx-auto px-4 py-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold font-headline">Welcome back, {student.name}</h1>
            <p className="text-muted-foreground">Manage your academic profile and job matches.</p>
          </div>
          <Button asChild>
            <Link href="/companies" className="gap-2">Explore Jobs <ExternalLink className="h-4 w-4" /></Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "CGPA", val: student.cgpa, icon: TrendingUp, color: "text-blue-600", bg: "bg-blue-100" },
            { label: "Backlogs", val: student.backlogs, icon: BookOpen, color: "text-orange-600", bg: "bg-orange-100" },
            { label: "Eligible Firms", val: eligibleCompanies.length, icon: CheckCircle2, color: "text-accent", bg: "bg-green-100" },
            { label: "Skills", val: student.skills.length, icon: Briefcase, color: "text-purple-600", bg: "bg-purple-100" },
          ].map((stat, i) => (
            <Card key={i} className="border-none shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                    <h3 className="text-2xl font-bold">{stat.val}</h3>
                  </div>
                  <div className={`${stat.bg} p-2 rounded-lg`}>
                    <stat.icon className={`${stat.color} h-5 w-5`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <Card className="lg:col-span-2 border-none shadow-sm">
            <CardHeader className="bg-white border-b flex flex-row items-center justify-between py-6">
              <div>
                <CardTitle className="font-headline text-xl">Top Matches</CardTitle>
                <CardDescription>Companies where you meet criteria</CardDescription>
              </div>
              <Badge className="bg-accent/10 text-accent border-none">{eligibleCompanies.length} FOUND</Badge>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y">
                {eligibleCompanies.map(comp => (
                  <div key={comp.id} className="flex items-center justify-between p-6 hover:bg-secondary/5 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center border shadow-inner">
                        <Building2 className="text-primary h-6 w-6" />
                      </div>
                      <div>
                        <h4 className="font-bold">{comp.companyName}</h4>
                        <p className="text-sm text-muted-foreground">{comp.salaryPackage} CTC</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm" asChild>
                      <Link href="/companies">View</Link>
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle className="font-headline text-lg">My Profile</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex flex-wrap gap-2">
                {student.skills.map(skill => (
                  <Badge key={skill} variant="secondary">{skill}</Badge>
                ))}
              </div>
              <Separator />
              <div className="space-y-4">
                <div>
                  <h4 className="text-xs font-bold text-muted-foreground uppercase mb-1">Branch</h4>
                  <p className="font-medium">{student.branch}</p>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-muted-foreground uppercase mb-1">Status</h4>
                  <Badge variant="outline" className="text-accent border-accent">Active</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
