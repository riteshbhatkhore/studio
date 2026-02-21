"use client";

import { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap, ArrowLeft, Building2, User } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Link from 'next/link';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialMode = searchParams.get('mode') === 'signup' ? 'signup' : 'login';
  const [mode, setMode] = useState<'login' | 'signup'>(initialMode);
  const [role, setRole] = useState<'student' | 'company'>('student');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate auth delay
    setTimeout(() => {
      if (role === 'student') {
        router.push('/dashboard');
      } else {
        router.push('/company/dashboard');
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-secondary/30 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        <Link href="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary transition-colors">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Home
        </Link>
        
        <div className="flex flex-col items-center text-center space-y-2">
          <div className="bg-primary p-3 rounded-2xl shadow-lg mb-4">
            <GraduationCap className="text-white h-8 w-8" />
          </div>
          <h1 className="text-3xl font-bold font-headline">Eligix</h1>
          <p className="text-muted-foreground">Secure your future with the right path</p>
        </div>

        <Card className="border-none shadow-xl">
          <CardHeader>
            <div className="flex justify-between items-center mb-4">
              <Tabs value={role} onValueChange={(v) => setRole(v as any)} className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="student" className="gap-2">
                    <User className="h-4 w-4" /> Student
                  </TabsTrigger>
                  <TabsTrigger value="company" className="gap-2">
                    <Building2 className="h-4 w-4" /> Company
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
            <CardTitle className="text-2xl font-headline">
              {mode === 'login' ? `${role === 'student' ? 'Student' : 'Company'} Login` : `Register as ${role === 'student' ? 'Student' : 'Company'}`}
            </CardTitle>
            <CardDescription>
              {mode === 'login' 
                ? `Access your ${role} dashboard and manage your placement process` 
                : `Join the Eligix platform to start your ${role === 'student' ? 'career' : 'recruitment'} journey`}
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-4">
              {mode === 'signup' && (
                <div className="space-y-2">
                  <Label htmlFor="name">{role === 'student' ? 'Full Name' : 'Company Name'}</Label>
                  <Input id="name" placeholder={role === 'student' ? 'John Doe' : 'Acme Corp'} required />
                </div>
              )}
              <div className="space-y-2">
                <Label htmlFor="email">{role === 'student' ? 'University Email' : 'Business Email'}</Label>
                <Input id="email" type="email" placeholder={role === 'student' ? 'john@university.edu' : 'hiring@company.com'} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" required />
              </div>
            </CardContent>
            <CardFooter className="flex flex-col space-y-4">
              <Button className="w-full h-11 text-base" type="submit" disabled={loading}>
                {loading ? 'Authenticating...' : (mode === 'login' ? 'Sign In' : 'Sign Up')}
              </Button>
              <Button 
                variant="ghost" 
                className="w-full" 
                type="button"
                onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
              >
                {mode === 'login' ? "Don't have an account? Sign Up" : "Already have an account? Log In"}
              </Button>
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  );
}

export default function AuthPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <LoginForm />
    </Suspense>
  );
}
