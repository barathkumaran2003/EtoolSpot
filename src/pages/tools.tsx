import React, { useState } from "react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import {
  ArrowRight,
  Barcode,
  FileLock2,
  FileSignature,
  Filter,
  QrCode,
  Receipt,
  ScanSearch,
  Search,
  Sparkles,
  Wand2,
} from "lucide-react";
import { GlassCard, NeonButton, NeonInput, PageTransition } from "@/components/ui/shared";

const tools = [
  {
    id: "qr",
    name: "QR Generator",
    description: "Generate branded, scannable QR codes in seconds.",
    category: "GENERATOR",
    url: "/tool/qr",
    icon: QrCode,
    isActive: true,
  },
  {
    id: "barcode",
    name: "Barcode Generator",
    description: "Create clean, industry-ready barcodes for print and retail.",
    category: "GENERATOR",
    url: "/tool/barcode",
    icon: Barcode,
    isActive: true,
  },
  {
    id: "text",
    name: "Content to Text",
    description: "Extract readable text from PDFs, images, and source files.",
    category: "CONVERTER",
    url: "/tool/text",
    icon: ScanSearch,
    isActive: true,
  },
  {
    id: "privacy",
    name: "Privacy Cleaner",
    description: "Remove sensitive data with a focused, secure cleanup flow.",
    category: "SECURITY",
    url: "/tool/privacy",
    icon: FileLock2,
    isActive: true,
  },
  {
    id: "gst",
    name: "GST Calculator",
    description: "Handle inclusive and exclusive GST calculations without friction.",
    category: "FINANCE",
    url: "/tool/gst",
    icon: Receipt,
    isActive: true,
  },
  {
    id: "experience",
    name: "Experience Calculator",
    description: "Turn date ranges into precise experience summaries instantly.",
    category: "UTILITY",
    url: "/tool/experience",
    icon: Sparkles,
    isActive: true,
  },
  {
    id: "esign",
    name: "Sign PDF",
    description: "Apply signatures to documents with a clean guided workspace.",
    category: "UTILITY",
    url: "/tool/esign-pdf",
    icon: FileSignature,
    isActive: true,
  },
];

const heroIcons = [QrCode, Barcode, ScanSearch, Wand2];

