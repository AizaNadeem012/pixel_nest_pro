
import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  ChevronDown,
  User,
  Building,
  Smartphone,
  Calendar,
  DollarSign,
  Rocket,
  MessageSquare,
} from "lucide-react";
import { Syne } from "next/font/google";
import ContactForm from "../../components/ContactForm";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

export const metadata = {
  title: "Contact Us - Pixel Nest",
  description:
    "Get in touch with Pixel Nest for your next digital project. We're here to help bring your vision to life.",
};

export default function ContactPage() {
  return (
    <main
      className={`${syne.variable} font-syne bg-white`}
      style={{
        "--brand-primary": "#45A29E",
        "--brand-accent": "#FFD34F",
        "--brand-dark": "#1A1A1A",
        "--brand-light": "#F8F9FA",
      }}
    >
      {/* Hero */}
      <section className="relative py-40 text-center bg-gradient-to-br from-[var(--brand-light)] via-white to-[var(--brand-light)] overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-10 left-1/4 w-[400px] h-[400px] bg-[var(--brand-primary)]/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-10 right-1/4 w-[350px] h-[350px] bg-[var(--brand-accent)]/10 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>

        <span className="inline-block px-4 py-1 mb-6 text-sm font-semibold text-[var(--brand-primary)] bg-[var(--brand-primary)]/10 rounded-full">
          Let’s Collaborate 🚀
        </span>
        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)] bg-clip-text text-transparent">
          Build Something Extraordinary
        </h1>
        <p className="mt-6 text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
          Strategy, design & technology combined to craft digital products with impact.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
          <Link
            href="#contact-form"
            className="px-8 py-4 rounded-xl bg-[var(--brand-primary)] text-white font-semibold hover:bg-[var(--brand-accent)] hover:text-[var(--brand-dark)] transition"
          >
            Start Your Project
          </Link>
          <Link
            href="/portfolio"
            className="px-8 py-4 rounded-xl border border-gray-300 text-gray-800 font-semibold hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)] transition"
          >
            View Work
          </Link>
        </div>

        {/* Quick contact */}
        <div className="mt-10 flex justify-center gap-8 text-gray-700">
          <a href="tel:+1234567890" className="flex items-center gap-2 hover:text-[var(--brand-primary)] transition">
            <Phone className="w-5 h-5" /> +1 (234) 567-890
          </a>
          <a href="mailto:hello@pixelnest.studio" className="flex items-center gap-2 hover:text-[var(--brand-primary)] transition">
            <Mail className="w-5 h-5" /> hello@pixelnest.studio
          </a>
        </div>

        {/* Scroll hint */}
        <div className="mt-20 animate-bounce text-gray-400">
          <ChevronDown className="w-8 h-8 mx-auto" />
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto grid gap-8 md:grid-cols-3 px-6">
          {[{
            icon: Mail,
            title: "Email",
            info: "hello@pixelnest.studio",
            link: "mailto:hello@pixelnest.studio",
          }, {
            icon: Phone,
            title: "Phone",
            info: "+1 (234) 567-890",
            link: "tel:+1234567890",
          }, {
            icon: MapPin,
            title: "Location",
            info: "Remote • Global",
            link: "#",
          }].map((item) => (
            <Link
              key={item.title}
              href={item.link}
              className="group p-8 rounded-2xl border border-gray-200 bg-white shadow-sm hover:shadow-lg hover:border-[var(--brand-primary)]/50 transition"
            >
              <item.icon className="w-10 h-10 text-[var(--brand-primary)] mb-4" />
              <h3 className="text-xl font-semibold text-gray-900">{item.title}</h3>
              <p className="mt-2 text-gray-600">{item.info}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact-form" className="py-28 bg-gradient-to-br from-white to-[var(--brand-light)]">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)] bg-clip-text text-transparent">
            Start Your Project
          </h2>
          <p className="mt-4 text-lg text-center text-gray-600">
            Fill out the form & we’ll respond within 24 hours.
          </p>

          <div className="mt-12">
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}