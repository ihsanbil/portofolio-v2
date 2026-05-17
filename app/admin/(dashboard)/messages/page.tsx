import { PrismaClient } from "@prisma/client";
import { AdminPageHeader } from "@/components/admin/PageHeader";
import { deleteMessage } from "@/lib/features/admin/messages-actions";
import { Trash2, Mail, Calendar, User } from "lucide-react";
import { format } from "date-fns";

const prisma = new PrismaClient();

export default async function MessagesPage() {
  const messages = await prisma.contactMessage.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <AdminPageHeader 
        title="Messages" 
        description="Read inquiries from your contact form"
      />

      <div className="space-y-4">
        {messages.length === 0 ? (
           <div className="col-span-full text-center py-20 bg-zinc-900 border border-zinc-800 text-zinc-500 font-mono">
             [NO_MESSAGES] Inbox is empty.
           </div>
        ) : (
           messages.map((msg) => (
             <div key={msg.id} className="bg-zinc-900 border border-zinc-800 hover:border-lime-400 transition-colors duration-300 p-6 flex flex-col md:flex-row gap-6 group relative">
               
               <div className="w-12 h-12 bg-black border border-zinc-800 flex flex-shrink-0 items-center justify-center text-lime-400">
                  <Mail className="w-6 h-6" />
               </div>

               <div className="flex-1 space-y-3">
                 <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-zinc-800 pb-3">
                   <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-zinc-500" />
                      <h3 className="font-bold text-white font-mono tracking-tight text-lg">{msg.name}</h3>
                   </div>
                   <div className="flex items-center gap-3">
                      <a href={`mailto:${msg.email}`} className="text-sm font-mono text-lime-400 hover:underline flex items-center gap-1">
                        {msg.email}
                      </a>
                      <div className="text-[10px] uppercase font-bold text-zinc-600 bg-black px-2 py-1 border border-zinc-800 flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {format(new Date(msg.createdAt), "dd MMM yyyy, HH:mm")}
                      </div>
                   </div>
                 </div>
                 
                 <div className="p-4 bg-black border border-zinc-800 text-sm text-zinc-400 font-sans leading-relaxed">
                    {msg.message}
                 </div>
               </div>
               
               <div className="flex md:flex-col items-center justify-end md:justify-start gap-2">
                  <form action={deleteMessage}>
                    <input type="hidden" name="id" value={msg.id} />
                    <button className="p-2 text-zinc-500 hover:text-red-400 hover:bg-red-950/20 transition-colors border border-transparent hover:border-red-900/50" title="Delete Message">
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
