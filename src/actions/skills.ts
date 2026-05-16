"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function getSkills() {
  try {
    return await prisma.skill.findMany({
      orderBy: { category: "asc" },
    });
  } catch (error) {
    console.error("Error fetching skills:", error);
    return [];
  }
}

export async function createSkill(data: {
  name: string;
  category: string;
  icon?: string;
}) {
  try {
    const skill = await prisma.skill.create({
      data,
    });
    revalidatePath("/");
    revalidatePath("/admin/skills");
    return { success: true, skill };
  } catch (error) {
    console.error("Error creating skill:", error);
    return { success: false, error: "Failed to create skill" };
  }
}

export async function updateSkill(
  id: string,
  data: {
    name: string;
    category: string;
    icon?: string;
  }
) {
  try {
    const skill = await prisma.skill.update({
      where: { id },
      data,
    });
    revalidatePath("/");
    revalidatePath("/admin/skills");
    return { success: true, skill };
  } catch (error) {
    console.error("Error updating skill:", error);
    return { success: false, error: "Failed to update skill" };
  }
}

export async function deleteSkill(id: string) {
  try {
    await prisma.skill.delete({
      where: { id },
    });
    revalidatePath("/");
    revalidatePath("/admin/skills");
    return { success: true };
  } catch (error) {
    console.error("Error deleting skill:", error);
    return { success: false, error: "Failed to delete skill" };
  }
}
