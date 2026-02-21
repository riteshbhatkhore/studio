"use client";

import { useState } from 'react';
import { DashboardNav } from '@/components/layout/DashboardNav';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Building2, Users, FileText, Settings, UserCheck, TrendingUp } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function CompanyDashboard() {
  // Mock data for a single logged-in company
  const companyInfo = {
    name: "TechGiant Corp",
    applicants: 124,
    eligible: 86,
    activeDrives: 1,
    salary: "12 LPA"
  };

  return (
    <div className="min-h-screen bg-secondary/20">
      <DashboardNav role="company" />
      
      <main className="container mx-auto px-4 py-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline">Welcome, {companyInfo.name}</h1>
            <p className="text-muted-foreground">Manage your recruitment drive and evaluate student applications.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2">
              <Settings className="h-4 w-4" />
              Criteria Settings
            </Button>
            <Button className="gap-2">
              <Users className="h-4 w-4" />
              View All Applicants
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Applicants</p>
                  <h3 className="text-2xl font-bold">{companyInfo.applicants}</h3>
                </div>
                <div className="bg-blue-100 p-2 rounded-lg">
                  <Users className="text-blue-600 h-5 w-5" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Eligible Students</p>
                  <h3 className="text-2xl font-bold text-accent">{companyInfo.eligible}</h3>
                </div>
                <div className="bg-green-100 p-2 rounded-lg">
                  <UserCheck className="text-accent h-5 w-5" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Shortlisted</p>
                  <h3 className="text-2xl font-bold">24</h3>
                </div>
                <div className="bg-purple-100 p-2 rounded-lg">
                  <TrendingUp className="text-purple-600 h-5 w-5" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Package Offered</p>
                  <h3 className="text-2xl font-bold">{companyInfo.salary}</h3>
                </div>
                <div className="bg-orange-100 p-2 rounded-lg">
                  <Building2 className="text-orange-600 h-5 w-5" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="font-headline">Recent Applications</CardTitle>
              <CardDescription>Review the latest student profiles that meet your criteria.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Student Name</TableHead>
                    <TableHead>CGPA</TableHead>
                    <TableHead>Skills</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[
                    { name: "John Doe", cgpa: 8.5, skills: ["React", "Node.js"], status: "Eligible" },
                    { name: "Jane Smith", cgpa: 7.2, skills: ["Java", "SQL"], status: "Ineligible" },
                    { name: "Sam Wilson", cgpa: 9.1, skills: ["Python", "AI"], status: "Shortlisted" },
                  ].map((student, i) => (
                    <TableRow key={i}>
                      <TableCell className="font-medium">{student.name}</TableCell>
                      <TableCell>{student.cgpa}</TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          {student.skills.slice(0, 2).map(s => (
                            <Badge key={s} variant="secondary" className="text-[10px]">{s}</Badge>
                          ))}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={student.status === 'Ineligible' ? 'destructive' : student.status === 'Shortlisted' ? 'default' : 'secondary'}>
                          {student.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">Review</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-headline">Placement Criteria</CardTitle>
              <CardDescription>Your current eligibility requirements.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Min CGPA</span>
                  <span className="font-bold">7.5</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Max Backlogs</span>
                  <span className="font-bold">0</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">10th/12th Min</span>
                  <span className="font-bold">70%</span>
                </div>
              </div>
              <Separator />
              <div className="space-y-2">
                <p className="text-sm font-semibold">Allowed Branches</p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline">Computer Science</Badge>
                  <Badge variant="outline">IT</Badge>
                </div>
              </div>
              <Button variant="outline" className="w-full mt-4">Update Criteria</Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
