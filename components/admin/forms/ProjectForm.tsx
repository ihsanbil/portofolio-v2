"use client";

import { ImageUpload } from "@/components/admin/ImageUpload";

interface ProjectFormProps {
  action: (formData: FormData) => Promise<void>;
  defaultValues?: {
    id?: string;
    title: string;
    slug: string;
    description: string;
    content: string;
    image: string;
    demoLink: string;
    repoLink: string;
    category: string;
    year: number;
    featured: boolean;
    tags: string[];
  };
  mode: "create" | "edit";
}

export function ProjectForm({ action, defaultValues, mode }: ProjectFormProps) {
  return (
    <form action={action} className="space-y-8 bg-white dark:bg-zinc-900 p-8 rounded-xl border border-gray-200 dark:border-zinc-800">
      {mode === "edit" && <input type="hidden" name="id" value={defaultValues?.id} />}
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left Column: Basic Info */}
        <div className="space-y-6">
            <h3 className="text-lg font-semibold border-b pb-2">Project Details</h3>
            
            <div className="space-y-2">
                <label className="text-sm font-medium text-gray-900 dark:text-gray-100">Title</label>
                <input 
                name="title" 
                defaultValue={defaultValues?.title} 
                required 
                className="w-full px-4 py-2 border rounded-lg bg-white text-gray-900 dark:bg-zinc-800 dark:border-zinc-700 dark:text-white" 
                placeholder="e.g. Student LMS Portal"
                />
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium text-gray-900 dark:text-gray-100">Slug (URL)</label>
                <input 
                name="slug" 
                defaultValue={defaultValues?.slug} 
                required 
                className="w-full px-4 py-2 border rounded-lg bg-white text-gray-900 dark:bg-zinc-800 dark:border-zinc-700 dark:text-white font-mono text-sm" 
                placeholder="e.g. student-lms-portal"
                />
            </div>

             <div className="space-y-2">
                <label className="text-sm font-medium text-gray-900 dark:text-gray-100">Category</label>
                <select 
                    name="category" 
                    defaultValue={defaultValues?.category || "web"}
                    className="w-full px-4 py-2 border rounded-lg bg-white text-gray-900 dark:bg-zinc-800 dark:border-zinc-700 dark:text-white"
                >
                    <option value="web">Web Development</option>
                    <option value="stem">STEM Education</option>
                    <option value="mobile">Mobile App</option>
                    <option value="other">Other</option>
                </select>
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium text-gray-900 dark:text-gray-100">Year</label>
                <input 
                name="year" 
                type="number"
                defaultValue={defaultValues?.year || new Date().getFullYear()} 
                className="w-full px-4 py-2 border rounded-lg bg-white text-gray-900 dark:bg-zinc-800 dark:border-zinc-700 dark:text-white" 
                />
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium text-gray-900 dark:text-gray-100">Tags (comma separated)</label>
                <input 
                name="tags" 
                defaultValue={defaultValues?.tags?.join(", ")} 
                className="w-full px-4 py-2 border rounded-lg bg-white text-gray-900 dark:bg-zinc-800 dark:border-zinc-700 dark:text-white" 
                placeholder="React, Next.js, TypeScript"
                />
            </div>

             <div className="flex items-center gap-2 pt-2">
                <input 
                    type="checkbox" 
                    name="featured" 
                    id="featured" 
                    defaultChecked={defaultValues?.featured}
                    className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <label htmlFor="featured" className="text-sm font-medium cursor-pointer text-gray-900 dark:text-gray-100">Mark as Featured Project</label>
            </div>
        </div>

        {/* Right Column: Media & Links */}
        <div className="space-y-6">
            <h3 className="text-lg font-semibold border-b pb-2">Media & Links</h3>
            
            <div className="space-y-2">
                <label className="text-sm font-medium text-gray-900 dark:text-gray-100">Project Image</label>
                <ImageUpload name="image" defaultValue={defaultValues?.image || ""} />
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium text-gray-900 dark:text-gray-100">Demo Link</label>
                <input 
                name="demoLink" 
                defaultValue={defaultValues?.demoLink} 
                className="w-full px-4 py-2 border rounded-lg bg-white text-gray-900 dark:bg-zinc-800 dark:border-zinc-700 dark:text-white" 
                placeholder="https://..."
                />
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium text-gray-900 dark:text-gray-100">Repository Link</label>
                <input 
                name="repoLink" 
                defaultValue={defaultValues?.repoLink} 
                className="w-full px-4 py-2 border rounded-lg bg-white text-gray-900 dark:bg-zinc-800 dark:border-zinc-700 dark:text-white" 
                placeholder="https://github.com/..."
                />
            </div>
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">Short Description</label>
        <textarea 
          name="description" 
          defaultValue={defaultValues?.description} 
          required 
          className="w-full px-4 py-2 border rounded-lg bg-white text-gray-900 dark:bg-zinc-800 dark:border-zinc-700 dark:text-white min-h-[80px]" 
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">Detailed Content / Case Study (Markdown supported)</label>
        <textarea 
          name="content" 
          defaultValue={defaultValues?.content} 
          className="w-full px-4 py-2 border rounded-lg bg-white text-gray-900 dark:bg-zinc-800 dark:border-zinc-700 dark:text-white min-h-[200px] font-mono text-sm" 
        />
      </div>

      <div className="flex justify-end pt-4">
        <button type="submit" className="px-8 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 shadow-lg shadow-blue-500/30 transition-all active:scale-95">
            {mode === "create" ? "Create Project" : "Update Project"}
        </button>
      </div>
    </form>
  );
}
