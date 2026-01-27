import type { DumpEnvelope } from '@/types/api';
import type { ContainerType } from '@/utils/constants';
import fs from 'node:fs/promises';
import path from 'node:path';
import { NextResponse } from 'next/server';
import { CONTAINER_TYPES } from '@/utils/constants';
import { DumpEnvelopeSchema } from '@/validations/PokemonValidation';

/**
 * Creates an empty DumpEnvelope for a given container type
 * Used as fallback when file doesn't exist or validation fails
 */
function createEmptyState(source: ContainerType): DumpEnvelope {
  return {
    schema_version: 1,
    captured_at_ms: Date.now(),
    source: {
      packet_class: 'unknown',
      container_id: 0,
      container_type: source,
    },
    pokemon: [],
  };
}

/**
 * GET /api/state
 *
 * Retrieves Pokemon dump data for a specific container type.
 * Validates data against DumpEnvelopeSchema before returning.
 *
 * **Data Flow:**
 * 1. Parse query param `source` (defaults to 'party')
 * 2. Read dump file from `data/dump-{source}.json`
 * 3. Validate against DumpEnvelopeSchema
 * 4. Return validated data or empty state if invalid/missing
 *
 * @query source - Container type (party | daycare | pc_boxes)
 * @returns DumpEnvelope with Pokemon data
 *
 * @example
 * ```
 * GET /api/state?source=party
 * GET /api/state?source=pc_boxes
 * ```
 */
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const sourceParam = searchParams.get('source') || 'party';

    // Validate source is a valid ContainerType
    const source: ContainerType = CONTAINER_TYPES.includes(sourceParam as ContainerType)
      ? (sourceParam as ContainerType)
      : 'party'; // Default to party if invalid

    const filename = `dump-${source}.json`;
    const filePath = path.join(process.cwd(), 'data', filename);

    try {
      const fileContent = await fs.readFile(filePath, 'utf-8');
      const data = JSON.parse(fileContent);

      // Validate the data structure before returning
      const validationResult = DumpEnvelopeSchema.safeParse(data);

      if (!validationResult.success) {
        console.log('Invalid dump format detected', {
          source,
          errors: validationResult.error.issues,
          hint: 'The dump file may be from an incompatible agent version. Please regenerate the dump.',
        });

        // Return empty state if validation fails
        return NextResponse.json(createEmptyState(source));
      }

      return NextResponse.json(validationResult.data);
    } catch (error: unknown) {
      // If file doesn't exist, return a default empty structure
      if (error && typeof error === 'object' && 'code' in error && (error as { code: string }).code === 'ENOENT') {
        return NextResponse.json(createEmptyState(source));
      }
      throw error;
    }
  } catch (error) {
    console.error('Error reading state', { error });
    return NextResponse.json({ success: false, message: 'Failed to read state' }, { status: 500 });
  }
}
