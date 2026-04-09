import { useEffect } from "react";
import TopBar from "@/components/layout/TopBar";

function CursorGlow() {
  useEffect(() => {
    const shell = document.querySelector(".app-shell") as HTMLElement | null;
    if (!shell) return;

    const updateGlow = (event: PointerEvent) => {
      shell.style.setProperty("--cursor-x", `${event.clientX}px`);
      shell.style.setProperty("--cursor-y", `${event.clientY}px`);
    };

    window.addEventListener("pointermove", updateGlow);
    return () => window.removeEventListener("pointermove", updateGlow);
  }, []);

  return <div className="cursor-glow" aria-hidden="true" />;
}

export default function MainLayout({ children }: any) {
  return (
    <div className="app-shell min-h-screen">
      <div className="app-noise" />
      <CursorGlow />
      <TopBar />

      <div className="mx-auto max-w-7xl px-4 pb-12 pt-6 sm:px-6 lg:px-8">
        {children}
      </div>
    </div>
  );
}
