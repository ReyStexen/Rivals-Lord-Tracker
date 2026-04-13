import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "wouter";
import { Shield, Zap, BarChart3, Users, ChevronRight, Swords, Heart, ShieldCheck } from "lucide-react";
import Navbar from "@/components/Navbar";
import { useEffect } from "react";

export default function Home() {
  const { isAuthenticated, loading } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!loading && isAuthenticated) {
      setLocation("/dashboard");
    }
  }, [loading, isAuthenticated, setLocation]);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute top-40 right-1/4 w-72 h-72 bg-yellow-500/5 rounded-full blur-3xl" />

        <div className="container relative py-20 md:py-32 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            <Zap className="h-3.5 w-3.5" />
            Track Your Hero Mastery
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight mb-6">
            <span className="text-gradient-marvel">RIVALS</span>{" "}
            <span className="text-foreground">Proficiency</span>
            <br />
            <span className="text-foreground">Tracker</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            Track your hero proficiency levels from Agent to Champion.
            See your progress, unlock rewards, and dominate the grind.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/register">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8 h-12 glow-red">
                Get Started
                <ChevronRight className="h-5 w-5 ml-1" />
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline" className="text-lg px-8 h-12 border-border/50">
                Sign In
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 border-t border-border/30">
        <div className="container">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Everything You Need to <span className="text-gradient-marvel">Dominate</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              A complete proficiency tracking system built for Marvel Rivals farming communities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FeatureCard
              icon={<BarChart3 className="h-6 w-6" />}
              title="Progress Tracking"
              description="Track every hero from Level 1 to 70. See your rank title, XP progress, and upcoming rewards at a glance."
            />
            <FeatureCard
              icon={<Shield className="h-6 w-6" />}
              title="Tier Avatars"
              description="Watch your hero icons evolve — from default to Lord icons at Level 20, and animated Champion icons at Level 50."
            />
            <FeatureCard
              icon={<Users className="h-6 w-6" />}
              title="Discord Integration"
              description="Use slash commands in Discord to check hero progress without leaving your server. Quick, easy, and shareable."
            />
          </div>
        </div>
      </section>

      {/* Rank Tiers Preview */}
      <section className="py-20 border-t border-border/30 bg-secondary/20">
        <div className="container">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              The Path to <span className="text-gradient-gold">Champion</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              11 rank tiers, 70 levels of mastery. How far will you go?
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
            {[
              { name: "Agent", levels: "1-4", color: "bg-zinc-600" },
              { name: "Knight", levels: "5-9", color: "bg-zinc-500" },
              { name: "Captain", levels: "10-14", color: "bg-blue-600" },
              { name: "Centurion", levels: "15-19", color: "bg-blue-500" },
              { name: "Lord", levels: "20-24", color: "bg-purple-600" },
              { name: "Count", levels: "25-29", color: "bg-purple-500" },
              { name: "Colonel", levels: "30-34", color: "bg-amber-600" },
              { name: "Warrior", levels: "35-39", color: "bg-amber-500" },
              { name: "Elite", levels: "40-44", color: "bg-orange-500" },
              { name: "Guardian", levels: "45-49", color: "bg-red-500" },
              { name: "Champion", levels: "50-70", color: "bg-gradient-to-r from-red-500 to-yellow-500" },
            ].map((tier) => (
              <div
                key={tier.name}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-card/60 border border-border/30 backdrop-blur"
              >
                <div className={`w-3 h-3 rounded-full ${tier.color}`} />
                <span className="font-semibold text-sm">{tier.name}</span>
                <span className="text-xs text-muted-foreground">LV {tier.levels}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Role Section */}
      <section className="py-20 border-t border-border/30">
        <div className="container">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Track <span className="text-gradient-marvel">Every Role</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <RoleCard icon={<Swords className="h-8 w-8" />} name="Duelist" description="Damage dealers and assassins" color="text-red-400" />
            <RoleCard icon={<ShieldCheck className="h-8 w-8" />} name="Vanguard" description="Tanks and frontline protectors" color="text-blue-400" />
            <RoleCard icon={<Heart className="h-8 w-8" />} name="Strategist" description="Healers and support heroes" color="text-green-400" />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t border-border/30">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Track Your <span className="text-gradient-marvel">Grind</span>?
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-lg mx-auto">
            Create your account with your Marvel Rivals UID and start tracking your hero proficiency today.
          </p>
          <Link href="/register">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-10 h-12 glow-red">
              Create Account
              <ChevronRight className="h-5 w-5 ml-1" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/30 py-8">
        <div className="container text-center text-sm text-muted-foreground">
          <p>RIVALS Tracker is a fan-made tool. Not affiliated with Marvel or NetEase.</p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="group p-6 rounded-xl bg-card/60 border border-border/30 backdrop-blur hover:border-primary/30 transition-all duration-300">
      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary mb-4 group-hover:bg-primary/20 transition-colors">
        {icon}
      </div>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
    </div>
  );
}

function RoleCard({ icon, name, description, color }: { icon: React.ReactNode; name: string; description: string; color: string }) {
  return (
    <div className="text-center p-6 rounded-xl bg-card/60 border border-border/30">
      <div className={`mx-auto mb-3 ${color}`}>{icon}</div>
      <h3 className="font-bold text-lg mb-1">{name}</h3>
      <p className="text-muted-foreground text-sm">{description}</p>
    </div>
  );
}
