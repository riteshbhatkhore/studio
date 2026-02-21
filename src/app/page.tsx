import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { GraduationCap, Rocket, CheckCircle2 } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <nav className="border-b bg-white/50 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary p-1.5 rounded-lg">
              <GraduationCap className="text-white h-6 w-6" />
            </div>
            <span className="text-xl font-bold tracking-tight font-headline">Eligix</span>
          </div>
          <Button asChild variant="outline">
            <Link href="/login">Sign In</Link>
          </Button>
        </div>
      </nav>

      <main className="flex-1 flex flex-col items-center justify-center text-center px-4 py-20 bg-secondary/10">
        <div className="max-w-3xl space-y-6">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight font-headline">
            The Smart Path to <span className="text-primary">Placement</span>
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Eligix bridges the gap between academic profile and career success. Find eligible jobs and get AI-powered skill recommendations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <Button size="lg" className="h-14 px-10 text-lg gap-2" asChild>
              <Link href="/login?role=student">
                <GraduationCap className="h-5 w-5" /> I'm a Student
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-10 text-lg gap-2" asChild>
              <Link href="/login?role=company">
                <Rocket className="h-5 w-5" /> I'm a Company
              </Link>
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-24 max-w-5xl">
          {[
            { title: "Eligibility Check", desc: "Instant matching with company criteria." },
            { title: "Skill Analysis", desc: "AI identifies what you need to learn." },
            { title: "Direct Portal", desc: "Streamlined communication with recruiters." }
          ].map((feature, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border text-left flex gap-4">
              <CheckCircle2 className="h-6 w-6 text-accent shrink-0" />
              <div>
                <h3 className="font-bold font-headline">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </main>

      <footer className="border-t py-8 text-center text-sm text-muted-foreground bg-white">
        © 2024 Eligix. All rights reserved.
      </footer>
    </div>
  );
}
