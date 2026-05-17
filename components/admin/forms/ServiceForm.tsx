"use client";



interface ServiceFormProps {
  action: (formData: FormData) => Promise<void>;
  defaultValues?: {
    id?: string;
    title: string;
    description: string;
    icon: string;
    order: number;
    // Add other fields from Service model
  };
  mode: "create" | "edit";
}

export function ServiceForm({ action, defaultValues, mode }: ServiceFormProps) {
  return (
    <form action={action} className="space-y-6 max-w-2xl bg-white dark:bg-zinc-900 p-8 rounded-xl border border-gray-200 dark:border-zinc-800">
      {mode === "edit" && <input type="hidden" name="id" value={defaultValues?.id} />}
      
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-900 dark:text-gray-100">Service Title</label>
        <input 
          name="title" 
          defaultValue={defaultValues?.title} 
          required 
          className="w-full px-4 py-2 border rounded-lg bg-white text-gray-900 dark:bg-zinc-800 dark:border-zinc-700 dark:text-white" 
          placeholder="e.g. Web Development"
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-900 dark:text-gray-100">Description</label>
        <textarea 
          name="description" 
          defaultValue={defaultValues?.description} 
          required 
          className="w-full px-4 py-2 border rounded-lg bg-white text-gray-900 dark:bg-zinc-800 dark:border-zinc-700 dark:text-white min-h-[100px]" 
          placeholder="Brief description of the service..."
        />
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="space-y-2">
            <label className="text-sm font-medium text-gray-900 dark:text-gray-100">Icon (Material Icon Name)</label>
            <input 
            name="icon" 
            defaultValue={defaultValues?.icon} 
            className="w-full px-4 py-2 border rounded-lg bg-white text-gray-900 dark:bg-zinc-800 dark:border-zinc-700 dark:text-white" 
            placeholder="e.g. code, devices, brushing"
            />
            <p className="text-xs text-gray-500">
             See <a href="https://fonts.google.com/icons" target="_blank" className="text-blue-500 underline">Google Icons</a>
            </p>
        </div>

        <div className="space-y-2">
            <label className="text-sm font-medium text-gray-900 dark:text-gray-100">Order Priority</label>
            <input 
            name="order" 
            type="number"
            defaultValue={defaultValues?.order || 0} 
            className="w-full px-4 py-2 border rounded-lg bg-white text-gray-900 dark:bg-zinc-800 dark:border-zinc-700 dark:text-white" 
            />
        </div>
      </div>

      <div className="flex justify-end pt-4">
        <SubmitButton mode={mode} />
      </div>
    </form>
  );
}

function SubmitButton({ mode }: { mode: "create" | "edit" }) {
    // In strict React 19 useFormStatus usage, verify if inside form context.
    // For now simple button.
    return (
        <button type="submit" className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            {mode === "create" ? "Create Service" : "Update Service"}
        </button>
    );
}
