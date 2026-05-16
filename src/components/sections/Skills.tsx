"use client";

import { motion } from "framer-motion";

import { Skill } from "@prisma/client";

interface SkillsProps {
  skills?: Skill[];
}

export function Skills({ skills = [] }: SkillsProps) {
  // Group skills by category
  const groupedSkills = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill.name);
    return acc;
  }, {} as Record<string, string[]>);

  // Convert to array format for rendering
  const skillsData = Object.entries(groupedSkills).map(([category, items]) => ({
    category,
    items
  }));

  // Fallback if no data
  const finalSkillsData = skillsData.length > 0 ? skillsData : [
    {
      category: "Frontend",
      items: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "Redux", "Framer Motion", "HTML5/CSS3"]
    },
    {
      category: "Backend",
      items: ["Node.js", "Express.js", "REST APIs", "GraphQL"]
    },
    {
      category: "Database",
      items: ["MongoDB", "PostgreSQL", "Prisma", "Neon DB"]
    },
    {
      category: "CMS & Tools",
      items: ["WordPress", "Git & GitHub", "Firebase", "Vercel"]
    }
  ];

  return (
    <section id="skills" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">My Skills</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full mb-8" />
          <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
            A comprehensive list of technologies and tools I work with to build robust applications.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {finalSkillsData.map((skillGroup, index) => (
            <motion.div
              key={skillGroup.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass p-8 rounded-3xl"
            >
              <h3 className="text-xl font-semibold mb-6 text-foreground border-b border-gray-200 dark:border-gray-800 pb-2">
                {skillGroup.category}
              </h3>
              <div className="flex flex-wrap gap-3">
                {skillGroup.items.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-sm font-medium hover:bg-primary hover:text-white dark:hover:bg-primary transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
