import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Brain, Cog, Database, Shield, Zap, Link as LinkIcon, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const Features = () => {
  const mentorFeatures = [
    {
      icon: Brain,
      title: "Strategic Guidance",
      description: "AI-powered mentorship that adapts to your goals and provides personalized strategies."
    },
    {
      icon: Database,
      title: "Goal Tracking",
      description: "Track progress, measure results, and stay accountable with intelligent progress monitoring."
    },
    {
      icon: Shield,
      title: "Domain Expertise",
      description: "Access specialized knowledge across business, leadership, productivity, and more."
    }
  ];

  const assistantFeatures = [
    {
      icon: Cog,
      title: "Workflow Automation",
      description: "Connect with n8n to automate repetitive tasks and streamline your operations."
    },
    {
      icon: Zap,
      title: "Smart Execution",
      description: "From research to content creation, your AI assistant handles the busywork."
    },
    {
      icon: LinkIcon,
      title: "Seamless Integration",
      description: "Works with your existing tools and platforms for maximum efficiency."
    }
  ];

  const technologies = [
    {
      name: "Huawei Cloud",
      description: "Enterprise-grade infrastructure for reliability and scale"
    },
    {
      name: "Supabase",
      description: "Real-time database and authentication powered by PostgreSQL"
    },
    {
      name: "n8n Automation",
      description: "Flexible workflow automation for endless possibilities"
    },
    {
      name: "Advanced AI Models",
      description: "GPT-4 and Huawei Pangu for intelligent responses"
    }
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
              Two Systems. One{" "}
              <span className="text-gradient">Ecosystem.</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              MyMentor combines strategic AI mentorship with intelligent automation to help you think better and execute faster.
            </p>
          </motion.div>
        </div>
      </section>

      {/* AI Mentor Features */}
      <section className="py-20 px-4 bg-gradient-subtle">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            className="space-y-4 mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center space-x-3">
              <Brain className="h-10 w-10 text-primary" />
              <h2 className="text-4xl font-bold">AI Mentor</h2>
            </div>
            <p className="text-xl text-muted-foreground max-w-2xl">
              Your strategic advisor that asks the right questions, maps your goals, and holds you accountable.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {mentorFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-8 h-full hover:border-primary/50 transition-all hover:shadow-glow">
                  <feature.icon className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Assistant Features */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            className="space-y-4 mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center space-x-3">
              <Cog className="h-10 w-10 text-accent" />
              <h2 className="text-4xl font-bold">AI Assistant</h2>
            </div>
            <p className="text-xl text-muted-foreground max-w-2xl">
              Your execution engine that automates workflows, handles research, and manages tasks.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {assistantFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-8 h-full hover:border-accent/50 transition-all hover:shadow-accent-glow">
                  <feature.icon className="h-12 w-12 text-accent mb-4" />
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-20 px-4 bg-gradient-subtle">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            className="text-center space-y-4 mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold">
              Built on <span className="text-gradient">Enterprise Technology</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Powered by the same infrastructure that runs billion-dollar businesses.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {technologies.map((tech, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-6 hover:border-primary/50 transition-colors">
                  <h3 className="text-lg font-bold mb-2">{tech.name}</h3>
                  <p className="text-sm text-muted-foreground">{tech.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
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
              Let AI Handle the Hard Work
            </h2>
            <p className="text-xl text-white/90">
              Try MyMentor today and experience the power of AI-driven mentorship and automation.
            </p>
            <Button size="lg" variant="secondary" className="text-lg px-8" asChild>
              <Link to="/signup">
                Try MyMentor Today <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Features;
