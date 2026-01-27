import { fetchAbility, fetchBatch } from '@/utils/api/fetch-pokemon';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { ids } = body;

    if (!Array.isArray(ids)) {
      return NextResponse.json({ error: 'Invalid body, expected ids array' }, { status: 400 });
    }

    const results = await fetchBatch(ids, fetchAbility);

    return NextResponse.json(results);
  } catch (error) {
    console.error(`Error in ability batch route: ${error}`);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
