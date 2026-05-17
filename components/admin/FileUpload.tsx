"use client";

import { useState } from "react";
import { Upload, X, Loader2, FileText } from "lucide-react";
import Link from "next/link";

interface FileUploadProps {
  name: string;
  defaultValue?: string;
  label?: string;
  accept?: string;
}

export function FileUpload({ name, defaultValue = "", label, accept = ".pdf,.doc,.docx" }: FileUploadProps) {
  const [fileUrl, setFileUrl] = useState(defaultValue);
  const [isUploading, setIsUploading] = useState(false);
  const [fileName, setFileName] = useState("");

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setFileName(file.name);
    
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      
      const data = await res.json();
      if (data.success) {
        setFileUrl(data.url);
      } else {
        alert("Upload failed");
        setFileName("");
      }
    } catch (error) {
      console.error("Upload error:", error);
      alert("Upload error");
      setFileName("");
    } finally {
      setIsUploading(false);
    }
  };

  const removeFile = () => {
    setFileUrl("");
    setFileName("");
  };

  return (
    <div className="space-y-2">
      {label && <label className="text-sm font-medium text-gray-900 dark:text-gray-100">{label}</label>}
      <input type="hidden" name={name} value={fileUrl} />
      
      {fileUrl ? (
        <div className="relative p-4 border rounded-lg bg-gray-50 dark:bg-zinc-800/50 flex items-center gap-3 group">
          <div className="p-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-lg">
             <FileText className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
             <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                {fileName || fileUrl.split('/').pop()}
             </p>
             <Link 
               href={fileUrl} 
               target="_blank" 
               className="text-xs text-blue-500 hover:underline"
             >
               View File
             </Link>
          </div>
          <button 
            type="button"
            onClick={removeFile}
            className="p-2 text-gray-400 hover:text-red-500 rounded-full hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="relative border-2 border-dashed border-gray-300 dark:border-zinc-700 rounded-lg p-6 flex flex-col items-center justify-center text-center hover:bg-gray-50 dark:hover:bg-zinc-800/50 transition-colors cursor-pointer group">
            <input 
              type="file" 
              accept={accept}
              onChange={handleUpload}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            />
            {isUploading ? (
                <div className="flex flex-col items-center gap-2">
                   <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
                   <p className="text-sm text-gray-500">Uploading...</p>
                </div>
            ) : (
                <>
                  <div className="p-3 bg-gray-100 dark:bg-zinc-800 rounded-full mb-3 group-hover:bg-blue-50 dark:group-hover:bg-blue-900/20 text-gray-500 group-hover:text-blue-500 transition-colors">
                    <Upload className="w-6 h-6" />
                  </div>
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-200">
                    Click to upload document
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    PDF, DOC, DOCX up to 10MB
                  </p>
                </>
            )}
        </div>
      )}
    </div>
  );
}
