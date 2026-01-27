import { fetchPokemonSpecies } from '@/utils/api/fetch-pokemon';
import { NextResponse } from 'next/server';

export async function GET(_req: Request, ctx: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await ctx.params;
    const result = await fetchPokemonSpecies(slug);
    return NextResponse.json(result);
  } catch (error) {
    console.error(`Error fetching Pokémon species: ${error}`);
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }
}
