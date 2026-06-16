import { AppShell } from '@/components/AppShell';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';
export const revalidate = 0;
export default async function InstallationsPage() {
  const installations = await prisma.installation.findMany({ orderBy: { scheduledDate: 'asc' }, include: { team: true, project: { include: { client: true, checklist: true } } } });
  return (
    <AppShell>
      <h1 className="mb-6 text-3xl font-bold">Montaże</h1>
      <div className="grid gap-4">
        {installations.map((item: any) => (
          <div key={item.id} className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-xl font-bold">{item.project.client.firstName} {item.project.client.lastName}</h2>
                <p className="text-slate-500">{item.project.installationAddress}</p>
                <p className="mt-2">Ekipa: {item.team?.name ?? 'Do przypisania'}</p>
              </div>
              <div className="text-right">
                <div className="font-bold">{item.status}</div>
                <div className="text-sm text-slate-500">{item.scheduledDate ? item.scheduledDate.toLocaleDateString('pl-PL') : 'Brak terminu'}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
