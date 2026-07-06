"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Bot,
  Brain,
  ChevronRight,
  Database,
  LineChart,
  Shield,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { LandingNavbar } from "@/components/landing/navbar";
import { MetricCard } from "@/components/landing/metric-card";
import { FeatureCard } from "@/components/landing/feature-card";
import { TechBadge } from "@/components/landing/tech-badge";

// ── Animation Variants ──────────────────────────────────────────
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

// ── Data ────────────────────────────────────────────────────────
const METRICS = [
  { label: "Data Points Analyzed", value: "2.4B+", icon: Database, color: "#6366f1" },
  { label: "Faster Decisions", value: "10×", icon: Zap, color: "#8b5cf6" },
  { label: "Accuracy Rate", value: "99.2%", icon: TrendingUp, color: "#06b6d4" },
  { label: "Enterprise Clients", value: "500+", icon: Shield, color: "#10b981" },
];

const FEATURES = [
  {
    icon: Brain,
    title: "AI-Powered Insights",
    description:
      "LLM-driven analysis identifies hidden patterns, root causes, and opportunities your team would otherwise miss.",
    color: "#6366f1",
    badge: "GPT-4o",
  },
  {
    icon: Bot,
    title: "Natural Language Query",
    description:
      'Ask questions in plain English — "Show me revenue by region this quarter" — and get instant charts and explanations.',
    color: "#8b5cf6",
    badge: "NL → SQL",
  },
  {
    icon: LineChart,
    title: "Predictive Forecasting",
    description:
      "Prophet and XGBoost models forecast revenue, churn, demand, and cash flow up to 90 days ahead.",
    color: "#06b6d4",
    badge: "ML",
  },
  {
    icon: BarChart3,
    title: "Anomaly Detection",
    description:
      "Real-time detection of revenue drops, fraud signals, and inventory anomalies before they become crises.",
    color: "#f59e0b",
    badge: "Real-time",
  },
  {
    icon: Database,
    title: "Universal Data Connectors",
    description:
      "Connect PostgreSQL, MySQL, MongoDB, REST APIs, CSV, and Excel in minutes with zero ETL setup.",
    color: "#10b981",
    badge: "7+ sources",
  },
  {
    icon: Sparkles,
    title: "AI Report Generator",
    description:
      "Auto-generate executive summaries, monthly and quarterly reports as PDF, PowerPoint, or email digests.",
    color: "#ef4444",
    badge: "PDF · PPTX",
  },
];

const TECH_STACK = [
  "Next.js 15", "NestJS", "FastAPI", "PostgreSQL",
  "Redis", "LangChain", "OpenAI", "XGBoost",
  "Prophet", "TensorFlow", "Docker", "TypeScript",
];

