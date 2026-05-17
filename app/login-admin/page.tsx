"use client";

import { useActionState, useState } from "react"; // Fixed import for Next.js 15+ / React 19
import { authenticate } from "@/lib/actions/auth";
import { useFormStatus } from "react-dom";
import { motion } from "framer-motion";
import { Lock, Mail, ArrowRight, CheckCircle, Eye, EyeOff } from "lucide-react";

function LoginButton() {
  const { pending } = useFormStatus();
  return (
    <button
      className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-xl transition-all shadow-lg shadow-blue-600/20 active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed group"
      aria-disabled={pending}
    >
      {pending ? "Signing in..." : "Sign In to Dashboard"}
      {!pending && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
    </button>
  );
}

export default function LoginPage() {
  const [errorMessage, dispatch] = useActionState(authenticate, undefined);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen w-full flex bg-gray-50 dark:bg-zinc-950 text-gray-900 dark:text-gray-100 font-body">
      {/* Left Side - Illustration / Brand */}
      <div className="hidden lg:flex w-1/2 bg-blue-600 relative overflow-hidden items-center justify-center p-12">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500 rounded-full blur-3xl opacity-20 -mr-20 -mt-20"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-800 rounded-full blur-3xl opacity-20 -ml-20 -mb-20"></div>
        
        <div className="relative z-10 text-white max-w-lg">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mb-8 shadow-2xl border border-white/20">
               <Lock className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-5xl font-display font-bold mb-6 leading-tight">
              Secure Access <br />
              <span className="text-blue-200">Admin Portal</span>
            </h1>
            <p className="text-xl text-blue-100 leading-relaxed mb-8">
              Manage your portfolio content, projects, and messages from one centralized, secure dashboard.
            </p>
            
            <div className="space-y-4">
               <div className="flex items-center gap-4 text-blue-100">
                  <div className="w-8 h-8 rounded-full bg-blue-500/30 flex items-center justify-center">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                  <span>Real-time Content Management</span>
               </div>
               <div className="flex items-center gap-4 text-blue-100">
                  <div className="w-8 h-8 rounded-full bg-blue-500/30 flex items-center justify-center">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                  <span>Secure Analytics & Insights</span>
               </div>
               <div className="flex items-center gap-4 text-blue-100">
                  <div className="w-8 h-8 rounded-full bg-blue-500/30 flex items-center justify-center">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                  <span>Dynamic Message Handling</span>
               </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-white dark:bg-zinc-950">
        <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-full max-w-md space-y-8"
        >
          <div className="text-center lg:text-left">
            <h2 className="text-3xl font-display font-bold tracking-tight">Welcome back</h2>
            <p className="mt-2 text-gray-500 dark:text-gray-400">
              Please enter your details to sign in.
            </p>
          </div>

          <form action={dispatch} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="email">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <input
                  className="flex h-12 w-full rounded-xl border border-gray-200 dark:border-zinc-800 bg-transparent px-3 py-1 pl-10 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
                  id="email"
                  type="email"
                  name="email"
                  placeholder="name@example.com"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
               <div className="flex items-center justify-between">
                <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="password">
                    Password
                </label>
                <a href="#" className="text-sm font-medium text-blue-600 hover:text-blue-500">
                    Forgot password?
                </a>
               </div>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <input
                  className="flex h-12 w-full rounded-xl border border-gray-200 dark:border-zinc-800 bg-transparent px-3 py-1 pl-10 pr-10 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
                  id="password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  required
                  minLength={6}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 focus:outline-none"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>
            
            <div className="pt-2">
                <LoginButton />
            </div>
            
            <div
              className="flex h-8 items-end space-x-1"
              aria-live="polite"
              aria-atomic="true"
            >
              {errorMessage && (
                <>
                  <p className="text-sm text-red-500 bg-red-100 dark:bg-red-900/30 px-3 py-1 rounded-lg w-full text-center">
                    {errorMessage}
                  </p>
                </>
              )}
            </div>
          </form>

            <p className="px-8 text-center text-sm text-gray-500 dark:text-gray-400">
            By clicking continue, you agree to our{" "}
            <a href="#" className="underline underline-offset-4 hover:text-primary">
                Terms of Service
            </a>{" "}
            and{" "}
            <a href="#" className="underline underline-offset-4 hover:text-primary">
                Privacy Policy
            </a>
            .
            </p>
        </motion.div>
      </div>
    </div>
  );
}
