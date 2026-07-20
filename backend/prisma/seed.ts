import { PrismaClient, Role, UserStatus } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  const password = await bcrypt.hash('Admin123!', 10);

  const admin = await prisma.user.upsert({
    where: {
      email: 'admin@uisi.ac.id',
    },
    update: {},
    create: {
      name: 'Super Administrator',
      email: 'admin@uisi.ac.id',
      password,
      phone: '081234567890',
      role: Role.ADMIN,
      status: UserStatus.ACTIVE,
    },
  });

  console.log('✅ Admin Created');

  await prisma.setting.createMany({
    data: [
      {
        settingKey: 'APP_NAME',
        settingValue: 'LMS Ekonomi Syariah UISI',
      },
      {
        settingKey: 'APP_VERSION',
        settingValue: '1.0.0',
      },
      {
        settingKey: 'MAX_UPLOAD_IMAGE',
        settingValue: '2097152',
      },
      {
        settingKey: 'MAX_UPLOAD_VIDEO',
        settingValue: '209715200',
      },
      {
        settingKey: 'MAX_UPLOAD_PDF',
        settingValue: '10485760',
      },
    ],
    skipDuplicates: true,
  });

  console.log('✅ Settings Seeded');

  await prisma.moduleCategory.createMany({
    data: [
      {
        name: 'Dasar Ekonomi Syariah',
        slug: 'dasar-ekonomi-syariah',
      },
      {
        name: 'Fiqih Muamalah',
        slug: 'fiqih-muamalah',
      },
      {
        name: 'Perbankan Syariah',
        slug: 'perbankan-syariah',
      },
      {
        name: 'Akuntansi Syariah',
        slug: 'akuntansi-syariah',
      },
    ],
    skipDuplicates: true,
  });

  console.log('✅ Categories Seeded');

  await prisma.package.createMany({
    data: [
      {
        name: 'Gratis',
        slug: 'gratis',
        description: 'Akses modul gratis',
        price: 0,
        durationDays: 365,
      },
      {
        name: 'Basic',
        slug: 'basic',
        description: 'Paket Basic',
        price: 99000,
        durationDays: 30,
      },
      {
        name: 'Premium',
        slug: 'premium',
        description: 'Paket Premium',
        price: 199000,
        durationDays: 90,
      },
      {
        name: 'Ultimate',
        slug: 'ultimate',
        description: 'Semua akses',
        price: 299000,
        durationDays: 365,
      },
    ],
    skipDuplicates: true,
  });

  console.log('✅ Packages Seeded');

  const studentPassword = await bcrypt.hash('Student123!', 10);

  for (let i = 1; i <= 10; i++) {
    const user = await prisma.user.upsert({
      where: { email: `student${i}@uisi.ac.id` },
      update: {},
      create: {
        name: `Mahasiswa ${i}`,
        email: `student${i}@uisi.ac.id`,
        password: studentPassword,
        role: Role.STUDENT,
        status: UserStatus.ACTIVE,
      },
    });

    await prisma.studentProfile.upsert({
      where: { userId: user.id },
      update: {},
      create: {
        userId: user.id,
        nim: `22040100${i}`,
        semester: (i % 8) + 1,
        progress: Math.floor(Math.random() * 100),
      },
    });
  }

  console.log('✅ Students Seeded');
}

main()
  .then(async () => {
    console.log('🎉 Database Seed Completed');
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
