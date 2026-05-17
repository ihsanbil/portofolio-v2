import { PrismaClient } from "@prisma/client";
import { updateSkill } from "@/lib/features/admin/skills-actions";
import { SkillForm } from "@/components/admin/forms/SkillForm";
import { AdminPageHeader } from "@/components/admin/PageHeader";
import { notFound } from "next/navigation";

const prisma = new PrismaClient();

export default async function EditSkillPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const skill = await prisma.skill.findUnique({
    where: { id: params.id },
  });

  if (!skill) {
    notFound();
  }

  return (
    <div>
      <AdminPageHeader title="Edit Skill" description={`Editing ${skill.name}`} />
      <SkillForm 
        action={updateSkill} 
        mode="edit" 
        defaultValues={{
            id: skill.id,
            name: skill.name,
            category: skill.category,
            level: skill.level || 0,
            icon: skill.icon || "",
            order: skill.order,
        }}
      />
    </div>
  );
}
