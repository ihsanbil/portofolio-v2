import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { WhatsAppBubble } from "@/components/ui/WhatsAppBubble";
import { IntroLoader } from "@/components/ui/IntroLoader";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export default async function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const siteConfig = await prisma.siteConfig.findFirst();
  const profile = await prisma.profile.findFirst();

  return (
    <>
      <IntroLoader />
      <ScrollProgress />
      <Navbar 
        brandName={siteConfig?.brandName || "Bilhaqtech"} 
        email={profile?.email || siteConfig?.email || undefined}
        phone={profile?.phone || siteConfig?.phone || undefined}
      />
      <WhatsAppBubble phoneNumber={profile?.phone || siteConfig?.phone || undefined} />
      <main className="flex-grow">
        {children}
      </main>
      <Footer 
        brandName={siteConfig?.brandName || "Bilhaqtech"}
        email={profile?.email || siteConfig?.email || undefined}
        phone={profile?.phone || siteConfig?.phone || undefined}
        address={profile?.location || siteConfig?.address || undefined}
        footerText={siteConfig?.metaDescription || undefined} 
      />
    </>
  );
}
