import { createService } from "@/lib/features/admin/services-actions";
import { ServiceForm } from "@/components/admin/forms/ServiceForm";
import { AdminPageHeader } from "@/components/admin/PageHeader";

export default function NewServicePage() {
  return (
    <div>
      <AdminPageHeader title="Add New Service" description="Offer a new service to your clients" />
      <ServiceForm action={createService} mode="create" />
    </div>
  );
}
