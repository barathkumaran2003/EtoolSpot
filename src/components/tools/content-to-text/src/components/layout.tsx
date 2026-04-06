import { ReactNode, useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { 
  LayoutDashboard, 
  UploadCloud, 
  History, 
  Settings, 
  Menu, 
  X, 
  Wand2,
  Moon,
  Sun
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_ITEMS = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/upload', label: 'Extract Text', icon: UploadCloud },
  { href: '/history', label: 'Documents', icon: History },
  { href: '/settings', label: 'Settings', icon: Settings },
];

export function Layout({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);

  // Initialize theme from local storage or default to dark
  useEffect(() => {
    const saved = localStorage.getItem('textcraft_theme');
    if (saved === 'light') {
      setIsDark(false);
      document.documentElement.classList.add('light');
    } else {
      document.documentElement.classList.remove('light');
    }
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
    if (isDark) {
      document.documentElement.classList.add('light');
      localStorage.setItem('textcraft_theme', 'light');
    } else {
      document.documentElement.classList.remove('light');
      localStorage.setItem('textcraft_theme', 'dark');
    }
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      <div className="p-8 flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-primary to-accent flex items-center justify-center shadow-[0_0_20px_rgba(124,92,252,0.4)]">
          <Wand2 className="w-4 h-4 text-white" />
        </div>
        <span className="font-sans font-bold text-lg tracking-tight text-foreground">TextCraft</span>
      </div>

      <nav className="flex-1 px-4 space-y-1 mt-2">
        {NAV_ITEMS.map((item) => {
          const isActive = location === item.href || (item.href !== '/' && location.startsWith(item.href));
          return (
            <Link key={item.href} href={item.href} onClick={() => setIsMobileOpen(false)}>
              <div className={`
                flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all duration-300 relative group
                ${isActive 
                  ? 'bg-primary/10 text-primary font-medium' 
                  : 'text-muted-foreground hover:bg-white/[0.04] hover:text-foreground'}
              `}>
                {isActive && (
                  <motion.div 
                    layoutId="activeNav"
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-primary rounded-r-full"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  />
                )}
                <item.icon className={`w-5 h-5 transition-transform duration-300 group-hover:translate-x-0.5 ${isActive ? 'text-primary' : ''}`} />
                <span className="text-sm">{item.label}</span>
              </div>
            </Link>
          );
        })}
      </nav>

      <div className="p-6">
        <button 
          onClick={toggleTheme}
          className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-full border border-border/40 bg-card/20 hover:bg-white/[0.04] transition-colors text-sm text-muted-foreground hover:text-foreground"
        >
          {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          {isDark ? 'Light Mode' : 'Dark Mode'}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background text-foreground flex overflow-hidden">
      {/* Desktop Sidebar */}
      <aside className="hidden md:block w-[250px] glass-panel shrink-0 z-20">
        <SidebarContent />
      </aside>

      {/* Mobile Header & Sidebar */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 glass z-30 flex items-center justify-between px-4 border-b-0">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-accent flex items-center justify-center shadow-[0_0_15px_rgba(124,92,252,0.4)]">
            <Wand2 className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold tracking-tight">TextCraft</span>
        </div>
        <button onClick={() => setIsMobileOpen(true)} className="p-2 text-foreground">
          <Menu className="w-6 h-6" />
        </button>
      </div>

      <AnimatePresence>
        {isMobileOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
              onClick={() => setIsMobileOpen(false)}
            />
            <motion.aside 
              initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 w-[250px] glass-panel z-50 md:hidden border-r border-white/10 bg-background/95"
            >
              <button 
                onClick={() => setIsMobileOpen(false)}
                className="absolute top-5 right-4 p-2 text-muted-foreground hover:text-foreground"
              >
                <X className="w-5 h-5" />
              </button>
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden pt-16 md:pt-0 relative">
        {/* Status Indicator */}
        <div className="absolute top-6 right-8 hidden md:flex items-center gap-2 bg-white/[0.03] border border-white/[0.05] px-3 py-1.5 rounded-full z-20 backdrop-blur-md">
          <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)] animate-pulse" />
          <span className="text-xs font-medium text-muted-foreground">All systems running</span>
        </div>
        
        {/* Background decorative image if available */}
        <div className="absolute inset-0 pointer-events-none z-0 opacity-[0.03] mix-blend-screen">
          <img src={`${import.meta.env.BASE_URL}images/glass-bg.png`} alt="" className="w-full h-full object-cover" />
        </div>
        
        <div className="flex-1 overflow-y-auto relative z-10 hide-scrollbar p-6 md:p-10">
          <div className="max-w-7xl mx-auto h-full">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
