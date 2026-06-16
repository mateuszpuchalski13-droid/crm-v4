import { AppShell } from '@/components/AppShell';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';
export const revalidate = 0;
export default async function DashboardPage() {
  const [leads, projects, openTasks, scheduledInstallations] = await Promise.all([
    prisma.lead.count(),
    prisma.project.count(),
    prisma.task.count({ where: { status: { in: ['OPEN', 'IN_PROGRESS'] } } }),
    prisma.installation.count({ where: { status: 'SCHEDULED' } }),
  ]);

  const cards: Array<[string, number]> = [
    ['Leady', leads],
    ['Inwestycje', projects],
    ['Otwarte zadania', openTasks],
    ['Zaplanowane montaże', scheduledInstallations],
  ];

  return (
    <AppShell>
      <h1 className="mb-6 text-3xl font-bold">Dashboard</h1>
      <div className="grid gap-4 md:grid-cols-4">
        {cards.map(([label, value]) => (
          <div key={label} className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <div className="text-sm text-slate-500">{label}</div>
            <div className="mt-2 text-3xl font-bold">{value}</div>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
