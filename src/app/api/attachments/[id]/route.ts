import { Attachment } from '@api/(modules)/models';
import { readFile } from 'fs/promises';
import path from 'path';

export async function GET(
  _req: Request,
  context: RouteContext<'/api/attachments/[id]'>,
) {
  const { id } = await context.params;

  const attachment = await Attachment.findById(Number(id));
  if (!attachment) {
    return new Response('Not found', { status: 404 });
  }

  const filePath = path.join(
    process.cwd(),
    'uploads/messages',
    String(attachment.messageId),
    attachment.filename,
  );

  const fileBuffer = await readFile(filePath);

  return new Response(fileBuffer, {
    headers: {
      'Content-Type': attachment.mimeType,
      'Content-Disposition': `attachment; filename="${attachment.originalName}"`,
      'Content-Length': attachment.size.toString(),
    },
  });
}
