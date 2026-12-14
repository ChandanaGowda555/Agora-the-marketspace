"use client";

import { useParams } from "next/navigation";
import { ProjectWizard } from "@/components/dashboard/project-wizard";

export default function EditProjectPage() {
  const params = useParams();
  return <ProjectWizard projectId={params.id as string} />;
}
