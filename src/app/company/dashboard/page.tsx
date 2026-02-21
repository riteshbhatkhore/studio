"use client";

import { DashboardNav } from '@/components/layout/DashboardNav';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Building2, Users, UserCheck, TrendingUp, Settings } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function CompanyDashboard() {
  const companyInfo = { name: "TechGiant Corp", applicants: 124, eligible: 86, salary: "12 LPA" };

  return (
    <div className="min-h-screen bg-secondary/20">
      <DashboardNav role="company" />
      <main className="container mx-auto px-4 py-8 space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline">Recruiter Portal</h1>
            <p className="text-muted-foreground">Managing {companyInfo.name}'s placement drive.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2"><Settings className="h-4 w-4" /> Criteria</Button>
            <Button className="gap-2"><Users className="h-4 w-4" /> All Applicants</Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { label: "Applicants", val: companyInfo.applicants, icon: Users, color: "text-blue-600", bg: "bg-blue-100" },
            { label: "Eligible", val: companyInfo.eligible, icon: UserCheck, color: "text-accent", bg: "bg-green-100" },
            { label: "Shortlisted", val: 24, icon: TrendingUp, color: "text-purple-600", bg: "bg-purple-100" },
            { label: "Salary", val: companyInfo.salary, icon: Building2, color: "text-orange-600", bg: "bg-orange-100" },
          ].map((stat, i) => (
            <Card key={i} className="border-none shadow-sm">
              <CardContent className="p-6 flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <h3 className="text-2xl font-bold">{stat.val}</h3>
                </div>
                <div className={`${stat.bg} p-2.5 rounded-xl`}>
                  <stat.icon className={`${stat.color} h-5 w-5`} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle>Recent Applications</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>CGPA</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[
                  { name: "John Doe", cgpa: 8.5, status: "Eligible" },
                  { name: "Jane Smith", cgpa: 7.2, status: "Ineligible" },
                  { name: "Sam Wilson", cgpa: 9.1, status: "Shortlisted" },
                ].map((s, i) => (
                  <TableRow key={i}>
                    <TableCell className="font-medium">{s.name}</TableCell>
                    <TableCell>{s.cgpa}</TableCell>
                    <TableCell>
                      <Badge variant={s.status === 'Ineligible' ? 'destructive' : 'secondary'}>{s.status}</Badge>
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
      </main>
    </div>
  );
}
