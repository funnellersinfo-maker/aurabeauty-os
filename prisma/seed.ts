import { PrismaClient } from "@prisma/client";
import { seedData } from "../src/lib/seed-data";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding AURA BEAUTY OS™...");

  // Clean
  await prisma.analyticsEvent.deleteMany();
  await prisma.reservation.deleteMany();
  await prisma.package.deleteMany();
  await prisma.testimonial.deleteMany();
  await prisma.branch.deleteMany();
  await prisma.specialist.deleteMany();
  await prisma.service.deleteMany();
  await prisma.businessConfig.deleteMany();

  // Business config
  await prisma.businessConfig.create({
    data: seedData.business,
  });

  // Branches
  for (const b of seedData.branches) {
    await prisma.branch.create({ data: b });
  }

  // Services
  for (const s of seedData.services) {
    await prisma.service.create({ data: s });
  }

  // Specialists
  for (const s of seedData.specialists) {
    await prisma.specialist.create({ data: s });
  }

  // Testimonials
  for (const t of seedData.testimonials) {
    await prisma.testimonial.create({ data: t });
  }

  // Packages
  for (const p of seedData.packages) {
    await prisma.package.create({ data: p });
  }

  // Seed some analytics events
  const now = new Date();
  for (let i = 0; i < 320; i++) {
    const d = new Date(now);
    d.setHours(d.getHours() - Math.floor(Math.random() * 24 * 14));
    await prisma.analyticsEvent.create({
      data: {
        type: "visit",
        createdAt: d,
      },
    });
  }
  for (let i = 0; i < 86; i++) {
    const d = new Date(now);
    d.setHours(d.getHours() - Math.floor(Math.random() * 24 * 14));
    await prisma.analyticsEvent.create({
      data: { type: "booking_start", createdAt: d },
    });
  }
  for (let i = 0; i < 41; i++) {
    const d = new Date(now);
    d.setHours(d.getHours() - Math.floor(Math.random() * 24 * 14));
    await prisma.analyticsEvent.create({
      data: { type: "booking_complete", createdAt: d },
    });
  }
  // service views
  const svcIds = seedData.services.map((s) => s.id);
  for (let i = 0; i < 180; i++) {
    const d = new Date(now);
    d.setHours(d.getHours() - Math.floor(Math.random() * 24 * 14));
    await prisma.analyticsEvent.create({
      data: {
        type: "service_view",
        serviceId: svcIds[Math.floor(Math.random() * svcIds.length)],
        createdAt: d,
      },
    });
  }

  // Seed sample reservations
  const sampleRes = [
    { n: "María González", s: "Limpieza Facial Profunda", b: "Aura Beauty - Chapinero", sp: "Laura Restrepo", t: "10:00" },
    { n: "Camila Torres", s: "Extensiones de Pestañas", b: "Aura Beauty - Chapinero", sp: "Valentina Gómez", t: "14:30" },
    { n: "Daniela Ruiz", s: "Masaje Descontracturante", b: "Aura Beauty - Usaquén", sp: "Andrea Morales", t: "16:00" },
    { n: "Sofía Mejía", s: "Manicura Semipermanente", b: "Aura Beauty - Chapinero", sp: "Carolina Vargas", t: "11:00" },
    { n: "Isabella Castro", s: "Radiofrecuencia Facial", b: "Aura Beauty - Usaquén", sp: "Laura Restrepo", t: "15:30" },
  ];
  for (const r of sampleRes) {
    const d = new Date(now);
    d.setDate(d.getDate() - Math.floor(Math.random() * 7));
    await prisma.reservation.create({
      data: {
        serviceId: "svc-facial-1",
        serviceTitle: r.s,
        branchId: "br-1",
        branchName: r.b,
        specialistId: "sp-1",
        specialistName: r.sp,
        date: d.toISOString().slice(0, 10),
        time: r.t,
        name: r.n,
        phone: "",
        notes: "",
        price: 120000,
        duration: 60,
        status: "pre",
        createdAt: d,
      },
    });
  }

  console.log("✅ Seed complete!");
  console.log(`   - ${seedData.services.length} services`);
  console.log(`   - ${seedData.specialists.length} specialists`);
  console.log(`   - ${seedData.branches.length} branches`);
  console.log(`   - ${seedData.testimonials.length} testimonials`);
  console.log(`   - ${seedData.packages.length} packages`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
