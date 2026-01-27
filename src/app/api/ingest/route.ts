import fs from 'node:fs/promises';
import path from 'node:path';
import { NextResponse } from 'next/server';
import { DumpEnvelopeSchema } from '@/validations/PokemonValidation';

/**
 * POST /api/ingest
 *
 * Ingests Pokemon dump data from the agent.
 * Validates data against DumpEnvelopeSchema before persisting.
 *
 * **Data Flow:**
 * 1. Parse request body as JSON
 * 2. Validate against DumpEnvelopeSchema
 * 3. Extract container type from validated data
 * 4. Write to `data/dump-{container_type}.json`
 * 5. Return success/error response
 *
 * @body DumpEnvelope - Complete dump structure with source and pokemon array
 * @returns Success response with count or error details
 *
 * @example
 * ```json
 * {
 *   "schema_version": 2,
 *   "captured_at_ms": 1735234567890,
 *   "source": {
 *     "packet_class": "f.FQ0",
 *     "container_id": 0,
 *     "container_type": "party",
 *     "capacity": 6
 *   },
 *   "pokemon": [...]
 * }
 * ```
 */
export async function POST(request: Request) {
  try {
    const rawData = await request.json();

    // Validate the complete DumpEnvelope structure
    const validationResult = DumpEnvelopeSchema.safeParse(rawData);

    if (!validationResult.success) {
      console.error('Invalid dump envelope format', { errors: validationResult.error.issues });
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid data format. Expected DumpEnvelope structure.',
          details: validationResult.error.issues,
        },
        { status: 400 },
      );
    }

    const validatedData = validationResult.data;

    if (validatedData.pokemon.length === 0) {
      return NextResponse.json(
        { success: false, error: 'No Pokemon data provided' },
        { status: 400 },
      );
    }

    const containerType = validatedData.source.container_type;

    const filename = `dump-${containerType}.json`;
    const dataDir = path.join(process.cwd(), 'data');
    const filePath = path.join(dataDir, filename);

    // Ensure data directory exists
    await fs.mkdir(dataDir, { recursive: true });

    // Write the complete envelope structure
    await fs.writeFile(filePath, JSON.stringify(validatedData, null, 2), 'utf-8');

    console.log('Data ingested successfully', {
      containerType,
      filename,
      pokemonCount: validatedData.pokemon.length,
      schemaVersion: validatedData.schema_version,
    });

    return NextResponse.json({
      success: true,
      message: `Data ingested for ${containerType}`,
      count: validatedData.pokemon.length,
    });
  } catch (error: unknown) {
    console.error('Error ingesting data', { error });
    return NextResponse.json(
      { success: false, error: (error as Error).message || 'Unknown error' },
      { status: 500 },
    );
  }
}
