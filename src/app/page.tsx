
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
            <span className="text-xl font-bold tracking-tight font-headline text-primary">Eligix</span>
          </div>
          <Button asChild variant="outline" size="sm">
            <Link href="/login">Sign In</Link>
          </Button>
        </div>
      </nav>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="px-4 py-20 bg-gradient-to-b from-white to-secondary/20 text-center">
          <div className="max-w-4xl mx-auto space-y-6">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight font-headline leading-tight">
              Unlock Your <span className="text-primary">Career Potential</span> with Eligix
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              The intelligent placement bridge connecting students with their dream companies through automated eligibility matching and AI-driven growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
              <Button size="lg" className="h-14 px-10 text-lg gap-2 shadow-lg hover:shadow-primary/20 transition-all" asChild>
                <Link href="/login?role=student">
                  Get Started as Student <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-10 text-lg gap-2 border-2" asChild>
                <Link href="/login?role=company">
                  Hire Top Talent <Rocket className="h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="container mx-auto px-4 py-24">
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { 
                title: "Instant Eligibility", 
                desc: "Check your eligibility for top-tier companies in real-time based on your academic profile.",
                icon: CheckCircle2,
                color: "text-accent"
              },
              { 
                title: "Skill Analysis", 
                desc: "Identify critical gaps in your skill set and get AI-powered learning recommendations.",
                icon: Rocket,
                color: "text-primary"
              },
              { 
                title: "Direct Pipeline", 
                desc: "Companies can manage recruitment drives and shortlist candidates with a single click.",
                icon: GraduationCap,
                color: "text-orange-500"
              }
            ].map((feature, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border hover:border-primary/50 transition-colors group">
                <feature.icon className={`h-10 w-10 ${feature.color} mb-6 transition-transform group-hover:scale-110`} />
                <h3 className="text-xl font-bold font-headline mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t py-12 text-center text-sm text-muted-foreground bg-white">
        <div className="container mx-auto px-4 flex flex-col items-center gap-4">
          <div className="flex items-center gap-2 grayscale opacity-50">
            <GraduationCap className="h-5 w-5" />
            <span className="font-bold font-headline">Eligix</span>
          </div>
          <p>© 2024 Eligix Career Portal. Empowring the next generation of professionals.</p>
        </div>
      </footer>
    </div>
  );
}
