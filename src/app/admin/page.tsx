
"use client";

import { useState } from 'react';
import { DashboardNav } from '@/components/layout/DashboardNav';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, Pencil, Trash2, Users, Building2, FileText, Check } from "lucide-react";
import { mockCompanies, branchesList } from '@/lib/mock-data';
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function AdminPage() {
  const { toast } = useToast();
  const [companies, setCompanies] = useState(mockCompanies);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  
  const [newCompany, setNewCompany] = useState({
    companyName: '',
    minCGPA: 7.0,
    min10thPercentage: 60,
    min12thPercentage: 60,
    maxGapYears: 1,
    maxBacklogs: 0,
    allowedBranches: [] as string[],
    requiredSkills: '',
    description: '',
    salaryPackage: ''
  });

  const handleDelete = (id: string) => {
    setCompanies(companies.filter(c => c.id !== id));
    toast({
      title: "Company Removed",
      description: "The company profile has been deleted successfully.",
    });
  };

  const handleAddCompany = () => {
    const companyToAdd = {
      ...newCompany,
      id: Math.random().toString(36).substr(2, 9),
      requiredSkills: newCompany.requiredSkills.split(',').map(s => s.trim())
    };
    setCompanies([...companies, companyToAdd as any]);
    setIsAddModalOpen(false);
    setNewCompany({
      companyName: '',
      minCGPA: 7.0,
      min10thPercentage: 60,
      min12thPercentage: 60,
      maxGapYears: 1,
      maxBacklogs: 0,
      allowedBranches: [],
      requiredSkills: '',
      description: '',
      salaryPackage: ''
    });
    toast({
      title: "Company Added",
      description: `${newCompany.companyName} has been added to the placement list.`,
    });
  };

  const toggleBranch = (branch: string) => {
    setNewCompany(prev => ({
      ...prev,
      allowedBranches: prev.allowedBranches.includes(branch)
        ? prev.allowedBranches.filter(b => b !== branch)
        : [...prev.allowedBranches, branch]
    }));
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
          
          <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                Add New Company
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
              <DialogHeader>
                <DialogTitle>Register New Company</DialogTitle>
                <DialogDescription>Set eligibility criteria and requirements for this placement drive.</DialogDescription>
              </DialogHeader>
              
              <ScrollArea className="flex-1 pr-4">
                <div className="grid grid-cols-2 gap-4 py-4">
                  <div className="col-span-2 space-y-2">
                    <Label htmlFor="compName">Company Name</Label>
                    <Input id="compName" placeholder="e.g. Google" value={newCompany.companyName} onChange={e => setNewCompany({...newCompany, companyName: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cgpa">Min CGPA</Label>
                    <Input id="cgpa" type="number" step="0.1" value={newCompany.minCGPA} onChange={e => setNewCompany({...newCompany, minCGPA: parseFloat(e.target.value)})} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="backlogs">Max Backlogs</Label>
                    <Input id="backlogs" type="number" value={newCompany.maxBacklogs} onChange={e => setNewCompany({...newCompany, maxBacklogs: parseInt(e.target.value)})} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="10th">Min 10th %</Label>
                    <Input id="10th" type="number" value={newCompany.min10thPercentage} onChange={e => setNewCompany({...newCompany, min10thPercentage: parseInt(e.target.value)})} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="12th">Min 12th %</Label>
                    <Input id="12th" type="number" value={newCompany.min12thPercentage} onChange={e => setNewCompany({...newCompany, min12thPercentage: parseInt(e.target.value)})} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="gap">Max Gap Years</Label>
                    <Input id="gap" type="number" value={newCompany.maxGapYears} onChange={e => setNewCompany({...newCompany, maxGapYears: parseInt(e.target.value)})} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="salary">Salary Package (CTC)</Label>
                    <Input id="salary" placeholder="e.g. 10 LPA" value={newCompany.salaryPackage} onChange={e => setNewCompany({...newCompany, salaryPackage: e.target.value})} />
                  </div>
                  <div className="col-span-2 space-y-2">
                    <Label>Allowed Branches</Label>
                    <div className="grid grid-cols-2 gap-2 p-3 border rounded-md">
                      {branchesList.map(branch => (
                        <div key={branch} className="flex items-center space-x-2">
                          <Checkbox id={branch} checked={newCompany.allowedBranches.includes(branch)} onCheckedChange={() => toggleBranch(branch)} />
                          <label htmlFor={branch} className="text-sm cursor-pointer">{branch}</label>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="col-span-2 space-y-2">
                    <Label htmlFor="skills">Required Skills (Comma separated)</Label>
                    <Input id="skills" placeholder="React, Node.js, SQL" value={newCompany.requiredSkills} onChange={e => setNewCompany({...newCompany, requiredSkills: e.target.value})} />
                  </div>
                  <div className="col-span-2 space-y-2">
                    <Label htmlFor="desc">Description</Label>
                    <Input id="desc" placeholder="Brief company profile" value={newCompany.description} onChange={e => setNewCompany({...newCompany, description: e.target.value})} />
                  </div>
                </div>
              </ScrollArea>
              
              <DialogFooter className="pt-4 border-t">
                <Button variant="outline" onClick={() => setIsAddModalOpen(false)}>Cancel</Button>
                <Button onClick={handleAddCompany}>Save Company Profile</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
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
                    <TableHead>Company</TableHead>
                    <TableHead>Criteria (CGPA/10th/12th)</TableHead>
                    <TableHead>Branches</TableHead>
                    <TableHead>Package</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {companies.map((company) => (
                    <TableRow key={company.id}>
                      <TableCell className="font-bold">{company.companyName}</TableCell>
                      <TableCell>
                        <div className="text-xs space-y-1">
                          <p>CGPA: {company.minCGPA}</p>
                          <p>10th: {company.min10thPercentage}%</p>
                          <p>12th: {company.min12thPercentage}%</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {company.allowedBranches.slice(0, 1).map(b => (
                            <Badge key={b} variant="secondary" className="text-[10px]">{b}</Badge>
                          ))}
                          {company.allowedBranches.length > 1 && <span className="text-[10px] text-muted-foreground">+{company.allowedBranches.length - 1}</span>}
                        </div>
                      </TableCell>
                      <TableCell className="font-medium text-accent">{company.salaryPackage || 'N/A'}</TableCell>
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
          </div>
        </div>
      </main>
    </div>
  );
}
