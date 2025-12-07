import { useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { HeroElite } from "@/components/hero/HeroElite";
import { DualEngineAnimation } from "@/components/animations/DualEngineAnimation";
import { CognitiveFlywheel } from "@/components/animations/CognitiveFlywheel";
import { FoundersDilemma } from "@/components/sections/FoundersDilemma";
import { ScarcityComparison } from "@/components/sections/ScarcityComparison";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

const Home = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  // Redirect logic removed to allow authenticated users to view the home page
  // if (!loading && user) {
  //   navigate("/dashboard", { replace: true });
  // }

  // Show loading state while checking auth
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Elite Hero Section */}
      <HeroElite />

      {/* Founder's Dilemma Section */}
      <ScrollReveal direction="up">
        <FoundersDilemma />
      </ScrollReveal>

      {/* Scarcity Comparison Section */}
      <ScrollReveal direction="up">
        <ScarcityComparison />
      </ScrollReveal>

      {/* Dual Engine Visualization */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <ScrollReveal direction="up">
            <div className="text-center mb-12">
              <h2 className="text-display-sm md:text-display-md font-bold mb-6">
                <span className="text-gradient-primary">Your AI Co-Pilot</span>{" "}
                Architecture
              </h2>
              <p className="text-body-lg text-muted-foreground max-w-2xl mx-auto">
                Two specialized AI systems working in perfect harmony to amplify
                your capabilities
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.2}>
            <DualEngineAnimation />
          </ScrollReveal>
        </div>
      </section>

      {/* Cognitive Flywheel Section */}
      <ScrollReveal direction="up">
        <CognitiveFlywheel className="bg-gradient-subtle" />
      </ScrollReveal>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <ScrollReveal direction="up">
            <motion.div
              className="text-center space-y-8 p-12 rounded-premium-lg animated-gradient shadow-premium-xl"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white">
                Start Free. Scale with You.
              </h2>
              <p className="text-xl text-white/90 max-w-2xl mx-auto">
                Join thousands of high-performers using AI to think better and
                execute faster.
              </p>
              <Button
                size="lg"
                variant="secondary"
                className="text-lg px-8 shadow-premium-lg hover-glow group"
                asChild
              >
                <Link to="/pricing">
                  Try MyMentor Today{" "}
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </motion.div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default Home;
