import { PrismaClient } from "@prisma/client";
import { updateProject } from "@/lib/features/admin/projects-actions";
import { ProjectForm } from "@/components/admin/forms/ProjectForm";
import { AdminPageHeader } from "@/components/admin/PageHeader";
import { notFound } from "next/navigation";

const prisma = new PrismaClient();

export default async function EditProjectPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const project = await prisma.project.findUnique({
    where: { id: params.id },
  });

  if (!project) {
    notFound();
  }

  return (
    <div>
      <AdminPageHeader title="Edit Project" description={`Editing ${project.title}`} />
      <ProjectForm 
        action={updateProject} 
        mode="edit" 
        defaultValues={{
            id: project.id,
            title: project.title,
            slug: project.slug,
            description: project.description,
            content: project.content || "",
            image: project.image || "",
            demoLink: project.demoLink || "",
            repoLink: project.repoLink || "",
            category: project.category || "web",
            year: project.year || new Date().getFullYear(),
            featured: project.featured,
            tags: (project.tags as string[]) || [],
        }}
      />
    </div>
  );
}
