"use client";
import { motion, useScroll, useTransform, animate } from "framer-motion";
import Link from "next/link";
import ContactModal from "./ContactModal";
import { ArrowRight, Play, Star, Zap, Target } from "lucide-react";
import { useRef, useEffect, useState } from "react";
import { Syne } from "next/font/google";

// ✅ Syne font import
const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"], // jitni chahiye utni weights
});

// 🔥 Reusable Animated Counter
function AnimatedCounter({ value, suffix }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const controls = animate(0, value, {
      duration: 2,
      onUpdate: (v) => setCount(Math.floor(v)),
    });
    return () => controls.stop();
  }, [value]);

  return (
    <>
      {count}
      {suffix}
    </>
  );
}

export default function Hero() {
  const [openContact, setOpenContact] = useState(false);
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <>
      <section
      ref={containerRef}
      // ✅ Syne font applied to whole Hero
      className={`${syne.className} relative min-h-screen flex items-center justify-center overflow-hidden pt-20`}
    >
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-mesh" />

        <motion.div
          animate={{ rotate: [0, 360], scale: [1, 1.1, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-brand-primary/20 to-brand-accent/20 rounded-full blur-xl"
        />

        <motion.div
          animate={{ rotate: [360, 0], scale: [1, 0.9, 1] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute top-40 right-20 w-24 h-24 bg-gradient-to-br from-brand-accent/20 to-brand-primary/20 rounded-full blur-xl"
        />

        <motion.div
          animate={{ y: [0, -30, 0], rotate: [0, 180, 360] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-40 left-1/4 w-20 h-20 bg-gradient-to-br from-brand-primary/15 to-transparent rounded-full blur-lg"
        />

        <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.05]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `
                linear-gradient(rgba(69, 162, 158, 0.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(69, 162, 158, 0.1) 1px, transparent 1px)
              `,
              backgroundSize: "50px 50px",
            }}
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-light border border-white/20 text-sm font-medium text-foreground/80"
          >
            <Star className="w-4 h-4 text-brand-accent" />
            Award-winning digital agency
            <Star className="w-4 h-4 text-brand-accent" />
          </motion.div>

          {/* Main Headline */}
          <motion.h4
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="font-bold tracking-tight text-balance max-w-5xl mx-auto leading-tight 
                       text-3xl sm:text-5xl lg:text-6xl xl:text-7xl"
          >
            We Craft{" "}
            <span className="gradient-text">Digital Experiences</span>
            <br />
            That <span className="gradient-text-alt">Transform</span> Businesses
          </motion.h4>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-hero-subtitle text-foreground/70 max-w-3xl mx-auto leading-relaxed"
          >
            From concept to launch, we design and develop websites that don&apos;t
            just look beautiful—they drive results. Your success is our mission.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <button onClick={() => setOpenContact(true)} className="btn-primary group inline-flex items-center justify-center">
              <span>Start Your Project</span>
              <motion.div
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="ml-2"
              >
                <ArrowRight className="w-5 h-5" />
              </motion.div>
            </button>

            <Link href="/portfolio" className="btn-secondary group">
              <Play className="w-4 h-4 mr-2" />
              View Our Work
            </Link>
          </motion.div>

          {/* Stats Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-16 max-w-4xl mx-auto"
          >
            {[
              { number: 500, label: "Projects Delivered", icon: Target, suffix: "+" },
              { number: 98, label: "Client Satisfaction", icon: Star, suffix: "%" },
              { number: 24, label: "Support Available", icon: Zap, suffix: "/7" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 1.1 + index * 0.1 }}
                className="text-center group"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl glass-light flex items-center justify-center group-hover:scale-110 transition-transform">
                  <stat.icon className="w-8 h-8 text-brand-primary" />
                </div>
                <div className="text-2xl lg:text-3xl font-bold text-foreground mb-2">
                  <AnimatedCounter value={stat.number} suffix={stat.suffix} />
                </div>
                <div className="text-foreground/60 font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Floating Elements */}
      <motion.div style={{ y, opacity }} className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 right-10 w-48 h-32 glass rounded-2xl p-4 hidden lg:block"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-3 h-3 bg-brand-accent rounded-full" />
            <div className="text-xs font-medium text-foreground/80">Live Preview</div>
          </div>
          <div className="text-sm text-foreground/60">Real-time collaboration with clients</div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/4 left-10 w-40 h-24 glass rounded-2xl p-4 hidden lg:block"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-2 h-2 bg-brand-primary rounded-full" />
            <div className="text-xs font-medium text-foreground/80">Analytics</div>
          </div>
          <div className="text-sm text-foreground/60">Performance tracking & insights</div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-foreground/20 rounded-full flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-3 bg-foreground/40 rounded-full mt-2"
          />
        </motion.div>
      </motion.div>
      </section>
      <ContactModal open={openContact} onClose={() => setOpenContact(false)} />
    </>
  );
}
