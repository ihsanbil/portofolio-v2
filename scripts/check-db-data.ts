
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  const profile = await prisma.profile.findFirst();
  console.log('Profile:', profile);

  const siteConfig = await prisma.siteConfig.findFirst();
  console.log('SiteConfig:', siteConfig);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
