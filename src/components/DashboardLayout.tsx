import AppSidebar, { MobileHeader } from "@/components/AppSidebar";
import DataDisclaimer from "@/components/DataDisclaimer";

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <AppSidebar />
      <MobileHeader />
      <main className="flex flex-1 flex-col p-4 md:ml-56 md:p-6">
        <div className="flex-1">{children}</div>
        <footer className="mt-8 border-t border-border pt-4">
          <DataDisclaimer />
        </footer>
      </main>
    </div>
  );
};

export default DashboardLayout;
