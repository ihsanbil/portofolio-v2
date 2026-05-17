"use server";

import { PrismaClient } from "@prisma/client";
import { revalidatePath } from "next/cache";

const prisma = new PrismaClient();

export async function deleteMessage(formData: FormData) {
  const id = formData.get("id") as string;
  await prisma.contactMessage.delete({ where: { id } });
  revalidatePath("/admin/messages");
}
