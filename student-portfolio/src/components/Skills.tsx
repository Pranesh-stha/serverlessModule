"use client";

import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";

interface Skill {
  name: string;
  level: number;
  color: string;
}

interface SkillCategory {
  title: string;
  icon: string;
  skills: Skill[];
}

const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    icon: "🎨",
    skills: [
      { name: "React / Next.js", level: 90, color: "from-cyan-400 to-blue-500" },
      { name: "TypeScript", level: 85, color: "from-blue-400 to-indigo-500" },
      { name: "Tailwind CSS", level: 92, color: "from-teal-400 to-cyan-500" },
      { name: "HTML / CSS", level: 95, color: "from-orange-400 to-red-500" },
      { name: "Framer Motion", level: 78, color: "from-purple-400 to-pink-500" },
    ],
  },
  {
    title: "Backend",
    icon: "⚙️",
    skills: [
      { name: "Node.js", level: 85, color: "from-green-400 to-emerald-500" },
      { name: "Python", level: 80, color: "from-yellow-400 to-orange-500" },
      { name: "Express.js", level: 82, color: "from-gray-400 to-slate-500" },
      { name: "REST APIs", level: 88, color: "from-indigo-400 to-purple-500" },
      { name: "GraphQL", level: 70, color: "from-pink-400 to-rose-500" },
    ],
  },
  {
    title: "Tools & Cloud",
    icon: "☁️",
    skills: [
      { name: "Git / GitHub", level: 90, color: "from-orange-400 to-red-500" },
      { name: "Docker", level: 72, color: "from-blue-400 to-cyan-500" },
      { name: "AWS", level: 68, color: "from-amber-400 to-orange-500" },
      { name: "MongoDB", level: 82, color: "from-green-400 to-lime-500" },
      { name: "PostgreSQL", level: 75, color: "from-blue-400 to-indigo-500" },
    ],
  },
];

function SkillBar({ skill, index }: { skill: Skill; index: number }) {
  return (
    <div className="group">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-slate-300 group-hover:text-white transition-colors">
          {skill.name}
        </span>
        <span className="text-xs text-slate-500 group-hover:text-slate-400 transition-colors">
          {skill.level}%
        </span>
      </div>
      <div className="h-2 bg-slate-800/60 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true }}
          transition={{
            duration: 1.2,
            delay: index * 0.1,
            ease: [0.22, 1, 0.36, 1],
          }}
          className={`h-full rounded-full bg-gradient-to-r ${skill.color} relative`}
        >
          <div className="absolute inset-0 bg-white/20 rounded-full shimmer" />
        </motion.div>
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section-container">
      <ScrollReveal>
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-purple-400 tracking-widest uppercase mb-4 block">
            What I work with
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold gradient-text mb-4">
            Skills & Technologies
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto rounded-full" />
        </div>
      </ScrollReveal>

      <div className="grid md:grid-cols-3 gap-8">
        {skillCategories.map((category, catIndex) => (
          <ScrollReveal key={category.title} delay={catIndex * 0.15}>
            <div className="glass-card p-6 h-full">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl">{category.icon}</span>
                <h3 className="text-xl font-semibold text-white">
                  {category.title}
                </h3>
              </div>
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <SkillBar
                    key={skill.name}
                    skill={skill}
                    index={skillIndex}
                  />
                ))}
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>

      {/* Tech marquee */}
      <ScrollReveal delay={0.3}>
        <div className="mt-16 overflow-hidden relative">
          <div className="absolute left-0 top-0 w-20 h-full bg-gradient-to-r from-[#030014] to-transparent z-10" />
          <div className="absolute right-0 top-0 w-20 h-full bg-gradient-to-l from-[#030014] to-transparent z-10" />
          <motion.div
            animate={{ x: [0, -1200] }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="flex gap-8 whitespace-nowrap"
          >
            {[
              "⚛️ React",
              "▲ Next.js",
              "🟦 TypeScript",
              "🟢 Node.js",
              "🐍 Python",
              "🍃 MongoDB",
              "🐘 PostgreSQL",
              "🐳 Docker",
              "☁️ AWS",
              "🎨 Tailwind",
              "📦 Webpack",
              "🔥 Firebase",
              "⚛️ React",
              "▲ Next.js",
              "🟦 TypeScript",
              "🟢 Node.js",
              "🐍 Python",
              "🍃 MongoDB",
              "🐘 PostgreSQL",
              "🐳 Docker",
              "☁️ AWS",
              "🎨 Tailwind",
              "📦 Webpack",
              "🔥 Firebase",
            ].map((tech, i) => (
              <span
                key={i}
                className="text-slate-500/50 text-lg font-medium"
              >
                {tech}
              </span>
            ))}
          </motion.div>
        </div>
      </ScrollReveal>
    </section>
  );
}
