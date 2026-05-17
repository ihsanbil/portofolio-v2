"use client";

import { useState } from "react";
import Image from "next/image";
import { Upload, X, Loader2 } from "lucide-react";

interface ImageUploadProps {
  name: string;
  defaultValue?: string;
  label?: string;
}

export function ImageUpload({ name, defaultValue = "", label }: ImageUploadProps) {
  const [preview, setPreview] = useState(defaultValue);
  const [isUploading, setIsUploading] = useState(false);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      
      const data = await res.json();
      if (data.success) {
        setPreview(data.url);
      } else {
        alert("Upload failed");
      }
    } catch (error) {
      console.error("Upload error:", error);
      alert("Upload error");
    } finally {
      setIsUploading(false);
    }
  };

  const removeImage = () => {
    setPreview("");
  };

  return (
    <div className="space-y-2">
      {label && <label className="text-sm font-medium">{label}</label>}
      <input type="hidden" name={name} value={preview} />
      
      {preview ? (
        <div className="relative w-40 h-40 border rounded-lg overflow-hidden group">
          <Image 
             src={preview} 
             alt="Preview" 
             fill 
             className="object-cover" 
          />
          <button 
            type="button"
            onClick={removeImage}
            className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="w-40 h-40 border-2 border-dashed rounded-lg flex flex-col items-center justify-center text-gray-500 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors cursor-pointer relative">
            <input 
              type="file" 
              accept="image/*"
              onChange={handleUpload}
              className="absolute inset-0 opacity-0 cursor-pointer"
            />
            {isUploading ? (
                <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
            ) : (
                <>
                  <Upload className="w-8 h-8 mb-2" />
                  <span className="text-xs">Upload Image</span>
                </>
            )}
        </div>
      )}
    </div>
  );
}
