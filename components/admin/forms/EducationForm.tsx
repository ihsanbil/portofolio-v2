"use client";

import { Education } from "@prisma/client";
import { Loader2 } from "lucide-react";
import { useFormStatus } from "react-dom";

interface EducationFormProps {
  action: (formData: FormData) => void;
  initialData?: Education;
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
        <span>{mode === "create" ? "Add Education" : "Update Education"}</span>
      )}
    </button>
  );
}

export function EducationForm({ action, initialData, mode }: EducationFormProps) {
  return (
    <form action={action} className="max-w-2xl space-y-8 bg-zinc-900 p-8 border border-zinc-800">
      {mode === "edit" && <input type="hidden" name="id" value={initialData?.id} />}

      <div className="space-y-6">
        <h3 className="text-sm font-bold uppercase tracking-widest text-lime-400 border-b border-zinc-800 pb-2">
            Education Details
        </h3>

        <div className="space-y-4">
            <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-500 uppercase">School / Institution</label>
                <input
                    name="school"
                    defaultValue={initialData?.school || ""}
                    required
                    className="w-full px-4 py-3 bg-black border border-zinc-800 text-white focus:outline-none focus:border-lime-400 transition-colors font-mono text-sm"
                    placeholder="e.g. University of Technology"
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="text-xs font-bold text-zinc-500 uppercase">Degree</label>
                    <input
                        name="degree"
                        defaultValue={initialData?.degree || ""}
                        required
                        className="w-full px-4 py-3 bg-black border border-zinc-800 text-white focus:outline-none focus:border-lime-400 transition-colors font-mono text-sm"
                        placeholder="e.g. Bachelor of Science"
                    />
                </div>
                 <div className="space-y-2">
                    <label className="text-xs font-bold text-zinc-500 uppercase">Period</label>
                    <input
                        name="period"
                        defaultValue={initialData?.period || ""}
                        required
                        className="w-full px-4 py-3 bg-black border border-zinc-800 text-white focus:outline-none focus:border-lime-400 transition-colors font-mono text-sm"
                        placeholder="e.g. 2018 - 2022"
                    />
                </div>
            </div>

             <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-500 uppercase">Order</label>
                <input
                    type="number"
                    name="order"
                    defaultValue={initialData?.order || 0}
                    className="w-full px-4 py-3 bg-black border border-zinc-800 text-white focus:outline-none focus:border-lime-400 transition-colors font-mono text-sm"
                />
                 <p className="text-[10px] text-zinc-600">Lower numbers appear first</p>
            </div>

            <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-500 uppercase">Description</label>
                <textarea
                    name="description"
                    defaultValue={initialData?.description || ""}
                    className="w-full px-4 py-3 bg-black border border-zinc-800 text-white focus:outline-none focus:border-lime-400 transition-colors font-sans text-sm min-h-[120px]"
                    placeholder="Brief description of your studies, major, or achievements..."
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
