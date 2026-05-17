import { PrismaClient } from "@prisma/client";
import { updateService } from "@/lib/features/admin/services-actions";
import { ServiceForm } from "@/components/admin/forms/ServiceForm";
import { AdminPageHeader } from "@/components/admin/PageHeader";
import { notFound } from "next/navigation";

const prisma = new PrismaClient();

export default async function EditServicePage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const service = await prisma.service.findUnique({
    where: { id: params.id },
  });

  if (!service) {
    notFound();
  }

  return (
    <div>
      <AdminPageHeader title="Edit Service" description={`Editing ${service.title}`} />
      <ServiceForm 
        action={updateService} 
        mode="edit" 
        defaultValues={{
            id: service.id,
            title: service.title,
            description: service.description,
            icon: service.icon || "",
            order: service.order,
        }}
      />
    </div>
  );
}
