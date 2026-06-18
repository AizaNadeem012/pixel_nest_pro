"use client";
import { CheckCircle2 } from "lucide-react";

import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";
import SkillModal from "../../components/SkillModal";
import {
  ArrowRight,
  Lightbulb,
  Rocket,
  Users,
  Code,
  Palette,
  Cog,
  PenTool,
  Globe,
  Layers,
  ShoppingBag,
  Cpu,
  Database,
  Cloud,
} from "lucide-react";
import { Syne } from "next/font/google";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const marquee = [
  "Google",
  "Microsoft",
  "Shopify",
  "AWS",
  "Figma",
  "Adobe",
  "Stripe",
  "Airbnb",
];

const skills = [
  {
    title: "Shopify Development",
    icon: ShoppingBag,
    desc: "We craft bespoke Shopify e-commerce experiences that are not only visually stunning but also optimized for conversions and long-term customer retention.",
    points: [
      "Custom Themes",
      "Headless Shopify",
      "Store Automation",
      "App Integrations",
    ],
  },
  {
    title: "Full Stack Development",
    icon: Code,
    desc: "Our team specializes in building modern, full stack web applications with a focus on scalability and performance.",
    points: [
      "Next.js & React",
      "Node.js APIs",
      "Scalable Cloud Hosting",
      "CI/CD Pipelines",
    ],
  },
  {
    title: "UI/UX Design",
    icon: Palette,
    desc: "Our UI/UX process is focused on creating elegant, intuitive, and human-centered interfaces that captivate users and drive engagement.",
    points: [
      "Wireframes & Prototypes",
      "Design Systems",
      "A/B Testing",
      "Responsive Layouts",
    ],
  },
  {
    title: "Automation",
    icon: Cog,
    desc: "Save time and resources by automating repetitive tasks and complex workflows to streamline your business operations.",
    points: [
      "Zapier / Make workflows",
      "CRM Integrations",
      "Email Automations",
      "Custom Scripts",
    ],
  },
  {
    title: "Logo & Branding",
    icon: PenTool,
    desc: "A strong brand identity is your most valuable asset. We design memorable logos and comprehensive brand guidelines.",
    points: [
      "Logo Design",
      "Brand Guidelines",
      "Color Systems",
      "Typography Kits",
    ],
  },
  {
    title: "Framer Development",
    icon: Layers,
    desc: "We harness the power of Framer to build highly interactive and visually stunning websites with smooth animations and robust CMS capabilities.",
    points: [
      "Dynamic Animations",
      "CMS Integration",
      "SEO Optimization",
      "Custom Components",
    ],
  },
  {
    title: "Webflow Development",
    icon: Globe,
    desc: "Our Webflow expertise allows us to build pixel-perfect, no-code websites that are fast, scalable, and easy to manage.",
    points: [
      "Marketing Websites",
      "Landing Pages",
      "CMS Setup",
      "Custom Animations",
    ],
  },
  {
    title: "Custom Theme Dev",
    icon: Cpu,
    desc: "For businesses that need a unique online presence, we specialize in custom theme development with a performance-first mindset.",
    points: [
      "Tailwind & Next.js",
      "Reusable Components",
      "Dark/light modes",
      "Performance First",
    ],
  },
  {
    title: "API Integrations",
    icon: Database,
    desc: "Connect your platforms and unlock new capabilities with our API integration services. We build bridges between your systems.",
    points: [
      "Third-Party API",
      "Custom API Development",
      "Data Synchronization",
      "Secure Authentication",
    ],
  },
];

