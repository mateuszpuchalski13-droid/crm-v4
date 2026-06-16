import { PrismaClient, LeadStatus, ProductType, ProjectStatus, PaymentStatus } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  await prisma.task.deleteMany();
  await prisma.document.deleteMany();
  await prisma.subsidy.deleteMany();
  await prisma.projectChecklist.deleteMany();
  await prisma.installation.deleteMany();
  await prisma.installationTeam.deleteMany();
  await prisma.finalPayment.deleteMany();
  await prisma.advancePayment.deleteMany();
  await prisma.projectItem.deleteMany();
  await prisma.product.deleteMany();
  await prisma.project.deleteMany();
  await prisma.client.deleteMany();
  await prisma.lead.deleteMany();
  await prisma.user.deleteMany();

  const admin = await prisma.user.create({ data: { firstName: 'Mateusz', lastName: 'Admin', email: 'admin@crm-oze.pl', role: 'ADMIN' } });
  const handlowiec = await prisma.user.create({ data: { firstName: 'Anna', lastName: 'Nowak', email: 'anna@crm-oze.pl', role: 'SALESPERSON' } });
  const koordynator = await prisma.user.create({ data: { firstName: 'Piotr', lastName: 'Kowalski', email: 'piotr@crm-oze.pl', role: 'INSTALLATION_COORDINATOR' } });

  const pv = await prisma.product.create({ data: { type: ProductType.PV, name: 'Instalacja PV 8 kWp', manufacturer: 'Premium PV', priceNet: 26000 } });
  const storage = await prisma.product.create({ data: { type: ProductType.ENERGY_STORAGE, name: 'Magazyn energii 10 kWh', manufacturer: 'EnergyBox', priceNet: 21000 } });
  const pump = await prisma.product.create({ data: { type: ProductType.HEAT_PUMP, name: 'Pompa ciepła 9 kW', manufacturer: 'HeatPro', priceNet: 33000 } });

  await prisma.lead.create({ data: { source: 'Facebook Ads', firstName: 'Jan', lastName: 'Wiśniewski', phone: '500600700', email: 'jan@example.com', status: LeadStatus.CONTACTED, assignedToId: handlowiec.id, notes: 'Zainteresowany PV + magazynem.' } });

  const client = await prisma.client.create({ data: { firstName: 'Maria', lastName: 'Zielińska', phone: '501501501', email: 'maria@example.com', city: 'Warszawa', address: 'ul. Słoneczna 10' } });
  const project = await prisma.project.create({ data: { clientId: client.id, salespersonId: handlowiec.id, coordinatorId: koordynator.id, status: ProjectStatus.WAITING_FOR_GOODS, contractDate: new Date(), installationAddress: 'ul. Słoneczna 10, Warszawa', totalGross: 57810 } });
  await prisma.projectItem.createMany({ data: [{ projectId: project.id, productId: pv.id, quantity: 1, price: 31980 }, { projectId: project.id, productId: storage.id, quantity: 1, price: 25830 }] });
  await prisma.advancePayment.create({ data: { projectId: project.id, amount: 10000, paidDate: new Date(), status: PaymentStatus.PAID } });
  await prisma.finalPayment.create({ data: { projectId: project.id, amount: 47810, status: PaymentStatus.PENDING } });
  await prisma.projectChecklist.create({ data: { projectId: project.id, depositPaid: true, depositPaidAt: new Date(), goodsOrdered: true, goodsOrderedAt: new Date() } });
  const team = await prisma.installationTeam.create({ data: { name: 'Ekipa A', leader: 'Tomasz Monter', phone: '600700800' } });
  await prisma.installation.create({ data: { projectId: project.id, teamId: team.id, status: 'SCHEDULED', scheduledDate: new Date(Date.now() + 7 * 86400000) } });
  await prisma.subsidy.create({ data: { projectId: project.id, programName: 'Mój Prąd', status: 'DO_ZLOZENIA' } });
  await prisma.task.create({ data: { projectId: project.id, assignedToId: koordynator.id, title: 'Potwierdzić dostawę magazynu energii', dueDate: new Date(Date.now() + 2 * 86400000) } });

  console.log('Seed complete', { admin: admin.email });
}
main().finally(() => prisma.$disconnect());
