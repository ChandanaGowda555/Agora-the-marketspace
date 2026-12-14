"use client";

import { useParams } from "next/navigation";
import { ServiceWizard } from "@/components/dashboard/service-wizard";

export default function EditServicePage() {
  const params = useParams();
  return <ServiceWizard serviceId={params.id as string} />;
}
