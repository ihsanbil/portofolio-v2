import { updateEducation } from "@/lib/features/admin/education-actions";
import { EducationForm } from "@/components/admin/forms/EducationForm";
import { AdminPageHeader } from "@/components/admin/PageHeader";
import { PrismaClient } from "@prisma/client";
import { notFound } from "next/navigation";

const prisma = new PrismaClient();

export default async function EditEducationPage({ params }: { params: { id: string } }) {
  // Await params in Next.js 15+ if needed, but for 14 it's standard. 
  // Assuming Next.js 16 might behave similarly to 15 (params as promise).
  // Let's await it to be safe for bleeding edge.
  const { id } = await params; 

  const education = await prisma.education.findUnique({
    where: { id },
  });

  if (!education) {
    notFound();
  }

  return (
    <div>
      <AdminPageHeader title="Edit Education" description={`Update details for ${education.school}`} />
      <EducationForm action={updateEducation} initialData={education} mode="edit" />
    </div>
  );
}
