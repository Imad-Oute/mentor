import { useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { AnimatedHeadline, AnimatedText } from "@/components/ui/animated-text";
import { DualEngineAnimation } from "@/components/animations/DualEngineAnimation";
import { CognitiveFlywheel } from "@/components/animations/CognitiveFlywheel";
import { FoundersDilemma } from "@/components/sections/FoundersDilemma";
import { ScarcityComparison } from "@/components/sections/ScarcityComparison";

const Home = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  // Redirect authenticated users to dashboard
  useEffect(() => {
    if (!loading && user) {
      navigate("/dashboard", { replace: true });
    }
  }, [user, loading, navigate]);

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
      {/* Hero Section with Enhanced Animations */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden min-h-screen flex items-center">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-transparent" />

        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl"
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.5, 0.3, 0.5],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 4,
            }}
          />
        </div>

        <div className="container mx-auto max-w-6xl relative z-10">
          <motion.div
            className="text-center space-y-8"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Logo with glow animation */}
            <motion.div
              className="inline-block mb-8"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <motion.img
                src="/logo.png"
                alt="MyMentor Logo"
                className="h-20 w-auto mx-auto"
                animate={{
                  filter: [
                    "drop-shadow(0 0 20px rgba(0, 102, 255, 0.3))",
                    "drop-shadow(0 0 40px rgba(0, 102, 255, 0.5))",
                    "drop-shadow(0 0 20px rgba(0, 102, 255, 0.3))",
                  ],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </motion.div>

            <AnimatedHeadline
              text="Get Mentored Like a Billionaire"
              size="xl"
              gradient
              className="mb-6"
            />

            <AnimatedText
              text="Two AI systems. One ecosystem. Strategic guidance that thinks—and a digital team that executes."
              className="text-xl text-muted-foreground max-w-2xl mx-auto"
            />

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Button
                size="lg"
                className="animated-gradient hover-glow text-lg px-8 shadow-premium-lg"
                asChild
              >
                <Link to="/signup">
                  Start MyMentorship Free <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 glass hover-glow"
                asChild
              >
                <Link to="#demo">See How It Works</Link>
              </Button>
            </motion.div>

            {/* Hero Banner with Parallax */}
            {/* <motion.div
              className="pt-12"
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <motion.div
                className="relative w-full max-w-4xl mx-auto rounded-premium-lg overflow-hidden border border-border shadow-premium-xl"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <motion.img
                  src="/readmebannerimage.png"
                  alt="MyMentor Platform Interface"
                  className="w-full h-auto"
                  animate={{
                    y: [0, -10, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent pointer-events-none" />
              </motion.div>
            </motion.div> */}
          </motion.div>
        </div>
      </section>

      {/* Founder's Dilemma Section */}
      <FoundersDilemma />

      {/* Scarcity Comparison Section */}
      <ScarcityComparison />

      {/* Dual Engine Visualization */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <AnimatedHeadline
              text="Your AI Co-Pilot Architecture"
              size="lg"
              className="mb-6"
            />
            <AnimatedText
              text="Two specialized AI systems working in perfect harmony to amplify your capabilities"
              className="text-xl text-muted-foreground max-w-2xl mx-auto"
            />
          </motion.div>

          <DualEngineAnimation />
        </div>
      </section>

      {/* Cognitive Flywheel Section */}
      <CognitiveFlywheel className="bg-gradient-subtle" />

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            className="text-center space-y-8 p-12 rounded-premium-lg animated-gradient shadow-premium-xl"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Start Free. Scale with You.
            </h2>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Join thousands of high-performers using AI to think better and execute faster.
            </p>
            <Button
              size="lg"
              variant="secondary"
              className="text-lg px-8 shadow-premium-lg hover-glow"
              asChild
            >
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
