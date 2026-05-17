import { PrismaClient } from "@prisma/client";
import { updateExperience } from "@/lib/features/admin/experience-actions";
import { ExperienceForm } from "@/components/admin/forms/ExperienceForm";
import { AdminPageHeader } from "@/components/admin/PageHeader";
import { notFound } from "next/navigation";
import { format } from "date-fns";

const prisma = new PrismaClient();

export default async function EditExperiencePage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const exp = await prisma.experience.findUnique({
    where: { id: params.id },
  });

  if (!exp) {
    notFound();
  }

  return (
    <div>
      <AdminPageHeader title="Edit Experience" description={`Editing ${exp.position} at ${exp.company}`} />
      <ExperienceForm 
        action={updateExperience} 
        mode="edit" 
        defaultValues={{
            id: exp.id,
            position: exp.position,
            company: exp.company,
            location: exp.location || "",
            description: exp.description || "",
            // Format dates to YYYY-MM-DD for input[type=date]
            startDate: format(new Date(exp.startDate), "yyyy-MM-dd"),
            endDate: exp.endDate ? format(new Date(exp.endDate), "yyyy-MM-dd") : null,
            current: exp.current,
        }}
      />
    </div>
  );
}
