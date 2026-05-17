import Link from "next/link";
import { PrismaClient } from "@prisma/client";
import { AdminPageHeader } from "@/components/admin/PageHeader";
import { Edit, Trash2, Briefcase } from "lucide-react";
import { deleteExperience } from "@/lib/features/admin/experience-actions";


const prisma = new PrismaClient();

export default async function ExperiencePage() {
  const experiences = await prisma.experience.findMany({
    orderBy: { order: "asc" },
  });

  return (
    <div>
      <AdminPageHeader 
        title="Experience" 
        description="Manage your professional history"
        actionHref="/admin/experience/new"
        actionLabel="Add Experience"
      />

      <div className="space-y-4">
        {experiences.length === 0 ? (
           <div className="col-span-full text-center py-20 bg-zinc-900 border border-zinc-800 text-zinc-500 font-mono">
             [NO_EXPERIENCE_FOUND] Start adding your work history.
           </div>
        ) : (
           experiences.map((exp) => (
             <div key={exp.id} className="bg-zinc-900 border border-zinc-800 group flex flex-col md:flex-row hover:border-lime-400 transition-colors duration-300 relative">
               <div className="p-6 flex-1 flex flex-col md:flex-row gap-6 relative z-10">
                 
                 <div className="w-12 h-12 bg-black border border-zinc-800 flex flex-shrink-0 items-center justify-center text-lime-400">
                    <Briefcase className="w-6 h-6" />
                 </div>

                 <div className="flex-1 space-y-2">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                        <h3 className="text-xl font-bold text-white font-display tracking-wide">{exp.role}</h3>
                        <span className="text-xs font-bold text-lime-400 uppercase tracking-wider border border-lime-400/20 px-2 py-1 bg-lime-400/5">{exp.period}</span>
                    </div>
                    
                    <div className="text-zinc-400 font-mono text-sm uppercase tracking-wider">{exp.company}</div>
                    
                    <p className="text-sm text-zinc-500 mt-2 font-sans leading-relaxed max-w-3xl">
                        {exp.description}
                    </p>
                 </div>
               </div>

               <div className="flex md:flex-col items-center justify-end md:justify-center p-4 gap-2 border-t md:border-t-0 md:border-l border-zinc-800">
                    <Link href={`/admin/experience/${exp.id}`} className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors border border-transparent hover:border-zinc-700">
                        <Edit className="w-4 h-4" />
                    </Link>
                    <form action={deleteExperience}>
                        <input type="hidden" name="id" value={exp.id} />
                        <button className="p-2 text-zinc-400 hover:text-red-400 hover:bg-red-950/20 transition-colors border border-transparent hover:border-red-900/50">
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
