import { AppShell } from '@/components/AppShell';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';
export const revalidate = 0;
export default async function LeadsPage() {
  const leads = await prisma.lead.findMany({ orderBy: { createdAt: 'desc' }, include: { assignedTo: true } });
  return (
    <AppShell>
      <h1 className="mb-6 text-3xl font-bold">Leady</h1>
      <div className="overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-slate-200">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-100 text-slate-600"><tr><th className="p-4">Klient</th><th>Telefon</th><th>Źródło</th><th>Status</th><th>Handlowiec</th></tr></thead>
          <tbody>
            {leads.map((lead: any) => (
              <tr key={lead.id} className="border-t border-slate-100">
                <td className="p-4 font-medium">{lead.firstName} {lead.lastName}</td>
                <td>{lead.phone}</td><td>{lead.source}</td><td>{lead.status}</td><td>{lead.assignedTo ? `${lead.assignedTo.firstName} ${lead.assignedTo.lastName}` : '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AppShell>
  );
}
