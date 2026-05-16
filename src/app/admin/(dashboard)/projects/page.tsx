import { prisma } from "@/lib/prisma";
import ProjectsTable from "./ProjectsTable";

export default async function ManageProjectsPage() {
  const projects = await prisma.project.findMany({
    orderBy: { createdAt: "desc" }
  });

  return <ProjectsTable initialProjects={projects} />;
}
