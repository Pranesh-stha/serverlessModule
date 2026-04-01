"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Send,
  Mail,
  MapPin,
  Phone,
  Code2,
  Link2,
  Globe,
  Heart,
  ArrowUp,
} from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "pranesh@example.com",
    color: "from-purple-500 to-indigo-500",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "India",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 XXXXX XXXXX",
    color: "from-green-500 to-emerald-500",
  },
];

const socials = [
  { icon: Code2, label: "GitHub", color: "hover:text-white" },
  { icon: Link2, label: "LinkedIn", color: "hover:text-blue-400" },
  { icon: Globe, label: "Twitter", color: "hover:text-sky-400" },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    // Simulate sending
    setTimeout(() => {
      setIsSending(false);
      setFormData({ name: "", email: "", message: "" });
    }, 2000);
  };

  return (
    <>
      <section id="contact" className="section-container">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="text-sm font-medium text-purple-400 tracking-widest uppercase mb-4 block">
              Let&apos;s connect
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold gradient-text mb-4">
              Get In Touch
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto rounded-full" />
            <p className="text-slate-400 mt-6 max-w-lg mx-auto">
              Have a project in mind or just want to chat? Feel free to reach
              out. I&apos;m always open to new opportunities and collaborations.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-5 gap-12 max-w-5xl mx-auto">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-6">
            {contactInfo.map((item, index) => {
              const Icon = item.icon;
              return (
                <ScrollReveal key={item.label} direction="left" delay={index * 0.1}>
                  <div className="glass-card p-5 flex items-center gap-4">
                    <div
                      className={`p-3 rounded-xl bg-gradient-to-br ${item.color}`}
                    >
                      <Icon size={20} className="text-white" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase tracking-wider">
                        {item.label}
                      </p>
                      <p className="text-sm text-slate-300 font-medium">
                        {item.value}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}

            {/* Social Links */}
            <ScrollReveal direction="left" delay={0.3}>
              <div className="flex gap-3 pt-4">
                {socials.map(({ icon: Icon, label, color }) => (
                  <button
                    key={label}
                    aria-label={label}
                    className={`p-3 rounded-xl bg-slate-800/60 border border-slate-700/50 text-slate-400 ${color} hover:border-slate-600 transition-all duration-300`}
                  >
                    <Icon size={20} />
                  </button>
                ))}
              </div>
            </ScrollReveal>
          </div>

          {/* Contact Form */}
          <ScrollReveal direction="right" className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="glass-card p-8 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm text-slate-400 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/20 transition-all"
                    placeholder="John Doe"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-slate-400 mb-2">
                    Your Email
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/20 transition-all"
                    placeholder="john@example.com"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-slate-400 mb-2">
                  Message
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  rows={5}
                  className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/20 transition-all resize-none"
                  placeholder="Tell me about your project..."
                  required
                />
              </div>

              <motion.button
                type="submit"
                disabled={isSending}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-3.5 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl text-white font-medium flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-purple-500/20 transition-shadow disabled:opacity-70"
              >
                {isSending ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                  />
                ) : (
                  <>
                    <Send size={18} />
                    Send Message
                  </>
                )}
              </motion.button>
            </form>
          </ScrollReveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-800/50 mt-20">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500 flex items-center gap-1">
            Built with <Heart size={14} className="text-red-500" /> by{" "}
            <span className="text-slate-400 font-medium">Pranesh</span>
          </p>
          <p className="text-sm text-slate-600">
            &copy; {new Date().getFullYear()} All rights reserved.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="p-2 rounded-full bg-slate-800/60 border border-slate-700/50 text-slate-400 hover:text-white hover:border-purple-500/50 transition-all"
            aria-label="Back to top"
          >
            <ArrowUp size={16} />
          </button>
        </div>
      </footer>
    </>
  );
}
