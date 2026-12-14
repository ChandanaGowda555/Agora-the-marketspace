"use client";

import { OrganizationProvider } from "@/hooks/use-organization";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";

export default function DashboardRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <OrganizationProvider>
      <DashboardLayout>{children}</DashboardLayout>
    </OrganizationProvider>
  );
}
