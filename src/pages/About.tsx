import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Target, Users, Rocket, ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { ParticleField } from "@/components/hero/ParticleField";

const About = () => {
  const values = [
    {
      icon: Target,
      title: "Mission-Driven",
      description: "We believe elite mentorship and execution systems should be accessible to everyone, not just billionaires."
    },
    {
      icon: Users,
      title: "Human-Centered",
      description: "AI is our tool, but people are our focus. We build technology that amplifies human potential."
    },
    {
      icon: Rocket,
      title: "Execution-Focused",
      description: "Information is abundant. Execution is rare. We help you bridge that gap with intelligent systems."
    }
  ];

  const team = [
    { name: "Imad Outemgount", role: "Founder", initials: "IO" },
    { name: "Zakaria Boulagjame", role: "Founder", initials: "ZB" }
  ];

  const roadmap = [
    { year: "2026 Q1", milestone: "MyMentor Beta Launch" },
    { year: "2026 Q2", milestone: "AI Assistant Integration" },
    { year: "2026 Q3", milestone: "Enterprise Features" },
    { year: "2026 Q4", milestone: "Mobile Apps & API" }
  ];

  return (
    <div className="min-h-screen pt-20 overflow-hidden">
      {/* Hero */}
      <section className="relative py-20 px-4 min-h-[60vh] flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
        <ParticleField />

        <div className="container mx-auto max-w-6xl relative z-10">
          <motion.div
            className="text-center space-y-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-subtle border border-primary/20 mb-4">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Our Vision</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
              Democratizing <br />
              <span className="text-gradient-primary">Elite Mentorship</span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              We're building the AI systems that help ambitious people think like strategists and execute like pros—without the $100K/year price tag.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 px-4 relative">
        <div className="absolute inset-0 bg-gradient-subtle opacity-50" />
        <div className="container mx-auto max-w-4xl relative z-10">
          <ScrollReveal>
            <div className="glass-strong rounded-premium-xl p-8 md:p-12 shadow-premium-lg border border-white/20">
              <h2 className="text-3xl md:text-4xl font-bold mb-8 text-gradient-primary">The Problem We Saw</h2>
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>
                  Every successful person has one thing in common: great mentors and systems that keep them accountable and productive.
                </p>
                <p>
                  But what if you don't have access to elite advisors? What if you can't afford a $10K/month business coach or a team of assistants?
                </p>
                <p>
                  That's the gap we saw. The internet gave everyone access to information. But information alone doesn't change lives. <strong className="text-foreground font-semibold">Execution does.</strong>
                </p>
                <p>
                  So we built MyMentor—an AI ecosystem that combines strategic thinking with intelligent execution. Think of it as your personal board of advisors and executive team, accessible 24/7.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 px-4">
        <div className="container mx-auto max-w-6xl">
          <ScrollReveal>
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-4xl md:text-5xl font-bold">Our Values</h2>
              <p className="text-xl text-muted-foreground">
                What drives us every day
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <div className="group p-8 h-full rounded-premium-lg bg-card border border-border/50 hover:border-primary/50 hover:shadow-premium transition-all duration-300 hover:-translate-y-1">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <value.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 px-4 bg-gradient-subtle relative overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto max-w-6xl relative z-10">
          <ScrollReveal>
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-4xl md:text-5xl font-bold">Meet the Founders</h2>
              <p className="text-xl text-muted-foreground">
                Building the future of AI-powered mentorship
              </p>
            </div>
          </ScrollReveal>

          <div className="flex flex-wrap justify-center gap-10">
            {team.map((member, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <div className="w-full max-w-xs group">
                  <div className="glass-strong p-8 rounded-premium-xl text-center border border-white/20 hover:border-primary/30 hover:shadow-premium-lg transition-all duration-500 hover:-translate-y-2">
                    <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary to-accent p-1 shadow-lg group-hover:shadow-primary/30 transition-shadow duration-500">
                      <div className="w-full h-full rounded-full bg-background flex items-center justify-center text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-primary to-accent">
                        {member.initials}
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold mb-2">{member.name}</h3>
                    <div className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                      {member.role}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="py-24 px-4">
        <div className="container mx-auto max-w-4xl">
          <ScrollReveal>
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-4xl md:text-5xl font-bold">Our Roadmap</h2>
              <p className="text-xl text-muted-foreground">
                Where we're headed
              </p>
            </div>
          </ScrollReveal>

          <div className="space-y-6 relative">
            {/* Connecting line */}
            <div className="absolute left-[27px] top-8 bottom-8 w-0.5 bg-border z-0 hidden md:block" />

            {roadmap.map((item, index) => (
              <ScrollReveal key={index} delay={index * 0.1} direction="left">
                <div className="relative z-10 group">
                  <div className="glass p-6 rounded-premium-lg border border-border/50 hover:border-primary/50 transition-all duration-300 flex items-center gap-6 hover:translate-x-2">
                    <div className="w-14 h-14 rounded-full bg-background border-2 border-primary/20 flex items-center justify-center flex-shrink-0 group-hover:border-primary group-hover:scale-110 transition-all duration-300 shadow-sm">
                      <div className="w-3 h-3 rounded-full bg-primary" />
                    </div>
                    <div className="flex-grow md:flex md:items-center md:justify-between">
                      <h3 className="text-lg font-bold group-hover:text-primary transition-colors">{item.milestone}</h3>
                      <span className="text-sm font-semibold text-muted-foreground bg-secondary/50 px-3 py-1 rounded-full mt-2 md:mt-0 inline-block">
                        {item.year}
                      </span>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4">
        <div className="container mx-auto max-w-4xl">
          <ScrollReveal>
            <div className="text-center space-y-8 p-12 rounded-premium-2xl animated-gradient shadow-premium-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />

              <div className="relative z-10">
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                  Join Our Journey
                </h2>
                <p className="text-xl text-white/90 max-w-2xl mx-auto mb-8">
                  Be part of the AI mentorship revolution. Start your free trial today.
                </p>
                <Button size="lg" variant="secondary" className="text-lg px-8 h-14 shadow-premium-lg hover:scale-105 transition-transform duration-300" asChild>
                  <Link to="/signup">
                    Get Started Free <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default About;
