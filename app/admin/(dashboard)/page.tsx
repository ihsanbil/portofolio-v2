import { prisma } from "@/lib/prisma";
import { AdminPageHeader } from "@/components/admin/PageHeader";
import { 
  Briefcase, 
  Code2, 
  GraduationCap, 
  MessageSquare, 
  ArrowUpRight
} from "lucide-react";
import Link from "next/link";

export default async function AdminDashboard() {
  const [projectCount, skillCount, experienceCount, messageCount] = await Promise.all([
    prisma.project.count(),
    prisma.skill.count(),
    prisma.experience.count(),
    prisma.contactMessage.count(),
  ]);

  const stats = [
    { 
      label: "Total Projects", 
      value: projectCount, 
      href: "/admin/projects",
      icon: Briefcase,
    },
    { 
      label: "Total Skills", 
      value: skillCount, 
      href: "/admin/skills",
      icon: Code2,
    },
    { 
      label: "Experience", 
      value: experienceCount, 
      href: "/admin/experience",
      icon: GraduationCap,
    },
    { 
      label: "Messages", 
      value: messageCount, 
      href: "/admin/messages",
      icon: MessageSquare,
    },
  ];

  return (
    <div className="space-y-8">
      <AdminPageHeader 
        title="Overview" 
        description="System Status & Statistics" 
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Link 
            key={stat.label} 
            href={stat.href}
            className="group p-6 bg-zinc-900 border border-zinc-800 hover:border-lime-400 transition-all duration-300 relative overflow-hidden"
          >
            <div className="relative z-10 flex justify-between items-start">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-zinc-500 group-hover:text-lime-400/80 transition-colors">{stat.label}</p>
                <h3 className="text-4xl font-black mt-2 text-white group-hover:translate-x-1 transition-transform font-mono">
                  {stat.value}
                </h3>
              </div>
              <div className="p-3 bg-black border border-zinc-800 group-hover:border-lime-400/50 transition-colors">
                <stat.icon className="w-5 h-5 text-zinc-400 group-hover:text-lime-400" />
              </div>
            </div>
            
            {/* Hover Decor */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-lime-400/5 rounded-full blur-2xl group-hover:bg-lime-400/10 transition-colors" />

            <div className="mt-6 flex items-center gap-2 text-[10px] font-bold uppercase text-zinc-600 group-hover:text-lime-400 transition-colors">
              <span>View Details</span>
              <ArrowUpRight className="w-3 h-3" />
            </div>
          </Link>
        ))}
      </div>

      <div className="bg-zinc-900 border border-zinc-800 p-6">
         <div className="flex items-center justify-between mb-6 border-b border-zinc-800 pb-4">
            <h3 className="font-bold text-lg text-white uppercase tracking-tight">Recent Activity</h3>
            <div className="text-xs font-mono text-zinc-500">REAL-TIME LOGS</div>
         </div>
         <div className="py-12 text-center">
            <p className="text-zinc-600 font-mono text-sm">No recent activity logs found.</p>
         </div>
      </div>
    </div>
  );
}


