"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { GraduationCap, LayoutDashboard, User, Building2, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface DashboardNavProps {
  role?: 'student' | 'company';
}

export function DashboardNav({ role = 'student' }: DashboardNavProps) {
  const pathname = usePathname();

  const links = role === 'company' 
    ? [{ name: 'Overview', href: '/company/dashboard', icon: LayoutDashboard }]
    : [
        { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
        { name: 'Profile', href: '/profile', icon: User },
        { name: 'Jobs', href: '/companies', icon: Building2 },
      ];

  return (
    <nav className="border-b bg-white sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="bg-primary p-1 rounded-lg">
              <GraduationCap className="text-white h-5 w-5" />
            </div>
            <span className="text-lg font-bold font-headline">Eligix</span>
          </Link>
          
          <div className="flex gap-1">
            {links.map((link) => (
              <Button
                key={link.href}
                variant="ghost"
                asChild
                className={cn(
                  "px-3 h-9 text-sm",
                  pathname === link.href && "bg-secondary text-primary"
                )}
              >
                <Link href={link.href} className="flex items-center gap-2">
                  <link.icon className="h-4 w-4" />
                  <span className="hidden sm:inline">{link.name}</span>
                </Link>
              </Button>
            ))}
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <Badge variant="outline" className="capitalize px-3">{role}</Badge>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/">
              <LogOut className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </nav>
  );
}
