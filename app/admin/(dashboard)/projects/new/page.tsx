import { createProject } from "@/lib/features/admin/projects-actions";
import { ProjectForm } from "@/components/admin/forms/ProjectForm";
import { AdminPageHeader } from "@/components/admin/PageHeader";

export default function NewProjectPage() {
  return (
    <div>
      <AdminPageHeader title="Add New Project" description="Showcase a new project in your portfolio" />
      <ProjectForm action={createProject} mode="create" />
    </div>
  );
}
