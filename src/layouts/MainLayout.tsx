import TopBar from "@/components/layout/TopBar";

export default function MainLayout({ children }: any) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#020617]">
      <TopBar />

      <div className="max-w-6xl mx-auto px-4 py-8">
        {children}
      </div>
    </div>
  );
}