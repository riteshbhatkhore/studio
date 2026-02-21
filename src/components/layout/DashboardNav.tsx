
"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { GraduationCap, LayoutDashboard, User, Building2, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function DashboardNav() {
  const pathname = usePathname();

  const links = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'My Profile', href: '/profile', icon: User },
    { name: 'Companies', href: '/companies', icon: Building2 },
    // Simplified Admin link for demo purposes
    { name: 'Admin Console', href: '/admin', icon: GraduationCap },
  ];

  return (
    <nav className="border-b bg-white sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="bg-primary p-1 rounded-lg">
              <GraduationCap className="text-white h-5 w-5" />
            </div>
            <span className="text-lg font-bold font-headline hidden sm:block">SkillUp</span>
          </Link>
          
          <div className="flex gap-1">
            {links.map((link) => (
              <Button
                key={link.href}
                variant="ghost"
                asChild
                className={cn(
                  "px-4 h-10 font-medium",
                  pathname === link.href && "bg-secondary text-primary hover:text-primary"
                )}
              >
                <Link href={link.href} className="flex items-center gap-2">
                  <link.icon className="h-4 w-4" />
                  <span className="hidden md:inline">{link.name}</span>
                </Link>
              </Button>
            ))}
          </div>
        </div>
        
        <Button variant="ghost" size="sm" asChild>
          <Link href="/">
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Link>
        </Button>
      </div>
    </nav>
  );
}
