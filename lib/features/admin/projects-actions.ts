"use server";

import { PrismaClient } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

const prisma = new PrismaClient();

export async function createProject(formData: FormData) {
  const title = formData.get("title") as string;
  const slug = formData.get("slug") as string;
  const description = formData.get("description") as string;
  const content = formData.get("content") as string;
  const image = formData.get("image") as string;
  const demoLink = formData.get("demoLink") as string;
  const repoLink = formData.get("repoLink") as string;
  const category = formData.get("category") as string;
  const year = parseInt(formData.get("year") as string) || new Date().getFullYear();
  const featured = formData.get("featured") === "on";
  
  // Tags handling (comma separated string -> json array)
  const tagsString = formData.get("tags") as string;
  const tags = tagsString.split(",").map(t => t.trim()).filter(t => t);

  await prisma.project.create({
    data: {
      title,
      slug,
      description,
      content,
      image,
      demoLink,
      repoLink,
      category: category,
      year,
      featured,
      tags: tags,
    },
  });

  revalidatePath("/admin/projects");
  revalidatePath("/");
  redirect("/admin/projects");
}

export async function updateProject(formData: FormData) {
  const id = formData.get("id") as string;
  const title = formData.get("title") as string;
  const slug = formData.get("slug") as string;
  const description = formData.get("description") as string;
  const content = formData.get("content") as string;
  const image = formData.get("image") as string;
  const demoLink = formData.get("demoLink") as string;
  const repoLink = formData.get("repoLink") as string;
  const category = formData.get("category") as string;
  const year = parseInt(formData.get("year") as string) || new Date().getFullYear();
  const featured = formData.get("featured") === "on";

  const tagsString = formData.get("tags") as string;
  const tags = tagsString.split(",").map(t => t.trim()).filter(t => t);

  await prisma.project.update({
    where: { id },
    data: {
      title,
      slug,
      description,
      content,
      image,
      demoLink,
      repoLink,
      category: category,
      year,
      featured,
      tags: tags,
    },
  });

  revalidatePath("/admin/projects");
  revalidatePath("/");
  redirect("/admin/projects");
}

export async function deleteProject(formData: FormData) {
  const id = formData.get("id") as string;
  await prisma.project.delete({ where: { id } });
  revalidatePath("/admin/projects");
  revalidatePath("/");
}