export default function Tools() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("ALL");
  const [, navigate] = useLocation();

  const categories = ["ALL", ...Array.from(new Set(tools.map((tool) => tool.category)))];

  const filteredTools = tools.filter((tool) => {
    if (!tool.isActive) return false;

    const matchSearch =
      tool.name.toLowerCase().includes(search.toLowerCase()) ||
      tool.description.toLowerCase().includes(search.toLowerCase());

    const matchCategory = filter === "ALL" || tool.category === filter;

    return matchSearch && matchCategory;
  });

  return (
    <PageTransition className="space-y-8">
      <section className="space-y-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Available tools</p>
            <h2 className="mt-2 text-2xl text-foreground sm:text-3xl">Built for recurring utility work</h2>
          </div>
          <div className="hidden text-sm text-muted-foreground sm:block">
            {filteredTools.length} tool{filteredTools.length === 1 ? "" : "s"}
          </div>
        </div>

        <motion.div
          className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.06 },
            },
          }}
        >
          {filteredTools.map((tool) => {
            const Icon = tool.icon;

            return (
              <motion.div
                key={tool.id}
                variants={{
                  hidden: { opacity: 0, y: 18 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.35, ease: "easeOut" },
                  },
                }}
              >
                <GlassCard className="flex h-full flex-col p-6" glow>
                  <div className="flex items-start justify-between gap-4">
                    <div className="tool-icon-chip flex h-12 w-12 items-center justify-center rounded-2xl text-primary">
                      <Icon size={20} />
                    </div>
                    <span className="stat-badge">{tool.category}</span>
                  </div>

                  <div className="mt-6 flex-1">
                    <h3 className="text-lg font-semibold text-foreground">{tool.name}</h3>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">{tool.description}</p>
                  </div>

                  <NeonButton
                    className="mt-6 w-full justify-between px-4 py-3"
                    onClick={() => navigate(tool.url)}
                  >
                    Open tool
                    <ArrowRight size={16} />
                  </NeonButton>
                </GlassCard>
              </motion.div>
            );
          })}

          {filteredTools.length === 0 && (
            <div className="col-span-full">
              <div className="glass-card flex flex-col items-center rounded-[28px] px-6 py-16 text-center">
                <div className="tool-icon-chip flex h-14 w-14 items-center justify-center rounded-2xl text-primary">
                  <Search size={22} />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-foreground">No tools match that search</h3>
                <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">
                  Try a broader term or switch categories. The current library stays intentionally compact to keep the UI fast.
                </p>
              </div>
            </div>
          )}
        </motion.div>
      </section>

      <section className="hero-backdrop px-6 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
        <div className="relative z-10 grid gap-8 lg:grid-cols-[1.4fr_0.9fr] lg:items-center">
          <div className="max-w-3xl">
            <div className="section-label inline-flex items-center gap-2 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.22em]">
              <Sparkles size={14} />
              Multi-Utility Platform
            </div>
            <h1 className="mt-5 max-w-2xl text-4xl leading-tight text-foreground sm:text-5xl lg:text-6xl">
              Utility tools with a cleaner, faster SaaS workspace.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
              Generate, convert, calculate, and secure documents from one premium interface designed to stay out of the way.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                onClick={() => navigate("/tool/qr")}
                className="btn-primary inline-flex items-center gap-2 px-5 py-3 text-sm"
                type="button"
              >
                Open workspace
                <ArrowRight size={16} />
              </button>
              <button
                onClick={() => navigate("/signup")}
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-card/80 px-5 py-3 text-sm font-medium text-foreground transition hover:bg-card"
                type="button"
              >
                Create account
              </button>
            </div>
            <div className="mt-8 flex flex-wrap gap-3 text-sm text-muted-foreground">
              <span className="stat-badge">Fast loading</span>
              <span className="stat-badge">Accessible contrast</span>
              <span className="stat-badge">Low-distraction UI</span>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {heroIcons.map((Icon, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index, duration: 0.45, ease: "easeOut" }}
                className="glass-card relative p-5"
              >
                <div className="tool-icon-chip flex h-12 w-12 items-center justify-center rounded-2xl text-primary">
                  <Icon size={20} />
                </div>
                <div className="mt-6 text-sm font-semibold text-foreground">
                  {index === 0 && "Scan-ready exports"}
                  {index === 1 && "Production-safe assets"}
                  {index === 2 && "Readable extraction"}
                  {index === 3 && "Guided workflows"}
                </div>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {index === 0 && "Branded codes and quick delivery without visual clutter."}
                  {index === 1 && "Stable output for barcode, print, and utility use cases."}
                  {index === 2 && "Focused OCR and text conversion flows with clear surfaces."}
                  {index === 3 && "A consistent theme system for every tool in the suite."}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="glass-panel rounded-[28px] p-4 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="text-sm font-semibold text-foreground">Tool library</div>
            <p className="mt-1 text-sm text-muted-foreground">
              Browse all active utilities. Search is instant and categories stay consistent across themes.
            </p>
          </div>
          <div className="flex flex-col gap-3 lg:w-[620px] lg:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <NeonInput
                placeholder="Search tools, categories, or workflows"
                className="pl-11"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>
            <div className="flex items-center gap-2 overflow-x-auto">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-border bg-card/80 text-muted-foreground">
                <Filter size={16} />
              </span>
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setFilter(category)}
                  className={`rounded-2xl border px-4 py-2.5 text-xs font-semibold tracking-[0.18em] transition ${
                    filter === category
                      ? "border-primary/20 bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                      : "border-border bg-card/70 text-muted-foreground hover:border-primary/20 hover:text-foreground"
                  }`}
                  type="button"
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
