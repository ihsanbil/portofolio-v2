import Link from "next/link";
import { Plus } from "lucide-react";

interface AdminPageHeaderProps {
  title: string;
  description?: string;
  actionHref?: string;
  actionLabel?: string;
}

export function AdminPageHeader({ 
  title, 
  description, 
  actionHref, 
  actionLabel 
}: AdminPageHeaderProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800 pb-6 mb-6">
      <div>
        <h1 className="text-3xl font-black text-white uppercase tracking-tight">{title}</h1>
        {description && (
          <p className="text-zinc-500 mt-1 font-mono text-sm">{description}</p>
        )}
      </div>

      {actionHref && actionLabel && (
        <Link 
          href={actionHref}
          className="group flex items-center gap-2 px-4 py-2 bg-lime-400 text-black font-bold uppercase text-sm tracking-wide hover:bg-lime-500 hover:shadow-[4px_4px_0px_0px_#fff] transition-all active:translate-x-0.5 active:translate-y-0.5 active:shadow-none border border-transparent"
        >
          <Plus className="w-4 h-4" />
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
