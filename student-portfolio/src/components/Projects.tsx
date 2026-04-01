"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Code2, ArrowUpRight } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

interface Project {
  title: string;
  description: string;
  image: string;
  tags: string[];
  category: string;
  gradient: string;
  emoji: string;
}

const categories = ["All", "Web App", "Mobile", "AI/ML", "Open Source"];

const projects: Project[] = [
  {
    title: "CloudSync Dashboard",
    description:
      "A real-time cloud monitoring dashboard with live metrics, alerts, and team collaboration features. Built with WebSocket for instant updates.",
    image: "",
    tags: ["Next.js", "TypeScript", "WebSocket", "Tailwind"],
    category: "Web App",
    gradient: "from-violet-600 to-indigo-600",
    emoji: "☁️",
  },
  {
    title: "AI Study Buddy",
    description:
      "An intelligent study companion that generates flashcards, quizzes, and summaries from any document using GPT-4 and RAG pipelines.",
    image: "",
    tags: ["Python", "FastAPI", "React", "OpenAI"],
    category: "AI/ML",
    gradient: "from-pink-600 to-rose-600",
    emoji: "🤖",
  },
  {
    title: "DevFlow",
    description:
      "A developer productivity tool that tracks coding time, generates weekly reports, and integrates with GitHub for commit analytics.",
    image: "",
    tags: ["Node.js", "MongoDB", "React", "Chart.js"],
    category: "Open Source",
    gradient: "from-emerald-600 to-teal-600",
    emoji: "📊",
  },
  {
    title: "FitTrack Mobile",
    description:
      "A cross-platform fitness tracking app with workout plans, progress photos, nutrition logging, and social challenges.",
    image: "",
    tags: ["React Native", "Firebase", "Redux", "Expo"],
    category: "Mobile",
    gradient: "from-orange-600 to-amber-600",
    emoji: "💪",
  },
  {
    title: "EcoMarket",
    description:
      "A sustainable e-commerce platform connecting local eco-friendly vendors with conscious consumers. Features carbon footprint tracking.",
    image: "",
    tags: ["Next.js", "Stripe", "PostgreSQL", "Prisma"],
    category: "Web App",
    gradient: "from-green-600 to-emerald-600",
    emoji: "🌱",
  },
  {
    title: "Neural Art Studio",
    description:
      "A web app that transforms photos into artistic masterpieces using neural style transfer. Supports custom style training.",
    image: "",
    tags: ["Python", "TensorFlow", "Flask", "React"],
    category: "AI/ML",
    gradient: "from-purple-600 to-fuchsia-600",
    emoji: "🎨",
  },
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="section-container">
      <ScrollReveal>
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-purple-400 tracking-widest uppercase mb-4 block">
            What I&apos;ve built
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold gradient-text mb-4">
            Featured Projects
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto rounded-full" />
        </div>
      </ScrollReveal>

      {/* Category Filter */}
      <ScrollReveal delay={0.1}>
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/20"
                  : "bg-slate-800/60 text-slate-400 border border-slate-700/50 hover:border-slate-600 hover:text-slate-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </ScrollReveal>

      {/* Projects Grid */}
      <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => (
            <motion.div
              key={project.title}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
            >
              <div className="glass-card overflow-hidden group h-full flex flex-col">
                {/* Project Image / Gradient Header */}
                <div
                  className={`relative h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center overflow-hidden`}
                >
                  <span className="text-6xl group-hover:scale-110 transition-transform duration-500">
                    {project.emoji}
                  </span>

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center gap-4">
                    <button
                      className="p-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 transition-colors"
                      aria-label="View source"
                    >
                      <Code2 size={20} />
                    </button>
                    <button
                      className="p-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 transition-colors"
                      aria-label="Live demo"
                    >
                      <ExternalLink size={20} />
                    </button>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-lg font-semibold text-white group-hover:text-purple-300 transition-colors">
                      {project.title}
                    </h3>
                    <ArrowUpRight
                      size={18}
                      className="text-slate-500 group-hover:text-purple-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                    />
                  </div>

                  <p className="text-sm text-slate-400 mb-4 leading-relaxed flex-1">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2.5 py-1 rounded-full bg-slate-800/80 text-slate-400 border border-slate-700/50"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
