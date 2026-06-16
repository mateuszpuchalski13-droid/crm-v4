import { NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';

const ProjectCreateSchema = z.object({
  clientId: z.string(),
  salespersonId: z.string().optional(),
  coordinatorId: z.string().optional(),
  installationAddress: z.string().min(1),
  totalGross: z.number().nonnegative().optional(),
});

export async function GET() {
  const projects = await prisma.project.findMany({
    orderBy: { createdAt: 'desc' },
    include: { client: true, salesperson: true, coordinator: true, checklist: true, installations: { include: { team: true } }, advancePayments: true, finalPayments: true, subsidies: true },
  });
  return NextResponse.json(projects);
}

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = ProjectCreateSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  const project = await prisma.project.create({ data: { ...parsed.data, checklist: { create: {} } }, include: { checklist: true } });
  return NextResponse.json(project, { status: 201 });
}
