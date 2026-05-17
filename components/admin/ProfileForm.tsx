"use client";

import { useActionState, useEffect, useState } from "react";
import { updateProfile } from "@/lib/features/admin/profile-actions";
import { SubmitButton } from "@/components/admin/SubmitButton";
import { ImageUpload } from "@/components/admin/ImageUpload";
import { FileUpload } from "@/components/admin/FileUpload";
import { StatusModal } from "@/components/admin/StatusModal";

// Define the shape of the profile prop (using any for now as in previous steps to avoid TS errors)
interface ProfileFormProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  profile: any;
}

const initialState = {
  success: false,
  message: "",
};

export function ProfileForm({ profile }: ProfileFormProps) {
  const [state, formAction] = useActionState(updateProfile, initialState);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (state.message && !showModal) {
      setShowModal(true);
    }
  }, [state]);

  // Helper to safely get social link
  const getSocial = (platform: string) => {
    if (!profile.socialLinks || !Array.isArray(profile.socialLinks)) return "";
    const link = Array.isArray(profile.socialLinks) 
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ? (profile.socialLinks as { platform: string; url: string }[]).find((l: any) => l.platform === platform)
      : null;
    return link ? link.url : "";
  };

  return (
    <>
      <StatusModal 
        isOpen={showModal} 
        type={state.success ? "success" : "error"} 
        message={state.message} 
        onClose={() => setShowModal(false)} 
      />

      <form action={formAction} className="max-w-4xl space-y-8 bg-white dark:bg-zinc-900 p-8 rounded-xl border border-gray-200 dark:border-zinc-800">
        <input type="hidden" name="id" value={profile.id || ""} />
        
        {/* Personal Info */}
        <div className="space-y-6">
          <h3 className="text-lg font-semibold border-b pb-2 text-gray-900 dark:text-gray-100">Personal Information</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-900 dark:text-gray-100">Full Name</label>
              <input name="name" defaultValue={profile.name} className="w-full px-4 py-2 border rounded-lg bg-white text-gray-900 dark:bg-zinc-800 dark:border-zinc-700 dark:text-white" required />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-900 dark:text-gray-100">Headline / Title</label>
              <input name="headline" defaultValue={profile.headline} className="w-full px-4 py-2 border rounded-lg bg-white text-gray-900 dark:bg-zinc-800 dark:border-zinc-700 dark:text-white" required />
            </div>

            <div className="col-span-full space-y-2">
               <label className="text-sm font-medium text-gray-900 dark:text-gray-100">Bio</label>
               <textarea name="bio" defaultValue={profile.bio} className="w-full px-4 py-3 border rounded-lg bg-white text-gray-900 dark:bg-zinc-800 dark:border-zinc-700 dark:text-white min-h-[120px]" />
            </div>

            <div className="space-y-2">
               <label className="text-sm font-medium text-gray-900 dark:text-gray-100">Profile Picture</label>
               <ImageUpload name="avatarUrl" defaultValue={profile.avatarUrl || ""} />
            </div>

            <div className="space-y-2">
               <FileUpload 
                 name="resumeUrl" 
                 defaultValue={profile.resumeUrl || ""} 
                 label="Resume / CV" 
                 accept=".pdf"
               />
            </div>
          </div>
        </div>

        {/* Impact Stats */}
        <div className="space-y-6">
          <h3 className="text-lg font-semibold border-b pb-2 text-gray-900 dark:text-gray-100">Impact & Stats</h3>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div className="space-y-2">
               <label className="text-sm font-medium text-gray-900 dark:text-gray-100">Years of Experience</label>
               <input type="number" name="yearsOfExperience" defaultValue={profile.yearsOfExperience || 0} className="w-full px-4 py-2 border rounded-lg bg-white text-gray-900 dark:bg-zinc-800 dark:border-zinc-700 dark:text-white" />
             </div>
             <div className="space-y-2">
               <label className="text-sm font-medium text-gray-900 dark:text-gray-100">Students Reached</label>
               <input type="number" name="studentsReached" defaultValue={profile.studentsReached || 0} className="w-full px-4 py-2 border rounded-lg bg-white text-gray-900 dark:bg-zinc-800 dark:border-zinc-700 dark:text-white" />
             </div>
             <div className="space-y-2">
               <label className="text-sm font-medium text-gray-900 dark:text-gray-100">Projects Delivered</label>
               <input type="number" name="projectsCompleted" defaultValue={profile.projectsCompleted || 0} className="w-full px-4 py-2 border rounded-lg bg-white text-gray-900 dark:bg-zinc-800 dark:border-zinc-700 dark:text-white" />
             </div>
             <div className="space-y-2">
               <label className="text-sm font-medium text-gray-900 dark:text-gray-100">Teaching Platforms</label>
               <input type="number" name="teachingPlatforms" defaultValue={profile.teachingPlatforms || 0} className="w-full px-4 py-2 border rounded-lg bg-white text-gray-900 dark:bg-zinc-800 dark:border-zinc-700 dark:text-white" />
             </div>
          </div>
        </div>

        {/* Contact & Location */}
        <div className="space-y-6">
          <h3 className="text-lg font-semibold border-b pb-2 text-gray-900 dark:text-gray-100">Contact Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div className="space-y-2">
               <label className="text-sm font-medium text-gray-900 dark:text-gray-100">Email (Public)</label>
               <input name="email" defaultValue={profile.email || ""} className="w-full px-4 py-2 border rounded-lg bg-white text-gray-900 dark:bg-zinc-800 dark:border-zinc-700 dark:text-white" />
             </div>
             <div className="space-y-2">
               <label className="text-sm font-medium text-gray-900 dark:text-gray-100">Phone (Public)</label>
               <input name="phone" defaultValue={profile.phone || ""} className="w-full px-4 py-2 border rounded-lg bg-white text-gray-900 dark:bg-zinc-800 dark:border-zinc-700 dark:text-white" />
             </div>
             <div className="space-y-2">
               <label className="text-sm font-medium text-gray-900 dark:text-gray-100">Location</label>
               <input name="location" defaultValue={profile.location || ""} className="w-full px-4 py-2 border rounded-lg bg-white text-gray-900 dark:bg-zinc-800 dark:border-zinc-700 dark:text-white" />
             </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="space-y-6">
          <h3 className="text-lg font-semibold border-b pb-2 text-gray-900 dark:text-gray-100">Social Media</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div className="space-y-2">
               <label className="text-sm font-medium text-gray-900 dark:text-gray-100">GitHub URL</label>
               <input name="github" defaultValue={getSocial("github")} className="w-full px-4 py-2 border rounded-lg bg-white text-gray-900 dark:bg-zinc-800 dark:border-zinc-700 dark:text-white" placeholder="https://github.com/..." />
             </div>
             <div className="space-y-2">
               <label className="text-sm font-medium text-gray-900 dark:text-gray-100">LinkedIn URL</label>
               <input name="linkedin" defaultValue={getSocial("linkedin")} className="w-full px-4 py-2 border rounded-lg bg-white text-gray-900 dark:bg-zinc-800 dark:border-zinc-700 dark:text-white" placeholder="https://linkedin.com/in/..." />
             </div>
             <div className="space-y-2">
               <label className="text-sm font-medium text-gray-900 dark:text-gray-100">Instagram URL</label>
               <input name="instagram" defaultValue={getSocial("instagram")} className="w-full px-4 py-2 border rounded-lg bg-white text-gray-900 dark:bg-zinc-800 dark:border-zinc-700 dark:text-white" placeholder="https://instagram.com/..." />
             </div>
          </div>
        </div>

        <div className="flex justify-end pt-4">
          <SubmitButton>Save Profile</SubmitButton>
        </div>
      </form>
    </>
  );
}
