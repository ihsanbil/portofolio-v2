import { createExperience } from "@/lib/features/admin/experience-actions";
import { ExperienceForm } from "@/components/admin/forms/ExperienceForm";
import { AdminPageHeader } from "@/components/admin/PageHeader";

export default function NewExperiencePage() {
  return (
    <div>
      <AdminPageHeader title="Add New Experience" description="Add a new role to your history" />
      <ExperienceForm action={createExperience} mode="create" />
    </div>
  );
}
