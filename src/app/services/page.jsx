"use client";
import { motion } from "framer-motion";
import { Code, Palette, Smartphone, Zap, Globe, Workflow, ArrowRight, CheckCircle, Filter, Search } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/lib/brand";

export default function ServicesPage() {
  return (
    <main className="pt-20">
      {/* Unique Hero: Mosaic of angled cards with magnetic hover */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-mesh" />
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[800px] h-[800px] bg-gradient-to-br from-brand-primary/10 to-brand-accent/10 rounded-full blur-3xl" />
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
              What We Offer
            </div>
            <h1 className="text-5xl lg:text-6xl font-display font-bold text-balance mb-6">
              Our{" "}
              <span className="gradient-text">Services</span>
            </h1>
            <p className="text-xl text-foreground/70 max-w-3xl mx-auto leading-relaxed">
              From concept to launch, we provide comprehensive digital solutions that help businesses 
              thrive in the digital landscape. Each service is tailored to your specific needs and goals.
            </p>
          </motion.div>

          {/* Mosaic Grid of Service Cards */}
          <div className="grid gap-8 lg:grid-cols-2 xl:grid-cols-3">
            {siteConfig.services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30, rotate: -5 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ 
                  y: -20, 
                  rotate: 2, 
                  scale: 1.05,
                  transition: { duration: 0.3 }
                }}
                className="group cursor-pointer"
              >
                <div className="card-premium p-8 h-full transform transition-all duration-300 hover:shadow-2xl">
                  {/* Service Icon */}
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-primary to-brand-accent p-0.5 mb-6 group-hover:scale-110 transition-transform">
                    <div className="w-full h-full rounded-2xl bg-white dark:bg-brand-dark flex items-center justify-center">
                      <div className="w-8 h-8 bg-gradient-to-br from-brand-primary to-brand-accent rounded-lg"></div>
                    </div>
                  </div>

                  {/* Service Content */}
                  <h3 className="text-2xl font-semibold text-foreground mb-3 group-hover:text-brand-primary transition-colors">
                    {service.name}
                  </h3>
                  <p className="text-foreground/70 leading-relaxed mb-6">
                    {service.longDesc}
                  </p>

                  {/* Service Category */}
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-primary/10 text-brand-primary text-sm font-medium mb-6">
                    {service.category}
                  </div>

                  {/* CTA */}
                  <div className="mt-auto">
                    <Link
                      href={`/services/${service.id}`}
                      className="inline-flex items-center gap-2 text-brand-accent hover:text-brand-primary transition-colors font-medium group-hover:gap-3"
                    >
                      Learn More
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Categories & Filters */}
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
              Service{" "}
              <span className="gradient-text">Categories</span>
            </h2>
            <p className="text-xl text-foreground/70 max-w-3xl mx-auto leading-relaxed">
              Explore our services by category to find the perfect solution for your business needs.
            </p>
          </motion.div>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {["All", "Development", "Design", "Infrastructure", "Business"].map((category) => (
              <button
                key={category}
                className="px-6 py-3 rounded-xl border border-white/20 bg-white/10 backdrop-blur-sm text-foreground hover:bg-brand-primary/20 hover:border-brand-primary/40 transition-all font-medium"
              >
                {category}
              </button>
            ))}
          </div>

          {/* Service Grid with Enhanced Details */}
          <div className="grid gap-8 lg:grid-cols-2">
            {siteConfig.services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="card-premium p-8">
                  <div className="flex items-start gap-6">
                    {/* Service Icon */}
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-brand-primary to-brand-accent p-0.5 flex-shrink-0">
                      <div className="w-full h-full rounded-2xl bg-white dark:bg-brand-dark flex items-center justify-center">
                        <div className="w-10 h-10 bg-gradient-to-br from-brand-primary to-brand-accent rounded-lg"></div>
                      </div>
                    </div>

                    {/* Service Details */}
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <h3 className="text-2xl font-semibold text-foreground">
                          {service.name}
                        </h3>
                        <span className="px-3 py-1 rounded-full bg-brand-primary/10 text-brand-primary text-sm font-medium">
                          {service.category}
                        </span>
                      </div>
                      
                      <p className="text-foreground/70 leading-relaxed mb-4">
                        {service.longDesc}
                      </p>

                      {/* Key Benefits */}
                      <div className="space-y-2 mb-6">
                        <h4 className="text-sm font-semibold text-foreground">Key Benefits:</h4>
                        <div className="flex flex-wrap gap-2">
                          {["Custom Solutions", "Expert Team", "Fast Delivery", "Ongoing Support"].map((benefit) => (
                            <span
                              key={benefit}
                              className="px-3 py-1 text-xs font-medium text-foreground/60 bg-foreground/5 rounded-full border border-foreground/10"
                            >
                              {benefit}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* CTA Buttons */}
                      <div className="flex flex-col sm:flex-row gap-3">
                        <Link
                          href={`/services/${service.id}`}
                          className="btn-primary inline-flex items-center gap-2"
                        >
                          Learn More
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                        <Link
                          href="/contact"
                          className="btn-secondary inline-flex items-center gap-2"
                        >
                          Get Quote
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Services */}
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
              Why Choose{" "}
              <span className="gradient-text">Our Services</span>
            </h2>
            <p className="text-xl text-foreground/70 max-w-3xl mx-auto leading-relaxed">
              We don&apos;t just deliver projects—we build long-term partnerships that drive 
              continuous growth and success for your business.
            </p>
          </motion.div>

          <div className="grid gap-8 lg:grid-cols-3">
            {[
              {
                icon: "Award",
                title: "Award-Winning Quality",
                description: "Our work has been recognized by industry leaders and design communities worldwide."
              },
              {
                icon: "Users",
                title: "Global Experience",
                description: "We've served clients from 25+ countries, delivering consistent quality across cultures."
              },
              {
                icon: "Clock",
                title: "Fast Delivery",
                description: "We pride ourselves on meeting deadlines without compromising on quality."
              },
              {
                icon: "Target",
                title: "Results-Driven",
                description: "Every project is designed with measurable outcomes and business growth in mind."
              },
              {
                icon: "Star",
                title: "Premium Support",
                description: "We provide ongoing support and maintenance to ensure your success."
              },
              {
                icon: "Zap",
                title: "Innovation First",
                description: "We stay ahead of the curve with the latest technologies and best practices."
              }
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center group"
              >
                <div className="card-premium">
                  <div className="w-16 h-16 mx-auto mb-6 rounded-2xl glass-light flex items-center justify-center group-hover:scale-110 transition-transform">
                    <div className="w-8 h-8 bg-gradient-to-br from-brand-primary to-brand-accent rounded-lg"></div>
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-foreground/70 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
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
              Let&apos;s discuss your project and see how we can help bring your vision to life. 
              We&apos;re excited to learn more about your business and goals.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/contact" className="btn-primary inline-flex items-center gap-2">
                Get a Free Quote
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


