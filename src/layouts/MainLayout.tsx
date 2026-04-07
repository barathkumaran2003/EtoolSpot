import TopBar from "@/components/layout/TopBar";

export default function MainLayout({ children }: any) {
  return (
    <div className="app-shell min-h-screen">
      <div className="app-noise" />
      <TopBar />

      <div className="mx-auto max-w-7xl px-4 pb-12 pt-6 sm:px-6 lg:px-8">
        {children}
      </div>
    </div>
  );
}
