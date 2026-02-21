import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { GraduationCap, Rocket, CheckCircle2, ArrowRight } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <nav className="border-b bg-white/50 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary p-1.5 rounded-lg">
              <GraduationCap className="text-white h-6 w-6" />
            </div>
            <span className="text-xl font-bold font-headline text-primary">Eligix</span>
          </div>
          <Button asChild variant="outline" size="sm">
            <Link href="/login">Sign In</Link>
          </Button>
        </div>
      </nav>

      <main className="flex-1">
        <section className="px-4 py-24 bg-gradient-to-b from-white to-secondary/20 text-center">
          <div className="max-w-4xl mx-auto space-y-8">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight font-headline">
              Elevate Your <span className="text-primary">Career Path</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Automated eligibility matching and AI-driven growth for the next generation of professionals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button size="lg" className="h-14 px-10 text-lg gap-2" asChild>
                <Link href="/login?role=student">
                  Start as Student <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-10 text-lg gap-2" asChild>
                <Link href="/login?role=company">
                  Hire Talent <Rocket className="h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t py-12 text-center text-sm text-muted-foreground bg-white">
        <p>© 2024 Eligix Career Portal. All rights reserved.</p>
      </footer>
    </div>
  );
}