export default function AgencyPage() {
  const [selected, setSelected] = useState(null);
  const [open, setOpen] = useState(false);

  function openSkill(s) {
    setSelected(s);
    setOpen(true);
  }

  return (
    <main className={syne.className}>
      {/* HERO */}
      <section className="relative min-h-[90vh] flex items-center justify-center bg-gradient-to-br from-[#1f4f4c] via-[#3a8b88] to-[#45A29E] text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://source.unsplash.com/1600x900/?technology,futuristic')] bg-cover bg-center opacity-20" />
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
            We Build{" "}
            <span className="text-yellow-300">Next-Gen Digital Experiences</span>
          </h1>
          <p className="mt-4 text-lg md:text-xl opacity-90 max-w-2xl mx-auto">
            PixelNest is a future-focused web agency delivering scalable,
            design-driven solutions that empower brands across industries.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="px-6 py-3 rounded-xl bg-white text-[#1f4f4c] font-semibold shadow hover:bg-gray-100 transition inline-flex items-center gap-2"
            >
              Start a Project <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/services"
              className="px-6 py-3 rounded-xl border border-white text-white font-semibold hover:bg-white/10 transition inline-flex items-center gap-2"
            >
              Explore Services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <section className="bg-white border-y border-gray-200 py-6 overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap">
          {marquee.concat(marquee).map((logo, i) => (
            <div
              key={i}
              className="mx-8 text-lg font-semibold text-gray-600 opacity-80"
            >
              {logo}
            </div>
          ))}
        </div>
      </section>

      {/* SKILLS LONG SECTION */}
      <section className="py-24 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl md:text-5xl font-bold">
              Our <span className="text-[#45A29E]">Expertise</span>
            </h2>
            <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
              From custom e-commerce stores to high-performance web
              applications, we don&apos;t just build websites—we engineer digital
              solutions that drive real business growth.
            </p>
          </div>
          <div className="mt-16 grid gap-10 lg:grid-cols-2 xl:grid-cols-3">
            {skills.map((s) => (
              <div
                key={s.title}
                className="p-8 rounded-2xl border border-gray-200 bg-white hover:shadow-xl transition flex flex-col"
              >
                <s.icon className="w-12 h-12 mb-4 text-[#45A29E]" />
                <h3 className="text-2xl font-semibold">{s.title}</h3>
                <p className="text-gray-600 mt-2 flex-grow">{s.desc}</p>
                <ul className="mt-6 space-y-2 text-gray-700 text-sm">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-[#45A29E] rounded-full" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* METRICS */}
      <section className="py-20 bg-[#45A29E] text-white">
        <div className="max-w-7xl mx-auto px-6 text-center grid md:grid-cols-4 gap-8">
          {[
            ["+120 Projects", "Delivered across industries"],
            ["$25M+", "Client Revenue Impact"],
            ["99.9%", "Uptime on SaaS apps"],
            ["20k+", "Daily active users"],
          ].map(([stat, desc]) => (
            <div key={stat}>
              <h3 className="text-4xl font-bold">{stat}</h3>
              <p className="opacity-90 mt-2">{desc}</p>
            </div>
          ))}
        </div>
      </section>


      {/* PORTFOLIO ICONS */}
<section className="py-24 bg-gray-50">
  <div className="max-w-7xl mx-auto px-6 text-center">
    <h2 className="text-3xl md:text-5xl font-bold">
      Our <span className="text-[#45A29E]">Portfolio of Skills</span>
    </h2>
    <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
      A diverse toolkit we bring to every collaboration — blending creativity,
      technology, and strategy.
    </p>

          <div className="mt-16 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-10">
      {[
        { icon: Code, label: "Web Development" },
        { icon: Palette, label: "UI/UX Design" },
        { icon: ShoppingBag, label: "E-Commerce" },
        { icon: Globe, label: "Webflow & No-Code" },
        { icon: Layers, label: "Framer" },
        { icon: Cpu, label: "Custom Themes" },
        { icon: Database, label: "API Integrations" },
        { icon: Cloud, label: "Cloud Hosting" },
      ].map((item) => (
        <motion.button
          key={item.label}
          onClick={() => openSkill({ title: item.label, desc: "Detailed case studies and highlights coming soon.", points: [] })}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          className="p-8 rounded-2xl border border-gray-200 bg-white hover:shadow-lg transition flex flex-col items-center"
        >
          <item.icon className="w-12 h-12 text-[#45A29E] mb-4" />
          <p className="font-semibold text-gray-800">{item.label}</p>
        </motion.button>
      ))}
    </div>
    <SkillModal open={open} onClose={() => setOpen(false)} skill={selected} />
  </div>
</section>




      {/* PROCESS */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-bold">
            Our <span className="text-[#45A29E]">Approach</span>
          </h2>
          <div className="mt-16 grid md:grid-cols-3 gap-10">
            {[
              {
                icon: Lightbulb,
                title: "Discovery",
                desc: "We align with your vision, explore challenges, and define success metrics.",
              },
              {
                icon: Rocket,
                title: "Execution",
                desc: "Agile sprints, transparent communication, and continuous improvements.",
              },
              {
                icon: Users,
                title: "Launch",
                desc: "Seamless delivery, stakeholder training, and long-term growth support.",
              },
            ].map((step) => (
              <div
                key={step.title}
                className="p-10 rounded-2xl border border-gray-200 bg-gray-50 hover:shadow-lg transition"
              >
                <step.icon className="w-12 h-12 mb-6 text-[#45A29E]" />
                <h3 className="text-2xl font-semibold">{step.title}</h3>
                <p className="text-gray-600 mt-3">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

<br></br>


<section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-bold">
            Simple <span className="text-[#45A29E]">Pricing</span>
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Transparent pricing designed to fit businesses of every size.
          </p>

          <div className="mt-16 grid gap-10 md:grid-cols-3">
            {[
              {
                name: "Starter",
                price: "$999",
                period: "one-time",
                desc: "Perfect for startups who need a professional online presence.",
                features: [
                  "1-3 Page Website",
                  "Responsive Design",
                  "Basic SEO Setup",
                  "Contact Form Integration",
                ],
                highlight: false,
              },
              {
                name: "Growth",
                price: "$2,499",
                period: "project",
                desc: "For growing businesses that need advanced functionality & scalability.",
                features: [
                  "Up to 10 Pages",
                  "Custom Design System",
                  "E-Commerce or Blog",
                  "SEO Optimization",
                  "API Integrations",
                ],
                highlight: true,
              },
              {
                name: "Enterprise",
                price: "Custom",
                period: "tailored",
                desc: "Enterprise-grade solutions tailored for large scale & complex needs.",
                features: [
                  "Unlimited Pages",
                  "Full Branding Package",
                  "Advanced Automations",
                  "Dedicated Project Manager",
                  "Ongoing Support",
                ],
                highlight: false,
              },
            ].map((plan) => (
              <div
                key={plan.name}
                className={`p-8 rounded-2xl border transition transform hover:-translate-y-2 hover:shadow-xl ${
                  plan.highlight
                    ? "bg-gradient-to-br from-[#1f4f4c] to-[#45A29E] text-white border-none"
                    : "bg-white border-gray-200"
                }`}
              >
                <h3 className="text-2xl font-semibold">{plan.name}</h3>
                <p className="mt-2 opacity-90">{plan.desc}</p>

                <div className="mt-6">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-sm opacity-80"> / {plan.period}</span>
                </div>

                <ul className="mt-6 space-y-3 text-left">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <CheckCircle2
                        className={`w-5 h-5 ${
                          plan.highlight ? "text-yellow-300" : "text-[#45A29E]"
                        }`}
                      />
                      {f}
                    </li>
                  ))}
                </ul>

                <button
                  className={`mt-8 w-full py-3 rounded-xl font-semibold transition ${
                    plan.highlight
                      ? "bg-white text-[#1f4f4c] hover:bg-gray-100"
                      : "bg-[#45A29E] text-white hover:bg-[#3a8b88]"
                  }`}
                >
                  {plan.price === "Custom" ? "Get a Quote" : "Choose Plan"}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>


{/* FAQ */}
<section className="py-24 bg-gray-50">
  <div className="max-w-5xl mx-auto px-6">
    <h2 className="text-3xl md:text-5xl font-bold text-center">
      Frequently <span className="text-[#45A29E]">Asked Questions</span>
    </h2>
    <div className="mt-12 space-y-6">
      {[
        {
          q: "How long does a project usually take?",
          a: "Most projects take 4–8 weeks depending on scope, revisions, and integrations."
        },
        {
          q: "Do you work with startups?",
          a: "Yes! We love collaborating with startups and helping them scale from idea to launch."
        },
        {
          q: "Which industries do you specialize in?",
          a: "We’ve worked across e-commerce, SaaS, real estate, health, and creative industries."
        },
        {
          q: "What’s your pricing model?",
          a: "We offer fixed-price packages for smaller projects and custom quotes for enterprise work."
        }
      ].map((item) => (
        <div key={item.q} className="p-6 rounded-xl border border-gray-200 bg-white hover:shadow-md transition">
          <h3 className="font-semibold text-lg">{item.q}</h3>
          <p className="mt-2 text-gray-600">{item.a}</p>
        </div>
      ))}
    </div>
  </div>
</section>


   

        {/* CTA */}
<section className="py-20 bg-gradient-to-r from-[#1f4f4c] to-[#45A29E] text-white text-center">
  <div className="max-w-3xl mx-auto px-6">
    <h2 className="text-3xl md:text-4xl font-bold">
      Ready to Build Your Next-Gen Experience?
    </h2>
    <p className="mt-4 text-lg opacity-90">
      Let’s collaborate to create something exceptional for your business.
    </p>
    <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
      <a href="/contact" className="px-6 py-3 rounded-xl bg-white text-[#1f4f4c] font-semibold shadow hover:bg-gray-100 transition">
        Start a Project
      </a>
      <a href="/services" className="px-6 py-3 rounded-xl border border-white font-semibold hover:bg-white/10 transition">
        Explore Services
      </a>
    </div>
  </div>
</section>

      </section>
    </main>
  );
}