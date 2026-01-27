import { fetchAbility } from '@/utils/api/fetch-pokemon';
import { NextResponse } from 'next/server';

export async function GET(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await ctx.params;
    const result = await fetchAbility(id);
    return NextResponse.json(result);
  } catch (error) {
    console.error(`Error fetching ability with id ${ctx.params}: ${error}`);
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }
}
