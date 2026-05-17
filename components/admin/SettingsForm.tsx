"use client";

import { useActionState, useEffect, useState } from "react";
import { updateSiteConfig } from "@/lib/features/admin/actions";
import { ImageUpload } from "@/components/admin/ImageUpload";
import { Loader2, CheckCircle, AlertCircle } from "lucide-react";
import { SiteConfig } from "@prisma/client";

interface SettingsFormProps {
  settings: Partial<SiteConfig>;
}

const initialState = {
  success: false,
  message: "",
};

export function SettingsForm({ settings }: SettingsFormProps) {
  const [state, formAction, isPending] = useActionState(updateSiteConfig, initialState);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (state?.message && !showModal) {
      setShowModal(true);
      // Auto close success modal after 3 seconds
      if (state.success) {
        const timer = setTimeout(() => setShowModal(false), 3000);
        return () => clearTimeout(timer);
      }
    }
  }, [state]);

  return (
    <>
      <form action={formAction} className="max-w-4xl space-y-8 bg-zinc-900 p-8 border border-zinc-800 relative">
        <input type="hidden" name="id" value={settings.id || ""} />
        
        {/* Branding Section */}
        <div className="space-y-6">
          <h3 className="text-sm font-bold uppercase tracking-widest text-lime-400 border-b border-zinc-800 pb-2">Branding</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-500 uppercase">Brand Name</label>
              <input 
                name="brandName" 
                defaultValue={settings.brandName || ""} 
                className="w-full px-4 py-3 bg-black border border-zinc-800 text-white focus:outline-none focus:border-lime-400 transition-colors font-mono text-sm" 
              />
            </div>
            
            <div className="space-y-2">
              <ImageUpload name="logoUrl" defaultValue={settings.logoUrl || ""} label="Logo" />
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="space-y-6">
          <h3 className="text-sm font-bold uppercase tracking-widest text-lime-400 border-b border-zinc-800 pb-2">Contact Info</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             <div className="space-y-2">
               <label className="text-xs font-bold text-zinc-500 uppercase">Email</label>
               <input name="email" defaultValue={settings.email || ""} className="w-full px-4 py-3 bg-black border border-zinc-800 text-white focus:outline-none focus:border-lime-400 transition-colors font-mono text-sm" />
             </div>
             <div className="space-y-2">
               <label className="text-xs font-bold text-zinc-500 uppercase">Phone</label>
               <input name="phone" defaultValue={settings.phone || ""} className="w-full px-4 py-3 bg-black border border-zinc-800 text-white focus:outline-none focus:border-lime-400 transition-colors font-mono text-sm" />
             </div>
             <div className="col-span-full space-y-2">
               <label className="text-xs font-bold text-zinc-500 uppercase">Address</label>
               <textarea name="address" defaultValue={settings.address || ""} className="w-full px-4 py-3 bg-black border border-zinc-800 text-white focus:outline-none focus:border-lime-400 transition-colors font-mono text-sm min-h-[80px]" />
             </div>
          </div>
        </div>

        {/* SEO */}
        <div className="space-y-6">
          <h3 className="text-sm font-bold uppercase tracking-widest text-lime-400 border-b border-zinc-800 pb-2">SEO & Metadata</h3>
           <div className="space-y-2">
             <label className="text-xs font-bold text-zinc-500 uppercase">Meta Title</label>
             <input name="metaTitle" defaultValue={settings.metaTitle || ""} className="w-full px-4 py-3 bg-black border border-zinc-800 text-white focus:outline-none focus:border-lime-400 transition-colors font-mono text-sm" />
           </div>
           <div className="space-y-2">
             <label className="text-xs font-bold text-zinc-500 uppercase">Meta Description</label>
             <textarea name="metaDescription" defaultValue={settings.metaDescription || ""} className="w-full px-4 py-3 bg-black border border-zinc-800 text-white focus:outline-none focus:border-lime-400 transition-colors font-sans text-sm min-h-[80px]" />
           </div>
        </div>

        <div className="flex justify-start pt-6 border-t border-zinc-800">
          <button 
            type="submit" 
            disabled={isPending}
            className="px-8 py-3 bg-lime-400 text-black font-bold uppercase hover:bg-lime-500 transition-colors shadow-[4px_4px_0px_0px_white] active:shadow-none active:translate-x-1 active:translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {isPending ? (
                <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Saving...</span>
                </>
            ) : (
                <span>Save Configuration</span>
            )}
          </button>
        </div>
      </form>

      {/* Feedback Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
             <div className={`w-full max-w-sm bg-zinc-950 border-2 p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.5)] transform transition-all scale-100 ${state?.success ? 'border-lime-400 shadow-lime-400/20' : 'border-red-500 shadow-red-500/20'}`}>
                <div className="flex flex-col items-center text-center gap-4">
                    <div className={`w-16 h-16 flex items-center justify-center border-2 ${state?.success ? 'bg-lime-400/10 border-lime-400 text-lime-400' : 'bg-red-500/10 border-red-500 text-red-500'}`}>
                        {state?.success ? <CheckCircle className="w-8 h-8" /> : <AlertCircle className="w-8 h-8" />}
                    </div>
                    
                    <div>
                        <h3 className={`text-xl font-black uppercase tracking-tight mb-1 ${state?.success ? 'text-white' : 'text-red-500'}`}>
                            {state?.success ? 'Success!' : 'Error!'}
                        </h3>
                        <p className="text-zinc-400 text-sm font-mono">
                            {state?.message}
                        </p>
                    </div>

                    <button 
                        onClick={() => setShowModal(false)}
                        className={`mt-4 w-full py-3 font-bold uppercase tracking-wider text-sm border-2 hover:shadow-[4px_4px_0px_0px_currentColor] transition-all active:translate-x-0.5 active:translate-y-0.5 active:shadow-none ${
                            state?.success 
                            ? 'bg-lime-400 border-lime-400 text-black hover:bg-lime-500' 
                            : 'bg-red-500 border-red-500 text-white hover:bg-red-600'
                        }`}
                    >
                        {state?.success ? 'Continue' : 'Try Again'}
                    </button>
                </div>
             </div>
        </div>
      )}
    </>
  );
}
