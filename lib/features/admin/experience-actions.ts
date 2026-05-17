"use server";

import { PrismaClient } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

const prisma = new PrismaClient();

export async function createExperience(formData: FormData) {
  const role = formData.get("role") as string;
  const company = formData.get("company") as string;
  const period = formData.get("period") as string;
  const description = formData.get("description") as string;
  const order = parseInt(formData.get("order") as string) || 0;

  await prisma.experience.create({
    data: {
      role,
      company,
      period,
      description,
      order,
    },
  });

  revalidatePath("/admin/experience");
  revalidatePath("/");
  redirect("/admin/experience");
}

export async function updateExperience(formData: FormData) {
  const id = formData.get("id") as string;
  const role = formData.get("role") as string;
  const company = formData.get("company") as string;
  const period = formData.get("period") as string;
  const description = formData.get("description") as string;
  const order = parseInt(formData.get("order") as string) || 0;

  await prisma.experience.update({
    where: { id },
    data: {
      role,
      company,
      period,
      description,
      order,
    },
  });

  revalidatePath("/admin/experience");
  revalidatePath("/");
  redirect("/admin/experience");
}

export async function deleteExperience(formData: FormData) {
  const id = formData.get("id") as string;
  await prisma.experience.delete({ where: { id } });
  revalidatePath("/admin/experience");
  revalidatePath("/");
}
