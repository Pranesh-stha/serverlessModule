"use client";

import { motion } from "framer-motion";
import { GraduationCap, Briefcase, Award, Star } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

interface TimelineItem {
  year: string;
  title: string;
  organization: string;
  description: string;
  type: "education" | "experience" | "achievement";
  icon: typeof GraduationCap;
  color: string;
}

const timelineItems: TimelineItem[] = [
  {
    year: "2024 - Present",
    title: "Computer Science (B.Tech)",
    organization: "University",
    description:
      "Pursuing a Bachelor's degree in Computer Science with a focus on cloud computing, AI/ML, and full-stack development. Maintaining a strong GPA while actively contributing to student developer communities.",
    type: "education",
    icon: GraduationCap,
    color: "from-purple-500 to-indigo-500",
  },
  {
    year: "2024",
    title: "Full Stack Developer Intern",
    organization: "Tech Startup",
    description:
      "Developed and shipped 3 major features for the company's SaaS platform. Worked with React, Node.js, and PostgreSQL. Reduced page load times by 40% through optimization.",
    type: "experience",
    icon: Briefcase,
    color: "from-blue-500 to-cyan-500",
  },
  {
    year: "2024",
    title: "Hackathon Winner",
    organization: "National Hackathon",
    description:
      "Won first place among 200+ teams by building an AI-powered accessibility tool. The project was featured in tech media and received interest from potential investors.",
    type: "achievement",
    icon: Award,
    color: "from-amber-500 to-orange-500",
  },
  {
    year: "2023",
    title: "Open Source Contributor",
    organization: "Various Projects",
    description:
      "Started contributing to major open-source projects. Merged PRs in popular repositories, fixed critical bugs, and helped maintain documentation for developer tools.",
    type: "experience",
    icon: Star,
    color: "from-green-500 to-emerald-500",
  },
  {
    year: "2023",
    title: "Web Development Bootcamp",
    organization: "Online Academy",
    description:
      "Completed an intensive 6-month bootcamp covering modern web technologies. Built 10+ projects and earned certification with distinction.",
    type: "education",
    icon: GraduationCap,
    color: "from-pink-500 to-rose-500",
  },
];

export default function Timeline() {
  return (
    <section id="journey" className="section-container">
      <ScrollReveal>
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-purple-400 tracking-widest uppercase mb-4 block">
            Where I&apos;ve been
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold gradient-text mb-4">
            My Journey
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto rounded-full" />
        </div>
      </ScrollReveal>

      <div className="relative max-w-3xl mx-auto">
        {/* Vertical line */}
        <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-purple-500/50 via-blue-500/50 to-transparent" />

        {timelineItems.map((item, index) => {
          const Icon = item.icon;
          const isLeft = index % 2 === 0;

          return (
            <ScrollReveal
              key={item.title}
              direction={isLeft ? "left" : "right"}
              delay={index * 0.1}
            >
              <div
                className={`relative flex items-start gap-8 mb-12 ${
                  isLeft
                    ? "md:flex-row"
                    : "md:flex-row-reverse"
                } flex-row`}
              >
                {/* Content */}
                <div
                  className={`flex-1 ml-16 md:ml-0 ${
                    isLeft ? "md:text-right md:pr-12" : "md:text-left md:pl-12"
                  }`}
                >
                  <span
                    className={`inline-block text-xs font-semibold px-3 py-1 rounded-full bg-gradient-to-r ${item.color} text-white mb-3`}
                  >
                    {item.year}
                  </span>
                  <h3 className="text-xl font-bold text-white mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-purple-300 mb-3">
                    {item.organization}
                  </p>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Timeline dot */}
                <div className="absolute left-8 md:left-1/2 -translate-x-1/2 flex items-center justify-center">
                  <motion.div
                    whileInView={{ scale: [0, 1.2, 1] }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.15 }}
                    className={`w-10 h-10 rounded-full bg-gradient-to-br ${item.color} flex items-center justify-center shadow-lg z-10`}
                  >
                    <Icon size={18} className="text-white" />
                  </motion.div>
                </div>

                {/* Spacer for the other side */}
                <div className="hidden md:block flex-1" />
              </div>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
}
