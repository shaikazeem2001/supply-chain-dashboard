import Sidebar from "@/components/layout/Sidebar";
import TopBar from "@/components/layout/TopBar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-bg-page">
      <Sidebar />
      <TopBar />
      <main className="ml-64 pt-16 px-8 py-6">
        {children}
      </main>
    </div>
  );
}
