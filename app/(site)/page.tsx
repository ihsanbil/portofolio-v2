import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { STEMTeaching } from "@/components/sections/STEMTeaching";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { EducationSection } from "@/components/sections/Education";
import { InteractiveDemo } from "@/components/sections/InteractiveDemo";
import { Contact } from "@/components/sections/Contact";
import { prisma } from "@/lib/prisma";

export default async function Home() {
  const profile = await prisma.profile.findFirst();
  const services = await prisma.service.findMany({ orderBy: { order: "asc" } });
  const projects = await prisma.project.findMany({ 
    where: { featured: true },
    orderBy: { createdAt: "desc" } 
  });
  const skills = await prisma.skill.findMany({ orderBy: { order: "asc" } });
  const experiences = await prisma.experience.findMany({ orderBy: { order: "asc" } });
  const educations = await prisma.education.findMany({ orderBy: { order: "asc" } });
  const siteConfig = await prisma.siteConfig.findFirst();

  return (
    <main>
      <Hero 
        name={profile?.name}
        headline={profile?.headline}
        bio={profile?.bio}
        cvUrl={profile?.resumeUrl || undefined}
        avatarUrl={profile?.avatarUrl || undefined} 
      />
      <About profile={profile} /> 
      <STEMTeaching services={services} />
      <Skills skills={skills} />
      <Projects projects={projects} />
      <Experience experiences={experiences} profile={profile} />
      <EducationSection educations={educations} />
      <InteractiveDemo profile={profile} skills={skills} />
      <Contact 
        email={profile?.email || siteConfig?.email || undefined}
        phone={profile?.phone || siteConfig?.phone || undefined}
        address={profile?.location || siteConfig?.address || undefined}
      />
    </main>
  );
}
