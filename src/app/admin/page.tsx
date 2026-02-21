
"use client";

import { useState } from 'react';
import { DashboardNav } from '@/components/layout/DashboardNav';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Pencil, Trash2, Users, Building2, LayoutPanelLeft, FileText } from "lucide-react";
import { mockCompanies, mockStudent } from '@/lib/mock-data';
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

export default function AdminPage() {
  const { toast } = useToast();
  const [companies, setCompanies] = useState(mockCompanies);
  
  const handleDelete = (id: string) => {
    setCompanies(companies.filter(c => c.id !== id));
    toast({
      title: "Company Removed",
      description: "The company profile has been deleted successfully.",
    });
  };

  return (
    <div className="min-h-screen bg-secondary/20">
      <DashboardNav />
      
      <main className="container mx-auto px-4 py-8 space-y-8">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold font-headline">Admin Dashboard</h1>
            <p className="text-muted-foreground">Manage recruitment cycles and analyze placement data.</p>
          </div>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Add New Company
          </Button>
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-white">
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center gap-2">
                <Building2 className="h-4 w-4" /> Companies
              </CardDescription>
              <CardTitle className="text-3xl font-bold">{companies.length}</CardTitle>
            </CardHeader>
          </Card>
          <Card className="bg-white">
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center gap-2">
                <Users className="h-4 w-4" /> Registered Students
              </CardDescription>
              <CardTitle className="text-3xl font-bold">1,248</CardTitle>
            </CardHeader>
          </Card>
          <Card className="bg-white">
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center gap-2">
                <FileText className="h-4 w-4" /> Reports Generated
              </CardDescription>
              <CardTitle className="text-3xl font-bold">42</CardTitle>
            </CardHeader>
          </Card>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Company Management Table */}
          <Card className="lg:col-span-3">
            <CardHeader>
              <CardTitle className="font-headline">Manage Companies</CardTitle>
              <CardDescription>View and edit existing company requirements</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Company Name</TableHead>
                    <TableHead>Min CGPA</TableHead>
                    <TableHead>Allowed Branches</TableHead>
                    <TableHead>Max Backlogs</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {companies.map((company) => (
                    <TableRow key={company.id}>
                      <TableCell className="font-bold">{company.companyName}</TableCell>
                      <TableCell>{company.minCGPA}</TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {company.allowedBranches.slice(0, 1).map(b => (
                            <Badge key={b} variant="secondary" className="text-[10px]">{b}</Badge>
                          ))}
                          {company.allowedBranches.length > 1 && <span className="text-[10px] text-muted-foreground">+{company.allowedBranches.length - 1}</span>}
                        </div>
                      </TableCell>
                      <TableCell>{company.maxBacklogs}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8 text-destructive hover:bg-destructive/10 hover:text-destructive"
                            onClick={() => handleDelete(company.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Activity/Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Recent Students</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[1, 2, 3].map(i => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-xs font-bold">
                      {String.fromCharCode(64 + i)}
                    </div>
                    <div className="text-sm">
                      <p className="font-medium">Student {i}</p>
                      <p className="text-xs text-muted-foreground">Joined 2h ago</p>
                    </div>
                  </div>
                ))}
                <Button variant="outline" className="w-full mt-4" size="sm">
                  View All Students
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-accent text-white">
              <CardHeader>
                <CardTitle className="text-lg font-headline">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="secondary" className="w-full justify-start gap-2 h-10">
                  <FileText className="h-4 w-4" />
                  Generate Reports
                </Button>
                <Button variant="secondary" className="w-full justify-start gap-2 h-10">
                  <Users className="h-4 w-4" />
                  Export Student Data
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
