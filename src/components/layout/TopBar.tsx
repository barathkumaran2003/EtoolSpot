import { useState } from "react";
import { useLocation } from "wouter";
import {
  Barcode,
  FileSignature,
  FileText,
  Menu,
  Moon,
  QrCode,
  Receipt,
  Sparkles,
  Shield,
  SunMedium,
  X,
} from "lucide-react";
import { useTheme } from "@/hooks/use-theme";

const navItems = [
  { label: "All Tools", href: "/", icon: Sparkles },
  { label: "QR", href: "/tool/qr", icon: QrCode },
  { label: "Barcode", href: "/tool/barcode", icon: Barcode },
  { label: "Text", href: "/tool/text", icon: FileText },
  { label: "Privacy", href: "/tool/privacy", icon: Shield },
  { label: "GST", href: "/tool/gst", icon: Receipt },
  { label: "Experience", href: "/tool/experience", icon: Sparkles },
  { label: "Sign PDF", href: "/tool/esign-pdf", icon: FileSignature },
];

export default function TopBar() {
  const [, navigate] = useLocation();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  const go = (href: string) => {
    setMobileOpen(false);
    navigate(href);
  };

  return (
    <header className="sticky top-0 z-50 px-4 pt-4 sm:px-6 lg:px-8">
      <div className="glass-panel mx-auto flex max-w-7xl items-center justify-between rounded-[26px] border-white/15 bg-white/55 px-4 py-3 sm:px-6 dark:bg-white/5">
        <button
          onClick={() => go("/")}
          className="flex items-center gap-0 rounded-2xl px-2 py-1 text-left transition hover:bg-white/10"
        >
          <img
            src={`${import.meta.env.BASE_URL}kodmex-logo.png`}
            alt="eTOOLspot"
            className="h-12 w-auto sm:h-14"
          />
          <span className="hidden items-baseline text-[1.75rem] font-black tracking-[-0.06em] sm:inline-flex">
            <span className="text-[#1357d6]">e</span>
            <span className="text-[#ff9f1a]">TOOL</span>
            <span className="text-[#1357d6]">spot</span>
          </span>
        </button>

        <nav className="hidden flex-1 items-center justify-center gap-1 overflow-x-auto px-4 md:flex">
          {navItems.map(({ label, href }) => (
            <button
              key={href}
              onClick={() => go(href)}
              className="whitespace-nowrap rounded-xl px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-white/10 hover:text-foreground"
            >
              {label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="signal-chip flex h-11 w-11 items-center justify-center rounded-2xl text-muted-foreground transition hover:text-foreground"
            aria-label="Toggle theme"
            type="button"
          >
            {theme === "dark" ? <SunMedium size={18} /> : <Moon size={18} />}
          </button>
          <button
            onClick={() => go("/login")}
            className="hidden rounded-xl px-4 py-2 text-sm font-medium text-muted-foreground transition hover:bg-white/10 hover:text-foreground sm:block"
            type="button"
          >
            Login
          </button>
          <button
            onClick={() => go("/signup")}
            className="btn-primary hidden px-4 py-2 text-sm sm:inline-flex"
            type="button"
          >
            Get started
          </button>
          <button
            onClick={() => setMobileOpen((value) => !value)}
            className="signal-chip flex h-11 w-11 items-center justify-center rounded-2xl text-muted-foreground md:hidden"
            aria-label="Toggle navigation"
            type="button"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="glass-panel mx-auto mt-3 max-w-7xl rounded-[24px] border-white/15 bg-white/55 p-3 md:hidden dark:bg-white/5">
          <div className="grid gap-2">
            {navItems.map(({ label, href, icon: Icon }) => (
              <button
                key={href}
                onClick={() => go(href)}
                className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-foreground transition hover:bg-white/10"
                type="button"
              >
                <span className="tool-icon-chip flex h-9 w-9 items-center justify-center rounded-xl text-primary">
                  <Icon size={16} />
                </span>
                {label}
              </button>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2">
              <button
                onClick={() => go("/login")}
                className="rounded-2xl border border-border bg-card px-4 py-3 text-sm font-medium text-foreground"
                type="button"
              >
                Login
              </button>
              <button
                onClick={() => go("/signup")}
                className="btn-primary px-4 py-3 text-sm"
                type="button"
              >
                Sign up
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
