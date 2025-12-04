import { useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Target, Zap, Shield, Brain, Cog, CheckCircle2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

const Home = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  // Redirect authenticated users to dashboard
  useEffect(() => {
    if (!loading && user) {
      navigate("/dashboard", { replace: true });
    }
  }, [user, loading, navigate]);
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const problems = [
    {
      icon: Target,
      title: "Lost Direction",
      description: "You know what you want but not how to get there systematically."
    },
    {
      icon: Zap,
      title: "Manual Busywork",
      description: "Drowning in repetitive tasks that steal time from strategic work."
    },
    {
      icon: Shield,
      title: "No Accountability",
      description: "Plans dissolve into procrastination without structure and follow-up."
    }
  ];

  const testimonials = [
    {
      quote: "MyMentor helped me 10x my productivity. The AI doesn't just advise—it executes.",
      author: "Sarah Chen",
      role: "Startup Founder",
      avatar: "SC"
    },
    {
      quote: "It's like having a strategic consultant and executive assistant rolled into one.",
      author: "Marcus Williams",
      role: "Business Coach",
      avatar: "MW"
    },
    {
      quote: "Game-changer for solopreneurs. I finally have the systems billionaires use.",
      author: "Elena Rodriguez",
      role: "Freelance Designer",
      avatar: "ER"
    }
  ];

  // Show loading state while checking auth
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  // Don't render if user is authenticated (will redirect)
  if (user) {
    return null;
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-transparent" />
        <div className="container mx-auto max-w-6xl relative z-10">
          <motion.div
            className="text-center space-y-8"
            initial="initial"
            animate="animate"
            variants={fadeIn}
          >
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-secondary border border-border text-sm">
              <Shield className="h-4 w-4 mr-2 text-accent" />
              Powered by Huawei Cloud
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Get Mentored Like a{" "}
              <span className="text-gradient">Billionaire</span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Two AI systems. One ecosystem. Strategic guidance that thinks—and a digital team that executes.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" className="bg-gradient-primary hover:shadow-glow transition-all text-lg px-8" asChild>
                <Link to="/signup">
                  Start MyMentorship Free <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8" asChild>
                <Link to="#demo">See How It Works</Link>
              </Button>
            </div>

            <div className="pt-8">
              <motion.div
                className="relative w-full max-w-4xl mx-auto h-[400px] rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 border border-border overflow-hidden"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center space-y-4 p-8">
                    <Brain className="h-16 w-16 mx-auto text-primary animate-pulse" />
                    <p className="text-lg font-medium">AI Mentor Interface</p>
                    <p className="text-sm text-muted-foreground">Interactive demo coming soon</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 px-4 bg-gradient-subtle">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            className="text-center space-y-4 mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold">
              Information Isn't the Problem.{" "}
              <span className="text-gradient">Execution Is.</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              You've read the books. Watched the courses. But knowing what to do and actually doing it are two different games.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {problems.map((problem, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-8 h-full hover:border-primary/50 transition-colors">
                  <problem.icon className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-bold mb-2">{problem.title}</h3>
                  <p className="text-muted-foreground">{problem.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            className="text-center space-y-4 mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold">
              Two Systems. One{" "}
              <span className="text-gradient">Ecosystem.</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="p-8 h-full gradient-border">
                <Brain className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-2xl font-bold mb-4">AI Mentor</h3>
                <p className="text-muted-foreground mb-6">
                  Your strategic advisor. Asks the right questions. Maps your goals. Tracks your progress. Holds you accountable.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-accent mr-2 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Personalized strategic planning</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-accent mr-2 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Goal tracking and accountability</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-accent mr-2 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Domain-specific expertise</span>
                  </li>
                </ul>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="p-8 h-full gradient-border">
                <Cog className="h-12 w-12 text-accent mb-4" />
                <h3 className="text-2xl font-bold mb-4">AI Assistant</h3>
                <p className="text-muted-foreground mb-6">
                  Your execution engine. Automates workflows. Handles research. Drafts emails. Manages tasks. Frees your time.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-accent mr-2 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Workflow automation via n8n</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-accent mr-2 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Research and content generation</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-accent mr-2 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Task management and reminders</span>
                  </li>
                </ul>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 bg-gradient-subtle">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            className="text-center space-y-4 mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold">
              Trusted by <span className="text-gradient">Top Performers</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-8 h-full">
                  <p className="text-lg mb-6 italic">"{testimonial.quote}"</p>
                  <div className="flex items-center">
                    <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center text-white font-bold mr-4">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <p className="font-semibold">{testimonial.author}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            className="text-center space-y-8 p-12 rounded-2xl bg-gradient-primary"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Start Free. Scale with You.
            </h2>
            <p className="text-xl text-white/90">
              Join thousands of high-performers using AI to think better and execute faster.
            </p>
            <Button size="lg" variant="secondary" className="text-lg px-8" asChild>
              <Link to="/pricing">
                Try MyMentor Today <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
