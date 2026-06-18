"use client";
import { motion } from "framer-motion";
import { Code, Palette, Sparkle, Smartphone, Zap, Globe, Workflow, ArrowRight, Star, Target, Users, Award, Clock, CheckCircle, Quote, Calendar, User, ExternalLink } from "lucide-react";
import Link from "next/link";
import { Syne } from "next/font/google";
const syne = Syne({ subsets: ["latin"], weight: ["400", "600", "700"] });

export function AboutSection() {
  const timeline = [
    "2022 — Started freelancing and shipping bespoke websites",
    "2023 — Served international clients and expanded services",
    "2024 — Pixel Nest was born: a studio for design + code + automation",
    "2025 — Building future-ready brands across the globe",
  ];

  return (
    <section
      id="about"
      className="relative py-28 overflow-hidden bg-gradient-to-b from-background to-background/95"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          viewport={{ once: true }}
          className="grid lg:grid-cols-2 gap-20 items-center"
        >
          {/* Left Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-white/20 bg-foreground/5 text-sm font-medium text-white backdrop-blur-md shadow-sm">
              <Sparkle className="w-4 h-4 text-white" />
              About Pixel Nest
            </div>
            <h2 className="text-4xl lg:text-6xl font-display font-extrabold leading-tight">
              We Are{" "}
              <span className="bg-gradient-to-r from-[#45A29E] to-[#FFD34F] bg-clip-text text-transparent">
                Pixel Nest
              </span>
            </h2>
            <p className="text-lg lg:text-xl text-foreground/70 max-w-xl leading-relaxed">
              A duo of builder–designers crafting premium digital experiences
              that blend aesthetics with performance. We believe in design that
              not only looks stunning but also drives measurable impact.
            </p>

            {/* Timeline */}
            <div className="space-y-5 text-foreground/60">
              {timeline.map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 bg-gradient-to-r from-[#45A29E] to-[#FFD34F] rounded-full shadow-md"></div>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Visuals */}
          <div className="relative grid grid-cols-2 gap-6">
            {/* Code Icon Box - First Color */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="aspect-square rounded-3xl bg-[#45A29E] flex items-center justify-center shadow-xl backdrop-blur-md"
            >
              <Code className="w-14 h-14 text-white" />
            </motion.div>

            {/* Palette Icon Box - Second Color */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="aspect-square rounded-3xl bg-[#FFD34F] flex items-center justify-center shadow-xl backdrop-blur-md"
            >
              <Palette className="w-14 h-14 text-white" />
            </motion.div>
          </div>

          {/* Floating Gradient Blobs */}
          <motion.div
            animate={{ y: [0, -20, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-8 -right-8 w-32 h-32 bg-[#45A29E]/30 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ y: [0, 20, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-10 -left-10 w-28 h-28 bg-[#FFD34F]/30 rounded-full blur-3xl"
          />
        </motion.div>
      </div>
    </section>
  );
}



// ✅ Google Fonts (Syne)



export function ServicesSection() {
  const services = [
    {
      icon: Code,
      title: "Web Development",
      description:
        "Custom websites built with modern technologies and best practices",
      features: ["React/Next.js", "WordPress", "Shopify", "Webflow"],
      color: "from-brand-primary to-brand-accent",
      price: "From $3,500",
    },
    {
      icon: Palette,
      title: "UI/UX Design",
      description: "Beautiful, intuitive interfaces that enhance user experience",
      features: ["Figma", "Wireframes", "Design Systems", "Prototyping"],
      color: "from-brand-accent to-brand-primary",
      price: "From $2,500",
    },
    {
      icon: Smartphone,
      title: "Mobile Development",
      description: "Native and cross-platform mobile applications",
      features: ["React Native", "TypeScript", "Figma", "Firebase"],
      color: "from-brand-primary to-brand-accent",
      price: "From $8,000",
    },
    {
      icon: Zap,
      title: "Performance Optimization",
      description:
        "Lightning-fast websites that rank higher and convert better",
      features: ["Core Web Vitals", "SEO", "Analytics", "A/B Testing"],
      color: "from-brand-accent to-brand-primary",
      price: "From $1,500",
    },
    {
      icon: Globe,
      title: "E-commerce Solutions",
      description: "Complete online stores that drive sales and growth",
      features: ["Shopify", "WooCommerce", "Payment Integration", "Inventory"],
      color: "from-brand-primary to-brand-accent",
      price: "From $5,000",
    },
    {
      icon: Workflow,
      title: "Automation & Integration",
      description: "Streamline workflows and connect your business tools",
      features: ["n8n", "API Integration", "Zapier", "Custom Workflows"],
      color: "from-brand-accent to-brand-primary",
      price: "From $2,000",
    },
  ];

  return (
    <section
      id="services"
      className={`${syne.className} font-syne py-28 relative overflow-hidden bg-gradient-to-br from-brand-dark via-brand-primary/5 to-brand-dark`}
    >
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-brand-primary/20 rounded-full blur-[180px]" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-brand-accent/20 rounded-full blur-[200px]" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-sm font-medium text-black shadow-lg mb-6">
            <span className="w-2 h-2 bg-brand-accent rounded-full animate-pulse"></span>
            Our Premium Services
          </span>
          <h2 className="text-4xl lg:text-6xl font-bold text-black tracking-tight mb-6">
            Elevate Your <span className="gradient-text">Digital Journey</span>
          </h2>
          <p className="text-lg lg:text-xl text-black/70 max-w-3xl mx-auto leading-relaxed">
            From ideation to execution, we craft solutions that combine
            innovation, aesthetics, and performance — empowering your brand to
            thrive in the digital era.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid gap-10 sm:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ y: -12, scale: 1.03 }}
              className="relative group rounded-3xl overflow-hidden bg-white/5 backdrop-blur-xl border border-white/10 p-8 shadow-2xl transition-all duration-500 hover:shadow-brand-primary/30"
            >
              {/* Hover Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/10 via-transparent to-brand-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative space-y-6">
                {/* Icon */}
                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} p-0.5 shadow-lg`}
                >
                  <div className="w-full h-full rounded-2xl bg-white flex items-center justify-center">
                    <service.icon className="w-8 h-8 text-brand-primary" />
                  </div>
                </div>

                {/* Content */}
                <div>
                  <h3 className="text-2xl font-semibold text-black mb-4">
                    {service.title}
                  </h3>
                  <p className="text-black/70 leading-relaxed mb-5">
                    {service.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2 text-sm text-black/70"
                      >
                        <CheckCircle className="w-4 h-4 text-brand-accent" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* Price */}
                  <div className="text-xl font-bold text-brand-accent">
                    {service.price}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <Link
            href="/services"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-brand-primary to-brand-accent text-black font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
          >
            View All Services
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}




export function PortfolioSection() {
  const projects = [
    {
      title: "E-commerce Platform",
      category: "Web Development",
      description:
        "A modern e-commerce solution built with Next.js and Shopify, featuring advanced filtering and seamless checkout.",
      image: "/web2.png",
      tech: ["Next.js", "Shopify", "Tailwind CSS", "Stripe"],
      link: "https://www.quranandnamaz.com/",
      results: [
        "300% increase in conversions",
        "50% faster page load",
        "Mobile-first design",
      ],
    },
    {
      title: "Corporate Website",
      category: "UI/UX Design",
      description:
        "A sophisticated corporate website with custom animations and responsive design that reflects the brand's premium positioning.",
      image: "/web1.png",
      tech: ["Framer", "Figma", "GSAP", "Webflow"],
      link: "https://andre.customerswebdemo.com/debt/",
      results: [
        "200% increase in engagement",
        "Improved brand perception",
        "Better user experience",
      ],
    },
    {
      title: "Mobile App",
      category: "Mobile Development",
      description:
        "Cross-platform mobile application with native performance and intuitive user interface design.",
      image:
        "/web4.png",
      tech: ["React Native", "TypeScript", "Figma", "Firebase"],
      link: "https://219dev.com/",
      results: [
        "4.8/5 App Store rating",
        "100K+ downloads",
        "95% user retention",
      ],
    },
    {
      title: "Automation Dashboard",
      category: "Automation",
      description:
        "Custom workflow automation platform that streamlines business processes and increases efficiency.",
      image: "/web3.png",
      tech: ["n8n", "Node.js", "PostgreSQL", "Docker"],
      link: "https://bolderadventurepark.com/blizzard/",
      results: ["80% time savings", "Reduced errors", "Improved productivity"],
    },
  ];

  return (
    <section
      id="portfolio"
      className={`${syne.className} font-syne py-24 relative overflow-hidden`}
    >
      {/* Background Gradient Blob */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-gradient-to-tl from-brand-primary/5 to-brand-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-light border border-white/20 text-sm font-medium text-foreground/80 mb-6">
            <span className="w-2 h-2 bg-brand-accent rounded-full" />
            Our Work
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-balance mb-6">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-xl text-foreground/70 max-w-3xl mx-auto leading-relaxed">
            Discover how we&apos;ve helped businesses transform their digital
            presence with innovative design and cutting-edge technology.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid gap-8 lg:grid-cols-2">
          {projects.map((project, idx) => (
            <motion.a
              key={project.title}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group block bg-card-bg rounded-2xl overflow-hidden shadow-lg"
            >
                {/* Image with Overlay */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                    <div className="p-6 text-white">
                      <p className="text-sm font-medium mb-2">View Project</p>
                      <ArrowRight className="w-5 h-5" />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between text-sm font-medium text-brand-primary">
                    <span>{project.category}</span>
                    <span className="flex items-center gap-1 text-xs text-foreground/60">
                      <span className="w-1.5 h-1.5 bg-brand-accent rounded-full" />
                      Featured
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-foreground group-hover:text-brand-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-foreground/70 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-foreground">
                      Key Results:
                    </h4>
                    {project.results.map((res, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 text-sm text-foreground/60"
                      >
                        <span className="w-1.5 h-1.5 bg-brand-accent rounded-full" />
                        {res}
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs font-medium text-foreground/60 bg-foreground/5 rounded-full border border-foreground/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.a>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12"
        >
          <Link
            href="/portfolio"
            className="btn-secondary inline-flex items-center gap-2"
          >
            View All Projects <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}









export function WhyChooseSection() {
  const reasons = [
    {
      icon: Award,
      title: "Award-Winning Quality",
      description:
        "Recognized globally by design and tech communities for delivering premium digital solutions.",
      stats: "15+ Awards",
    },
    {
      icon: Users,
      title: "Global Client Base",
      description:
        "We’ve partnered with brands across 25+ countries to create digital experiences that scale.",
      stats: "200+ Clients",
    },
    {
      icon: Clock,
      title: "Fast Delivery",
      description:
        "Our agile process ensures timely delivery — without ever compromising on quality.",
      stats: "2-4 Weeks",
    },
    {
      icon: Target,
      title: "Results-Driven",
      description:
        "We focus on measurable outcomes that create long-term business impact.",
      stats: "95% Success Rate",
    },
  ];

  return (
    <section
      className={`${syne.className} py-24 bg-gray-50 relative overflow-hidden`}
    >
      {/* Header */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="inline-block px-4 py-1 text-sm font-medium text-black/70 bg-[#45A29E]/20 rounded-full mb-4">
            Why Choose Us
          </p>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-black mb-6">
            The <span className="text-[#45A29E]">Pixel Nest</span> Advantage
          </h2>
          <p className="text-lg text-black/70 max-w-2xl mx-auto leading-relaxed">
            A reliable partner for businesses that value creativity, precision,
            and results. Here’s why clients trust us.
          </p>
        </motion.div>
      </div>

      {/* Cards */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className="rounded-2xl bg-white shadow-sm border border-gray-200 p-8 text-center transition-all"
            >
              <div className="w-14 h-14 mx-auto flex items-center justify-center rounded-xl bg-[#45A29E]/15 mb-5">
                <reason.icon className="w-7 h-7 text-[#45A29E]" />
              </div>
              <h3 className="text-xl font-semibold text-black mb-3">
                {reason.title}
              </h3>
              <p className="text-black/70 text-sm leading-relaxed mb-4">
                {reason.description}
              </p>
              <div className="text-lg font-bold text-[#45A29E]">
                {reason.stats}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}


// assuming you have these icons


export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "CEO, TechStart Inc.",
      content:
        "Pixel Nest transformed our online presence completely. Our new website not only looks stunning but has increased our conversion rate by 300%. The team's attention to detail and strategic approach exceeded our expectations.",
      rating: 5,
      avatar:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop",
    },
    {
      name: "Michael Chen",
      role: "Marketing Director, GrowthCo",
      content:
        "Working with Pixel Nest was a game-changer for our business. They didn't just build a website—they created a digital experience that perfectly captures our brand and drives results. Highly recommended!",
      rating: 5,
      avatar:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400&auto=format&fit=crop",
    },
    {
      name: "Emily Rodriguez",
      role: "Founder, Creative Studio",
      content:
        "The team at Pixel Nest is incredibly talented and professional. They delivered our e-commerce platform on time and within budget, and the results have been phenomenal. Our sales have increased by 250%!",
      rating: 5,
      avatar:
        "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=400&auto=format&fit=crop",
    },
  ];

  return (
    <section
      className={`${syne.className} py-24 relative overflow-hidden bg-[#45A29E] text-white`}
    >
      {/* Gradient Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-white/10 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tl from-white/10 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 text-sm font-medium bg-white/20 rounded-full mb-4">
            Client Success Stories
          </span>
          <h2 className="text-4xl lg:text-5xl font-extrabold mb-6">
            What Our{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/70">
              Clients Say
            </span>
          </h2>
          <p className="text-lg max-w-3xl mx-auto leading-relaxed text-white/80">
            Real feedback from brands and leaders who partnered with Pixel Nest
            to elevate their digital presence.
          </p>
        </motion.div>

        {/* Testimonials */}
        <div className="grid gap-8 lg:grid-cols-3">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="relative rounded-2xl bg-white/10 p-8 border border-white/20 shadow-lg backdrop-blur-md"
            >
              {/* Quote Icon */}
              <div className="absolute -top-5 left-6 w-12 h-12 rounded-full bg-[#45A29E] flex items-center justify-center shadow-lg">
                <Quote className="w-6 h-6 text-white" />
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1 mb-4 mt-2">
                {[...Array(t.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 text-yellow-400 fill-yellow-400"
                  />
                ))}
              </div>

              {/* Content */}
              <p className="text-white/90 leading-relaxed mb-6 italic">
                &quot;{t.content}&quot;
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-white/30"
                />
                <div>
                  <h4 className="font-semibold text-white">{t.name}</h4>
                  <p className="text-white/70 text-sm">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BlogSection() {
  const blogPosts = [
    {
      title: "Top 10 Reasons Why Businesses Need a Professional Website in 2025",
      excerpt:
        "In today’s fast-paced digital world, having a professional website is no longer a luxury.",
      category: "Web Need",
      readTime: "5 min read",
      date: "March 15, 2025",
      image: "/blog1.jpg",
      color: "from-[#45A29E] to-[#FFD34F]",
    },
    {
      title: "Why SEO-Optimized Websites Are the Key to Online Success in 2025",
      excerpt:
        "In today’s digital-first world, simply having a website is not enough. If your website is not optimized for SEO, you might lose visibility.",
      category: "SEO",
      readTime: "8 min read",
      date: "March 12, 2025",
      image: "/blog2.jpg",
      color: "from-[#45A29E] to-[#FFD34F]",
    },
    {
      title: "The Future of Web Development: Trends Every Business Should Know in 2025",
      excerpt:
        "The digital landscape is evolving faster than ever before. In 2025, web development is not just about building websites.",
      category: "Development",
      readTime: "6 min read",
      date: "March 10, 2025",
      image: "/blog3.jpg",
      color: "from-[#45A29E] to-[#FFD34F]",
    },
  ];

  return (
    <section
      className={`${syne.className} py-24 relative overflow-hidden bg-gradient-to-b from-[#0D1B2A] via-[#1B263B] to-[#0D1B2A] text-white`}
    >
      {/* Glow background blobs */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-10 left-1/2 w-[700px] h-[700px] -translate-x-1/2 bg-[#45A29E]/20 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#FFD34F]/20 rounded-full blur-3xl animate-pulse-slow" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl lg:text-5xl font-extrabold mb-6 relative inline-block">
            Industry{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#45A29E] to-[#FFD34F]">
              Insights
            </span>
            <span className="absolute left-1/2 -bottom-3 h-1 w-28 -translate-x-1/2 rounded-full bg-gradient-to-r from-[#45A29E] to-[#FFD34F]" />
          </h2>
          <p className="text-lg max-w-3xl mx-auto leading-relaxed text-white/70">
            Stay updated with the latest trends, tips, and insights from the
            world of design, development, and digital growth.
          </p>
        </motion.div>

        {/* Blog Cards */}
        <div className="grid gap-12 lg:grid-cols-3">
          {blogPosts.map((post, index) => (
            <motion.div
              key={post.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group cursor-pointer"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/10 bg-white/5 backdrop-blur-md transition-all hover:border-white/30">
                {/* Image */}
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-black/30 to-black/10" />
                </div>

                {/* Content */}
                <div className="p-6 space-y-5">
                  <div className="flex items-center gap-3 text-sm">
                    <span
                      className={`px-3 py-1 rounded-full bg-gradient-to-r ${post.color} text-white font-medium`}
                    >
                      {post.category}
                    </span>
                    <span className="text-white/60">{post.readTime}</span>
                  </div>

                  <h3 className="text-xl font-bold text-white group-hover:text-[#45A29E] transition-colors">
                    {post.title}
                  </h3>

                  <p className="text-white/70 leading-relaxed">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between pt-4">
                    <span className="text-sm text-white/50">{post.date}</span>
                    <ExternalLink className="w-4 h-4 text-white/40 group-hover:text-[#45A29E] transition-colors" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <Link
            href="/blog"
            className="inline-flex items-center gap-3 px-7 py-3 rounded-full bg-gradient-to-r from-[#45A29E] to-[#FFD34F] font-semibold text-white shadow-lg hover:scale-105 hover:shadow-xl transition-transform"
          >
            View All Posts
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}


export function CTABanner() {
  return (
    <section className="relative py-28 overflow-hidden">
      {/* Elegant Gradient Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-tr from-[#45A29E]/20 via-[#FFD34F]/10 to-[#45A29E]/20" />
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute w-[900px] h-[900px] -top-32 -left-32 bg-[#45A29E]/10 rounded-full blur-[180px]"
        />
        <motion.div
          animate={{ rotate: [360, 0] }}
          transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
          className="absolute w-[700px] h-[700px] -bottom-24 -right-24 bg-[#FFD34F]/10 rounded-full blur-[160px]"
        />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className={`relative ${syne.className}`}
        >
          {/* Main CTA Card */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#45A29E]/10 to-[#FFD34F]/10 p-12 lg:p-16 shadow-2xl backdrop-blur-xl border border-black/10">

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white/10 text-black/90 backdrop-blur-md border border-black/20 text-sm font-semibold"
            >
              <span className="w-2.5 h-2.5 bg-black rounded-full animate-pulse"></span>
              Ready to Get Started?
              <span className="w-2.5 h-2.5 bg-black rounded-full animate-pulse"></span>
            </motion.div>

            {/* Headline */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
              className="mt-6 text-4xl lg:text-6xl font-bold text-black text-center"
            >
              Let’s Build Something{" "}
              <span className="bg-gradient-to-r from-[#45A29E] to-[#FFD34F] bg-clip-text text-transparent">
                Extraordinary
              </span>
              {" "}Together
            </motion.h2>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              viewport={{ once: true }}
              className="mt-4 text-lg lg:text-xl text-black/70 text-center max-w-2xl mx-auto leading-relaxed"
            >
              Transform your digital presence with a high-end, visually stunning, and results-driven experience. Let’s create something that stands out.
              </motion.p>
            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              viewport={{ once: true }}
              className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-6"
            >
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-[#45A29E] to-[#FFD34F] text-black font-semibold shadow-lg hover:scale-105 transition-transform"
              >
                Get a Free Quote
                <ArrowRight className="w-5 h-5" />
              </Link>

              <Link
                href="/portfolio"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-black/10 text-black font-semibold border border-black/20 shadow-lg hover:bg-black/20 transition"
              >
                View Our Work
                <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              viewport={{ once: true }}
              className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-center"
            >
              {[
                { icon: Globe, title: "Global Reach", desc: "Worldwide clients" },
                { icon: Zap, title: "Fast Delivery", desc: "Quick turnaround" },
                { icon: Star, title: "Premium Quality", desc: "Award-winning work" },
              ].map((item, i) => (
                <div key={i}>
                  <div className="w-14 h-14 mx-auto mb-3 rounded-xl bg-black/10 flex items-center justify-center">
                    <item.icon className="w-6 h-6 text-black" />
                  </div>
                  <p className="text-black font-medium mb-1">{item.title}</p>
                  <p className="text-black/60">{item.desc}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}



// You might need to define 'syne' if it's a specific font you're using.
// For this example, I'll use a generic sans-serif.
// const syne = { className: "font-sans" };

export function ProcessSectionUnique() {
  const processSteps = [
    {
      step: "01",
      title: "Discovery & Strategy",
      description:
        "We dive deep into your business goals, target audience, and technical requirements to create a comprehensive strategy.",
      duration: "1-2 weeks",
      deliverables: [
        "Project brief",
        "Technical requirements",
        "Timeline & milestones",
      ],
      // Using the teal-like color for step 01 and 03
      bgColor: "bg-[#53A598]",
      bgFrom: "from-[#53A598]",
      bgTo: "to-[#6cc7bb]", // A slightly lighter shade for gradient
    },
    {
      step: "02",
      title: "Design & Prototyping",
      description:
        "Our designers create beautiful, intuitive interfaces with interactive prototypes for user testing and feedback.",
      duration: "2-3 weeks",
      deliverables: ["Wireframes", "UI designs", "Interactive prototypes"],
      // Using the yellow-like color for step 02 and 04
      bgColor: "bg-[#FFDF64]",
      bgFrom: "from-[#FFDF64]",
      bgTo: "to-[#ffe780]", // A slightly lighter shade for gradient
    },
    {
      step: "03",
      title: "Development & Testing",
      description:
        "Expert developers build your solution using modern technologies with continuous testing and quality assurance.",
      duration: "4-8 weeks",
      deliverables: [
        "Functional application",
        "Testing reports",
        "Performance metrics",
      ],
      bgColor: "bg-[#53A598]",
      bgFrom: "from-[#53A598]",
      bgTo: "to-[#6cc7bb]",
    },
    {
      step: "04",
      title: "Launch & Optimization",
      description:
        "We deploy your solution and provide ongoing support, monitoring, and optimization for continued success.",
      duration: "1-2 weeks",
      deliverables: [
        "Live deployment",
        "Performance monitoring",
        "Support documentation",
      ],
      bgColor: "bg-[#FFDF64]",
      bgFrom: "from-[#FFDF64]",
      bgTo: "to-[#ffe780]",
    },
  ];

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.7 } },
  };

  return (
    <section
      id="process"
      // Use a generic font or define 'syne' if you have it
      className={`font-sans py-28 relative bg-white overflow-hidden`}
    >
      {/* Floating Gradient Blobs - simplified for CSS */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute -top-20 -left-20 w-[500px] h-[500px] bg-[#53A598]/15 rounded-full blur-[150px]" />
        <div className="absolute top-40 right-1/4 w-[400px] h-[400px] bg-[#FFDF64]/15 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-1/3 w-[500px] h-[500px] bg-[#53A598]/10 rounded-full blur-[180px]" />
        <div className="absolute -bottom-20 -right-20 w-[500px] h-[500px] bg-[#FFDF64]/10 rounded-full blur-[150px]" />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, amount: 0.5 }}
          className="text-center mb-20"
        >
          <span className="px-5 py-2 text-sm rounded-full border border-black/10 bg-white/60 backdrop-blur-md inline-flex items-center gap-2 mb-6 text-gray-700 shadow-lg">
            <span className="w-2 h-2 bg-[#53A598] rounded-full animate-pulse" />
            Our Process
          </span>
          <h2 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Step-by-Step{" "}
            <span className="bg-gradient-to-r from-[#53A598] to-[#FFDF64] bg-clip-text text-transparent">
              Workflow
            </span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            A clear and transparent journey from idea to execution. Every
            milestone keeps you informed and confident.
          </p>
        </motion.div>

        {/* Unique Grid/Blob Layout */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-x-16 gap-y-24 justify-items-center mt-20">
          {/* Connecting Lines/Blobs - simplified with CSS for visual effect, a true SVG path would be complex */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <svg className="w-full h-full" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* This is a highly simplified representation. For a true organic look, you'd need d-path values for SVG. */}
              {/* Example of a circular path that could connect blobs - needs precise positioning */}
              <circle cx="50" cy="50" r="35" stroke="url(#gradientStroke)" strokeWidth="0.5" strokeDasharray="3 3" />
              <defs>
                <linearGradient id="gradientStroke" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#53A598" />
                  <stop offset="100%" stopColor="#FFDF64" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          {/* Individual Process Cards */}
          {processSteps.map((step, index) => (
            <motion.div
              key={step.step}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
              className={`relative p-8 rounded-[40px] shadow-lg border border-white/40
                w-full max-w-[380px] min-h-[350px]
                flex flex-col justify-start items-start
                text-white group overflow-hidden
                ${index === 0 ? "md:justify-self-end md:mr-16 lg:justify-self-end lg:mr-24" : ""}
                ${index === 1 ? "md:justify-self-start md:ml-16 lg:justify-self-start lg:ml-24" : ""}
                ${index === 2 ? "md:justify-self-end md:mr-16 lg:justify-self-end lg:mr-24" : ""}
                ${index === 3 ? "md:justify-self-start md:ml-16 lg:justify-self-start lg:ml-24" : ""}
                `}
              // Apply specific positioning to approximate the image layout
              style={{
                background: `linear-gradient(135deg, ${step.bgFrom.replace('from-', '')} 0%, ${step.bgTo.replace('to-', '')} 100%)`,
                // These translate values are for a rough approximation on larger screens
                // You'll need media queries and more specific values for perfect placement
                // This is to try and break the grid and make them overlap slightly
                transform: `translate(${index === 0 ? '-5%' : index === 1 ? '5%' : index === 2 ? '-5%' : '5%'}, ${index < 2 ? '0%' : '0%'})`
              }}
            >
              {/* Subtle background texture/blur inside the blob */}
              <div className="absolute inset-0 rounded-[40px] opacity-20"
                style={{
                  background: `radial-gradient(circle at 10% 10%, rgba(255,255,255,0.3) 0%, transparent 50%),
                                  radial-gradient(circle at 90% 90%, rgba(0,0,0,0.1) 0%, transparent 50%)`,
                }}
              />


              <div className="relative z-10">
                <div className="text-5xl font-extrabold mb-4 opacity-70">
                  {step.step}
                </div>
                <h3 className="text-2xl font-semibold mb-4">{step.title}</h3>
                <p className="text-gray-100 mb-4 text-sm">{step.description}</p>
                <div className="text-sm font-medium mb-4">
                  Duration: {step.duration}
                </div>
                <ul className="space-y-2 text-sm">
                  {step.deliverables.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-gray-100">
                      <CheckCircle className="w-4 h-4 text-white opacity-80" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Ensure you have lucide-react installed: npm install lucide-react or yarn add lucide-react
// To use this:
// 1. Make sure Tailwind CSS is set up in your project.
// 2. Install framer-motion: npm install framer-motion or yarn add framer-motion
// 3. Install lucide-react: npm install lucide-react or yarn add lucide-react
// 4. Import and render <ProcessSectionUnique /> in your desired component.



export function StatsSection() {
  const stats = [
    {
      number: "200+",
      label: "Projects Delivered",
      description: "Successfully completed projects across various industries"
    },
    {
      number: "98%",
      label: "Client Satisfaction",
      description: "Average client satisfaction rating across all projects"
    },
    {
      number: "25+",
      label: "Countries Served",
      description: "Global reach with clients from diverse regions"
    },
    {
      number: "15+",
      label: "Industry Awards",
      description: "Recognition from design and development communities"
    },
    {
      number: "4.9/5",
      label: "Average Rating",
      description: "Consistent 5-star reviews from our clients"
    },
    {
      number: "24hrs",
      label: "Response Time",
      description: "Average response time for client inquiries"
    }
  ];

  return (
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
            Numbers That{" "}
            <span className="gradient-text">Speak</span>
          </h2>
          <p className="text-xl text-foreground/70 max-w-3xl mx-auto leading-relaxed">
            Our track record speaks for itself. Here are the metrics that demonstrate
            our commitment to excellence and client success.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-2 xl:grid-cols-3">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group"
            >
              <div className="card-premium text-center p-8">
                <div className="text-4xl lg:text-5xl font-bold text-brand-accent mb-3 group-hover:scale-110 transition-transform">
                  {stat.number}
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {stat.label}
                </h3>
                <p className="text-foreground/70 leading-relaxed">
                  {stat.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TechStackSection() {
  const techCategories = [
    {
      category: "Frontend",
      technologies: [
        "React",
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Framer Motion",
      ],
    },
    {
      category: "Backend",
      technologies: ["Node.js", "Python", "PostgreSQL", "MongoDB", "Redis"],
    },
    {
      category: "Cloud & DevOps",
      technologies: ["AWS", "Azure", "Docker", "Kubernetes", "CI/CD"],
    },
    {
      category: "Design & Tools",
      technologies: ["Figma", "Adobe Suite", "Sketch", "Principle", "Lottie"],
    },
  ];

  return (
    <section
      className={`${syne.className} py-24 relative overflow-hidden bg-[#45A29E] text-white`}
    >
      {/* Decorative Background Blobs */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-10 left-1/4 w-[500px] h-[500px] bg-gradient-to-tr from-white/20 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[450px] h-[450px] bg-gradient-to-bl from-white/10 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl lg:text-5xl font-extrabold mb-6 relative inline-block">
            Our{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/70">
              Tech Stack
            </span>
            {/* Gradient underline */}
            <span className="absolute left-1/2 -bottom-3 h-1 w-24 -translate-x-1/2 rounded-full bg-gradient-to-r from-white to-[#1f5d56]" />
          </h2>
          <p className="text-lg max-w-3xl mx-auto text-white/80 leading-relaxed">
            We build with the best tools in the industry — scalable, secure, and
            future-ready. Our stack empowers creativity and performance.
          </p>
        </motion.div>

        {/* Tech Category Cards */}
        <div className="grid gap-10 lg:grid-cols-2">
          {techCategories.map((category, index) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ y: -6, scale: 1.02 }}
            >
              <div className="relative p-8 rounded-3xl bg-white/10 backdrop-blur-md shadow-xl border border-white/20 hover:border-white/40 transition-all duration-300">
                <h3 className="text-2xl font-bold text-white mb-6">
                  {category.category}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {category.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-4 py-2 rounded-xl bg-white/10 text-white font-semibold text-sm border border-white/20 hover:bg-white/20 hover:shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Emerging Tech Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <div className="relative p-10 rounded-3xl bg-gradient-to-br from-white/10 to-[#1f5d56]/40 backdrop-blur-md shadow-2xl border border-white/30 hover:border-white/50 transition-all duration-300 text-center">
            <h3 className="text-2xl font-bold text-white mb-6">
              Emerging Technologies
            </h3>
            <p className="text-white/85 mb-8 max-w-2xl mx-auto">
              Constantly experimenting with new technologies to deliver
              innovative and future-proof solutions.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                "AI/ML",
                "Blockchain",
                "IoT",
                "AR/VR",
                "Edge Computing",
                "Serverless",
              ].map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 rounded-xl bg-white/10 text-white font-semibold text-sm border border-white/20 hover:bg-white/20 hover:scale-110 hover:shadow-lg transition-all duration-300 cursor-pointer"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}


export function PricingTeaserSection() {
  const plans = [
    {
      title: "Starter",
      price: "From $5,000",
      description: "Perfect for small businesses and startups",
      features: ["Basic website", "Responsive design", "SEO optimization", "3 months support"],
      color: "#45A29E",
    },
    {
      title: "Professional",
      price: "From $15,000",
      description: "Ideal for growing businesses",
      features: ["Custom web app", "Advanced features", "Performance optimization", "6 months support"],
      color: "#FFD34F",
    },
    {
      title: "Enterprise",
      price: "Custom",
      description: "For large-scale projects",
      features: ["Full-stack solution", "Custom integrations", "Scalable architecture", "12 months support"],
      color: "#45A29E",
    }
  ];

  return (
    <section className="relative py-28 overflow-hidden bg-gradient-to-b from-[#f8f9fa] to-[#f1f3f5]">
      {/* Decorative Background Blobs */}
      <motion.div
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="absolute top-[-150px] left-[-100px] w-[500px] h-[500px] bg-[#45A29E]/20 rounded-full blur-[180px] -z-10"
      />
      <motion.div
        animate={{ rotate: [360, 0] }}
        transition={{ duration: 70, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-[-120px] right-[-100px] w-[400px] h-[400px] bg-[#FFD34F]/20 rounded-full blur-[160px] -z-10"
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className={`text-center ${syne.className}`}
        >
          {/* Header */}
          <div className="mb-16 space-y-4">
            <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 border border-black/10 text-black/70 text-sm font-medium backdrop-blur-md">
              <span className="w-2.5 h-2.5 rounded-full bg-[#45A29E] animate-pulse"></span>
              Transparent Pricing
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-black">
              Ready to <span className="bg-gradient-to-r from-[#45A29E] to-[#FFD34F] bg-clip-text text-transparent">Invest</span> in Your Success?
            </h2>
            <p className="text-lg text-black/70 max-w-3xl mx-auto leading-relaxed">
              Flexible, transparent pricing plans designed to meet your project needs. Choose the perfect plan for your business and see exactly what’s included.
            </p>
          </div>

          {/* Pricing Cards Grid */}
          <div className="grid lg:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="relative p-8 rounded-3xl shadow-2xl border border-black/10 bg-white hover:scale-105 transition-transform cursor-pointer"
                style={{ borderTop: `4px solid ${plan.color}` }}
              >
                {/* Plan Header */}
                <h3 className="text-2xl font-semibold text-black mb-2">{plan.title}</h3>
                <div className="text-3xl font-bold text-black mb-4">{plan.price}</div>
                <p className="text-black/70 mb-6">{plan.description}</p>

                {/* Features */}
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-black/70">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: plan.color }}></span>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#45A29E] to-[#FFD34F] text-black font-semibold shadow-lg hover:scale-105 transition-transform"
                >
                  Choose Plan
                  <ArrowRight className="w-4 h-4" />
                </Link>

                {/* Highlight Badge for middle card */}
                {index === 1 && (
                  <div className="absolute top-4 right-4 bg-[#FFD34F]/20 text-black px-3 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="mt-12">
            <Link
              href="/pricing"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-black text-white font-semibold hover:bg-black/80 transition"
            >
              View Full Pricing
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}


export function AwardsSection() {
  const awards = [
    {
      title: "Best Web Design Agency 2024",
      organization: "Design Awards",
      year: "2024",
      description: "Recognized for exceptional creativity and innovation in web design"
    },
    {
      title: "Top Mobile App Developer",
      organization: "Tech Excellence Awards",
      year: "2024",
      description: "Awarded for outstanding mobile application development"
    },
    {
      title: "Excellence in Digital Transformation",
      organization: "Digital Innovation Summit",
      year: "2023",
      description: "Honored for helping businesses transform their digital presence"
    },
    {
      title: "Client Choice Award",
      organization: "Client Satisfaction Index",
      year: "2023",
      description: "Highest client satisfaction rating in the industry"
    }
  ];

  return (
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
            Awards &{" "}
            <span className="gradient-text">Recognition</span>
          </h2>
          <p className="text-xl text-foreground/70 max-w-3xl mx-auto leading-relaxed">
            Our commitment to excellence has been recognized by industry leaders and design communities worldwide.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-2">
          {awards.map((award, index) => (
            <motion.div
              key={award.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group"
            >
              <div className="card-premium p-8">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-16 h-16 rounded-2xl glass-light flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Star className="w-8 h-8 text-brand-accent" />
                  </div>
                  <span className="text-sm font-medium text-brand-primary bg-brand-primary/10 px-3 py-1 rounded-full">
                    {award.year}
                  </span>
                </div>

                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {award.title}
                </h3>
                <p className="text-brand-primary font-medium mb-3">
                  {award.organization}
                </p>
                <p className="text-foreground/70 leading-relaxed">
                  {award.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ImageScrollerSection() {
  const fallback =
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1600&auto=format&fit=crop";

  const userImgs = [
    "https://i.pinimg.com/736x/b3/94/aa/b394aaf34ecc43945a0523118083cc56.jpg",
    "https://i.pinimg.com/1200x/6b/da/c6/6bdac6876f1c9010b5cded0a58f4712d.jpg",
    "https://i.pinimg.com/736x/32/04/a0/3204a0923c23d27a651420c8407e585d.jpg",
    "https://i.pinimg.com/1200x/ec/c2/17/ecc217e5986e846f40de88a9b9e5b0f2.jpg",
    "https://i.pinimg.com/1200x/ba/b1/ab/bab1abeaf6ea90b7565dd7c446e5e7b2.jpg",
    "https://i.pinimg.com/736x/74/6e/d1/746ed13aaa0b53d6b458e65c9564be7b.jpg",
    "https://i.pinimg.com/736x/13/f7/0d/13f70dd0534797f49992d64c6d4f43ec.jpg",
    "https://i.pinimg.com/736x/b4/07/d9/b407d97642d266013347c4855046fdb5.jpg",
    "https://i.pinimg.com/1200x/4a/fa/8c/4afa8c44156fd3b6ee0788554fc6727d.jpg",
    "https://i.pinimg.com/736x/2a/b7/a0/2ab7a0ba8df54ccce0c0ae8001935864.jpg",
    "https://i.pinimg.com/1200x/6c/d8/15/6cd8155d833a45fd4b77990921567d26.jpg",
    "https://i.pinimg.com/736x/30/80/ec/3080eccf2f953fc8c45655d00cef4ce7.jpg",
  ];

  // 5 Columns
  const columns = Array.from({ length: 5 }, (_, colIdx) =>
    userImgs.filter((_, idx) => idx % 5 === colIdx)
  );

  return (
    <section
      className={`${syne.className} relative py-28 overflow-hidden bg-gradient-to-b from-[#0D1B2A] via-[#1B263B] to-[#0D1B2A]`}
    >
      {/* Background Blobs */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0D1B2A] via-[#1B263B] to-[#0D1B2A]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full blur-[160px] bg-gradient-to-tr from-[#45A29E]/30 to-[#FFD34F]/20 opacity-60" />
      </div>

      {/* Heading */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center mb-16">
        <span className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-sm font-medium text-[#45A29E] shadow-md shadow-[#45A29E]/20">
          <span className="w-2.5 h-2.5 bg-[#45A29E] rounded-full animate-pulse"></span>
          Live Showcase
        </span>
        <h2 className="mt-6 text-4xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
          Scrolling <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#45A29E] to-[#FFD34F]">Highlights</span>
        </h2>
        <p className="mt-4 text-lg max-w-2xl mx-auto text-white/70">
          Web Development, UI/UX, Cloud, DevOps, Security, Analytics & E-commerce.
        </p>
      </div>

      {/* Scroller Grid */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-6 max-w-7xl mx-auto px-6 lg:px-8">
        {columns.map((imgs, colIdx) => (
          <div
            key={colIdx}
            className="relative h-[700px] overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md shadow-lg shadow-black/30"
          >
            <div
              className={`flex flex-col gap-6 will-change-transform ${colIdx % 2 === 0 ? "animate-scroller-down" : "animate-scroller-up"
                } group-hover:[animation-play-state:paused]`}
              style={{ animationDuration: `${20 + colIdx * 2}s` }}
            >
              {[...imgs, ...imgs].map((src, i) => (
                <div
                  key={i}
                  className="rounded-2xl overflow-hidden transition-transform duration-300 hover:scale-[1.07] hover:shadow-2xl hover:shadow-[#FFD34F]/40"
                >
                  <img
                    src={src}
                    alt="IT services showcase"
                    className="w-full h-72 object-cover"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.src = fallback;
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Animations */}
      <style>{`
        @keyframes scrollDown { 
          from { transform: translateY(0); } 
          to { transform: translateY(-50%); } 
        }
        @keyframes scrollUp { 
          from { transform: translateY(-50%); } 
          to { transform: translateY(0); } 
        }
        .animate-scroller-down { animation: scrollDown linear infinite; }
        .animate-scroller-up { animation: scrollUp linear infinite; }
      `}</style>
    </section>
  );
}

export function TestimonialsCarouselSection() {
  const testimonials = [
    {
      text: "Hey team! VERY happy!!! Everything is looking amazing! You are amazing! I appreciate you so much!",
    },
    {
      text: "Aww that was sooo sweet 🥰 I’m grateful for you as well!! You have been an amazing asset. Can’t wait to work together on new strategies as well! 💕",
    },
    {
      text: "THESE LOOK SO GOOD. I'm beyond impressed.",
    },
    {
      text: "Woo!! That one is perfect. Keep going exactly like this!",
    },
    {
      text: "Pixel Nest delivered beyond expectations. Fast, premium and on-brand.",
    },
    {
      text: "Our conversions jumped 38% after launch. Flawless execution.",
    },
    {
      text: "Incredible communication and design sense. 10/10 would recommend.",
    },
    {
      text: "The animations and performance are outstanding. Feels world-class.",
    }
  ];

  const Card = ({ text }) => (
    <div className="shrink-0 w-[380px] md:w-[460px] rounded-2xl border border-white/15 bg-white/5 p-6 text-foreground/90">
      <p className="leading-relaxed">{text}</p>
    </div>
  );

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-mesh" />
        <div className="absolute top-0 right-0 w-[700px] h-[700px] rounded-full blur-3xl bg-gradient-to-bl from-brand-primary/10 to-brand-accent/10" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-light border border-white/20 text-sm font-medium text-foreground/80">
            <span className="w-2 h-2 bg-brand-accent rounded-full"></span>
            Client Love
          </div>
          <h3 className="mt-4 text-3xl md:text-4xl font-display font-bold">
            What people are <span className="gradient-text">saying</span>
          </h3>
        </div>

        {/* Track */}
        <div className="relative overflow-hidden">
          <div className="flex gap-6 animate-carousel group hover:[animation-play-state:paused]">
            {[...testimonials, ...testimonials].map((t, i) => (
              <Card key={i} text={t.text} />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes carouselMove { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .animate-carousel { width: max-content; animation: carouselMove 28s linear infinite; }
      `}</style>
    </section>
  );
}


