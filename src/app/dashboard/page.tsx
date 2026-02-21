
"use client";

import { useState, useEffect } from 'react';
import { DashboardNav } from '@/components/layout/DashboardNav';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { mockStudent, mockCompanies } from '@/lib/mock-data';
import { checkEligibility } from '@/lib/eligibility';
import { Building2, CheckCircle2, XCircle, TrendingUp, BookOpen, Briefcase } from "lucide-react";
import Link from 'next/link';

export default function DashboardPage() {
  const [student, setStudent] = useState(mockStudent);
  const eligibleCompanies = mockCompanies.filter(comp => checkEligibility(student, comp).isEligible);

  return (
    <div className="min-h-screen bg-secondary/20">
      <DashboardNav />
      
      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Welcome Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline">Welcome back, {student.name}!</h1>
            <p className="text-muted-foreground">Here's your placement eligibility status.</p>
          </div>
          <Button asChild>
            <Link href="/profile">Edit Profile</Link>
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">CGPA</p>
                  <h3 className="text-2xl font-bold">{student.cgpa}</h3>
                </div>
                <div className="bg-blue-100 p-2 rounded-lg">
                  <TrendingUp className="text-blue-600 h-5 w-5" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Backlogs</p>
                  <h3 className="text-2xl font-bold">{student.backlogs}</h3>
                </div>
                <div className="bg-orange-100 p-2 rounded-lg">
                  <BookOpen className="text-orange-600 h-5 w-5" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Eligible Companies</p>
                  <h3 className="text-2xl font-bold text-accent">{eligibleCompanies.length}</h3>
                </div>
                <div className="bg-green-100 p-2 rounded-lg">
                  <CheckCircle2 className="text-accent h-5 w-5" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Skills</p>
                  <h3 className="text-2xl font-bold">{student.skills.length}</h3>
                </div>
                <div className="bg-purple-100 p-2 rounded-lg">
                  <Briefcase className="text-purple-600 h-5 w-5" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content - Eligible Companies List */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0">
                <div>
                  <CardTitle className="font-headline">Eligible Companies</CardTitle>
                  <CardDescription>Based on your current academic profile</CardDescription>
                </div>
                <Button variant="outline" size="sm" asChild>
                  <Link href="/companies">View All</Link>
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {eligibleCompanies.length > 0 ? (
                    eligibleCompanies.map(comp => (
                      <div key={comp.id} className="flex items-center justify-between p-4 rounded-xl border bg-secondary/10 hover:bg-secondary/20 transition-colors">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center border shadow-sm">
                            <Building2 className="text-primary h-6 w-6" />
                          </div>
                          <div>
                            <h4 className="font-bold">{comp.companyName}</h4>
                            <p className="text-xs text-muted-foreground">Requirement: {comp.minCGPA} CGPA | {comp.maxBacklogs} Backlogs</p>
                          </div>
                        </div>
                        <Badge variant="secondary" className="bg-accent/10 text-accent border-accent/20">Eligible</Badge>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8">
                      <XCircle className="mx-auto h-12 w-12 text-muted-foreground opacity-20 mb-4" />
                      <p className="text-muted-foreground">You are currently not eligible for any companies.</p>
                      <Button variant="link" asChild>
                        <Link href="/profile">Update your profile</Link>
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - Profile Summary & Skills */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">Skills Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {student.skills.map(skill => (
                    <Badge key={skill} variant="outline" className="px-3 py-1">{skill}</Badge>
                  ))}
                </div>
                <Separator />
                <div>
                  <h4 className="text-sm font-semibold mb-2">Branch</h4>
                  <p className="text-sm text-muted-foreground">{student.branch}</p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-primary text-primary-foreground">
              <CardHeader>
                <CardTitle className="font-headline text-lg">Skill Gap Analysis</CardTitle>
                <CardDescription className="text-primary-foreground/70">Find out what's missing for top companies</CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="secondary" className="w-full" asChild>
                  <Link href="/companies">Get Recommendations</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
