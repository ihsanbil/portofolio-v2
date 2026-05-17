import Link from "next/link";

import {
  LayoutDashboard,
  Briefcase,
  Code2,
  GraduationCap,
  MessageSquare,
  Settings,
  LayoutTemplate
} from "lucide-react";
import { UserDropdown } from "@/components/admin/UserDropdown";

const navItems = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/projects", label: "Projects", icon: Briefcase },
  { href: "/admin/services", label: "Services", icon: LayoutTemplate },
  { href: "/admin/skills", label: "Skills", icon: Code2 },
  { href: "/admin/experience", label: "Experience", icon: GraduationCap },
  { href: "/admin/education", label: "Education", icon: GraduationCap },
  { href: "/admin/messages", label: "Messages", icon: MessageSquare },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-zinc-950 font-mono text-zinc-300">
      {/* Sidebar */}
      <aside className="w-64 bg-black border-r border-zinc-800 flex flex-col relative z-20">
        <div className="p-6 border-b border-zinc-800">
          <Link href="/" className="flex items-center gap-3 font-bold text-xl tracking-tighter uppercase text-white hover:text-lime-400 transition-colors">
            <div className="w-8 h-8 bg-lime-400 flex items-center justify-center">
                <span className="text-black text-lg">B</span>
            </div>
            <span>Bilhaqtech</span>
          </Link>
        </div>

        <nav className="flex-1 overflow-y-auto p-4 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex items-center gap-3 px-4 py-3 text-sm font-medium border border-transparent hover:border-lime-400 hover:bg-lime-400/10 hover:text-lime-400 transition-all duration-200"
            >
              <item.icon className="w-4 h-4 text-zinc-500 group-hover:text-lime-400 transition-colors" />
              <span className="uppercase tracking-wide">{item.label}</span>
            </Link>
          ))}
        </nav>
        
        <div className="p-4 border-t border-zinc-800">
            <div className="text-[10px] text-zinc-600 uppercase font-bold text-center spacing-widest">
                Admin Portal v1.0
            </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
        {/* Subtle Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />

        <header className="h-16 bg-black/50 backdrop-blur-md border-b border-zinc-800 flex items-center justify-between px-8 shrink-0 z-50">
          <div className="flex items-center gap-2">
             <h2 className="text-sm font-bold uppercase tracking-widest text-zinc-400">
                Dashboard <span className="text-lime-400 px-2">{"//"}</span> Overview
             </h2>
          </div>
          
          <UserDropdown />
        </header>

        <div className="flex-1 overflow-y-auto p-8 relative z-10">
            {children}
        </div>
      </main>
    </div>
  );
}
