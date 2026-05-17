"use server";

import { PrismaClient } from "@prisma/client";
import { revalidatePath } from "next/cache";

const prisma = new PrismaClient();

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function updateSiteConfig(prevState: any, formData: FormData) {
  const id = formData.get("id") as string;
  const brandName = formData.get("brandName") as string;
  const logoUrl = formData.get("logoUrl") as string;
  const email = formData.get("email") as string;
  const phone = formData.get("phone") as string;
  const address = formData.get("address") as string;
  const metaTitle = formData.get("metaTitle") as string;
  const metaDescription = formData.get("metaDescription") as string;

  try {
    if (id) {
        await prisma.siteConfig.update({
            where: { id },
            data: {
                brandName,
                logoUrl,
                email,
                phone,
                address,
                metaTitle,
                metaDescription,
            }
        });
    } else {
        await prisma.siteConfig.create({
            data: {
                brandName,
                logoUrl,
                email,
                phone,
                address,
                metaTitle,
                metaDescription,
            }
        });
    }

    revalidatePath("/admin/settings");
    revalidatePath("/"); 
    
    return { success: true, message: "Configuration saved successfully!" };
  } catch (error) {
    console.error("Failed to update settings:", error);
    return { success: false, message: "Failed to save configuration." };
  }
}
