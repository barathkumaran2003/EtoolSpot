import React, { useState } from "react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import {
  ArrowRight,
  Barcode,
  Bot,
  BriefcaseBusiness,
  CircleDollarSign,
  Clock3,
  FileLock2,
  FileSignature,
  Grid2x2,
  QrCode,
  Receipt,
  ScanSearch,
  Search,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { NeonInput, PageTransition } from "@/components/ui/shared";

const tools = [
  {
    id: "gst",
    name: "GST Calculator",
    category: "Finance",
    url: "/tool/gst",
    icon: Receipt,
    index: "01",
    description: "Fast tax splits and totals for invoices, quotations, and daily billing.",
    accent: "#ff7a18",
    glow: "rgba(255, 122, 24, 0.18)",
  },
  {
    id: "text",
    name: "Text Extractor",
    category: "AI Tools",
    url: "/tool/text",
    icon: ScanSearch,
    index: "02",
    description: "Pull structured text from images and documents without switching apps.",
    accent: "#00bfd2",
    glow: "rgba(0, 191, 210, 0.18)",
  },
  {
    id: "privacy",
    name: "Privacy Cleaner",
    category: "Productivity",
    url: "/tool/privacy",
    icon: FileLock2,
    index: "03",
    description: "Remove sensitive details before sharing content with clients or teams.",
    accent: "#6ccf59",
    glow: "rgba(108, 207, 89, 0.18)",
  },
  {
    id: "qr",
    name: "QR Generator",
    category: "Developer Tools",
    url: "/tool/qr",
    icon: QrCode,
    index: "04",
    description: "Create crisp QR codes for links, menus, onboarding, and print-ready output.",
    accent: "#4f7cff",
    glow: "rgba(79, 124, 255, 0.18)",
  },
  {
    id: "barcode",
    name: "Barcode Generator",
    category: "Daily Utilities",
    url: "/tool/barcode",
    icon: Barcode,
    index: "05",
    description: "Generate barcode sets for inventory, packaging, or simple warehouse flows.",
    accent: "#9b5cff",
    glow: "rgba(155, 92, 255, 0.18)",
  },
  {
    id: "experience",
    name: "Experience Calculator",
    category: "Productivity",
    url: "/tool/experience",
    icon: BriefcaseBusiness,
    index: "06",
    description: "Calculate total experience windows instantly for hiring and profile updates.",
    accent: "#ff4f88",
    glow: "rgba(255, 79, 136, 0.18)",
  },
  {
    id: "esign",
    name: "PDF Signer",
    category: "Daily Utilities",
    url: "/tool/esign-pdf",
    icon: FileSignature,
    index: "07",
    description: "Sign, place, and finish PDFs quickly when paperwork cannot wait.",
    accent: "#f2b300",
    glow: "rgba(242, 179, 0, 0.2)",
  },
];

const categories = [
  "All",
  "Productivity",
  "Finance",
  "Developer Tools",
  "AI Tools",
  "Daily Utilities",
];

const audienceSignals = [
  { title: "People who search tools every day", text: "Design that feels faster before the click even happens." },
  { title: "Teams handling repetitive tasks", text: "A cleaner path from page load to finished output." },
  { title: "Users who value trust and clarity", text: "Bright, premium, and still direct about what each tool does." },
];

const spotlightPanels = [
  {
    title: "Billing lane",
    text: "Invoice-adjacent utilities for GST math, totals, and practical daily operations.",
    href: "/tool/gst",
    label: "For business flow",
    icon: CircleDollarSign,
  },
  {
    title: "Quick output lane",
    text: "Generate QR, barcode, signatures, and text output with less friction.",
    href: "/tool/qr",
    label: "For repeat work",
    icon: Sparkles,
  },
];

const trustMetrics = [
  { value: "07", label: "live utilities", icon: Grid2x2 },
  { value: "<10s", label: "to find a tool", icon: Clock3 },
  { value: "0 noise", label: "between task and result", icon: ShieldCheck },
];

