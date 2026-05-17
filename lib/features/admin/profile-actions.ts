"use server";

import { PrismaClient } from "@prisma/client";
import { revalidatePath } from "next/cache";

const prisma = new PrismaClient();

// Re-export removed to fix build error. Import directly from actions.ts 

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function updateProfile(prevState: any, formData: FormData) {
  const id = formData.get("id") as string;
  const name = formData.get("name") as string;
  const headline = formData.get("headline") as string;
  const bio = formData.get("bio") as string;
  const avatarUrl = formData.get("avatarUrl") as string;
  const resumeUrl = formData.get("resumeUrl") as string;
  const location = formData.get("location") as string;
  const email = formData.get("email") as string;
  const phone = formData.get("phone") as string;
  
  // Stats
  const yearsOfExperience = parseInt(formData.get("yearsOfExperience") as string) || 0;
  const studentsReached = parseInt(formData.get("studentsReached") as string) || 0;
  const projectsCompleted = parseInt(formData.get("projectsCompleted") as string) || 0;
  const teachingPlatforms = parseInt(formData.get("teachingPlatforms") as string) || 0;

  // Parse social links from dynamic inputs if implemented, for now basic
  // We might want to handle social links as a separate JSON string or multiple fields
  // For simplicity MVP: Let's assume we have dedicated fields for main socials or a generic JSON approach
  // Let's grab github, linkedin, instagram specifically
  const github = formData.get("github") as string;
  const linkedin = formData.get("linkedin") as string;
  const instagram = formData.get("instagram") as string;
  
  const socialLinks = [
    { platform: "github", url: github },
    { platform: "linkedin", url: linkedin },
    { platform: "instagram", url: instagram },
  ].filter(link => link.url); // filter out empty

  try {
    const data = {
        name,
        headline,
        bio,
        avatarUrl,
        resumeUrl,
        location,
        email,
        phone,
        yearsOfExperience,
        studentsReached,
        projectsCompleted,
        teachingPlatforms,
        socialLinks: socialLinks, // Prisma handles JSON
    };

    if (id) {
        await prisma.profile.update({
            where: { id },
            data,
        });
    } else {
        await prisma.profile.create({
            data,
        });
    }

    revalidatePath("/admin/profile");
    revalidatePath("/"); // Update home page
    
    return { success: true, message: "Profile updated successfully!" };
  } catch (error) {
    console.error("Failed to update profile:", error);
    return { success: false, message: "Failed to update profile. Please try again." };
  }
}
