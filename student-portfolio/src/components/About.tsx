"use client";

import { motion } from "framer-motion";
import { MapPin, Calendar, Sparkles, Coffee, BookOpen, Rocket } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const highlights = [
  {
    icon: Coffee,
    label: "Cups of Coffee",
    value: "500+",
    color: "from-amber-500 to-orange-500",
  },
  {
    icon: BookOpen,
    label: "Courses Completed",
    value: "25+",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Rocket,
    label: "Projects Built",
    value: "15+",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Sparkles,
    label: "Happy Clients",
    value: "10+",
    color: "from-green-500 to-emerald-500",
  },
];

export default function About() {
  return (
    <section id="about" className="section-container">
      <ScrollReveal>
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-purple-400 tracking-widest uppercase mb-4 block">
            Get to know me
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold gradient-text mb-4">
            About Me
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto rounded-full" />
        </div>
      </ScrollReveal>

      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Avatar / Visual */}
        <ScrollReveal direction="left">
          <div className="relative flex justify-center">
            <div className="relative">
              {/* Animated rings */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-4 rounded-full border border-dashed border-purple-500/30"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-8 rounded-full border border-dashed border-blue-500/20"
              />

              {/* Avatar placeholder */}
              <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-gradient-to-br from-purple-600/30 to-blue-600/30 backdrop-blur-sm border border-slate-700/50 flex items-center justify-center">
                <span className="text-7xl sm:text-8xl">👨‍💻</span>
              </div>

              {/* Floating badges */}
              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -right-4 top-8 px-3 py-1.5 rounded-full bg-purple-600/20 backdrop-blur-sm border border-purple-500/30 text-sm text-purple-300"
              >
                React ⚛️
              </motion.div>
              <motion.div
                animate={{ y: [5, -5, 5] }}
                transition={{ duration: 3.5, repeat: Infinity }}
                className="absolute -left-4 bottom-16 px-3 py-1.5 rounded-full bg-blue-600/20 backdrop-blur-sm border border-blue-500/30 text-sm text-blue-300"
              >
                Next.js ▲
              </motion.div>
              <motion.div
                animate={{ y: [-3, 7, -3] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute right-8 -bottom-2 px-3 py-1.5 rounded-full bg-cyan-600/20 backdrop-blur-sm border border-cyan-500/30 text-sm text-cyan-300"
              >
                TypeScript 💙
              </motion.div>
            </div>
          </div>
        </ScrollReveal>

        {/* Text Content */}
        <ScrollReveal direction="right">
          <div className="space-y-6">
            <div className="flex items-center gap-4 text-slate-400 text-sm">
              <span className="flex items-center gap-1.5">
                <MapPin size={14} className="text-purple-400" />
                India
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar size={14} className="text-blue-400" />
                Computer Science Student
              </span>
            </div>

            <p className="text-lg text-slate-300 leading-relaxed">
              I&apos;m a passionate computer science student with a deep love for
              building things that live on the internet. From responsive websites
              to full-stack applications, I thrive on creating seamless digital
              experiences.
            </p>

            <p className="text-slate-400 leading-relaxed">
              When I&apos;m not coding, you&apos;ll find me exploring new
              technologies, contributing to open-source projects, or diving
              into competitive programming challenges. I believe in writing
              clean, maintainable code and constantly pushing the boundaries
              of what&apos;s possible on the web.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              {[
                "JavaScript",
                "TypeScript",
                "React",
                "Next.js",
                "Node.js",
                "Python",
                "Tailwind CSS",
                "MongoDB",
              ].map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 text-sm rounded-full bg-slate-800/60 border border-slate-700/50 text-slate-300 hover:border-purple-500/50 transition-colors cursor-default"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20">
        {highlights.map((item, index) => {
          const Icon = item.icon;
          return (
            <ScrollReveal key={item.label} delay={index * 0.1}>
              <div className="glass-card p-6 text-center group">
                <div
                  className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${item.color} bg-opacity-10 mb-4`}
                >
                  <Icon
                    size={24}
                    className="text-white"
                  />
                </div>
                <motion.div
                  className="text-3xl font-bold text-white mb-1"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                >
                  {item.value}
                </motion.div>
                <div className="text-sm text-slate-400">{item.label}</div>
              </div>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
}
