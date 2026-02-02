import { writeFile, mkdir } from 'fs/promises';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';

import { Attachment } from '../models';
import { UPLOADS_DIR } from '../utils/resolvePath';

export async function saveAttachments(
  messageId: number,
  files: File[],
): Promise<void> {
  if (!files.length) return;

  const dir = path.join(UPLOADS_DIR, 'messages', String(messageId));
  await mkdir(dir, { recursive: true });

  for (const file of files) {
    const storedName = `${uuidv4()}_${file.name}`;
    const filePath = path.join(dir, storedName);

    const buffer = Buffer.from(await file.arrayBuffer());
    await writeFile(filePath, buffer);

    const attachment = new Attachment({
      messageId,
      filename: storedName,
      originalName: file.name,
      mimeType: file.type,
      size: file.size,
      createdAt: Date.now(),
    });

    await attachment.save();
  }
}
