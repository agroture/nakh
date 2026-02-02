import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import type { ZodSchema } from 'zod';

import { updateUserLastSeen } from './updateUserLastSeen';

/**
 * @param schema   Zod schema
 * @param handler  (req, parsedBody) => Response | Promise<Response>
 *
 * The helper reads the JSON body (await req.json()), validates it,
 * returns 422 on failure, otherwise forwards the parsed data.
 */
export function validate<T extends object>(
  schema: ZodSchema<T>,
  handler: (req: Request, data: T) => Promise<Response> | Response,
) {
  return async (req: NextRequest) => {
    updateUserLastSeen(req);

    // Only allow POST/PUT/PATCH for bodies – you can extend this check.
    if (!['POST', 'PUT', 'PATCH'].includes(req.method!)) {
      return new NextResponse('Method Not Allowed', { status: 405 });
    }

    let raw: unknown;
    try {
      raw = await req.json();
    } catch {
      return Response.json(JSON.stringify({ message: 'Invalid JSON' }));
    }

    const result = schema.safeParse(raw);
    if (!result.success) {
      const errors = result.error.format();
      return Response.json(
        { message: 'Invalid request body', errors },
        { status: 422 },
      );
    }

    // Pass the parsed, type‑safe data to the real handler
    return handler(req, result.data);
  };
}
