"use client";
import { motion } from "framer-motion";
import { Check, Star, ArrowRight, Calculator, Shield, Clock, Users, Zap } from "lucide-react";
import Link from "next/link";

const pricingPlans = [
  {
    name: "Starter",
    price: "$5,000",
    description: "Perfect for small businesses and startups",
    features: [
      "Custom website design",
      "Responsive development",
      "SEO optimization",
      "Content management system",
      "3 months support",
      "Performance optimization",
      "Basic analytics setup",
      "Mobile-first approach"
    ],
    popular: false,
    cta: "Get Started",
    color: "from-brand-primary to-brand-accent"
  },
  {
    name: "Professional",
    price: "$15,000",
    description: "Ideal for growing businesses",
    popular: true,
    features: [
      "Everything in Starter",
      "Custom web application",
      "Advanced features & integrations",
      "E-commerce functionality",
      "6 months support",
      "Performance monitoring",
      "Advanced analytics",
      "API development",
      "Database design",
      "Security implementation"
    ],
    cta: "Most Popular",
    color: "from-brand-accent to-brand-primary"
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For large-scale projects",
    features: [
      "Everything in Professional",
      "Full-stack solution",
      "Custom integrations",
      "Scalable architecture",
      "12 months support",
      "24/7 monitoring",
      "Custom reporting",
      "Team training",
      "Documentation",
      "Performance optimization"
    ],
    popular: false,
    cta: "Contact Sales",
    color: "from-brand-primary to-brand-accent"
  }
];

const comparisonFeatures = [
  {
    feature: "Custom Design",
    starter: true,
    professional: true,
    enterprise: true
  },
  {
    feature: "Responsive Development",
    starter: true,
    professional: true,
    enterprise: true
  },
  {
    feature: "SEO Optimization",
    starter: true,
    professional: true,
    enterprise: true
  },
  {
    feature: "E-commerce",
    starter: false,
    professional: true,
    enterprise: true
  },
  {
    feature: "Custom Integrations",
    starter: false,
    professional: true,
    enterprise: true
  },
  {
    feature: "Performance Monitoring",
    starter: false,
    professional: true,
    enterprise: true
  },
  {
    feature: "24/7 Support",
    starter: false,
    professional: false,
    enterprise: true
  },
  {
    feature: "Team Training",
    starter: false,
    professional: false,
    enterprise: true
  }
];

const faqs = [
  {
    question: "What's included in the pricing?",
    answer: "Our pricing includes design, development, testing, deployment, and support. Each package clearly lists what's included so you know exactly what you're getting."
  },
  {
    question: "Can I customize a package?",
    answer: "Absolutely! We can customize any package to fit your specific needs. Contact us for a custom quote tailored to your project requirements."
  },
  {
    question: "Do you offer payment plans?",
    answer: "Yes, we offer flexible payment plans. Typically 50% upfront and 50% upon completion, but we can work with you on other arrangements."
  },
  {
    question: "What about ongoing support?",
    answer: "All packages include support for the specified period. We also offer ongoing maintenance and support packages for continued success."
  },
  {
    question: "How long does development take?",
    answer: "Timelines vary by package: Starter (4-6 weeks), Professional (6-10 weeks), Enterprise (10-16 weeks). We'll provide a detailed timeline during planning."
  },
  {
    question: "Do you provide hosting?",
    answer: "We can recommend hosting solutions and help with setup, but hosting costs are separate. We'll guide you to the best option for your needs."
  }
];

