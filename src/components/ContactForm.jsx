"use client";
import { useState } from "react";
import {
  User,
  Mail,
  Smartphone,
  Rocket,
  DollarSign,
  Calendar,
  MessageSquare,
} from "lucide-react";

export default function ContactForm({ onSuccess }) {
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    type: "",
    budget: "",
    timeline: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = "Please enter your name";
    if (!form.email.match(/^[^@\s]+@[^@\s]+\.[^@\s]+$/)) e.email = "Enter a valid email";
    if (!form.message.trim()) e.message = "Please describe your project";
    return e;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const eobj = validate();
    setErrors(eobj);
    if (Object.keys(eobj).length) return;
    setLoading(true);
    try {
      // Fake submit: replace with real API call if available
      await new Promise((r) => setTimeout(r, 800));
      setSent(true);
      setForm({ name: "", company: "", email: "", phone: "", type: "", budget: "", timeline: "", message: "" });
      onSuccess && onSuccess();
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      {!sent ? (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="relative">
              <User className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                type="text"
                placeholder="Your Name"
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[var(--brand-primary)] outline-none"
              />
              {errors.name && <div className="text-sm text-red-500 mt-1">{errors.name}</div>}
            </div>

            <div className="relative">
              <input
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                type="text"
                placeholder="Company (optional)"
                className="w-full pl-4 pr-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[var(--brand-primary)] outline-none"
              />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="relative">
              <Mail className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
              <input
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                type="email"
                placeholder="you@example.com"
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[var(--brand-primary)] outline-none"
              />
              {errors.email && <div className="text-sm text-red-500 mt-1">{errors.email}</div>}
            </div>

            <div className="relative">
              <Smartphone className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
              <input
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                type="tel"
                placeholder="Phone Number"
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[var(--brand-primary)] outline-none"
              />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="relative">
              <Rocket className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
              <select
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 bg-white focus:ring-2 focus:ring-[var(--brand-primary)] outline-none"
              >
                <option value="">Project Type</option>
                <option>Website Development</option>
                <option>Mobile App</option>
                <option>UI/UX Design</option>
                <option>E-commerce</option>
                <option>Other</option>
              </select>
            </div>

            <div className="relative">
              <DollarSign className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
              <select
                value={form.budget}
                onChange={(e) => setForm({ ...form, budget: e.target.value })}
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 bg-white focus:ring-2 focus:ring-[var(--brand-primary)] outline-none"
              >
                <option value="">Budget Range</option>
                <option>$1,000 - $5,000</option>
                <option>$5,000 - $10,000</option>
                <option>$10,000+</option>
              </select>
            </div>
          </div>

          <div className="relative">
            <Calendar className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
            <select
              value={form.timeline}
              onChange={(e) => setForm({ ...form, timeline: e.target.value })}
              className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 bg-white focus:ring-2 focus:ring-[var(--brand-primary)] outline-none"
            >
              <option value="">Timeline</option>
              <option>1-2 Weeks</option>
              <option>1-2 Months</option>
              <option>Flexible</option>
            </select>
          </div>

          <div className="relative">
            <MessageSquare className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
            <textarea
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              rows={6}
              placeholder="Tell us about your project..."
              className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[var(--brand-primary)] outline-none"
            />
            {errors.message && <div className="text-sm text-red-500 mt-1">{errors.message}</div>}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 rounded-lg bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)] text-[var(--brand-dark)] font-semibold hover:opacity-90 transition disabled:opacity-60"
          >
            {loading ? "Sending…" : "Send Message"}
          </button>
        </form>
      ) : (
        <div className="text-center py-10">
          <h3 className="text-2xl font-semibold">Thanks — we'll be in touch!</h3>
          <p className="mt-3 text-gray-600">We received your message and will respond within 24 hours.</p>
        </div>
      )}
    </div>
  );
}
