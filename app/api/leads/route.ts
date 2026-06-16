import { NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';

const LeadCreateSchema = z.object({
  source: z.string().min(1),
  firstName: z.string().min(1),
  lastName: z.string().optional(),
  phone: z.string().min(5),
  email: z.string().email().optional().or(z.literal('')),
  notes: z.string().optional(),
  assignedToId: z.string().optional(),
});

export async function GET() {
  const leads = await prisma.lead.findMany({ orderBy: { createdAt: 'desc' }, include: { assignedTo: true } });
  return NextResponse.json(leads);
}

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = LeadCreateSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  const lead = await prisma.lead.create({ data: { ...parsed.data, email: parsed.data.email || undefined } });
  return NextResponse.json(lead, { status: 201 });
}
