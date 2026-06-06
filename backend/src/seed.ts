import prisma from './prisma';
import bcrypt from 'bcrypt';

async function main() {
  console.log('Seeding default users...');

  // Default Budi
  const hashedPassword1 = await bcrypt.hash('password123', 10);
  await prisma.user.upsert({
    where: { nim: '22001001' },
    update: {},
    create: {
      nim: '22001001',
      nama: 'Budi Santoso',
      password: hashedPassword1,
    },
  });

  // Default Siti
  const hashedPassword2 = await bcrypt.hash('password123', 10);
  await prisma.user.upsert({
    where: { nim: '22001002' },
    update: {},
    create: {
      nim: '22001002',
      nama: 'Siti Rahayu',
      password: hashedPassword2,
    },
  });

  console.log('Seeding categories and speakers...');
  const seminar = await prisma.categoryEvent.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      nama: 'Seminar',
      deskripsi: 'Acara seminar akademik dan umum',
    },
  });

  const workshop = await prisma.categoryEvent.upsert({
    where: { id: 2 },
    update: {},
    create: {
      id: 2,
      nama: 'Workshop',
      deskripsi: 'Pelatihan praktis dan interaktif',
    },
  });

  const speaker = await prisma.pembicara.upsert({
    where: { email: 'jamal@mail.com' },
    update: {},
    create: {
      id: 1,
      nama: 'Jamal Apriadi, S.Kom',
      email: 'jamal@mail.com',
      bio: 'Dosen Pemrograman Web & Konsultan IT',
      foto: 'https://jamalapriadi.com/images/profile.jpg',
    },
  });

  console.log('Seeding initial event...');
  await prisma.event.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      nama: 'Workshop Keamanan API & Autentikasi JWT',
      deskripsi: 'Belajar membuat REST API aman menggunakan Express, Prisma, dan JSON Web Tokens.',
      tanggal: new Date(),
      lokasi: 'Lab Komputer Kampus A',
      kapasitas: 30,
      categoryId: workshop.id,
      pembicaraId: speaker.id,
    },
  });

  console.log('Seeding completed successfully! 🎉');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
