"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

import { Education as EducationType } from "@prisma/client";

interface EducationProps {
  education?: EducationType[];
}

export function Education({ education = [] }: EducationProps) {
  const educationList = education.length > 0 ? education : [
    {
      id: "fallback",
      degree: "BSc in CSE",
      institution: "Barishal Polytechnic Institute",
      yearStart: "2022",
      yearEnd: "2025",
      description: "Currently pursuing a degree in Computer Science and Engineering, building a strong foundation in software development, algorithms, and system design.",
      createdAt: new Date(),
      updatedAt: new Date(),
    }
  ];

  return (
    <section className="py-20 bg-gray-50 dark:bg-[#0a0f18]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Education</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full mb-8" />
        </motion.div>

        <div className="max-w-3xl mx-auto relative">
          {/* Vertical line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-1 bg-gray-200 dark:bg-gray-800" />

          {educationList.map((item, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row items-center w-full mb-8 ${
                  isEven ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className="hidden md:block w-5/12" />
                
                <div className="absolute left-[-10px] md:left-1/2 md:-translate-x-1/2 w-6 h-6 rounded-full bg-primary border-4 border-white dark:border-[#0a0f18] z-10 flex items-center justify-center">
                   {/* Dot */}
                </div>

                <div className={`w-full md:w-5/12 pl-8 md:pl-0 ${isEven ? "md:pr-8" : "md:pl-8"}`}>
                  <div className="glass p-6 rounded-2xl relative shadow-lg box-glow">
                    {/* Arrow pointing to timeline */}
                    <div className={`hidden md:block absolute top-6 ${isEven ? "-right-3 border-l-[15px] border-l-gray-100 dark:border-l-gray-800" : "-left-3 border-r-[15px] border-r-gray-100 dark:border-r-gray-800"} w-0 h-0 border-t-[10px] border-t-transparent border-b-[10px] border-b-transparent`} />
                    <div className="absolute top-6 -left-3 md:hidden w-0 h-0 border-t-[10px] border-t-transparent border-r-[15px] border-r-gray-100 dark:border-r-gray-800 border-b-[10px] border-b-transparent" />

                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-blue-500/10 rounded-lg text-primary">
                        <GraduationCap size={24} />
                      </div>
                      <h3 className="text-xl font-bold text-foreground">{item.degree}</h3>
                    </div>
                    <h4 className="text-lg text-gray-600 dark:text-gray-300 mb-1">{item.institution}</h4>
                    <p className="text-sm font-semibold text-primary mb-3">{item.yearStart} - {item.yearEnd}</p>
                    {item.description && (
                      <p className="text-gray-500 dark:text-gray-400 text-sm">
                        {item.description}
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
