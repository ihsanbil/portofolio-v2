import Link from "next/link";
import Image from "next/image";
import { PrismaClient } from "@prisma/client";
import { AdminPageHeader } from "@/components/admin/PageHeader";
import { Edit, Trash2, ExternalLink } from "lucide-react";
import { deleteProject } from "@/lib/features/admin/projects-actions";

const prisma = new PrismaClient();

export default async function ProjectsPage() {
  const projects = await prisma.project.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <AdminPageHeader 
        title="Projects" 
        description="Showcase your best work"
        actionHref="/admin/projects/new"
        actionLabel="Add Project"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.length === 0 ? (
           <div className="col-span-full text-center py-20 bg-zinc-900 border border-zinc-800 text-zinc-500 font-mono">
             [NO_PROJECTS_FOUND] Start building your portfolio database.
           </div>
        ) : (
           projects.map((project) => (
             <div key={project.id} className="bg-zinc-900 border border-zinc-800 group flex flex-col hover:border-lime-400 transition-colors duration-300">
               <div className="relative h-48 w-full bg-black border-b border-zinc-800">
                 {project.image ? (
                   <Image src={project.image} alt={project.title} fill className="object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                 ) : (
                   <div className="flex items-center justify-center h-full text-zinc-700 bg-[linear-gradient(45deg,#111_25%,transparent_25%,transparent_75%,#111_75%,#111),linear-gradient(45deg,#111_25%,transparent_25%,transparent_75%,#111_75%,#111)] bg-[length:20px_20px] bg-[position:0_0,10px_10px]">
                     <span className="font-mono text-xs uppercase">No Image</span>
                   </div>
                 )}
                 {project.featured && (
                   <div className="absolute top-0 right-0 bg-lime-400 text-black px-2 py-1 text-[10px] font-bold uppercase tracking-wider">
                     Featured
                   </div>
                 )}
               </div>
               
               <div className="p-5 flex-1 flex flex-col">
                 <h3 className="font-bold text-lg text-white mb-2 truncate font-mono tracking-tight">{project.title}</h3>
                 <p className="text-sm text-zinc-400 mb-6 line-clamp-2 flex-1 font-sans">{project.description}</p>
                 
                 <div className="flex flex-wrap gap-2 mb-6">
                   {/* Handle tags if array */}
                   {Array.isArray(project.tags) && (project.tags as string[]).slice(0, 3).map((tag, i) => (
                      <span key={i} className="text-[10px] uppercase font-bold px-2 py-1 bg-black border border-zinc-800 text-zinc-400">
                        {tag}
                      </span>
                   ))}
                 </div>

                 <div className="flex items-center justify-between border-t border-zinc-800 pt-4 mt-auto">
                   <div className="flex gap-3">
                     {project.demoLink && (
                       <a href={project.demoLink} target="_blank" className="text-zinc-500 hover:text-lime-400 transition-colors">
                         <ExternalLink className="w-4 h-4" />
                       </a>
                     )}
                   </div>
                   <div className="flex gap-2">
                     <Link href={`/admin/projects/${project.id}`} className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors border border-transparent hover:border-zinc-700">
                       <Edit className="w-4 h-4" />
                     </Link>
                     <form action={deleteProject}>
                       <input type="hidden" name="id" value={project.id} />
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
