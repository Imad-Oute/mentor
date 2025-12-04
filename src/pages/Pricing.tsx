import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Check, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const Pricing = () => {
  const plans = [
    {
      name: "Free",
      price: "$0",
      description: "Perfect for exploring MyMentor",
      features: [
        "Limited AI Mentor conversations",
        "2 automated tasks per day",
        "Basic goal tracking",
        "Community support",
        "7-day conversation history"
      ],
      cta: "Start Free",
      highlighted: false
    },
    {
      name: "Pro",
      price: "$49",
      period: "/month",
      description: "For serious performers",
      features: [
        "Unlimited AI Mentor access",
        "Unlimited task automation",
        "Advanced analytics & insights",
        "Priority support",
        "Unlimited conversation history",
        "Custom mentor training",
        "n8n workflow integrations",
        "API access"
      ],
      cta: "Get Started",
      highlighted: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "For teams and organizations",
      features: [
        "Everything in Pro",
        "Team accounts & management",
        "Custom AI model training",
        "Dedicated success manager",
        "SLA guarantees",
        "Advanced security & compliance",
        "White-label options",
        "Custom integrations"
      ],
      cta: "Contact Sales",
      highlighted: false
    }
  ];

  const comparisonFeatures = [
    { feature: "AI Mentor Conversations", free: "10/day", pro: "Unlimited", enterprise: "Unlimited" },
    { feature: "Task Automation", free: "2/day", pro: "Unlimited", enterprise: "Unlimited" },
    { feature: "Goal Tracking", free: "Basic", pro: "Advanced", enterprise: "Advanced" },
    { feature: "Conversation History", free: "7 days", pro: "Unlimited", enterprise: "Unlimited" },
    { feature: "Analytics", free: "—", pro: "✓", enterprise: "✓" },
    { feature: "Priority Support", free: "—", pro: "✓", enterprise: "✓" },
    { feature: "API Access", free: "—", pro: "✓", enterprise: "✓" },
    { feature: "Team Management", free: "—", pro: "—", enterprise: "✓" },
    { feature: "Custom Training", free: "—", pro: "—", enterprise: "✓" },
    { feature: "SLA", free: "—", pro: "—", enterprise: "✓" }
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
              Start Free. <span className="text-gradient">Scale with You.</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Choose the plan that fits your ambition. Upgrade anytime as you grow.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={plan.highlighted ? "md:-mt-8" : ""}
              >
                <Card
                  className={`p-8 h-full flex flex-col ${
                    plan.highlighted
                      ? "gradient-border shadow-glow"
                      : "border-border"
                  }`}
                >
                  {plan.highlighted && (
                    <div className="text-center mb-4">
                      <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-gradient-primary text-white">
                        Most Popular
                      </span>
                    </div>
                  )}
                  
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                    <div className="flex items-baseline justify-center">
                      <span className="text-4xl font-bold">{plan.price}</span>
                      {plan.period && (
                        <span className="text-muted-foreground ml-1">{plan.period}</span>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">{plan.description}</p>
                  </div>

                  <ul className="space-y-3 mb-8 flex-grow">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start">
                        <Check className="h-5 w-5 text-accent mr-2 mt-0.5 flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    size="lg"
                    className={
                      plan.highlighted
                        ? "bg-gradient-primary hover:shadow-glow w-full"
                        : "w-full"
                    }
                    variant={plan.highlighted ? "default" : "outline"}
                    asChild
                  >
                    <Link to={plan.name === "Enterprise" ? "/contact" : "/signup"}>
                      {plan.cta}
                    </Link>
                  </Button>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Comparison */}
      <section className="py-20 px-4 bg-gradient-subtle">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            className="text-center space-y-4 mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold">Feature Comparison</h2>
            <p className="text-xl text-muted-foreground">
              See what's included in each plan
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left p-4 font-semibold">Feature</th>
                      <th className="text-center p-4 font-semibold">Free</th>
                      <th className="text-center p-4 font-semibold">Pro</th>
                      <th className="text-center p-4 font-semibold">Enterprise</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonFeatures.map((item, index) => (
                      <tr key={index} className="border-b border-border last:border-0">
                        <td className="p-4 text-sm">{item.feature}</td>
                        <td className="p-4 text-center text-sm text-muted-foreground">
                          {item.free}
                        </td>
                        <td className="p-4 text-center text-sm">{item.pro}</td>
                        <td className="p-4 text-center text-sm">{item.enterprise}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </motion.div>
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
              Ready to Get Started?
            </h2>
            <p className="text-xl text-white/90">
              Join thousands of high-performers using AI to achieve more.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="text-lg px-8" asChild>
                <Link to="/signup">
                  Start Free Trial <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 border-white text-white hover:bg-white/10" asChild>
                <Link to="/contact">Talk to Sales</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Pricing;