// ── Page ────────────────────────────────────────────────────────
export default function LandingPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div className="relative min-h-screen bg-background overflow-hidden">
      {/* ── Background Decoration ─────────────────────────────── */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        {/* Large radial gradient */}
        <div className="absolute -top-[40%] left-1/2 h-[800px] w-[800px] -translate-x-1/2 rounded-full bg-brand-600/20 blur-[120px]" />
        <div className="absolute -bottom-[20%] -right-[10%] h-[600px] w-[600px] rounded-full bg-purple-600/15 blur-[100px]" />
        <div className="absolute top-1/3 -left-[10%] h-[400px] w-[400px] rounded-full bg-cyan-600/10 blur-[80px]" />
        {/* Grid pattern */}
        <div className="absolute inset-0 bg-grid-pattern opacity-30" />
      </div>

      {/* ── Navbar ────────────────────────────────────────────── */}
      <LandingNavbar />

      {/* ── Hero ──────────────────────────────────────────────── */}
      <section ref={heroRef} className="relative flex min-h-screen items-center justify-center px-4 pt-20">
        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="mx-auto max-w-5xl text-center"
        >
          {/* Pill badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/10 px-4 py-1.5 text-sm text-brand-300"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Enterprise Decision Intelligence Platform
            <ChevronRight className="h-3.5 w-3.5" />
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="mb-6 text-5xl font-bold leading-[1.1] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl"
          >
            <span className="text-foreground">Turn Data into</span>
            <br />
            <span className="gradient-text">Strategic Decisions</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.1 }}
            className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground sm:text-xl"
          >
            InsightX AI unifies your enterprise data, applies advanced ML, and delivers actionable
            insights via interactive dashboards, natural language queries, and AI-generated reports.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
          >
            <motion.div variants={fadeInUp}>
              <Link href="/dashboard">
                <Button size="lg" className="group gap-3 px-8 text-base">
                  Start Free Trial
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </motion.div>
            <motion.div variants={fadeInUp}>
              <Link href="/login">
                <Button size="lg" variant="outline" className="gap-2 px-8 text-base border-white/10 hover:border-brand-500/40">
                  View Live Demo
                </Button>
              </Link>
            </motion.div>
          </motion.div>

          {/* Social proof */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-6 text-sm text-muted-foreground"
          >
            Trusted by{" "}
            <span className="font-semibold text-foreground">500+ enterprise teams</span> worldwide
          </motion.p>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <div className="flex flex-col items-center gap-1 text-muted-foreground">
            <div className="h-10 w-px animate-pulse bg-gradient-to-b from-transparent to-brand-500" />
          </div>
        </motion.div>
      </section>

      {/* ── Metrics ───────────────────────────────────────────── */}
      <section className="relative px-4 py-20">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="mx-auto grid max-w-5xl grid-cols-2 gap-4 sm:grid-cols-4"
        >
          {METRICS.map((m) => (
            <MetricCard key={m.label} {...m} />
          ))}
        </motion.div>
      </section>

      {/* ── Features ──────────────────────────────────────────── */}
      <section className="px-4 py-20" id="features">
        <div className="mx-auto max-w-6xl">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-16 text-center"
          >
            <div className="badge-brand mb-4 inline-flex">Capabilities</div>
            <h2 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl">
              Everything you need to{" "}
              <span className="gradient-text">make smarter decisions</span>
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              A complete intelligence platform built for modern enterprises, from raw data ingestion
              to executive board presentations.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {FEATURES.map((f) => (
              <FeatureCard key={f.title} {...f} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Tech Stack ────────────────────────────────────────── */}
      <section className="px-4 py-20 border-y border-border/50">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mx-auto max-w-4xl text-center"
        >
          <p className="mb-8 text-sm font-medium uppercase tracking-widest text-muted-foreground">
            Built on a Modern, Enterprise-Grade Stack
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {TECH_STACK.map((tech) => (
              <TechBadge key={tech} name={tech} />
            ))}
          </div>
        </motion.div>
      </section>

      {/* ── CTA Banner ────────────────────────────────────────── */}
      <section className="px-4 py-32">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-brand-500/20 bg-gradient-to-br from-brand-950 via-brand-900 to-purple-950 p-12 text-center shadow-brand-lg"
        >
          {/* Glow orbs */}
          <div aria-hidden className="absolute -top-20 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-brand-500/30 blur-3xl" />
          <div aria-hidden className="absolute -bottom-20 right-0 h-48 w-48 rounded-full bg-purple-500/20 blur-3xl" />

          <div className="relative z-10">
            <div className="badge-brand mb-6 inline-flex">Get Started Today</div>
            <h2 className="mb-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Ready to unlock your
              <br />
              data's full potential?
            </h2>
            <p className="mx-auto mb-8 max-w-lg text-lg text-brand-200">
              Join 500+ enterprise teams using InsightX AI to make faster, smarter decisions every day.
            </p>
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link href="/dashboard">
                <Button size="lg" className="gap-3 bg-white text-brand-700 hover:bg-white/90 hover:shadow-xl px-8 text-base font-bold">
                  Start Free Trial
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/login">
                <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 px-8 text-base">
                  Schedule Demo
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ── Footer ────────────────────────────────────────────── */}
      <footer className="border-t border-border/50 px-4 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-500">
              <Brain className="h-4 w-4 text-white" />
            </div>
            InsightX AI
          </div>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} InsightX AI. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-muted-foreground">
            <Link href="#" className="hover:text-foreground transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-foreground transition-colors">Terms</Link>
            <Link href="#" className="hover:text-foreground transition-colors">Security</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
