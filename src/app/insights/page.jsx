"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import React from "react";
import {
  Palette,
  Code2,
  Workflow,
  Lightbulb,
  Wrench,
  Target,
  Handshake,
  Globe,
  Sparkles,
  Linkedin,
  Twitter,
  Github,
} from "lucide-react";

export default function HomePage() {
  const team = [
    {
      name: "Muhammad Muneeb",
      role: "Co-Founder",
      img: "https://randomuser.me/api/portraits/men/32.jpg",
      quote: "I build delightful, reliable systems.",
      socials: {
        linkedin: "#",
        twitter: "#",
        github: "#",
      },
    },
    {
      name: "Aiza Nadeem",
      role: "Co-Founder",
      img: "https://randomuser.me/api/portraits/women/68.jpg",
      quote: "I design experiences people love.",
      socials: {
        linkedin: "#",
        twitter: "#",
        github: "#",
      },
    },
  ];

  const projects = [
    {
      title: "E-Commerce Redesign",
      image:
        "https://images.unsplash.com/photo-1605902711622-cfb43c443c90?auto=format&fit=crop&w=800&q=80",
      description:
        "A modern, user-friendly redesign that boosted sales by 35%.",
    },
    {
      title: "SaaS Platform Launch",
      image:
        "https://images.unsplash.com/photo-1581091870624-9c42e3eea616?auto=format&fit=crop&w=800&q=80",
      description:
        "Built a scalable SaaS platform serving thousands of users daily.",
    },
    {
      title: "Mobile App Revamp",
      image:
        "https://images.unsplash.com/photo-1591696331110-44eebf0b6fa3?auto=format&fit=crop&w=800&q=80",
      description: "Revamped UI/UX to improve engagement and retention rates.",
    },
  ];

  return (
    <main className="bg-white text-gray-800">
      {/* HERO */}
      <section className="relative min-h-screen flex items-center px-6 py-20 bg-gradient-to-br from-white via-gray-50 to-gray-100 overflow-hidden">
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-[var(--brand-primary)]/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-[var(--brand-accent)]/10 rounded-full blur-2xl"></div>

        <div className="relative mx-auto max-w-7xl grid md:grid-cols-2 gap-16 items-center">
          <div className="text-center md:text-left">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="text-5xl md:text-6xl font-extrabold leading-tight tracking-tight text-gray-900"
            >
              Crafting{" "}
              <span className="text-[var(--brand-accent)]">delightful</span> &{" "}
              <span className="text-[var(--brand-primary)]">useful</span>{" "}
              digital experiences
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-6 text-gray-600 md:text-lg max-w-xl mx-auto md:mx-0 leading-relaxed"
            >
              Pixel-Nest blends creativity and engineering to craft modern,
              human-centered digital products that people truly love.
            </motion.p>

            <div className="mt-10 flex gap-4 flex-wrap justify-center md:justify-start">
              <Link href="#services" className="inline-block">
                <motion.button
                  whileHover={{ y: -3, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="px-6 py-3 rounded-full bg-[var(--brand-primary)] text-white font-medium shadow-lg"
                >
                  Explore Services
                </motion.button>
              </Link>

              <Link href="#contact" className="inline-block">
                <motion.button
                  whileHover={{ y: -3, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="px-6 py-3 rounded-full border border-[var(--brand-accent)] text-[var(--brand-accent)] font-medium bg-white shadow-md"
                >
                  Get in Touch
                </motion.button>
              </Link>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9 }}
            className="flex justify-center md:justify-end"
          >
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80"
              alt="Team working on digital project"
              className="w-[95%] max-w-lg rounded-2xl shadow-lg"
            />
          </motion.div>
        </div>
      </section>

      <div className="h-1 bg-gradient-to-r from-[var(--brand-primary)] via-[var(--brand-accent)] to-pink-400"></div>

      {/* Services */}
      <section id="services" className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center">Our Services</h2>
          <p className="text-gray-600 mt-3 text-center max-w-2xl mx-auto">
            We provide solutions that merge design elegance with technical
            excellence.
          </p>

          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {[
              {
                title: "Web Design",
                subtitle: "Human-centered & modern",
                Icon: Palette,
              },
              {
                title: "Web Development",
                subtitle: "Fast & scalable applications",
                Icon: Code2,
              },
              {
                title: "Automation",
                subtitle: "Smart workflows that save time",
                Icon: Workflow,
              },
            ].map((s, idx) => (
              <motion.article
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * idx }}
                className="rounded-2xl bg-white border p-8 flex flex-col items-center text-center gap-4 shadow-sm hover:shadow-lg transition-shadow"
              >
                <s.Icon className="w-10 h-10 text-[var(--brand-primary)]" />
                <h3 className="text-xl font-semibold">{s.title}</h3>
                <p className="text-gray-600 text-sm">{s.subtitle}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 py-24 bg-gray-50">
        <div className="mx-auto max-w-6xl text-center">
          <h2 className="text-3xl font-bold">Why choose Pixel-Nest?</h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 md:grid-cols-3">
            {[
              {
                Icon: Lightbulb,
                title: "Creative Ideas",
                text: "Fresh approaches to solve problems",
              },
              {
                Icon: Wrench,
                title: "Technical Expertise",
                text: "Robust, scalable codebase",
              },
              {
                Icon: Target,
                title: "Goal-Oriented",
                text: "Your business outcomes drive our work",
              },
              {
                Icon: Handshake,
                title: "Partnership",
                text: "We collaborate, not just deliver",
              },
              {
                Icon: Globe,
                title: "Global Mindset",
                text: "Experience across industries",
              },
              {
                Icon: Sparkles,
                title: "Polished Finish",
                text: "Attention to detail that matters",
              },
            ].map((f, idx) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.08 * idx }}
                className="p-8 rounded-2xl bg-white shadow-sm border hover:shadow-md transition"
              >
                <f.Icon className="w-9 h-9 mx-auto text-[var(--brand-primary)]" />
                <h3 className="mt-4 font-semibold text-lg">{f.title}</h3>
                <p className="text-gray-600 text-sm mt-2">{f.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Study */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-6xl grid md:grid-cols-2 gap-12 items-center">
          <div className="grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80"
              alt="Software development"
              className="rounded-2xl shadow-lg object-cover w-full h-56"
            />
            <img
              src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80"
              alt="Cloud computing infrastructure"
              className="rounded-2xl shadow-lg object-cover w-full h-56"
            />
            <img
              src="https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=800&q=80"
              alt="Artificial Intelligence concept"
              className="rounded-2xl shadow-lg object-cover w-full h-56"
            />
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
              alt="IT team collaboration"
              className="rounded-2xl shadow-lg object-cover w-full h-56"
            />
          </div>

          <div>
            <h2 className="text-3xl font-bold">
              Case Study: IT Solutions Transformation
            </h2>
            <p className="mt-4 text-gray-600 leading-relaxed">
              We partnered with a growing tech company to modernize their IT
              infrastructure, streamline workflows, and integrate AI-driven
              automation — improving efficiency and reducing costs.
            </p>
            <Link href="/case-study" className="inline-block mt-8">
              <button className="px-6 py-3 rounded-full bg-[var(--brand-primary)] text-white font-medium shadow-md">
                Read More →
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Works Section */}
      <section className="px-6 py-24 bg-gray-50">
        <div className="mx-auto max-w-6xl text-center">
          <h2 className="text-3xl font-bold">Featured Works</h2>
          <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
            Explore some of our most impactful projects that showcase our design
            and development expertise.
          </p>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 md:grid-cols-3">
            {projects.map((project, idx) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-shadow"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6 text-center">
                  <h3 className="font-semibold text-lg">{project.title}</h3>
                  <p className="mt-2 text-gray-600 text-sm">
                    {project.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet the Founders */}
      <section className="px-6 py-24 bg-gradient-to-br from-white via-gray-50 to-gray-100 relative overflow-hidden">
        {/* Decorative Blurs */}
        <div className="absolute -top-20 -left-20 w-72 h-72 bg-[var(--brand-primary)]/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-[var(--brand-accent)]/20 rounded-full blur-3xl"></div>

        <div className="relative mx-auto max-w-5xl text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl font-bold"
          >
            Meet the Founders
          </motion.h2>

          <div className="mt-16 grid gap-10 sm:grid-cols-2">
            {team.map((m, idx) => (
              <motion.div
                key={m.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="group relative rounded-3xl p-8 bg-white/60 backdrop-blur-xl shadow-xl border border-gray-100 hover:shadow-2xl transition"
              >
                {/* Floating Avatar */}
                <motion.img
                  src={m.img}
                  alt={m.name}
                  initial={{ y: 0 }}
                  animate={{ y: [0, -8, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 4,
                    ease: "easeInOut",
                  }}
                  className="w-28 h-28 rounded-full object-cover shadow-lg mx-auto border-4 border-white"
                />

                <div className="mt-6">
                  <h3 className="font-semibold text-lg">{m.name}</h3>
                  <p className="text-[var(--brand-accent)] text-sm font-medium mt-1">
                    {m.role}
                  </p>
                  <p className="mt-3 text-gray-600 text-sm italic">
                    “{m.quote}”
                  </p>
                </div>

                {/* Social Icons */}
                <div className="mt-6 flex justify-center gap-4">
                  <a
                    href={m.socials.linkedin}
                    target="_blank"
                    className="p-2 rounded-full bg-gray-100 hover:bg-[var(--brand-primary)] hover:text-white transition"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a
                    href={m.socials.twitter}
                    target="_blank"
                    className="p-2 rounded-full bg-gray-100 hover:bg-[var(--brand-primary)] hover:text-white transition"
                  >
                    <Twitter className="w-5 h-5" />
                  </a>
                  <a
                    href={m.socials.github}
                    target="_blank"
                    className="p-2 rounded-full bg-gray-100 hover:bg-[var(--brand-primary)] hover:text-white transition"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="px-6 py-24 bg-[var(--brand-primary)] text-white">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold">Stay in the loop</h2>
          <p className="mt-3 text-white/90">
            Subscribe to our newsletter for updates & insights
          </p>
          <form className="mt-8 flex gap-2 justify-center">
            <input
              type="email"
              placeholder="Your email"
              className="px-4 py-3 rounded-full text-gray-800 w-64 shadow-sm focus:outline-none"
            />
            <button className="px-6 py-3 rounded-full bg-[var(--brand-accent)] font-medium">
              Subscribe
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-16 bg-gray-100 text-gray-700">
        <div className="mx-auto max-w-4xl text-center">
          <h3 className="text-2xl font-bold">Let&apos;s build something remarkable</h3>
          <p className="mt-3 text-gray-600">
            We&apos;re always excited about new projects and collaborations.
          </p>
          <div className="mt-8">
            <Link href="/contact" className="inline-block">
              <motion.button
                whileHover={{ y: -3 }}
                className="px-6 py-3 rounded-full bg-[var(--brand-primary)] text-white font-medium shadow-md"
              >
                Contact us
              </motion.button>
            </Link>
          </div>
          <p className="mt-10 text-sm text-gray-500">
            © 2025 Pixel-Nest. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
