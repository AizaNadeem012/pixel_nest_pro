"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { Syne } from "next/font/google";

const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export default function HeroAltLight() {
  return (
    <section
      className={`relative overflow-hidden pt-24 pb-16 ${syne.className}`}
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(0,0,0,0.04),transparent_50%)]"
      />
      <div className="mx-auto max-w-6xl px-6">
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center text-5xl md:text-6xl text-black font-bold"
        >
          Design that feels premium. Tech that performs.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-5 text-center text-black/70 max-w-2xl mx-auto"
        >
          A lighter, luxurious aesthetic for brands that love minimal elegance.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-8 flex justify-center gap-4"
        >
          <Link
            href="/contact"
            className="rounded-full bg-black px-6 py-3 text-white font-semibold"
          >
            Book a Call
          </Link>
          <Link
            href="/services"
            className="rounded-full border border-black/20 px-6 py-3 text-black/80 hover:text-black font-medium"
          >
            Explore Services
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
