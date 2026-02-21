
"use client";

import { useState } from 'react';
import { DashboardNav } from '@/components/layout/DashboardNav';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { mockStudent, mockCompanies } from '@/lib/mock-data';
import { checkEligibility } from '@/lib/eligibility';
import { Building2, CheckCircle2, XCircle, TrendingUp, BookOpen, Briefcase, ExternalLink } from "lucide-react";
import Link from 'next/link';

export default function DashboardPage() {
  const [student] = useState(mockStudent);
  const eligibleCompanies = mockCompanies.filter(comp => checkEligibility(student, comp).isEligible);

  return (
    <div className="min-h-screen bg-secondary/20">
      <DashboardNav role="student" />
      
      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Welcome Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold font-headline tracking-tight">Student Dashboard</h1>
            <p className="text-muted-foreground">Welcome back, {student.name}. Your placement journey starts here.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" asChild>
              <Link href="/profile">View Profile</Link>
            </Button>
            <Button asChild>
              <Link href="/companies" className="gap-2">
                Browse All Jobs <ExternalLink className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Current CGPA", val: student.cgpa, icon: TrendingUp, color: "text-blue-600", bg: "bg-blue-100" },
            { label: "Active Backlogs", val: student.backlogs, icon: BookOpen, color: "text-orange-600", bg: "bg-orange-100" },
            { label: "Eligible Firms", val: eligibleCompanies.length, icon: CheckCircle2, color: "text-accent", bg: "bg-green-100" },
            { label: "Listed Skills", val: student.skills.length, icon: Briefcase, color: "text-purple-600", bg: "bg-purple-100" },
          ].map((stat, i) => (
            <Card key={i} className="bg-white border-none shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                    <h3 className="text-2xl font-bold">{stat.val}</h3>
                  </div>
                  <div className={`${stat.bg} p-2.5 rounded-xl`}>
                    <stat.icon className={`${stat.color} h-6 w-6`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content - Eligible Companies List */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="border-none shadow-sm overflow-hidden">
              <CardHeader className="bg-white border-b flex flex-row items-center justify-between py-6">
                <div className="space-y-1">
                  <CardTitle className="font-headline text-xl">Matches Found</CardTitle>
                  <CardDescription>Companies where you meet the current criteria</CardDescription>
                </div>
                <Badge className="bg-accent/10 text-accent border-none font-bold">
                  {eligibleCompanies.length} MATCHES
                </Badge>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y">
                  {eligibleCompanies.length > 0 ? (
                    eligibleCompanies.map(comp => (
                      <div key={comp.id} className="flex items-center justify-between p-6 hover:bg-secondary/10 transition-colors">
                        <div className="flex items-center gap-5">
                          <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center border shadow-inner">
                            <Building2 className="text-primary h-7 w-7" />
                          </div>
                          <div className="space-y-1">
                            <h4 className="font-bold text-lg">{comp.companyName}</h4>
                            <div className="flex items-center gap-3 text-sm text-muted-foreground">
                              <span>Min {comp.minCGPA} CGPA</span>
                              <Separator orientation="vertical" className="h-3" />
                              <span>{comp.salaryPackage} Package</span>
                            </div>
                          </div>
                        </div>
                        <Button variant="secondary" size="sm" asChild>
                          <Link href="/companies">Details</Link>
                        </Button>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-16 px-6">
                      <div className="w-16 h-16 bg-secondary/50 rounded-full flex items-center justify-center mx-auto mb-4">
                        <XCircle className="h-8 w-8 text-muted-foreground opacity-50" />
                      </div>
                      <h3 className="font-bold text-lg mb-2">No direct matches yet</h3>
                      <p className="text-muted-foreground max-w-sm mx-auto mb-6">
                        Try improving your CGPA or adding more skills to your profile to unlock more opportunities.
                      </p>
                      <Button variant="outline" asChild>
                        <Link href="/profile">Update Profile</Link>
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - Profile Summary */}
          <div className="space-y-6">
            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle className="font-headline text-lg">My Core Skills</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex flex-wrap gap-2">
                  {student.skills.map(skill => (
                    <Badge key={skill} variant="secondary" className="px-3 py-1.5 font-medium text-primary bg-primary/5 border-none">
                      {skill}
                    </Badge>
                  ))}
                </div>
                <Separator />
                <div className="space-y-4">
                  <div>
                    <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">Academic Branch</h4>
                    <p className="font-medium">{student.branch}</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">Placement Status</h4>
                    <Badge variant="outline" className="border-accent text-accent">Active Candidate</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-primary text-primary-foreground border-none shadow-xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 transform translate-x-4 -translate-y-4 group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform">
                <TrendingUp size={120} />
              </div>
              <CardHeader>
                <CardTitle className="font-headline text-xl">Skill Gap Analysis</CardTitle>
                <CardDescription className="text-primary-foreground/80">
                  Let AI analyze your profile against target companies to see what's missing.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="secondary" className="w-full font-bold h-11" asChild>
                  <Link href="/companies">Get AI Insights</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
