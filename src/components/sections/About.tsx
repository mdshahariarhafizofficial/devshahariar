"use client";

import { motion } from "framer-motion";
import { Code2, Heart, Lightbulb, Rocket } from "lucide-react";

import { About as AboutType } from "@prisma/client";

interface AboutProps {
  about?: AboutType | null;
}

export function About({ about }: AboutProps) {
  const contentParagraphs = about?.content
    ? about.content.split('\n').filter(p => p.trim() !== '')
    : [
        "Hello! I'm Shahariar, a passionate Full Stack Developer with a strong foundation in modern web technologies. My journey in tech started with a curiosity about how things work on the internet, which quickly turned into a love for building them.",
        "I specialize in the MERN stack (MongoDB, Express, React, Node.js) and Next.js for scalable applications. Additionally, I have extensive experience crafting custom, high-performance WordPress sites. I believe in writing clean, maintainable code and designing intuitive user interfaces.",
        "When I'm not coding, I'm exploring new tech trends, contributing to open-source, or refining my UI/UX design skills. My goal is to build products that not only function flawlessly but also deliver delightful experiences."
      ];

  return (
    <section id="about" className="py-20 bg-gray-50 dark:bg-[#0a0f18]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">About Me</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full mb-8" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6 text-gray-600 dark:text-gray-300 text-lg leading-relaxed"
          >
            {contentParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-2 gap-6"
          >
            {[
              { icon: Code2, title: "Clean Code", desc: "Writing maintainable and scalable code" },
              { icon: Lightbulb, title: "Problem Solver", desc: "Finding optimal solutions to complex issues" },
              { icon: Rocket, title: "Fast Learner", desc: "Quickly adapting to new technologies" },
              { icon: Heart, title: "Passionate", desc: "Deeply committed to web development" }
            ].map((item, index) => (
              <div key={index} className="glass p-6 rounded-2xl flex flex-col items-center text-center space-y-3 hover:-translate-y-1 transition-transform duration-300">
                <div className="p-3 bg-blue-500/10 dark:bg-blue-500/20 text-primary rounded-xl">
                  <item.icon size={28} />
                </div>
                <h3 className="font-semibold text-foreground">{item.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">{item.desc}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
