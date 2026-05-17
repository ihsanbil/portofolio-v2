"use server";

import { PrismaClient } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

const prisma = new PrismaClient();

export async function createSkill(formData: FormData) {
  const name = formData.get("name") as string;
  const category = formData.get("category") as string;
  const level = parseInt(formData.get("level") as string) || 0;
  const icon = formData.get("icon") as string;
  const order = parseInt(formData.get("order") as string) || 0;

  await prisma.skill.create({
    data: {
      name,
      category,
      level,
      icon,
      order,
    },
  });

  revalidatePath("/admin/skills");
  revalidatePath("/");
  redirect("/admin/skills");
}

export async function updateSkill(formData: FormData) {
  const id = formData.get("id") as string;
  const name = formData.get("name") as string;
  const category = formData.get("category") as string;
  const level = parseInt(formData.get("level") as string) || 0;
  const icon = formData.get("icon") as string;
  const order = parseInt(formData.get("order") as string) || 0;

  await prisma.skill.update({
    where: { id },
    data: {
      name,
      category,
      level,
      icon,
      order,
    },
  });

  revalidatePath("/admin/skills");
  revalidatePath("/");
  redirect("/admin/skills");
}

export async function deleteSkill(formData: FormData) {
  const id = formData.get("id") as string;
  await prisma.skill.delete({ where: { id } });
  revalidatePath("/admin/skills");
  revalidatePath("/");
}
