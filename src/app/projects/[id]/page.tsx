"use client";

import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Link from "next/link";
import { useParams } from "next/navigation";

// Mock Data
const mockProjects = {
  "1": {
    title: "E-Commerce Dashboard",
    description: "A full-stack admin dashboard for managing products, orders, and users.",
    fullDescription: "This project is a comprehensive admin dashboard built with Next.js, Node.js, and MongoDB. It allows store owners to track sales, manage inventory, and process orders in real-time. The dashboard features complex data visualization charts and secure role-based access control.",
    image: null,
    liveUrl: "#",
    githubUrl: "#",
    tags: ["React", "Node.js", "MongoDB", "Full Stack", "Tailwind CSS", "Recharts"],
    challenges: "Handling real-time updates for inventory and optimizing database queries for the analytics dashboard.",
    improvements: "Plan to integrate AI-driven sales predictions and add a multi-vendor feature."
  },
  "2": {
    title: "Corporate Website",
    description: "A custom WordPress theme developed for a leading corporate agency.",
    fullDescription: "Developed a custom, highly optimized WordPress theme from scratch. The client needed a fast, SEO-friendly site that they could easily manage. I utilized Advanced Custom Fields (ACF) to build flexible content blocks, allowing the marketing team to build landing pages without touching code.",
    image: null,
    liveUrl: "#",
    githubUrl: null,
    tags: ["WordPress", "PHP", "Tailwind CSS", "ACF"],
    challenges: "Ensuring the site scored 90+ on Google PageSpeed Insights while maintaining rich visual animations.",
    improvements: "Implement headless architecture using Next.js for the frontend."
  },
  "3": {
    title: "Task Management App",
    description: "A productivity app with drag-and-drop functionality and real-time updates.",
    fullDescription: "A sophisticated Kanban-style task management application. Users can create boards, lists, and cards, and drag them around. It uses optimistic UI updates for a snappy feel and Prisma with PostgreSQL for reliable data persistence.",
    image: null,
    liveUrl: "#",
    githubUrl: "#",
    tags: ["Next.js", "Prisma", "PostgreSQL", "Full Stack", "Framer Motion"],
    challenges: "Implementing accessible and smooth drag-and-drop interactions across different devices.",
    improvements: "Add real-time collaboration using WebSockets."
  }
};

export default function ProjectDetails() {
  const params = useParams();
  const id = params.id as string;
  const project = mockProjects[id as keyof typeof mockProjects];

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Project not found</h1>
          <Link href="/" className="text-primary hover:underline flex items-center justify-center gap-2">
            <ArrowLeft size={16} /> Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/#projects" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-primary transition-colors mb-8">
          <ArrowLeft size={16} className="mr-2" />
          Back to Projects
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="relative h-64 md:h-96 w-full rounded-3xl bg-gray-200 dark:bg-gray-800 overflow-hidden mb-10 shadow-xl box-glow">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 mix-blend-overlay" />
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              Image Placeholder
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map(tag => (
              <span key={tag} className="text-sm font-semibold px-3 py-1 rounded-full bg-blue-500/10 text-primary">
                {tag}
              </span>
            ))}
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">{project.title}</h1>
          
          <div className="flex flex-wrap gap-4 mb-10 pb-10 border-b border-gray-200 dark:border-gray-800">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="px-6 py-2 rounded-full bg-primary text-white font-medium hover:bg-blue-600 transition-colors shadow-md flex items-center gap-2">
                <ExternalLink size={18} /> Live Demo
              </a>
            )}
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="px-6 py-2 rounded-full glass font-medium hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors flex items-center gap-2">
                <FaGithub size={18} /> Source Code
              </a>
            )}
          </div>

          <div className="space-y-10">
            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">Overview</h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                {project.fullDescription}
              </p>
            </section>

            {project.challenges && (
              <section className="p-6 rounded-2xl bg-orange-500/10 border border-orange-500/20">
                <h2 className="text-xl font-bold text-orange-600 dark:text-orange-400 mb-3">Challenges Faced</h2>
                <p className="text-gray-700 dark:text-gray-300">
                  {project.challenges}
                </p>
              </section>
            )}

            {project.improvements && (
              <section className="p-6 rounded-2xl bg-blue-500/10 border border-blue-500/20">
                <h2 className="text-xl font-bold text-primary mb-3">Future Improvements</h2>
                <p className="text-gray-700 dark:text-gray-300">
                  {project.improvements}
                </p>
              </section>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
