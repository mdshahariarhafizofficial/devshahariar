import { prisma } from "@/lib/prisma";
import SkillsTable from "./SkillsTable";

export default async function ManageSkillsPage() {
  const skills = await prisma.skill.findMany({
    orderBy: { category: "asc" }
  });

  return <SkillsTable initialSkills={skills} />;
}
