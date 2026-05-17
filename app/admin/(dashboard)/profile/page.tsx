import { PrismaClient } from "@prisma/client";
import { AdminPageHeader } from "@/components/admin/PageHeader";
import { ProfileForm } from "@/components/admin/ProfileForm";

const prisma = new PrismaClient();

export default async function ProfilePage() {
  const rawProfile = await prisma.profile.findFirst();
  
  // Cast to any to handle new fields until TS server updates or client regenerates fully
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const profile: any = rawProfile || {
    name: "Ihsan Bilhaq",
    headline: "STEM Teacher & Web Developer",
    bio: "",
    avatarUrl: "",
    resumeUrl: "",
    location: "Jakarta, Indonesia",
    email: "",
    phone: "",
    socialLinks: [],
    yearsOfExperience: 0,
    studentsReached: 0,
    projectsCompleted: 0,
    teachingPlatforms: 0
  };

  return (
    <div>
      <AdminPageHeader title="Profile Management" description="Edit your personal information and bio" />
      <ProfileForm profile={profile} />
    </div>
  );
}
