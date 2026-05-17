import Link from "next/link";
import { PrismaClient } from "@prisma/client";
import { AdminPageHeader } from "@/components/admin/PageHeader";
import { Edit, Trash2, GraduationCap } from "lucide-react";
import { deleteEducation } from "@/lib/features/admin/education-actions";

const prisma = new PrismaClient();

export default async function EducationPage() {
  const educations = await prisma.education.findMany({
    orderBy: { order: "asc" },
  });

  return (
    <div>
      <AdminPageHeader 
        title="Education" 
        description="Manage your academic background"
        actionHref="/admin/education/new"
        actionLabel="Add Education"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {educations.length === 0 ? (
           <div className="col-span-full text-center py-20 bg-zinc-900 border border-zinc-800 text-zinc-500 font-mono">
             [NO_EDUCATION_FOUND] Add your academic history.
           </div>
        ) : (
           educations.map((edu) => (
             <div key={edu.id} className="bg-zinc-900 border border-zinc-800 group flex flex-col hover:border-lime-400 transition-colors duration-300 relative">
               <div className="absolute top-4 right-4 text-zinc-700 group-hover:text-lime-400/20 transition-colors">
                  <GraduationCap className="w-12 h-12" />
               </div>

               <div className="p-6 flex-1 flex flex-col relative z-10">
                 <div className="mb-4">
                    <span className="text-xs font-bold text-lime-400 uppercase tracking-wider">{edu.period}</span>
                    <h3 className="font-bold text-xl text-white mt-1 font-display">{edu.school}</h3>
                    <p className="text-zinc-400 font-mono text-sm">{edu.degree}</p>
                 </div>
                 
                 <p className="text-sm text-zinc-500 mb-6 line-clamp-3 font-sans flex-1">
                    {edu.description}
                 </p>

                 <div className="flex items-center justify-between border-t border-zinc-800 pt-4 mt-auto">
                   <span className="text-[10px] uppercase font-bold text-zinc-600 bg-black px-2 py-1 border border-zinc-800">
                     Order: {edu.order}
                   </span>
                   <div className="flex gap-2">
                     <Link href={`/admin/education/${edu.id}`} className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors border border-transparent hover:border-zinc-700">
                       <Edit className="w-4 h-4" />
                     </Link>
                     <form action={deleteEducation}>
                       <input type="hidden" name="id" value={edu.id} />
                       <button className="p-2 text-zinc-400 hover:text-red-400 hover:bg-red-950/20 transition-colors border border-transparent hover:border-red-900/50">
                         <Trash2 className="w-4 h-4" />
                       </button>
                     </form>
                   </div>
                 </div>
               </div>
             </div>
           ))
        )}
      </div>
    </div>
  );
}
