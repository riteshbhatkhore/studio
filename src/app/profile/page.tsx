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
      title: "Profile Saved",
      description: "Your academic records have been updated.",
    });
  };

  const addSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (newSkill && !student.skills.includes(newSkill)) {
      setStudent({ ...student, skills: [...student.skills, newSkill] });
      setNewSkill('');
    }
  };

  return (
    <div className="min-h-screen bg-secondary/20">
      <DashboardNav role="student" />
      <main className="container mx-auto px-4 py-8 max-w-4xl space-y-8">
        <div className="flex items-center gap-4">
          <div className="bg-primary p-3 rounded-full text-white">
            <User className="h-8 w-8" />
          </div>
          <div>
            <h1 className="text-3xl font-bold font-headline">My Profile</h1>
            <p className="text-muted-foreground">Keep your data accurate for eligibility checks.</p>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Academic Records</CardTitle>
          </CardHeader>
          <CardContent className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>Full Name</Label>
              <Input value={student.name} onChange={e => setStudent({...student, name: e.target.value})} />
            </div>
            <div className="space-y-2">
              <Label>Branch</Label>
              <Select value={student.branch} onValueChange={v => setStudent({...student, branch: v})}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {branchesList.map(b => <SelectItem key={b} value={b}>{b}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Current CGPA</Label>
              <Input type="number" step="0.1" value={student.cgpa} onChange={e => setStudent({...student, cgpa: parseFloat(e.target.value)})} />
            </div>
            <div className="space-y-2">
              <Label>Backlogs</Label>
              <Input type="number" value={student.backlogs} onChange={e => setStudent({...student, backlogs: parseInt(e.target.value)})} />
            </div>
          </CardContent>
          <CardFooter className="justify-end border-t pt-6">
            <Button onClick={handleSave} className="gap-2"><Save className="h-4 w-4" /> Save Records</Button>
          </CardFooter>
        </Card>
      </main>
    </div>
  );
}
