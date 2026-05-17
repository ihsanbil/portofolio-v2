import Link from "next/link";
import { PrismaClient } from "@prisma/client";
import { AdminPageHeader } from "@/components/admin/PageHeader";
import { Edit, Trash2 } from "lucide-react";
import { deleteService } from "@/lib/features/admin/services-actions";

const prisma = new PrismaClient();

export default async function ServicesPage() {
  const services = await prisma.service.findMany({
    orderBy: { order: "asc" },
  });

  return (
    <div>
      <AdminPageHeader 
        title="Services" 
        description="Manage the services you offer"
        actionHref="/admin/services/new"
        actionLabel="Add Service"
      />

      <div className="bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800 overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 dark:bg-zinc-800/50 text-gray-500 dark:text-gray-400 font-medium border-b border-gray-200 dark:border-zinc-800">
            <tr>
              <th className="px-6 py-4">Title</th>
              <th className="px-6 py-4">Description</th>
              <th className="px-6 py-4 text-center">Order</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-zinc-800">
            {services.length === 0 ? (
                <tr>
                    <td colSpan={4} className="px-6 py-8 text-center text-gray-500">
                        No services found. Click &quot;Add Service&quot; to create one.
                    </td>
                </tr>
            ) : (
                services.map((service) => (
                <tr key={service.id} className="hover:bg-gray-50 dark:hover:bg-zinc-800/50 transition-colors">
                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                        <div className="flex items-center gap-3">
                            {service.icon && <span className="material-icons-outlined text-gray-400">{service.icon}</span>}
                            {service.title}
                        </div>
                    </td>
                    <td className="px-6 py-4 text-gray-500 max-w-md truncate">{service.description}</td>
                    <td className="px-6 py-4 text-center text-gray-500">{service.order}</td>
                    <td className="px-6 py-4 text-right">
                    <div className="flex justify-end items-center gap-3">
                        <Link href={`/admin/services/${service.id}`} className="text-blue-600 hover:text-blue-700">
                        <Edit className="w-4 h-4" />
                        </Link>
                        <form action={deleteService}>
                            <input type="hidden" name="id" value={service.id} />
                            <button className="text-red-600 hover:text-red-700">
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </form>
                    </div>
                    </td>
                </tr>
                ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
