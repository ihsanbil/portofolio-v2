import Link from "next/link";
import { PrismaClient } from "@prisma/client";
import { AdminPageHeader } from "@/components/admin/PageHeader";
import { Edit, Trash2 } from "lucide-react";
import { deleteSkill } from "@/lib/features/admin/skills-actions";

const prisma = new PrismaClient();

export default async function SkillsPage() {
  const skills = await prisma.skill.findMany({
    orderBy: { order: "asc" },
  });

  return (
    <div>
      <AdminPageHeader 
        title="Skills" 
        description="Manage your technical expertise"
        actionHref="/admin/skills/new"
        actionLabel="Add Skill"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {skills.length === 0 ? (
           <div className="col-span-full text-center py-20 bg-zinc-900 border border-zinc-800 text-zinc-500 font-mono">
             [NO_SKILLS_FOUND] Add your technical skills.
           </div>
        ) : (
           skills.map((skill) => (
             <div key={skill.id} className="bg-zinc-900 border border-zinc-800 hover:border-lime-400 transition-colors duration-300 p-5 group flex items-center justify-between">
               <div className="flex items-center gap-4">
                 <div className="w-12 h-12 bg-black border border-zinc-800 flex items-center justify-center text-lime-400">
                   {skill.icon ? <span className="material-icons-outlined text-xl">{skill.icon}</span> : <span className="font-mono font-bold text-lg">{skill.name.charAt(0)}</span>}
                 </div>
                 <div>
                   <h4 className="font-bold text-white font-mono tracking-tight">{skill.name}</h4>
                   <div className="flex items-center gap-2 text-xs mt-1">
                      <span className="text-lime-400 font-bold uppercase">{skill.category}</span>
                      <span className="text-zinc-600">/</span>
                      <span className="text-zinc-400">{skill.level}%</span>
                   </div>
                 </div>
               </div>
               
               <div className="flex gap-2">
                  <Link href={`/admin/skills/${skill.id}`} className="p-2 text-zinc-500 hover:text-white hover:bg-zinc-800 transition-colors rounded-none border border-transparent hover:border-zinc-700">
                      <Edit className="w-4 h-4" />
                  </Link>
                  <form action={deleteSkill}>
                      <input type="hidden" name="id" value={skill.id} />
                      <button className="p-2 text-zinc-500 hover:text-red-400 hover:bg-red-950/20 transition-colors rounded-none border border-transparent hover:border-red-900/50">
                          <Trash2 className="w-4 h-4" />
                      </button>
                  </form>
               </div>
             </div>
           ))
        )}
      </div>
    </div>
  );
}
