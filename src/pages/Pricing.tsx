import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ScrollReveal } from '@/components/motion/ScrollReveal';
import { PricingToggle } from '@/components/pricing/PricingToggle';
import { PricingCard } from '@/components/pricing/PricingCard';
import { ComparisonTable } from '@/components/pricing/ComparisonTable';

const Pricing = () => {
  const [isYearly, setIsYearly] = useState(false);

  const plans = [
    {
      name: 'Starter Pack',
      monthlyPrice: 29,
      yearlyPrice: 23,
      description: 'Perfect for getting started',
      features: [
        'Basic AI Mentor',
        '1 project',
        'Limited frameworks',
        'Weekly insights',
        '3 integrations',
        '5 automations/mo',
        'Community access',
      ],
      ctaText: 'Start Free Trial',
      ctaLink: '/signup',
    },
    {
      name: 'Pro',
      monthlyPrice: 79,
      yearlyPrice: 63,
      description: 'For ambitious founders',
      features: [
        'Everything in Starter +',
        'Advanced personalization',
        'Unlimited projects',
        'Deep memory',
        'Blueprint generator',
        'Basic AI Executor',
        '50 automations/mo',
        'CRM/email integrations',
        'KPI dashboard',
        'Weekly performance review',
      ],
      ctaText: 'Get Started',
      ctaLink: '/signup',
    },
    {
      name: 'Scale',
      monthlyPrice: 199,
      yearlyPrice: 159,
      description: 'For scaling operations',
      features: [
        'Everything in Pro +',
        'Full AI Mentor',
        'Full AI Executor',
        'Unlimited automations',
        'Workflow orchestration',
        'Fine-tuned intelligence model',
        'Team mode (2 seats)',
        'Execution playbooks',
        'AI research agent',
        'Priority support',
      ],
      isRecommended: true,
      ctaText: 'Start Scaling',
      ctaLink: '/signup',
    },
    {
      name: 'Enterprise',
      monthlyPrice: 'Custom',
      yearlyPrice: 'Custom',
      description: 'For organizations',
      features: [
        'Everything in Scale +',
        'Unlimited seats',
        'Dedicated architect',
        'Done-for-you automation systems',
        'Custom integrations',
        'Private endpoints',
        'Advanced security & compliance',
        '24/7 support',
      ],
      ctaText: 'Contact Sales',
      ctaLink: '/contact',
    },
  ];

  return (
    <div className="min-h-screen pt-20 overflow-hidden">
      {/* Hero */}
      <section className="relative py-24 px-4">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />

        {/* Decorative blobs */}
        <motion.div
          className="absolute top-0 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        <div className="container mx-auto max-w-7xl relative z-10">
          <motion.div
            className="text-center space-y-6 mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-subtle border border-primary/20 mb-4">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Transparent Pricing</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
              Invest in Your
              <br />
              <span className="text-gradient-primary">Execution Power</span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Start free. Scale as you grow. Cancel anytime.
            </p>
          </motion.div>

          <PricingToggle isYearly={isYearly} onToggle={() => setIsYearly(!isYearly)} />
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {plans.map((plan, index) => (
              <PricingCard
                key={plan.name}
                {...plan}
                isYearly={isYearly}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Feature Comparison */}
      <section className="py-24 px-4 relative">
        <div className="absolute inset-0 bg-gradient-subtle opacity-50" />

        <div className="container mx-auto max-w-7xl relative z-10">
          <ScrollReveal>
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-4xl md:text-5xl font-bold">
                Complete Feature Breakdown
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Every detail, transparently compared
              </p>
            </div>
          </ScrollReveal>

          <ComparisonTable />
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="py-24 px-4">
        <div className="container mx-auto max-w-4xl">
          <ScrollReveal>
            <div className="glass-strong rounded-premium-xl p-8 md:p-12 border border-border/50">
              <h3 className="text-2xl md:text-3xl font-bold mb-6 text-center">
                Questions?
              </h3>
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold mb-2">Can I switch plans anytime?</h4>
                  <p className="text-muted-foreground text-sm">
                    Yes. Upgrade or downgrade instantly. Changes take effect immediately.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">What's included in the free trial?</h4>
                  <p className="text-muted-foreground text-sm">
                    Full access to your chosen plan for 14 days. No credit card required.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">How does billing work?</h4>
                  <p className="text-muted-foreground text-sm">
                    Monthly or annual billing. Annual saves 20%. Cancel anytime, no questions asked.
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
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
                  Ready to Execute?
                </h2>
                <p className="text-xl text-white/90 max-w-2xl mx-auto mb-8">
                  Join founders who've automated 10,000+ hours of work with MyMentor.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    size="lg"
                    variant="secondary"
                    className="text-lg px-8 h-14 shadow-premium-lg hover:scale-105 transition-transform duration-300"
                    asChild
                  >
                    <Link to="/signup">
                      Start Free Trial
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="text-lg px-8 h-14 border-2 border-white text-white hover:bg-white hover:text-primary transition-all duration-300"
                    asChild
                  >
                    <Link to="/contact">Talk to Sales</Link>
                  </Button>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default Pricing;