export default function Tools() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [, navigate] = useLocation();

  const filteredTools = tools.filter((tool) => {
    const matchesSearch =
      tool.name.toLowerCase().includes(search.toLowerCase()) ||
      tool.category.toLowerCase().includes(search.toLowerCase()) ||
      tool.description.toLowerCase().includes(search.toLowerCase());

    const matchesFilter = filter === "All" || tool.category === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <PageTransition className="space-y-8 pb-12">
      <section>
        <div className="grid gap-6 lg:grid-cols-[1.35fr_0.85fr]">
          <div className="relative z-10 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.32em] text-foreground/80 signal-chip">
              <Sparkles size={14} />
              Gradient Utility System
            </div>

            <div className="max-w-4xl">
              <h1 className="max-w-4xl text-5xl leading-[0.9] text-foreground sm:text-6xl lg:text-7xl xl:text-[5.7rem]">
                Utility tools with a
                {" "}
                <span className="gradient-text">signal-rich gradient identity</span>
                {" "}
                people will remember.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-foreground/70 sm:text-lg">
                Most utility websites feel disposable. This one is built to feel immediate, vivid, and premium while still helping users reach QR, barcode, GST, privacy, and signing tools in seconds.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => document.getElementById("tool-library")?.scrollIntoView({ behavior: "smooth", block: "start" })}
                className="btn-primary inline-flex items-center gap-2 px-5 py-3 text-sm"
                type="button"
              >
                Explore utilities
                <ArrowRight size={16} />
              </button>
              <button
                onClick={() => navigate("/signup")}
                className="signal-chip inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold text-foreground transition hover:bg-white/20"
                type="button"
              >
                Create account
              </button>
            </div>

            <div className="grid gap-3 pt-3 sm:grid-cols-3">
              {trustMetrics.map((metric) => (
                <div key={metric.label} className="signal-chip rounded-[26px] px-4 py-4">
                  <div className="flex items-center gap-3">
                    <span className="tool-icon-chip flex h-10 w-10 items-center justify-center rounded-2xl text-primary">
                      <metric.icon size={18} />
                    </span>
                    <div>
                      <div className="text-2xl font-bold tracking-[-0.06em] text-foreground">{metric.value}</div>
                      <div className="text-xs font-semibold uppercase tracking-[0.24em] text-foreground/60">{metric.label}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10 grid gap-4">
            <div className="signal-card rounded-[30px] p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-foreground/55">Why it feels different</p>
                  <h2 className="mt-3 text-2xl leading-tight text-foreground">A utility homepage that behaves like a product surface, not a list of links.</h2>
                </div>
                <span className="tool-icon-chip flex h-12 w-12 items-center justify-center rounded-2xl text-primary">
                  <Zap size={20} />
                </span>
              </div>

              <div className="mt-6 space-y-3">
                {audienceSignals.map((signal) => (
                  <div key={signal.title} className="rounded-[22px] border border-white/10 bg-white/10 px-4 py-4">
                    <div className="text-sm font-semibold text-foreground">{signal.title}</div>
                    <div className="mt-1 text-sm leading-6 text-foreground/68">{signal.text}</div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="signal-card rounded-[34px] p-5 sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">Browse by use case</p>
              <p className="mt-2 text-sm text-muted-foreground">Filter utilities the way people actually look for them.</p>
            </div>
            <div className="hidden text-xs uppercase tracking-[0.22em] text-muted-foreground sm:block">Choose a lane</div>
          </div>

          <div className="mt-5 flex gap-3 overflow-x-auto pb-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`whitespace-nowrap px-4 py-2.5 text-sm font-semibold transition ${
                  filter === category
                    ? "signal-chip signal-chip-active"
                    : "signal-chip text-muted-foreground hover:text-foreground"
                }`}
                type="button"
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="signal-card rounded-[34px] p-5 sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">Search faster</p>
              <p className="mt-2 text-sm text-muted-foreground">Useful for people who arrive with one job in mind.</p>
            </div>
            <div className="tool-icon-chip flex h-11 w-11 items-center justify-center rounded-2xl text-primary">
              <Search size={18} />
            </div>
          </div>

          <div className="relative mt-5">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <NeonInput
              placeholder="Search GST, barcode, QR, privacy, signature..."
              className="pl-11"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
        </div>
      </section>

      <section className="grid gap-5 lg:grid-cols-2">
        {spotlightPanels.map((panel, index) => (
          <motion.button
            key={panel.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: 0.08 * index, duration: 0.45, ease: "easeOut" }}
            onClick={() => navigate(panel.href)}
            className="signal-card group rounded-[34px] p-6 text-left"
            type="button"
          >
            <div className="flex items-start justify-between gap-4">
              <span className="signal-chip rounded-full px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-foreground/70">
                {panel.label}
              </span>
              <span className="tool-icon-chip flex h-12 w-12 items-center justify-center rounded-2xl text-primary">
                <panel.icon size={20} />
              </span>
            </div>
            <h2 className="mt-10 text-3xl leading-tight text-foreground">{panel.title}</h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground">{panel.text}</p>
            <div className="mt-9 inline-flex items-center gap-2 text-sm font-semibold text-primary transition group-hover:gap-3">
              Open this lane
              <ArrowRight size={16} />
            </div>
          </motion.button>
        ))}
      </section>

      <section id="tool-library" className="signal-card rounded-[36px] p-5 sm:p-7">
        <div className="flex flex-col gap-3 border-b border-white/10 pb-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">Tool library</p>
            <h2 className="mt-2 text-3xl text-foreground sm:text-4xl">A brighter board for everyday utility work</h2>
          </div>
          <div className="text-sm text-muted-foreground">{filteredTools.length} tools active</div>
        </div>

        <motion.div
          className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.06 } },
          }}
        >
          {filteredTools.map((tool) => {
            const Icon = tool.icon;

            return (
              <motion.button
                key={tool.id}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.36, ease: "easeOut" },
                  },
                }}
                whileHover={{ y: -6 }}
                onClick={() => navigate(tool.url)}
                className="signal-card group rounded-[30px] p-5 text-left"
                type="button"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="text-xs font-semibold uppercase tracking-[0.28em] text-foreground/48">
                    {tool.index}
                  </span>
                  <span className="signal-chip rounded-full px-3 py-1.5 text-xs font-semibold text-foreground/70">
                    {tool.category}
                  </span>
                </div>

                <div className="mt-8">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-2xl border transition group-hover:scale-110"
                    style={{
                      color: tool.accent,
                      background: `linear-gradient(135deg, ${tool.glow}, rgba(255, 255, 255, 0.08))`,
                      borderColor: tool.glow,
                      boxShadow: `0 16px 34px -24px ${tool.glow}`,
                    }}
                  >
                    <Icon size={20} />
                  </div>
                  <h3
                    className="mt-5 text-xl"
                    style={{
                      color: tool.accent,
                      textShadow: `0 0 22px ${tool.glow}`,
                    }}
                  >
                    {tool.name}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">{tool.description}</p>
                </div>

                <div
                  className="mt-8 inline-flex items-center gap-2 text-sm font-semibold transition group-hover:gap-3"
                  style={{ color: tool.accent }}
                >
                  Use tool
                  <ArrowRight size={15} />
                </div>
              </motion.button>
            );
          })}

          {filteredTools.length === 0 && (
            <div className="col-span-full">
              <div className="signal-card flex flex-col items-center rounded-[30px] px-6 py-16 text-center">
                <div className="tool-icon-chip flex h-14 w-14 items-center justify-center rounded-2xl text-primary">
                  <Search size={22} />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-foreground">No tool matches that search</h3>
                <p className="mt-2 max-w-md text-sm leading-7 text-muted-foreground">
                  Try a broader keyword or switch the category. This collection is intentionally compact and high-use.
                </p>
              </div>
            </div>
          )}
        </motion.div>
      </section>

      <section className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="signal-card rounded-[34px] p-6">
          <div className="flex items-center gap-3">
            <span className="tool-icon-chip flex h-12 w-12 items-center justify-center rounded-2xl text-primary">
              <Bot size={20} />
            </span>
            <div>
              <div className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">Built for utility behavior</div>
              <div className="mt-1 text-2xl text-foreground">People come here to finish a task, not to admire a dashboard.</div>
            </div>
          </div>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
            The design uses strong gradients as memory markers, but the information flow stays simple: understand, pick, launch. That balance is what makes a utility website attractive without making it slower.
          </p>
        </div>

        <div className="gradient-mesh rounded-[34px] px-6 py-7">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-foreground/55">Next action</p>
          <div className="mt-4 text-4xl leading-none text-foreground sm:text-5xl">Launch the tool. Finish the job.</div>
          <button
            onClick={() => document.getElementById("tool-library")?.scrollIntoView({ behavior: "smooth", block: "start" })}
            className="btn-primary mt-8 inline-flex items-center gap-2 px-5 py-3 text-sm"
            type="button"
          >
            Start now
            <ArrowRight size={16} />
          </button>
        </div>
      </section>
    </PageTransition>
  );
}
