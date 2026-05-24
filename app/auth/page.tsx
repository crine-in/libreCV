"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { Sparkles, Mail, Lock, User, ArrowRight, ShieldAlert, Loader2 } from "lucide-react";

export default function AuthPage() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // If Supabase isn't configured, alert the user but allow demo bypass
  const [supabaseActive, setSupabaseActive] = useState(isSupabaseConfigured);

  useEffect(() => {
    // Check if user is already logged in
    if (supabaseActive && supabase) {
      supabase.auth.getSession().then(({ data: { session } }) => {
        if (session) {
          router.push("/dashboard");
        }
      });
    }
  }, [router, supabaseActive]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);
    setLoading(true);

    if (!email.trim() || !password.trim()) {
      setError("Please fill in all fields.");
      setLoading(false);
      return;
    }

    if (!isLogin && !fullName.trim()) {
      setError("Please provide your full name.");
      setLoading(false);
      return;
    }

    if (!supabaseActive || !supabase) {
      // Offline/Demo fallback mode
      setTimeout(() => {
        setLoading(false);
        if (isLogin) {
          setSuccessMsg("Demo mode login success! Redirecting to sandboxed dashboard...");
          localStorage.setItem("librecv_demo_user", JSON.stringify({ email, fullName: fullName || "Demo User" }));
          setTimeout(() => router.push("/dashboard"), 1500);
        } else {
          setSuccessMsg("Demo mode signup success! Please log in.");
          setIsLogin(true);
        }
      }, 1000);
      return;
    }

    try {
      if (isLogin) {
        const { data, error: authError } = await supabase.auth.signInWithPassword({
          email,
          password
        });
        if (authError) throw authError;

        setSuccessMsg("Success! Redirecting...");
        setTimeout(() => router.push("/dashboard"), 1000);
      } else {
        const { data, error: authError } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: fullName
            }
          }
        });
        if (authError) throw authError;

        if (data.session) {
          setSuccessMsg("Sign up successful! Redirecting...");
          setTimeout(() => router.push("/dashboard"), 1000);
        } else {
          setSuccessMsg("Sign up successful! Please check your email for the confirmation link.");
          setIsLogin(true);
        }
      }
    } catch (err: any) {
      setError(err.message || "An authentication error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const handleDemoBypass = () => {
    localStorage.setItem("librecv_demo_user", JSON.stringify({ email: "demo@librecv.org", fullName: "Guest User" }));
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex flex-col justify-center items-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden transition-colors duration-300 font-sans">
      {/* Decorative ambient blobs */}
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-teal-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />

      {/* Brand logo link */}
      <div className="mb-6 select-none z-10">
        <Link href="/" className="flex items-center gap-2 font-bold text-2xl text-zinc-900 dark:text-zinc-50">
          <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-teal-700 text-white font-extrabold text-base shadow-md shadow-teal-700/20">L</span>
          <span>Libre<span className="text-teal-700 dark:text-teal-400">CV</span></span>
        </Link>
      </div>

      <div className="w-full max-w-md bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-xl p-8 z-10">
        <div className="text-center mb-6">
          <h2 className="text-xl font-extrabold text-zinc-900 dark:text-zinc-50">
            {isLogin ? "Welcome Back to LibreCV" : "Create your LibreCV Account"}
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
            {isLogin 
              ? "Access your saved resumes and marketplace stars" 
              : "Join millions of users across all job sectors"}
          </p>
        </div>

        {/* Supabase connection warning banner */}
        {!supabaseActive && (
          <div className="mb-5 p-3 rounded-lg bg-amber-50 dark:bg-amber-950/20 border border-amber-250/20 text-amber-700 dark:text-amber-400 text-[11px] leading-relaxed flex gap-2.5 items-start">
            <ShieldAlert className="w-4 h-4 shrink-0 text-amber-500" />
            <div>
              <span className="font-bold">Supabase is not configured yet.</span> Inactive project backend variables. Running in sandboxed browser database mode.
            </div>
          </div>
        )}

        {/* Feedback alerts */}
        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-50 dark:bg-red-950/20 border border-red-250/20 text-red-750 dark:text-red-400 text-xs font-semibold">
            {error}
          </div>
        )}
        {successMsg && (
          <div className="mb-4 p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-250/20 text-emerald-850 dark:text-emerald-400 text-xs font-semibold">
            {successMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-3 w-4 h-4 text-zinc-400" />
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Alex Rivera"
                  className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-250/30 dark:border-zinc-800 rounded-lg pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-teal-650 focus:border-teal-750 text-zinc-850 dark:text-zinc-150 transition-all"
                />
              </div>
            </div>
          )}

          <div className="space-y-1">
            <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 w-4 h-4 text-zinc-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. name@example.com"
                className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-250/30 dark:border-zinc-800 rounded-lg pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-teal-650 focus:border-teal-750 text-zinc-850 dark:text-zinc-150 transition-all"
              />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between items-center">
              <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Password</label>
              {isLogin && (
                <button
                  type="button"
                  className="text-[10px] font-bold text-teal-700 dark:text-teal-400 hover:underline cursor-pointer"
                  onClick={() => alert("Password reset requires configured Supabase project variables.")}
                >
                  Forgot Password?
                </button>
              )}
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-3 w-4 h-4 text-zinc-400" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-250/30 dark:border-zinc-800 rounded-lg pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-teal-650 focus:border-teal-750 text-zinc-850 dark:text-zinc-150 transition-all"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 flex items-center justify-center gap-2 py-2.5 bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm rounded-lg shadow-md shadow-teal-700/10 cursor-pointer transition-colors disabled:opacity-50"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <>
                <span>{isLogin ? "Sign In" : "Sign Up"}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <div className="mt-6 text-center space-y-4 border-t border-zinc-100 dark:border-zinc-800/80 pt-4">
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="font-bold text-teal-700 dark:text-teal-400 hover:underline cursor-pointer"
            >
              {isLogin ? "Sign Up Free" : "Sign In"}
            </button>
          </p>

          <div className="flex items-center justify-center gap-2">
            <span className="h-px w-8 bg-zinc-200 dark:bg-zinc-850" />
            <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Or</span>
            <span className="h-px w-8 bg-zinc-200 dark:bg-zinc-850" />
          </div>

          <button
            onClick={handleDemoBypass}
            className="w-full flex items-center justify-center gap-1.5 py-2 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-850 text-zinc-700 dark:text-zinc-300 font-bold text-xs rounded-lg transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
            Demo Mode (Bypass Auth)
          </button>
        </div>
      </div>
    </div>
  );
}
