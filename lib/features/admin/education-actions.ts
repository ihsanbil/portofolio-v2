"use server";

import { PrismaClient } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

const prisma = new PrismaClient();

export async function createEducation(formData: FormData) {
  const school = formData.get("school") as string;
  const degree = formData.get("degree") as string;
  const period = formData.get("period") as string;
  const description = formData.get("description") as string;
  const order = parseInt(formData.get("order") as string) || 0;

  await prisma.education.create({
    data: {
      school,
      degree,
      period,
      description,
      order,
    },
  });

  revalidatePath("/admin/education");
  revalidatePath("/");
  redirect("/admin/education");
}

export async function updateEducation(formData: FormData) {
  const id = formData.get("id") as string;
  const school = formData.get("school") as string;
  const degree = formData.get("degree") as string;
  const period = formData.get("period") as string;
  const description = formData.get("description") as string;
  const order = parseInt(formData.get("order") as string) || 0;

  await prisma.education.update({
    where: { id },
    data: {
      school,
      degree,
      period,
      description,
      order,
    },
  });

  revalidatePath("/admin/education");
  revalidatePath("/");
  redirect("/admin/education");
}

export async function deleteEducation(formData: FormData) {
  const id = formData.get("id") as string;
  await prisma.education.delete({ where: { id } });
  revalidatePath("/admin/education");
  revalidatePath("/");
}
