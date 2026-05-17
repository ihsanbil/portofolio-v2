"use server";

import { PrismaClient } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

const prisma = new PrismaClient();

export async function createService(formData: FormData) {
  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const icon = formData.get("icon") as string;
  const order = parseInt(formData.get("order") as string) || 0;

  await prisma.service.create({
    data: {
      title,
      description,
      icon,
      order,
    },
  });

  revalidatePath("/admin/services");
  revalidatePath("/");
  redirect("/admin/services");
}

export async function updateService(formData: FormData) {
  const id = formData.get("id") as string;
  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const icon = formData.get("icon") as string;
  const order = parseInt(formData.get("order") as string) || 0;

  await prisma.service.update({
    where: { id },
    data: {
      title,
      description,
      icon,
      order,
    },
  });

  revalidatePath("/admin/services");
  revalidatePath("/");
  redirect("/admin/services");
}

export async function deleteService(formData: FormData) {
  const id = formData.get("id") as string;
  
  await prisma.service.delete({
    where: { id },
  });

  revalidatePath("/admin/services");
  revalidatePath("/");
}
