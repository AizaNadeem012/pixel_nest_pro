"use client";
import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Syne } from "next/font/google";
import { 
  Users, 
  Award, 
  Target, 
  Zap, 
  Star,
  Calendar,
  MapPin,
  Mail,
  Phone
} from "lucide-react";

const syne = Syne({ 
  subsets: ["latin"], 
  display: "swap", 
  variable: "--font-syne" 
});

/* =========================
   Branding / Data
   ========================= */
const brand = {
  name: "Pixel Nest",
  tagline: "Crafting Digital Excellence",
  description: "We transform ideas into exceptional digital experiences",
  founded: 2020,
  location: "Global",
  email: "hello@pixelnest.studio",
  phone: "+1 (555) 123-4567"
};

const values = [
  { icon: Zap, title: "Innovation", desc: "We push boundaries with creative solutions" },
  { icon: Award, title: "Quality", desc: "Premium craftsmanship in every project" },
  { icon: Users, title: "Collaboration", desc: "Partnership-driven approach to success" },
  { icon: Target, title: "Results", desc: "Measurable impact and business growth" },
  { icon: Star, title: "Support", desc: "Ongoing partnership and maintenance" },
];

const milestones = [
  { year: "2020", title: "Founded", desc: "Pixel Nest was born with a vision" },
  { year: "2021", title: "First 50 Clients", desc: "Rapid growth and client satisfaction" },
  { year: "2022", title: "Industry Recognition", desc: "Award-winning projects and solutions" },
  { year: "2023", title: "Global Expansion", desc: "Serving clients worldwide" },
];

const founders = [
  {
    name: "Muhammad Muneeb",
    role: "Co-Founder & CTO",
    avatar: "Muneeb",
    skills: ["Full Stack", "Node.js", "Python", "DevOps"],
  },
  {
    name: "Aiza Nadeem",
    role: "Co-Founder & Creative Director",
    avatar: "Aiza",
    skills: ["Design", "Branding", "User Research"],
  },
];

const team = [
  { name: "Samira", role: "Senior Designer", avatar: "Samira", skills: ["UI/UX", "Illustrator"] },
  { name: "Omar", role: "Backend Developer", avatar: "Omar", skills: ["Node.js", "Postgres"] },
  { name: "Lina", role: "Marketing Specialist", avatar: "Lina", skills: ["Content", "SEO"] },
  { name: "Jose", role: "Frontend Developer", avatar: "Jose", skills: ["React", "TypeScript"] },
];

const services = [
  { icon: Zap, title: "Web Development", desc: "Custom, scalable websites built with modern technologies" },
  { icon: Target, title: "UI/UX Design", desc: "User-centered design that drives engagement and conversions" },
  { icon: Star, title: "Digital Strategy", desc: "Comprehensive digital roadmaps & execution for business growth" },
  { icon: Award, title: "Brand Identity", desc: "Complete branding solutions that tell your story" },
];

const stats = [
  { number: "250+", label: "Projects", suffix: "+" },
  { number: "98%", label: "Client Satisfaction", suffix: "%" },
  { number: "50+", label: "Team Members", suffix: "+" },
  { number: "5", label: "Years Experience", suffix: "+" },
];

const testimonies = [
  { quote: "Exceptional work quality and attention to detail", name: "Sarah Johnson", company: "TechCorp" },
  { quote: "Delivered ahead of schedule with outstanding results", name: "Michael Chen", company: "StartupXYZ" },
  { quote: "Professional, fast, and obsessed with quality—they're the best.", name: "Emma Rodriguez", company: "DesignStudio" },
];

const techLogos = [
  "React", "Next.js", "Node.js", "TypeScript", 
  "Figma", "AWS", "MongoDB", "PostgreSQL"
];

/* =========================
   Hooks & Utilities
   ========================= */
// scroll-into-view counter for each element
function useScrollCounter(target, duration = 1400) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!ref.current || started) return;
    
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          const start = Date.now();
          const timer = setInterval(() => {
            const elapsed = Date.now() - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
            setValue(Math.floor(eased * parseInt(target)));
            if (progress >= 1) clearInterval(timer);
          }, 20);
        }
      },
      { threshold: 0.5 }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [target, duration, started]);

  return [ref, value];
}

