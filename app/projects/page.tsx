import { AppShell } from '@/components/AppShell';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';
export const revalidate = 0;
function Badge({ ok, label }: { ok: boolean; label: string }) {
  return <span className={`rounded-full px-3 py-1 text-xs font-medium ${ok ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>{label}</span>;
}

export default async function ProjectsPage() {
  const projects = await prisma.project.findMany({ orderBy: { createdAt: 'desc' }, include: { client: true, salesperson: true, coordinator: true, checklist: true } });
  return (
    <AppShell>
      <h1 className="mb-6 text-3xl font-bold">Inwestycje</h1>
      <div className="space-y-4">
        {projects.map((project: any) => (
          <div key={project.id} className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold">{project.client.firstName} {project.client.lastName}</h2>
                <p className="text-slate-500">{project.installationAddress}</p>
                <p className="mt-1 text-sm text-slate-500">Status: {project.status}</p>
              </div>
              <div className="text-right font-bold">{Number(project.totalGross).toLocaleString('pl-PL')} zł</div>
            </div>
            {project.checklist && <div className="mt-5 flex flex-wrap gap-2">
              <Badge ok={project.checklist.depositPaid} label="Zaliczka" />
              <Badge ok={project.checklist.goodsOrdered} label="Towar zamówiony" />
              <Badge ok={project.checklist.installationScheduled} label="Termin montażu" />
              <Badge ok={project.checklist.acceptanceProtocolSigned} label="Protokół" />
              <Badge ok={project.checklist.finalPaymentReceived} label="100% płatności" />
              <Badge ok={project.checklist.osdSubmitted} label="OSD" />
              <Badge ok={project.checklist.pspSubmitted} label="PSP" />
              <Badge ok={project.checklist.subsidySubmitted} label="Dotacja" />
            </div>}
          </div>
        ))}
      </div>
    </AppShell>
  );
}
