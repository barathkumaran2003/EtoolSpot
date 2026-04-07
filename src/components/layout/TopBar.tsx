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
      <div className="glass-panel mx-auto flex max-w-7xl items-center justify-between rounded-[24px] px-4 py-3 sm:px-6">
        <button
          onClick={() => go("/")}
          className="flex items-center rounded-2xl px-2 py-1 text-left transition hover:bg-white/40 dark:hover:bg-white/5"
        >
          <img
            src={`${import.meta.env.BASE_URL}images/logo.png`}
            alt="eTOOLspot"
            className="h-12 w-auto sm:h-14"
          />
        </button>

        <nav className="hidden flex-1 items-center justify-center gap-1 overflow-x-auto px-4 md:flex">
          {navItems.map(({ label, href }) => (
            <button
              key={href}
              onClick={() => go(href)}
              className="whitespace-nowrap rounded-xl px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-white/50 hover:text-foreground dark:hover:bg-white/5"
            >
              {label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="glass-panel flex h-11 w-11 items-center justify-center rounded-2xl text-muted-foreground transition hover:text-foreground"
            aria-label="Toggle theme"
            type="button"
          >
            {theme === "dark" ? <SunMedium size={18} /> : <Moon size={18} />}
          </button>
          <button
            onClick={() => go("/login")}
            className="hidden rounded-xl px-4 py-2 text-sm font-medium text-muted-foreground transition hover:bg-white/50 hover:text-foreground dark:hover:bg-white/5 sm:block"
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
            className="glass-panel flex h-11 w-11 items-center justify-center rounded-2xl text-muted-foreground md:hidden"
            aria-label="Toggle navigation"
            type="button"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="glass-panel mx-auto mt-3 max-w-7xl rounded-[24px] p-3 md:hidden">
          <div className="grid gap-2">
            {navItems.map(({ label, href, icon: Icon }) => (
              <button
                key={href}
                onClick={() => go(href)}
                className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-foreground transition hover:bg-white/50 dark:hover:bg-white/5"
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
