"use client";

import { Loader2 } from "lucide-react";
import { useFormStatus } from "react-dom";

interface SkillFormProps {
  action: (formData: FormData) => Promise<void>;
  defaultValues?: {
    id?: string;
    name: string;
    category: string;
    level: number;
    icon: string;
    order: number;
  };
  mode: "create" | "edit";
}

function SubmitButton({ mode }: { mode: "create" | "edit" }) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="px-6 py-3 bg-lime-400 text-black font-bold uppercase hover:bg-lime-500 transition-colors shadow-[4px_4px_0px_0px_white] active:shadow-none active:translate-x-1 active:translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
    >
      {pending ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin" />
          <span>Saving...</span>
        </>
      ) : (
        <span>{mode === "create" ? "Add Skill" : "Update Skill"}</span>
      )}
    </button>
  );
}

export function SkillForm({ action, defaultValues, mode }: SkillFormProps) {
  return (
    <form action={action} className="max-w-2xl space-y-8 bg-zinc-900 p-8 border border-zinc-800">
      {mode === "edit" && <input type="hidden" name="id" value={defaultValues?.id} />}
      
      <div className="space-y-6">
        <h3 className="text-sm font-bold uppercase tracking-widest text-lime-400 border-b border-zinc-800 pb-2">
            Skill Details
        </h3>

        <div className="space-y-4">
            <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-500 uppercase">Skill Name</label>
                <input 
                  name="name" 
                  defaultValue={defaultValues?.name} 
                  required 
                  className="w-full px-4 py-3 bg-black border border-zinc-800 text-white focus:outline-none focus:border-lime-400 transition-colors font-mono text-sm" 
                  placeholder="e.g. React.js"
                />
            </div>

            <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-500 uppercase">Category</label>
                <select 
                    name="category" 
                    defaultValue={defaultValues?.category || "Frontend"}
                    className="w-full px-4 py-3 bg-black border border-zinc-800 text-white focus:outline-none focus:border-lime-400 transition-colors font-mono text-sm appearance-none"
                >
                    <option value="Frontend">Frontend</option>
                    <option value="Backend">Backend</option>
                    <option value="Tools">Tools</option>
                    <option value="Soft Skills">Soft Skills</option>
                    <option value="Languages">Languages</option>
                </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="text-xs font-bold text-zinc-500 uppercase">Proficiency Level (0-100)</label>
                    <input 
                      name="level" 
                      type="number"
                      min="0"
                      max="100"
                      defaultValue={defaultValues?.level || 80} 
                      className="w-full px-4 py-3 bg-black border border-zinc-800 text-white focus:outline-none focus:border-lime-400 transition-colors font-mono text-sm" 
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-xs font-bold text-zinc-500 uppercase">Order</label>
                    <input 
                      name="order" 
                      type="number"
                      defaultValue={defaultValues?.order || 0} 
                      className="w-full px-4 py-3 bg-black border border-zinc-800 text-white focus:outline-none focus:border-lime-400 transition-colors font-mono text-sm" 
                    />
                </div>
            </div>

            <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-500 uppercase">Icon (Material Icon Name)</label>
                <input 
                  name="icon" 
                  defaultValue={defaultValues?.icon} 
                  className="w-full px-4 py-3 bg-black border border-zinc-800 text-white focus:outline-none focus:border-lime-400 transition-colors font-mono text-sm" 
                  placeholder="e.g. code"
                />
            </div>
        </div>
      </div>

      <div className="flex justify-start pt-6 border-t border-zinc-800">
        <SubmitButton mode={mode} />
      </div>
    </form>
  );
}
