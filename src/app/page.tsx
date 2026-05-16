import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Education } from "@/components/sections/Education";
import { Projects } from "@/components/sections/Projects";
import { Contact } from "@/components/sections/Contact";
import { prisma } from "@/lib/prisma";

// Next.js config to revalidate the page every 60 seconds or on demand
export const revalidate = 60;

export default async function Home() {
  const [about, skills, projects, education] = await Promise.all([
    prisma.about.findFirst(),
    prisma.skill.findMany({ orderBy: { category: "asc" } }),
    prisma.project.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.education.findMany({ orderBy: { yearStart: "desc" } }),
  ]);

  return (
    <>
      <Hero />
      <About about={about} />
      <Skills skills={skills} />
      <Projects projects={projects} />
      <Education education={education} />
      <Contact />
    </>
  );
}
