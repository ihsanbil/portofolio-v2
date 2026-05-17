import { PrismaClient } from "@prisma/client";
import { AdminPageHeader } from "@/components/admin/PageHeader";
import { SettingsForm } from "@/components/admin/SettingsForm";

const prisma = new PrismaClient();

export default async function SettingsPage() {
  const settings = await prisma.siteConfig.findFirst() || {
    brandName: "Bilhaqtech",
    email: "",
    phone: "",
    address: "",
    metaTitle: "",
    metaDescription: "",
    logoUrl: "",
    faviconUrl: "",
    footerText: "",
  };

  // Safe cast or ensure types match, Prisma result might include extra fields like createdAt which are fine
  // We just need to pass the plain object usually, but for server->client passing, dates need to be strings or handled.
  // Prisma dates are Date objects, which Next.js server components can serialize to client components in recent versions,
  // but let's be safe.
  
  return (
    <div>
      <AdminPageHeader title="Site Settings" description="Manage global website settings" />
      <SettingsForm settings={settings} />
    </div>
  );
}
