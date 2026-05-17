import { createSkill } from "@/lib/features/admin/skills-actions";
import { SkillForm } from "@/components/admin/forms/SkillForm";
import { AdminPageHeader } from "@/components/admin/PageHeader";

export default function NewSkillPage() {
  return (
    <div>
      <AdminPageHeader title="Add New Skill" description="Add a new skill to your repertoire" />
      <SkillForm action={createSkill} mode="create" />
    </div>
  );
}
