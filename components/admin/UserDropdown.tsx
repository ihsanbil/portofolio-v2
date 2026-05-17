"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { User, LogOut, ChevronDown } from "lucide-react";
import { logout } from "@/lib/actions/auth";

export function UserDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 px-3 py-1.5 bg-black border border-zinc-800 hover:border-lime-400 transition-colors group rounded-md"
      >
        <div className="w-6 h-6 bg-zinc-900 flex items-center justify-center text-zinc-400 group-hover:text-lime-400 transition-colors">
          <User className="w-4 h-4" />
        </div>
        <span className="font-bold uppercase text-xs tracking-wider text-zinc-300 group-hover:text-white">Admin</span>
        <ChevronDown className={`w-3 h-3 text-zinc-500 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 bg-black border border-zinc-800 shadow-2xl z-50 animate-in fade-in slide-in-from-top-1 duration-200">
          <div className="px-4 py-3 border-b border-zinc-800">
            <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Signed in as</p>
            <p className="text-xs font-medium text-white truncate font-mono mt-1">admin@bilhaqtech.com</p>
          </div>
          
          <div className="p-1 space-y-px">
            <Link
              href="/admin/profile"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 px-3 py-2 text-xs font-medium text-zinc-400 hover:bg-zinc-900 hover:text-lime-400 transition-colors"
            >
              <User className="w-3.5 h-3.5" />
              <span className="uppercase tracking-wide">My Profile</span>
            </Link>
            
            <form action={logout}>
                <button
                  type="submit"
                  className="w-full flex items-center gap-3 px-3 py-2 text-xs font-medium text-red-400 hover:bg-red-950/30 transition-colors text-left"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span className="uppercase tracking-wide">Sign Out</span>
                </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
