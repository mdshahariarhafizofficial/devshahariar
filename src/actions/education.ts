"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function getEducation() {
  try {
    return await prisma.education.findMany({
      orderBy: { yearStart: "desc" },
    });
  } catch (error) {
    console.error("Error fetching education:", error);
    return [];
  }
}

export async function createEducation(data: {
  institution: string;
  degree: string;
  yearStart: string;
  yearEnd: string;
  description?: string;
}) {
  try {
    const education = await prisma.education.create({
      data,
    });
    revalidatePath("/");
    revalidatePath("/admin/education");
    return { success: true, education };
  } catch (error) {
    console.error("Error creating education:", error);
    return { success: false, error: "Failed to create education" };
  }
}

export async function updateEducation(
  id: string,
  data: {
    institution: string;
    degree: string;
    yearStart: string;
    yearEnd: string;
    description?: string;
  }
) {
  try {
    const education = await prisma.education.update({
      where: { id },
      data,
    });
    revalidatePath("/");
    revalidatePath("/admin/education");
    return { success: true, education };
  } catch (error) {
    console.error("Error updating education:", error);
    return { success: false, error: "Failed to update education" };
  }
}

export async function deleteEducation(id: string) {
  try {
    await prisma.education.delete({
      where: { id },
    });
    revalidatePath("/");
    revalidatePath("/admin/education");
    return { success: true };
  } catch (error) {
    console.error("Error deleting education:", error);
    return { success: false, error: "Failed to delete education" };
  }
}
