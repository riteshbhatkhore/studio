
"use client";

import { useState } from 'react';
import { DashboardNav } from '@/components/layout/DashboardNav';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { branchesList, mockStudent } from '@/lib/mock-data';
import { Badge } from "@/components/ui/badge";
import { X, Save, User } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function ProfilePage() {
  const { toast } = useToast();
  const [student, setStudent] = useState(mockStudent);
  const [newSkill, setNewSkill] = useState('');

  const handleSave = () => {
    toast({
      title: "Profile Updated",
      description: "Your information has been saved successfully.",
    });
  };

  const addSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (newSkill && !student.skills.includes(newSkill)) {
      setStudent({ ...student, skills: [...student.skills, newSkill] });
      setNewSkill('');
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setStudent({
      ...student,
      skills: student.skills.filter(s => s !== skillToRemove)
    });
  };

  return (
    <div className="min-h-screen bg-secondary/20">
      <DashboardNav />
      
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8 flex items-center gap-4">
          <div className="bg-primary p-3 rounded-full shadow-lg">
            <User className="text-white h-8 w-8" />
          </div>
          <div>
            <h1 className="text-3xl font-bold font-headline">Student Profile</h1>
            <p className="text-muted-foreground">Keep your details updated for better placement matching.</p>
          </div>
        </div>

        <div className="grid gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Academic Information</CardTitle>
              <CardDescription>Enter your official university academic records</CardDescription>
            </CardHeader>
            <CardContent className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input 
                  id="name" 
                  value={student.name} 
                  onChange={(e) => setStudent({...student, name: e.target.value})} 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" value={student.email} disabled />
              </div>
              <div className="space-y-2">
                <Label htmlFor="branch">Academic Branch</Label>
                <Select 
                  value={student.branch} 
                  onValueChange={(val) => setStudent({...student, branch: val})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select Branch" />
                  </SelectTrigger>
                  <SelectContent>
                    {branchesList.map(b => (
                      <SelectItem key={b} value={b}>{b}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="cgpa">Current CGPA</Label>
                  <Input 
                    id="cgpa" 
                    type="number" 
                    step="0.01" 
                    value={student.cgpa} 
                    onChange={(e) => setStudent({...student, cgpa: parseFloat(e.target.value) || 0})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="backlogs">Active Backlogs</Label>
                  <Input 
                    id="backlogs" 
                    type="number" 
                    value={student.backlogs} 
                    onChange={(e) => setStudent({...student, backlogs: parseInt(e.target.value) || 0})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="10th">10th Percentage</Label>
                  <Input 
                    id="10th" 
                    type="number" 
                    value={student.tenthPercentage} 
                    onChange={(e) => setStudent({...student, tenthPercentage: parseInt(e.target.value) || 0})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="12th">12th Percentage</Label>
                  <Input 
                    id="12th" 
                    type="number" 
                    value={student.twelfthPercentage} 
                    onChange={(e) => setStudent({...student, twelfthPercentage: parseInt(e.target.value) || 0})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gaps">Gap Years</Label>
                  <Input 
                    id="gaps" 
                    type="number" 
                    value={student.gapYears} 
                    onChange={(e) => setStudent({...student, gapYears: parseInt(e.target.value) || 0})}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Skills & Experience</CardTitle>
              <CardDescription>Highlight your technical expertise and professional work</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <Label>Technical Skills</Label>
                <form onSubmit={addSkill} className="flex gap-2">
                  <Input 
                    placeholder="Add a skill (e.g. React, Python, AWS)" 
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                  />
                  <Button type="submit" variant="outline">Add</Button>
                </form>
                <div className="flex flex-wrap gap-2 pt-2">
                  {student.skills.map(skill => (
                    <Badge key={skill} className="px-3 py-1 flex items-center gap-1 group">
                      {skill}
                      <button 
                        type="button" 
                        onClick={() => removeSkill(skill)}
                        className="opacity-50 hover:opacity-100 transition-opacity"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="experience">Internship Experience</Label>
                <Textarea 
                  id="experience" 
                  rows={4} 
                  placeholder="Describe your internship roles, responsibilities, and achievements..."
                  value={student.internshipExperience}
                  onChange={(e) => setStudent({...student, internshipExperience: e.target.value})}
                />
              </div>
            </CardContent>
            <CardFooter className="flex justify-end pt-2">
              <Button onClick={handleSave} className="gap-2 px-8">
                <Save className="h-4 w-4" />
                Save Changes
              </Button>
            </CardFooter>
          </Card>
        </div>
      </main>
    </div>
  );
}
