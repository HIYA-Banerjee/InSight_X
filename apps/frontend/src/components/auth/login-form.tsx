"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Brain, Github, Mail } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      // TODO: Wire to auth service in Phase 2
      await new Promise((r) => setTimeout(r, 1200));
      // Redirect to dashboard on success
      window.location.href = "/dashboard";
    } catch {
      setError("Invalid email or password. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-sm"
    >
      {/* Card */}
      <div className="relative overflow-hidden rounded-3xl border border-border/60 bg-card p-8 shadow-glass backdrop-blur-2xl">
        {/* Top glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-10 left-1/2 h-32 w-32 -translate-x-1/2 rounded-full bg-brand-500/30 blur-3xl"
        />

        <div className="relative">
          {/* Logo */}
          <motion.div custom={0} variants={fadeInUp} initial="hidden" animate="visible" className="mb-8 flex flex-col items-center text-center">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-500 shadow-brand-sm">
              <Brain className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">Welcome back</h1>
            <p className="mt-1 text-sm text-muted-foreground">Sign in to your InsightX AI account</p>
          </motion.div>

          {/* OAuth Buttons */}
          <motion.div custom={1} variants={fadeInUp} initial="hidden" animate="visible" className="flex flex-col gap-2.5">
            <OAuthButton
              icon={<GoogleIcon />}
              label="Continue with Google"
              onClick={() => {
                window.location.href = `${process.env.NEXT_PUBLIC_API_URL}/api/auth/google`;
              }}
            />
            <OAuthButton
              icon={<Github className="h-4 w-4" />}
              label="Continue with GitHub"
              onClick={() => {
                window.location.href = `${process.env.NEXT_PUBLIC_API_URL}/api/auth/github`;
              }}
            />
          </motion.div>

          {/* Divider */}
          <motion.div custom={2} variants={fadeInUp} initial="hidden" animate="visible" className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-border" />
            <span className="text-xs text-muted-foreground">or continue with email</span>
            <div className="h-px flex-1 bg-border" />
          </motion.div>

          {/* Form */}
          <form onSubmit={(e) => void handleSubmit(e)} className="flex flex-col gap-4">
            <motion.div custom={3} variants={fadeInUp} initial="hidden" animate="visible">
              <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-muted-foreground">
                Email address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className={cn(
                    "input-base pl-9",
                    error && "border-danger-500 focus:ring-danger-500",
                  )}
                />
              </div>
            </motion.div>

            <motion.div custom={4} variants={fadeInUp} initial="hidden" animate="visible">
              <div className="mb-1.5 flex items-center justify-between">
                <label htmlFor="password" className="text-xs font-medium text-muted-foreground">
                  Password
                </label>
                <Link href="/forgot-password" className="text-xs text-brand-400 hover:underline">
                  Forgot password?
                </Link>
              </div>
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className={cn(
                  "input-base",
                  error && "border-danger-500 focus:ring-danger-500",
                )}
              />
            </motion.div>

            {/* Error message */}
            {error && (
              <motion.p
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="rounded-xl border border-danger-500/20 bg-danger-500/10 px-4 py-2.5 text-xs text-danger-400"
              >
                {error}
              </motion.p>
            )}

            <motion.div custom={5} variants={fadeInUp} initial="hidden" animate="visible">
              <Button type="submit" loading={loading} className="w-full">
                Sign in
              </Button>
            </motion.div>
          </form>

          {/* Sign up link */}
          <motion.p custom={6} variants={fadeInUp} initial="hidden" animate="visible" className="mt-6 text-center text-xs text-muted-foreground">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="font-medium text-brand-400 hover:underline">
              Start free trial
            </Link>
          </motion.p>
        </div>
      </div>
    </motion.div>
  );
}

function OAuthButton({
  icon,
  label,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-border/80 bg-secondary/40 px-4 py-2.5 text-sm font-medium text-foreground backdrop-blur-sm transition-all duration-200 hover:bg-secondary hover:border-brand-500/30 active:scale-[0.98]"
    >
      {icon}
      {label}
    </button>
  );
}

function GoogleIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden>
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        fill="#EA4335"
      />
    </svg>
  );
}
