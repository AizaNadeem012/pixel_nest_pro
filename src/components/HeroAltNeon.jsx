"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { Syne } from "next/font/google";

const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export default function HeroAltNeon() {
  return (
    <section className={`${syne.className} relative overflow-hidden pt-24 pb-16`}>
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-20 -left-20 h-[520px] w-[520px] rounded-full bg-accent/25 blur-3xl" />
        <div className="absolute -bottom-24 -right-20 h-[520px] w-[520px] rounded-full bg-accent-2/25 blur-3xl" />
      </div>
      <div className="mx-auto max-w-6xl px-6">
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center text-5xl md:text-6xl font-semibold text-white"
        >
          Futuristic Websites for Visionary Brands
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-5 text-center text-white/70 max-w-2xl mx-auto"
        >
          Strategy, design, code, and automation—crafted for conversion and built for scale.
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-8 flex justify-center gap-4"
        >
          <Link
            href="/contact"
            className="rounded-full bg-gradient-to-r from-accent to-accent-2 px-6 py-3 text-white font-medium"
          >
            Start Your Project
          </Link>
          <Link
            href="/portfolio"
            className="rounded-full border border-white/20 px-6 py-3 text-white/90 hover:text-white"
          >
            See Work
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
