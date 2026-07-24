import type { ReactNode } from "react";

import AppSidebar from "@/components/AppSidebar";

type AppLayoutProps = {
  children: ReactNode;
};

export default function AppLayout({
  children,
}: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-[#090909]">
      <AppSidebar />

      <main className="min-h-screen pt-14 lg:ml-64 lg:pt-0">
        {children}
      </main>
    </div>
  );
}