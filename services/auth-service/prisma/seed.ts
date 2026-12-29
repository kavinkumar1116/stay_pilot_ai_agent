import bcrypt from 'bcryptjs';
import { PrismaClient, SystemRole } from '../src/generated/prisma/index.js';

const prisma = new PrismaClient();

async function main() {
  if (process.env.NODE_ENV === 'production') {
    console.log('Skipping development seed in production.');
    return;
  }

  const platformTenant = await prisma.tenant.upsert({
    where: { slug: 'staypilot-platform' },
    update: {},
    create: {
      name: 'StayPilot Platform',
      slug: 'staypilot-platform',
      ownerName: 'Super Admin',
      email: 'admin@staypilot.local',
      subscriptionPlan: 'ENTERPRISE',
    },
  });

  const adminHash = await bcrypt.hash('Admin@12345', 12);
  await prisma.user.upsert({
    where: { email: 'admin@staypilot.local' },
    update: {},
    create: {
      tenantId: platformTenant.id,
      name: 'Super Admin',
      email: 'admin@staypilot.local',
      passwordHash: adminHash,
      role: SystemRole.SUPER_ADMIN,
    },
  });

  console.log('Auth development seed complete (Super Admin: admin@staypilot.local / Admin@12345).');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
