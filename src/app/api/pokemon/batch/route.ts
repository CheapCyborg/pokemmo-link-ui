import { fetchBatch, fetchPokemonSpecies } from '@/utils/api/fetch-pokemon';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { ids } = body;

    if (!Array.isArray(ids)) {
      return NextResponse.json({ error: 'Invalid body, expected ids array' }, { status: 400 });
    }

    const results = await fetchBatch(ids, fetchPokemonSpecies);

    return NextResponse.json(results);
  } catch (error) {
    console.error(`Error in pokemon species batch route: ${error}`);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
