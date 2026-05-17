"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";



interface InteractiveDemoProps {
  profile?: {
    name: string;
    headline: string;
    bio: string;
    email?: string | null;
    phone?: string | null;
    teachingPlatforms?: number;
    studentsReached?: number;
  } | null;
  skills?: { name: string; category: string }[];
}

export function InteractiveDemo({ profile, skills = [] }: InteractiveDemoProps) {
  // Process skills into categories for the 'stack' command
  const stackByCategory = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill.name);
    return acc;
  }, {} as Record<string, string[]>);

  const stackOutput = Object.entries(stackByCategory)
    .map(([cat, items]) => `${cat}: ${items.join(", ")}`)
    .join(". ");

  const commands: Record<string, string> = {
    whoami: profile 
      ? `${profile.name} — ${profile.headline}`
      : "Ihsan Bilhaq — STEM Teacher & Web Developer.",
    teaching: profile
      ? `Platforms explored: ${profile.teachingPlatforms || 0}. Students reached: ${profile.studentsReached || 0}. Focus: STEM & Coding.`
      : "Platforms: Scratch, Roblox Studio, Web (HTML/CSS/JS), PictoBlox.",
    stack: stackOutput || "Frontend: React, Next.js. Backend: PHP, Laravel. DB: MySQL.",
    contact: profile?.email 
      ? `Reach me via the Contact section or ${profile.email}`
      : "Reach me via the Contact section or hello@ihsanbilhaq.com",
    help: "Try: whoami, teaching, stack, contact, clear",
  };

  const welcomeLines = [
    "Welcome to the terminal.",
    "Type a command and press Enter.",
    "Try: whoami · teaching · stack · contact · help",
    "",
  ];

  const [lines, setLines] = useState<{ type: "in" | "out"; text: string }[]>(
    welcomeLines.map((text) => ({ type: "out", text: text || " " }))
  );
  const [input, setInput] = useState("");
  const [cursor, setCursor] = useState(true);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (lines.length > welcomeLines.length && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines, welcomeLines.length]);

  useEffect(() => {
    const id = setInterval(() => setCursor((c) => !c), 530);
    return () => clearInterval(id);
  }, []);

  const runCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    if (!trimmed) return;

    if (trimmed === "clear") {
      setLines([]);
      setInput("");
      return;
    }

    setLines((prev) => [...prev, { type: "in", text: `$ ${cmd}` }]);

    const reply =
      commands[trimmed] ??
      `Unknown command: "${trimmed}". Type 'help' for available commands.`;

    setLines((prev) => [...prev, { type: "out", text: reply }]);
    setInput("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCommand(input);
  };

  const handleTerminalClick = () => {
    inputRef.current?.focus();
  };

  return (
    <section className="py-20 bg-[var(--background)]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Interactive"
          title="Simulated terminal"
          className="text-center mb-10"
        />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-[var(--border)] bg-[#0d1117] overflow-hidden shadow-xl font-mono text-sm cursor-text"
          onClick={handleTerminalClick}
        >
          <div className="px-4 py-3 border-b border-[var(--border)] flex items-center gap-2 bg-[#161b22]">
            <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
            <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
            <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
            <span className="ml-2 text-[var(--muted)]">terminal — Ihsan Bilhaq</span>
          </div>
          <div 
            ref={scrollRef}
            className="p-4 min-h-[300px] max-h-[400px] overflow-y-auto"
          >
            {lines.map((line, i) => (
              <div
                key={i}
                className={
                  line.type === "in"
                    ? "text-primary mb-1 font-bold"
                    : "text-[var(--foreground)]/90 mb-1 leading-relaxed"
                }
              >
                {line.text}
              </div>
            ))}
            <form onSubmit={handleSubmit} className="flex items-center gap-2 mt-2">
              <span className="text-primary font-bold">$</span>
              
              <div className="relative flex items-center">
                <span className="text-[var(--foreground)] whitespace-pre z-10">
                  {input}
                </span>
                
                <span
                  className="inline-block w-2.5 h-5 bg-primary ml-1 align-middle"
                  style={{ opacity: cursor ? 1 : 0 }}
                />

                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  className="absolute inset-0 w-full h-full opacity-0"
                  spellCheck={false}
                  autoComplete="off"
                  // Minimize width issues by ensuring it covers at least the cursor
                  style={{ minWidth: '100%' }}
                />
              </div>
            </form>
          </div>
          <div className="px-4 py-2 border-t border-[var(--border)] bg-[#161b22] text-xs text-[var(--muted)]">
            Commands: whoami · teaching · stack · contact · help · clear
          </div>
        </motion.div>
      </div>
    </section>
  );
}
