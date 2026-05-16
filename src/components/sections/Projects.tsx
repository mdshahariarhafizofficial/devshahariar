"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";

import { Project } from "@prisma/client";

interface ProjectsProps {
  projects?: Project[];
}

export function Projects({ projects = [] }: ProjectsProps) {
  const [filter, setFilter] = useState("All");

  const projectList = projects.length > 0 ? projects : [
    {
      id: "fallback-1",
      title: "E-Commerce Dashboard",
      description: "A full-stack admin dashboard for managing products, orders, and users.",
      image: null,
      liveUrl: "#",
      githubUrl: "#",
      tags: ["React", "Node.js", "MongoDB", "Full Stack"],
      challenges: null,
      improvements: null,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ];

  // Extract unique categories from all projects' tags, plus "All"
  const allTags = projectList.flatMap(p => p.tags);
  const uniqueTags = Array.from(new Set(allTags));
  // Limit to a few main categories to avoid cluttering the UI, or just show all unique. 
  // We'll show "All" plus the unique tags up to 5 for simplicity.
  const categories = ["All", ...uniqueTags].slice(0, 6);

  const filteredProjects = projectList.filter(project => 
    filter === "All" ? true : project.tags.includes(filter)
  );

  return (
    <section id="projects" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Featured Projects</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full mb-8" />
          
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                  filter === cat 
                    ? "bg-primary text-white shadow-lg box-glow" 
                    : "glass hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="glass rounded-3xl overflow-hidden flex flex-col group hover:-translate-y-2 transition-transform duration-300 shadow-lg"
              >
                {/* Project Image placeholder */}
                <div className="relative h-48 w-full bg-gray-200 dark:bg-gray-800 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 mix-blend-overlay group-hover:scale-110 transition-transform duration-500" />
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    Image Placeholder
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-blue-500/10 text-primary">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400 text-sm flex-grow mb-6">
                    {project.description}
                  </p>

                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-200 dark:border-gray-800">
                    <Link href={`/projects/${project.id}`} className="text-sm font-medium text-primary hover:underline">
                      View Details
                    </Link>
                    <div className="flex space-x-3">
                      {project.githubUrl && (
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-foreground transition-colors" aria-label="GitHub Repository">
                          <FaGithub size={20} />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary transition-colors" aria-label="Live Demo">
                          <ExternalLink size={20} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
