import { createEducation } from "@/lib/features/admin/education-actions";
import { EducationForm } from "@/components/admin/forms/EducationForm";
import { AdminPageHeader } from "@/components/admin/PageHeader";

export default function NewEducationPage() {
  return (
    <div>
      <AdminPageHeader title="Add Education" description="Add a new academic milestone" />
      <EducationForm action={createEducation} mode="create" />
    </div>
  );
}