/* small helper motion props */
const fadeUp = { 
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

/* =========================
   Page
   ========================= */
export default function AboutPage() {
  // counters per stat using individual hooks
  const [counter1Ref, counter1] = useScrollCounter(stats[0].number, 1600);
  const [counter2Ref, counter2] = useScrollCounter(stats[1].number, 1600);
  const [counter3Ref, counter3] = useScrollCounter(stats[2].number, 1600);
  const [counter4Ref, counter4] = useScrollCounter(stats[3].number, 1600);

  const [techOffset, setTechOffset] = useState(0);
  useEffect(() => {
    const id = setInterval(() => {
      setTechOffset((o) => (o > -50 ? o - 1 : 80));
    }, 30);
    return () => clearInterval(id);
  }, []);

  return (
    <main className={`${syne.variable} font-syne bg-white`}>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center px-6 py-20 overflow-hidden">
        {/* blobs */}
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ repeat: Infinity, duration: 20, ease: "easeInOut" }}
          className="absolute -left-40 -top-40 w-[720px] h-[720px] rounded-full blur-3xl bg-[var(--brand-primary)]/12 pointer-events-none"
        />
        <motion.div
          animate={{ rotate: [0, -15, 15, 0] }}
          transition={{ repeat: Infinity, duration: 25, ease: "easeInOut", delay: 1 }}
          className="absolute -right-40 -bottom-40 w-[600px] h-[600px] rounded-full blur-3xl bg-[var(--brand-accent)]/12 pointer-events-none"
        />

        <div className="relative mx-auto max-w-6xl grid md:grid-cols-2 gap-16 items-center">
          <motion.div {...fadeUp} className="text-center md:text-left">
            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
              <span className="text-[var(--brand-primary)]">About</span> Pixel Nest
            </h1>
            <p className="mt-6 text-xl text-gray-600 max-w-2xl">
              {brand.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-4 justify-center md:justify-start">
              <div className="px-4 py-2 bg-[var(--brand-primary)]/10 text-[var(--brand-primary)] rounded-full text-sm font-medium">
                Est. {brand.founded}
              </div>
              <div className="px-4 py-2 bg-[var(--brand-accent)]/10 text-[var(--brand-accent)] rounded-full text-sm font-medium">
                {brand.location}
              </div>
            </div>
          </motion.div>

          <motion.div 
            {...fadeUp} 
            className="grid grid-cols-2 gap-4"
            style={{ y: techOffset }}
          >
            {techLogos.map((tech, i) => (
              <motion.div
                key={tech}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/80 backdrop-blur-sm p-4 rounded-xl border border-gray-100 shadow-sm text-center"
              >
                <div className="text-lg font-semibold text-gray-800">{tech}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-[var(--brand-primary)]">
                  {i === 0 && counter1}
                  {i === 1 && counter2}
                  {i === 2 && counter3}
                  {i === 3 && counter4}
                  {stat.suffix}
                </div>
                <div className="mt-2 text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-6">
        <div className="mx-auto max-w-6xl">
          <motion.div {...fadeUp} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Our Core <span className="text-[var(--brand-primary)]">Values</span>
            </h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 bg-[var(--brand-primary)]/10 rounded-xl flex items-center justify-center mb-6">
                  <value.icon className="w-6 h-6 text-[var(--brand-primary)]" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-6xl px-6">
          <motion.div {...fadeUp} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Meet Our <span className="text-[var(--brand-primary)]">Team</span>
            </h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              The talented individuals behind our success
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 mb-16">
            {founders.map((founder, i) => (
              <motion.div
                key={founder.name}
                initial={{ opacity: 0, x: i === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-2xl border border-gray-100"
              >
                <div className="flex items-center gap-6">
                  <div className="w-20 h-20 bg-[var(--brand-primary)]/10 rounded-full flex items-center justify-center text-2xl font-bold text-[var(--brand-primary)]">
                    {founder.avatar.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">{founder.name}</h3>
                    <p className="text-[var(--brand-primary)] font-medium">{founder.role}</p>
                  </div>
                </div>
                <div className="mt-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {founder.skills.map((skill) => (
                      <span key={skill} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-6 rounded-xl border border-gray-100 text-center"
              >
                <div className="w-16 h-16 bg-[var(--brand-accent)]/10 rounded-full flex items-center justify-center mx-auto mb-4 text-lg font-bold text-[var(--brand-accent)]">
                  {member.avatar.charAt(0)}
                </div>
                <h3 className="font-bold text-gray-900">{member.name}</h3>
                <p className="text-gray-600 text-sm mb-3">{member.role}</p>
                <div className="flex flex-wrap justify-center gap-1">
                  {member.skills.slice(0, 2).map((skill) => (
                    <span key={skill} className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 px-6">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div {...fadeUp}>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Ready to Start Your <span className="text-[var(--brand-primary)]">Project</span>?
            </h2>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              Let's discuss how we can help bring your vision to life
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="mailto:hello@pixelnest.studio" 
                className="px-8 py-4 bg-[var(--brand-primary)] text-white rounded-xl font-medium hover:bg-[var(--brand-primary)]/90 transition-colors"
              >
                Email Us
              </a>
              <a 
                href="tel:+15551234567" 
                className="px-8 py-4 border-2 border-[var(--brand-primary)] text-[var(--brand-primary)] rounded-xl font-medium hover:bg-[var(--brand-primary)] hover:text-white transition-colors"
              >
                Call Now
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}