export default function PricingPage() {
  return (
    <main className="pt-20">
      {/* Unique Hero: Tiered cards with shine/glow accent */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-mesh" />
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-brand-primary/10 to-brand-accent/10 rounded-full blur-3xl" />
        </div>

        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-light border border-white/20 text-sm font-medium text-foreground/80 mb-6">
              <span className="w-2 h-2 bg-brand-accent rounded-full"></span>
              Transparent Pricing
            </div>
            <h1 className="text-5xl lg:text-6xl font-display font-bold text-balance mb-6">
              Simple,{" "}
              <span className="gradient-text">Transparent</span>{" "}
              Pricing
            </h1>
            <p className="text-xl text-foreground/70 max-w-3xl mx-auto leading-relaxed">
              No hidden fees, no surprises. Choose the package that fits your needs and budget. 
              All packages include our commitment to quality and your success.
            </p>
          </motion.div>

          {/* Tiered Pricing Cards */}
          <div className="grid gap-8 lg:grid-cols-3">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -20, scale: 1.02 }}
                className={`relative group ${plan.popular ? 'lg:-mt-8 lg:mb-8' : ''}`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-6 py-2 rounded-full bg-gradient-to-r from-brand-accent to-brand-primary text-brand-dark font-semibold text-sm">
                    Most Popular
                  </div>
                )}

                {/* Shine Effect */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform -skew-x-12 -translate-x-full group-hover:translate-x-full"></div>

                <div className="card-premium p-8 h-full relative overflow-hidden">
                  {/* Glow Accent */}
                  <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${plan.color} opacity-80`}></div>

                  {/* Plan Header */}
                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-semibold text-foreground mb-2">
                      {plan.name}
                    </h3>
                    <div className="text-4xl font-bold text-brand-accent mb-2">
                      {plan.price}
                    </div>
                    <p className="text-foreground/70">
                      {plan.description}
                    </p>
                  </div>

                  {/* Features */}
                  <div className="space-y-4 mb-8">
                    {plan.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-3">
                        <Check className="w-5 h-5 text-brand-primary flex-shrink-0" />
                        <span className="text-foreground/80">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <div className="mt-auto">
                    <Link
                      href={plan.name === "Enterprise" ? "/contact" : "/contact"}
                      className={`w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
                        plan.popular
                          ? "bg-gradient-to-r from-brand-accent to-brand-primary text-brand-dark hover:shadow-lg hover:shadow-brand-accent/25"
                          : "bg-white/10 text-foreground hover:bg-white/20 border border-white/20"
                      }`}
                    >
                      {plan.cta}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Calculator */}
      <section className="py-24 relative overflow-hidden bg-gradient-to-b from-transparent to-foreground/[0.02]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="card-premium p-12 lg:p-16"
          >
            <div className="max-w-4xl mx-auto text-center">
              <div className="w-16 h-16 mx-auto mb-6 rounded-2xl glass-light flex items-center justify-center">
                <Calculator className="w-8 h-8 text-brand-primary" />
              </div>
              <h2 className="text-3xl lg:text-4xl font-display font-bold mb-6">
                Need a{" "}
                <span className="gradient-text">Custom Quote</span>?
              </h2>
              <p className="text-xl text-foreground/70 mb-8">
                Use our project calculator to get an estimate based on your specific requirements.
              </p>

              {/* Calculator Form */}
              <div className="grid gap-6 lg:grid-cols-2 mb-8">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Project Type
                  </label>
                  <select className="w-full px-4 py-3 rounded-xl border border-white/20 bg-white/10 backdrop-blur-sm text-foreground focus:outline-none focus:ring-2 focus:ring-brand-primary/50">
                    <option>Website</option>
                    <option>Web Application</option>
                    <option>Mobile App</option>
                    <option>E-commerce</option>
                    <option>Custom Solution</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Timeline
                  </label>
                  <select className="w-full px-4 py-3 rounded-xl border border-white/20 bg-white/10 backdrop-blur-sm text-foreground focus:outline-none focus:ring-2 focus:ring-brand-primary/50">
                    <option>1-2 months</option>
                    <option>3-4 months</option>
                    <option>5-6 months</option>
                    <option>6+ months</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Features
                  </label>
                  <select className="w-full px-4 py-3 rounded-xl border border-white/20 bg-white/10 backdrop-blur-sm text-foreground focus:outline-none focus:ring-2 focus:ring-brand-primary/50">
                    <option>Basic</option>
                    <option>Standard</option>
                    <option>Advanced</option>
                    <option>Enterprise</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Budget Range
                  </label>
                  <select className="w-full px-4 py-3 rounded-xl border border-white/20 bg-white/10 backdrop-blur-sm text-foreground focus:outline-none focus:ring-2 focus:ring-brand-primary/50">
                    <option>$5K - $10K</option>
                    <option>$10K - $25K</option>
                    <option>$25K - $50K</option>
                    <option>$50K+</option>
                  </select>
                </div>
              </div>

              <Link href="/contact" className="btn-primary inline-flex items-center gap-2">
                Get Custom Quote
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-24 relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-display font-bold text-balance mb-6">
              Feature{" "}
              <span className="gradient-text">Comparison</span>
            </h2>
            <p className="text-xl text-foreground/70 max-w-3xl mx-auto leading-relaxed">
              Compare our packages to find the perfect fit for your project needs.
            </p>
          </motion.div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/20">
                  <th className="text-left p-4 font-semibold text-foreground">Feature</th>
                  <th className="text-center p-4 font-semibold text-foreground">Starter</th>
                  <th className="text-center p-4 font-semibold text-foreground">Professional</th>
                  <th className="text-center p-4 font-semibold text-foreground">Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {comparisonFeatures.map((feature, index) => (
                  <tr key={feature.feature} className="border-b border-white/10">
                    <td className="p-4 text-foreground/80">{feature.feature}</td>
                    <td className="p-4 text-center">
                      {feature.starter ? (
                        <Check className="w-5 h-5 text-brand-primary mx-auto" />
                      ) : (
                        <span className="text-foreground/40">—</span>
                      )}
                    </td>
                    <td className="p-4 text-center">
                      {feature.professional ? (
                        <Check className="w-5 h-5 text-brand-primary mx-auto" />
                      ) : (
                        <span className="text-foreground/40">—</span>
                      )}
                    </td>
                    <td className="p-4 text-center">
                      {feature.enterprise ? (
                        <Check className="w-5 h-5 text-brand-primary mx-auto" />
                      ) : (
                        <span className="text-foreground/40">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Guarantees & Trust */}
      <section className="py-24 relative overflow-hidden bg-gradient-to-b from-transparent to-foreground/[0.02]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-display font-bold text-balance mb-6">
              Our{" "}
              <span className="gradient-text">Guarantees</span>
            </h2>
            <p className="text-xl text-foreground/70 max-w-3xl mx-auto leading-relaxed">
              We stand behind our work with guarantees that ensure your satisfaction and success.
            </p>
          </motion.div>

          <div className="grid gap-8 lg:grid-cols-3">
            {[
              {
                icon: Shield,
                title: "100% Satisfaction",
                description: "If you're not completely satisfied, we'll work until you are. Your success is our priority."
              },
              {
                icon: Clock,
                title: "On-Time Delivery",
                description: "We guarantee to deliver your project on time, or we'll work overtime at no extra cost."
              },
              {
                icon: Users,
                title: "Dedicated Support",
                description: "Get direct access to our team throughout your project and beyond with ongoing support."
              }
            ].map((guarantee, index) => (
              <motion.div
                key={guarantee.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center group"
              >
                <div className="card-premium">
                  <div className="w-16 h-16 mx-auto mb-6 rounded-2xl glass-light flex items-center justify-center group-hover:scale-110 transition-transform">
                    <guarantee.icon className="w-8 h-8 text-brand-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {guarantee.title}
                  </h3>
                  <p className="text-foreground/70 leading-relaxed">
                    {guarantee.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-24 relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-display font-bold text-balance mb-6">
              Frequently Asked{" "}
              <span className="gradient-text">Questions</span>
            </h2>
            <p className="text-xl text-foreground/70 max-w-3xl mx-auto leading-relaxed">
              Have questions about our pricing? We&apos;ve got answers to help you make the best decision.
            </p>
          </motion.div>

          <div className="grid gap-6 lg:grid-cols-2">
            {faqs.map((faq, index) => (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card-premium p-6"
              >
                <h3 className="text-lg font-semibold text-foreground mb-3">
                  {faq.question}
                </h3>
                <p className="text-foreground/70 leading-relaxed">
                  {faq.answer}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="card-premium text-center p-12 lg:p-16"
          >
            <h2 className="text-4xl lg:text-5xl font-display font-bold text-balance mb-6">
              Ready to{" "}
              <span className="gradient-text">Get Started</span>?
            </h2>
            <p className="text-xl text-foreground/70 max-w-2xl mx-auto leading-relaxed mb-8">
              Choose the package that fits your needs, or contact us for a custom quote. 
              Let&apos;s build something extraordinary together.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/contact" className="btn-primary inline-flex items-center gap-2">
                Get Started Today
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="/portfolio" className="btn-secondary inline-flex items-center gap-2">
                View Our Work
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
