
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { GraduationCap, Rocket, Search, ShieldCheck } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function LandingPage() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-image');

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation */}
      <nav className="border-b bg-white/50 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary p-1.5 rounded-lg">
              <GraduationCap className="text-white h-6 w-6" />
            </div>
            <span className="text-xl font-bold tracking-tight text-foreground font-headline">SkillUp Placements</span>
          </div>
          <div className="flex gap-4">
            <Button variant="ghost" asChild>
              <Link href="/login">Log In</Link>
            </Button>
            <Button asChild>
              <Link href="/login?mode=signup">Get Started</Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-1">
        <section className="relative py-20 lg:py-32 overflow-hidden">
          <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                <Rocket className="h-4 w-4" />
                <span>Future-proof your career</span>
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold tracking-tight text-foreground leading-tight font-headline">
                Bridge the Gap Between <span className="text-primary">Learning</span> and <span className="text-accent">Placement</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
                SkillUp Placements helps students find eligible job opportunities and provides AI-powered recommendations to bridge skill gaps for their dream companies.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button size="lg" className="h-12 px-8 text-base" asChild>
                  <Link href="/login?mode=signup">Create Your Profile</Link>
                </Button>
                <Button size="lg" variant="outline" className="h-12 px-8 text-base" asChild>
                  <Link href="/companies">Explore Companies</Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-primary/10 rounded-3xl blur-2xl transform rotate-3"></div>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border aspect-video bg-secondary/20">
                {heroImg?.imageUrl ? (
                  <Image 
                    src={heroImg.imageUrl} 
                    alt={heroImg.description || 'SkillUp Placements'} 
                    fill
                    className="object-cover"
                    data-ai-hint={heroImg.imageHint}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <GraduationCap className="h-12 w-12 text-muted-foreground/20" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="bg-secondary/50 py-24">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
              <h2 className="text-3xl font-bold font-headline">Built for Student Success</h2>
              <p className="text-muted-foreground">Comprehensive tools designed to simplify the recruitment process for both students and administrators.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-2xl shadow-sm border hover:shadow-md transition-shadow">
                <div className="bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                  <ShieldCheck className="text-primary h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold mb-3 font-headline">Eligibility Engine</h3>
                <p className="text-muted-foreground">Instantly know which companies you're eligible for based on CGPA, branch, and backlogs.</p>
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-sm border hover:shadow-md transition-shadow">
                <div className="bg-accent/10 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                  <Rocket className="text-accent h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold mb-3 font-headline">Skill Gap Analysis</h3>
                <p className="text-muted-foreground">AI-powered recommendations suggesting specific skills you need to acquire for preferred companies.</p>
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-sm border hover:shadow-md transition-shadow">
                <div className="bg-blue-100 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                  <Search className="text-blue-600 h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold mb-3 font-headline">Company Insights</h3>
                <p className="text-muted-foreground">Explore detailed requirements and skillsets demanded by top tier organizations.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t py-12 bg-white">
        <div className="container mx-auto px-4 text-center space-y-4">
          <div className="flex items-center justify-center gap-2">
            <GraduationCap className="text-primary h-5 w-5" />
            <span className="font-bold font-headline">SkillUp Placements</span>
          </div>
          <p className="text-sm text-muted-foreground">© 2024 SkillUp Placements Platform. Empowering student careers.</p>
        </div>
      </footer>
    </div>
  );
}
