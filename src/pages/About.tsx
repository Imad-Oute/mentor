import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Target, Users, Rocket, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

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
    { name: "Alex Chen", role: "Founder & CEO", initials: "AC" },
    { name: "Sarah Kumar", role: "Head of AI", initials: "SK" },
    { name: "Marcus Johnson", role: "Head of Product", initials: "MJ" },
    { name: "Elena Rodriguez", role: "Head of Engineering", initials: "ER" }
  ];

  const roadmap = [
    { year: "2024 Q1", milestone: "MyMentor Beta Launch" },
    { year: "2024 Q2", milestone: "AI Assistant Integration" },
    { year: "2024 Q3", milestone: "Enterprise Features" },
    { year: "2024 Q4", milestone: "Mobile Apps & API" }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            className="text-center space-y-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold">
              Our Mission: Democratize{" "}
              <span className="text-gradient">Elite Mentorship</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We're building the AI systems that help ambitious people think like strategists and execute like pros—without the $100K/year price tag.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 px-4 bg-gradient-subtle">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold mb-8">The Problem We Saw</h2>
            <div className="space-y-4 text-lg text-muted-foreground">
              <p>
                Every successful person has one thing in common: great mentors and systems that keep them accountable and productive.
              </p>
              <p>
                But what if you don't have access to elite advisors? What if you can't afford a $10K/month business coach or a team of assistants?
              </p>
              <p>
                That's the gap we saw. The internet gave everyone access to information. But information alone doesn't change lives. <strong className="text-foreground">Execution does.</strong>
              </p>
              <p>
                So we built MyMentor—an AI ecosystem that combines strategic thinking with intelligent execution. Think of it as your personal board of advisors and executive team, accessible 24/7.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            className="text-center space-y-4 mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold">Our Values</h2>
            <p className="text-xl text-muted-foreground">
              What drives us every day
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-8 h-full hover:border-primary/50 transition-colors">
                  <value.icon className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 px-4 bg-gradient-subtle">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            className="text-center space-y-4 mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold">Meet the Team</h2>
            <p className="text-xl text-muted-foreground">
              Building the future of AI-powered mentorship
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-6 text-center hover:border-primary/50 transition-colors">
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-primary flex items-center justify-center text-white text-2xl font-bold">
                    {member.initials}
                  </div>
                  <h3 className="font-bold mb-1">{member.name}</h3>
                  <p className="text-sm text-muted-foreground">{member.role}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            className="text-center space-y-4 mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold">Our Roadmap</h2>
            <p className="text-xl text-muted-foreground">
              Where we're headed in 2024
            </p>
          </motion.div>

          <div className="space-y-6">
            {roadmap.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-6 hover:border-primary/50 transition-colors">
                  <div className="flex items-center">
                    <div className="w-24 flex-shrink-0">
                      <span className="text-sm font-semibold text-primary">{item.year}</span>
                    </div>
                    <div className="flex-grow">
                      <h3 className="font-bold">{item.milestone}</h3>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-gradient-subtle">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            className="text-center space-y-8 p-12 rounded-2xl bg-gradient-primary"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Join Our Journey
            </h2>
            <p className="text-xl text-white/90">
              Be part of the AI mentorship revolution. Start your free trial today.
            </p>
            <Button size="lg" variant="secondary" className="text-lg px-8" asChild>
              <Link to="/signup">
                Get Started Free <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
